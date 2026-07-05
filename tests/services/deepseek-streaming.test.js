/*
 * 聊天流式输出测试：SSE解析、增量回调、最终返回与非流式结构一致；
 * JSON报告路径不启用流式。
 */
import test from "node:test";
import assert from "node:assert/strict";

import { generateWithDeepSeek } from "../../js/services/ai/client/deepseekClient.js";

const SETTINGS = {
  enabled: true,
  provider: "deepseek",
  deepseek: { apiKey: "sk-test", endpoint: "https://example.test/chat", model: "deepseek-chat" },
};

function sseResponse(chunks) {
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
  return new Response(body, { status: 200, headers: { "Content-Type": "text/event-stream" } });
}

test("流式：SSE增量拼接、回调递进、finishReason与usage保留", async (t) => {
  const originalFetch = globalThis.fetch;
  let requestBody = null;
  globalThis.fetch = async (url, init) => {
    requestBody = JSON.parse(init.body);
    return sseResponse([
      'data: {"choices":[{"delta":{"content":"## 直接回答\\n"}}]}\n\n',
      'data: {"choices":[{"delta":{"content":"这一步大运"}}]}\n\n',
      'data: {"choices":[{"delta":{"content":"利于推进。"},"finish_reason":"stop"}],"usage":{"total_tokens":42}}\n\n',
      "data: [DONE]\n\n",
    ]);
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const deltas = [];
  const result = await generateWithDeepSeek({
    settings: SETTINGS,
    prompt: { system: "s", user: "u" },
    onDelta: (text) => deltas.push(text),
  });

  assert.equal(requestBody.stream, true);
  assert.equal(result.text, "## 直接回答\n这一步大运利于推进。");
  assert.equal(result.finishReason, "stop");
  assert.equal(result.usage.total_tokens, 42);
  assert.ok(deltas.length >= 1);
  assert.equal(deltas[deltas.length - 1], "## 直接回答\n这一步大运利于推进。");
  // 增量必须是递进的前缀关系（先出的内容不会变）
  for (let i = 1; i < deltas.length; i += 1) {
    assert.ok(deltas[i].startsWith(deltas[i - 1]));
  }
});

test("JSON报告路径不启用流式（即使传了onDelta）", async (t) => {
  const originalFetch = globalThis.fetch;
  let requestBody = null;
  globalThis.fetch = async (url, init) => {
    requestBody = JSON.parse(init.body);
    return new Response(JSON.stringify({
      choices: [{ message: { content: '{"stage":"year"}' }, finish_reason: "stop" }],
    }), { status: 200 });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const result = await generateWithDeepSeek({
    settings: SETTINGS,
    prompt: { system: "s", user: "u", responseFormat: "json_object" },
    onDelta: () => { throw new Error("JSON路径不应回调"); },
  });
  assert.equal(requestBody.stream, false);
  assert.equal(result.text, '{"stage":"year"}');
});

test("流中断但已有内容：按截断返回而非报错", async (t) => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    const encoder = new TextEncoder();
    let pulls = 0;
    const body = new ReadableStream({
      pull(controller) {
        pulls += 1;
        if (pulls === 1) {
          controller.enqueue(encoder.encode('data: {"choices":[{"delta":{"content":"部分内容"}}]}\n\n'));
        } else {
          controller.error(new Error("network reset"));
        }
      },
    });
    return new Response(body, { status: 200 });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const result = await generateWithDeepSeek({
    settings: SETTINGS,
    prompt: { system: "s", user: "u" },
    onDelta: () => {},
  });
  assert.equal(result.text, "部分内容");
  assert.equal(result.finishReason, "length");
});

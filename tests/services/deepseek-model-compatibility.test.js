import test from "node:test";
import assert from "node:assert/strict";
import { generateWithDeepSeek } from "../../js/services/ai/client/deepseekClient.js";
import { readAiSettings } from "../../js/services/ai/client/aiSettingsClient.js";

test("默认及已保存的官方旧聊天配置能迁移，兼容接口自定义模型保持原样", (t) => {
  const previousStorage = globalThis.localStorage;
  let stored = null;
  globalThis.localStorage = { getItem: () => stored };
  t.after(() => {
    if (previousStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = previousStorage;
  });
  assert.equal(readAiSettings().deepseek.model, "deepseek-flash");
  stored = JSON.stringify({ provider: "deepseek", enabled: true, deepseek: {
    apiKey: "sk-test", endpoint: "https://api.deepseek.com/chat/completions", model: "deepseek-chat",
  } });
  assert.equal(readAiSettings().deepseek.model, "deepseek-flash");
  stored = JSON.stringify({ deepseek: { endpoint: "https://example.test/v1/chat/completions", model: "deepseek-chat" } });
  assert.equal(readAiSettings().deepseek.model, "deepseek-chat");
});

test("实际请求迁移官方旧模型并保留非思考 JSON 输出，兼容接口不增加专用字段", async (t) => {
  const previousFetch = globalThis.fetch;
  let sent;
  globalThis.fetch = async (url, request) => {
    sent = JSON.parse(request.body);
    return new Response(JSON.stringify({ choices: [{ message: { content: '{"review":"待复核"}' }, finish_reason: "stop" }] }));
  };
  t.after(() => { globalThis.fetch = previousFetch; });
  const settings = { enabled: true, provider: "deepseek", deepseek: {
    apiKey: "sk-test", endpoint: "https://api.deepseek.com/chat/completions", model: "deepseek-chat",
  } };
  const prompt = { system: "Return JSON", user: "Review", responseFormat: "json_object" };
  await generateWithDeepSeek({ settings, prompt });
  assert.equal(sent.model, "deepseek-flash");
  assert.deepEqual(sent.thinking, { type: "disabled" });
  assert.deepEqual(sent.response_format, { type: "json_object" });
  settings.deepseek.endpoint = "https://example.test/v1/chat/completions";
  await generateWithDeepSeek({ settings, prompt });
  assert.equal(sent.model, "deepseek-chat");
  assert.equal(sent.thinking, undefined);
});

import test from "node:test";
import assert from "node:assert/strict";
import { createProductSession } from "../../js/app/product/productSession.js";
import { saveAiSettings } from "../../js/services/ai/client/aiSettingsClient.js";

test("截断或被服务中止的问答不作为完整回答，也不自动增加修复请求", async t => {
  const values = new Map();
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, "baziPrivateStorage");
  globalThis.baziPrivateStorage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
  t.after(() => { if (previousStorage) Object.defineProperty(globalThis, "baziPrivateStorage", previousStorage); else delete globalThis.baziPrivateStorage; });
  saveAiSettings({ provider: "compatible", enabled: true, deepseek: { apiKey: "synthetic-test-only", endpoint: "https://synthetic.example.test/v1/chat/completions", model: "synthetic-model", stream: false } });
  for (const finishReason of ["length", "max_tokens", "content_filter"]) {
    let calls = 0;
    const fetchMock = t.mock.method(globalThis, "fetch", async () => {
      calls += 1;
      return new Response(JSON.stringify({ choices: [{ message: { content: "这是一段尚未完成的解读。" }, finish_reason: finishReason }] }), { headers: { "Content-Type": "application/json" } });
    });
    const session = createProductSession({ input: { name: "合成验收", birthDate: "1998-09-11", birthTime: "00:30", gender: "male", trueSolarTime: false } });
    const result = await session.ask("请概述性格的主线以及需要复核的地方");
    assert.match(result.error, /完成前被中断/);
    assert.equal(result.messages.length, 0);
    assert.equal(calls, 1);
    assert.equal(session.busy(), false);
    fetchMock.mock.restore();
  }
});

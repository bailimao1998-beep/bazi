import test from "node:test";
import assert from "node:assert/strict";
import { readAiSettings, saveAiSettings, clearAiSettings, validateAiEndpoint } from "../../js/services/ai/client/aiSettingsClient.js";
import { generateWithDeepSeek } from "../../js/services/ai/client/deepseekClient.js";
import { enableOpenAccess } from "../../js/services/activation/licenseState.js";
import { buildBaziWorkspace } from "../../js/application/baziWorkspace.js";
import { createAiActions } from "../../js/app/aiActions.js";
import { createAppState } from "../../js/app/appState.js";
import { NATAL_SECTION_DEFINITIONS } from "../../js/services/ai/natal/natalAiReportContract.js";

const ENDPOINT = "https://api.service.test/v1/chat/completions";
const KEY = "example-compatible-secret-only";

function withMemoryStorage(t) {
  const values = new Map();
  const previous = globalThis.baziPrivateStorage;
  globalThis.baziPrivateStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
  t.after(() => { if (previous === undefined) delete globalThis.baziPrivateStorage; else globalThis.baziPrivateStorage = previous; });
  enableOpenAccess();
  return values;
}

function compatible(deepseek = {}) {
  return { enabled: true, provider: "compatible", deepseek: { apiKey: KEY, endpoint: ENDPOINT, model: "service/model-v1", ...deepseek } };
}

function completion(text = "服务商返回正文") {
  return new Response(JSON.stringify({ choices: [{ message: { content: text }, finish_reason: "stop" }], usage: { prompt_tokens: 10, completion_tokens: 5 } }), { headers: { "Content-Type": "application/json" } });
}

test("兼容配置持久化包含模型及开关，公开视图隐藏Key且保留原默认值", t => {
  withMemoryStorage(t);
  clearAiSettings();
  assert.equal(readAiSettings().deepseek.jsonMode, true);
  assert.equal(readAiSettings().deepseek.stream, true);
  const visible = saveAiSettings(compatible({ jsonMode: false, stream: false }));
  assert.equal(visible.provider, "compatible");
  assert.equal(visible.deepseek.endpoint, ENDPOINT);
  assert.equal(visible.deepseek.model, "service/model-v1");
  assert.equal(visible.deepseek.hasApiKey, true);
  assert.equal(visible.deepseek.jsonMode, false);
  assert.equal(visible.deepseek.stream, false);
  assert.equal(visible.deepseek.apiKey, undefined);
  assert.equal(JSON.stringify(visible).includes(KEY), false);
  assert.equal(readAiSettings({ includeSecret: true }).deepseek.apiKey, KEY);
});

test("换服务或接口不继承旧Key；同一接口修改模型可保留Key", t => {
  withMemoryStorage(t);
  saveAiSettings({ provider: "deepseek", enabled: true, deepseek: { apiKey: "example-original-secret" } });
  saveAiSettings({ provider: "compatible", enabled: true, deepseek: { endpoint: ENDPOINT, model: "model-a", apiKey: "" } });
  assert.equal(readAiSettings({ includeSecret: true }).deepseek.apiKey, "");
  assert.equal(readAiSettings().enabled, false);
  saveAiSettings(compatible({ model: "model-a" }));
  saveAiSettings({ provider: "compatible", enabled: true, deepseek: { endpoint: ENDPOINT, model: "model-b", apiKey: "" } });
  assert.equal(readAiSettings({ includeSecret: true }).deepseek.apiKey, KEY);
  assert.equal(readAiSettings().deepseek.model, "model-b");
  saveAiSettings({ provider: "compatible", enabled: true, deepseek: { endpoint: "https://another.service.test/custom/gateway", model: "model-c", apiKey: "" } });
  assert.equal(readAiSettings({ includeSecret: true }).deepseek.apiKey, "");
  saveAiSettings(compatible());
  saveAiSettings({ provider: "deepseek", enabled: true, deepseek: { apiKey: "" } });
  assert.equal(readAiSettings({ includeSecret: true }).deepseek.apiKey, "");
  assert.equal(readAiSettings().deepseek.endpoint, "https://api.deepseek.com/chat/completions");
});

test("兼容服务保存要求明确接口及模型，拒绝地址凭据而不破坏已有配置", t => {
  const values = withMemoryStorage(t);
  saveAiSettings(compatible());
  const before = values.get("fortune-ai-settings");
  assert.throws(() => saveAiSettings({ provider: "compatible", enabled: true, deepseek: { endpoint: "", model: "" } }), /HTTPS|完整/);
  assert.throws(() => saveAiSettings(compatible({ model: "" })), /模型名称/);
  const invalid = [
    "http://api.service.test/v1/chat/completions",
    "https://name:pass@api.service.test/v1/chat/completions",
    "https://api.service.test/v1/chat/completions#fragment",
    "https://api.service.test/v1/chat/completions#",
    "https://api.service.test/",
    ...["api_key", "apikey", "key", "token", "access_token", "X-Api-Key", "API%5FKEY"].map(name => `${ENDPOINT}?${name}=example`),
  ];
  for (const endpoint of invalid) assert.throws(() => saveAiSettings(compatible({ endpoint })), /HTTPS|用户名|片段|请求路径|密钥|Key/);
  assert.equal(values.get("fortune-ai-settings"), before);
  assert.equal(validateAiEndpoint("https://api.service.test/custom/path?api-version=2026-11-01"), "https://api.service.test/custom/path?api-version=2026-11-01");
});

test("兼容请求使用显式服务与模型，关闭JSON协议字段和流式仍返回完整正文", async t => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, request) => { calls.push({ url, request, body: JSON.parse(request.body) }); return completion('{"summary":"完整正文"}'); });
  const prompt = { system: "请返回JSON并保留证据引用", user: "既有事实与证据", responseFormat: "json_object", maxTokens: 2048 };
  const json = await generateWithDeepSeek({ settings: compatible({ jsonMode: false }), prompt });
  assert.equal(json.provider, "compatible");
  assert.equal(calls[0].url, ENDPOINT);
  assert.equal(calls[0].request.headers.Authorization, `Bearer ${KEY}`);
  assert.equal(calls[0].request.redirect, "error");
  assert.equal(calls[0].body.model, "service/model-v1");
  assert.equal(calls[0].body.response_format, undefined);
  assert.equal(calls[0].body.thinking, undefined);
  assert.equal(calls[0].body.messages[0].content, prompt.system);
  assert.equal(calls[0].body.max_tokens, 2048);
  let deltas = 0;
  const full = await generateWithDeepSeek({ settings: compatible({ stream: false }), prompt: { system: "研判", user: "追问" }, onDelta: () => { deltas++; } });
  assert.equal(calls[1].body.stream, false);
  assert.equal(full.text, '{"summary":"完整正文"}');
  assert.equal(deltas, 0);
  await generateWithDeepSeek({ settings: compatible({ endpoint: "https://api.deepseek.com/chat/completions", model: "deepseek-chat" }), prompt });
  assert.equal(calls[2].body.model, "deepseek-chat");
  assert.equal(calls[2].body.thinking, undefined);
  assert.deepEqual(calls[2].body.response_format, { type: "json_object" });
});

test("兼容服务可读取标准SSE增量，返回提供商标识和用量", async t => {
  const payload = 'data: {"choices":[{"delta":{"content":"证据"}}]}\n\ndata: {"choices":[{"delta":{"content":"复核"},"finish_reason":"stop"}],"usage":{"completion_tokens":4}}\n\ndata: [DONE]\n\n';
  t.mock.method(globalThis, "fetch", async (_url, request) => {
    assert.equal(JSON.parse(request.body).stream, true);
    const bytes = new TextEncoder().encode(payload);
    return new Response(new ReadableStream({ start(controller) { controller.enqueue(bytes.slice(0, 32)); controller.enqueue(bytes.slice(32)); controller.close(); } }), { headers: { "Content-Type": "text/event-stream" } });
  });
  const updates = [];
  const result = await generateWithDeepSeek({ settings: compatible(), prompt: { user: "请复核" }, onDelta: text => updates.push(text) });
  assert.equal(result.provider, "compatible");
  assert.equal(result.text, "证据复核");
  assert.equal(updates.at(-1), "证据复核");
  assert.deepEqual(result.usage, { completion_tokens: 4 });
});

test("不完整或危险配置在发送前拒绝，401保留状态码且不泄露Key", async t => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => completion());
  for (const deepseek of [{ endpoint: "" }, { model: "" }, { endpoint: `${ENDPOINT}?access_token=unsafe` }, { endpoint: "https://user:password@api.service.test/chat" }]) {
    await assert.rejects(generateWithDeepSeek({ settings: compatible(deepseek), prompt: {} }), /未检测到本地 DeepSeek Key/);
  }
  assert.equal(fetchMock.mock.callCount(), 0);
  fetchMock.mock.mockImplementation(async () => new Response(JSON.stringify({ error: { message: `bad key ${KEY}` } }), { status: 401 }));
  await assert.rejects(generateWithDeepSeek({ settings: compatible(), prompt: {} }), error => error.message.includes("401") && !error.message.includes(KEY));
});

test("关闭response_format的兼容接口仍由原报告动作执行完整结构校验", async t => {
  withMemoryStorage(t);
  saveAiSettings(compatible({ jsonMode: false }));
  const structured = {
    overview: { headline: "结合证据复核", summary: "按已有事实开展复核。", evidenceRefs: [] },
    sections: NATAL_SECTION_DEFINITIONS.map(({ key, title }) => ({ key, title, summary: "当前倾向需复核。", advantage: "保留证据依据。", cost: "关注成立条件。", advice: "核对现实经历。", evidenceRefs: [] })),
    summaryAdvice: { headline: "复核建议", summary: "逐项核对。", caution: "保留反证条件。", priorities: [1, 2, 3].map(i => ({ title: `复核 ${i}`, action: "核对记录", reason: "补充证据", evidenceRefs: [] })) },
    reviewQuestions: [1, 2, 3].map(i => ({ domain: "career", question: `经历 ${i} 是否有记录？`, reviewFocus: "核对事实", evidenceRefs: [] })),
  };
  t.mock.method(globalThis, "fetch", async (_url, request) => { const body = JSON.parse(request.body); assert.equal(body.response_format, undefined); assert.match(body.messages[0].content, /JSON/); return completion(JSON.stringify(structured)); });
  const store = createAppState({ birthDate: "1998-09-11", birthTime: "00:30", gender: "male", trueSolarTime: false });
  store.state = buildBaziWorkspace({ input: store.currentInput });
  const actions = createAiActions({ store, renderBaseOnly() {} });
  await actions.generateNatalAiNarrative();
  assert.equal(store.natalAiState.error, "");
  assert.equal(store.natalAiState.structured.sections.length, 9);
  assert.equal(store.natalAiState.loading, false);
});

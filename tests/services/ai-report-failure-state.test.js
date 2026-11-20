import test from "node:test";
import assert from "node:assert/strict";
import { createAiActions } from "../../js/app/aiActions.js";
import { createAppState } from "../../js/app/appState.js";
import { buildBaziWorkspace } from "../../js/application/baziWorkspace.js";
import { enableOpenAccess } from "../../js/services/activation/licenseState.js";
import { saveAiSettings } from "../../js/services/ai/client/aiSettingsClient.js";
import { generateStageAiReport, normalizeAiRequestError } from "../../js/services/ai/transit/stageAiReportService.js";

function setupActions(t) {
  const values = new Map();
  const previousStorage = globalThis.baziPrivateStorage;
  globalThis.baziPrivateStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
  t.after(() => {
    if (previousStorage === undefined) delete globalThis.baziPrivateStorage;
    else globalThis.baziPrivateStorage = previousStorage;
  });
  enableOpenAccess();
  saveAiSettings({
    enabled: true,
    provider: "compatible",
    deepseek: {
      endpoint: "https://reports.example.test/v1/chat/completions",
      model: "example-model",
      apiKey: "synthetic-test-key",
    },
  });
  const store = createAppState({ birthDate: "1998-09-11", birthTime: "00:30", gender: "male", trueSolarTime: false });
  store.state = buildBaziWorkspace({ input: store.currentInput });
  return { store, actions: createAiActions({ store, renderBaseOnly() {} }) };
}

function completion(text) {
  return new Response(JSON.stringify({ choices: [{ message: { content: text }, finish_reason: "stop" }] }), { headers: { "Content-Type": "application/json" } });
}

test("原局HTTP失败不触发格式重试，保留状态与服务商原因", async t => {
  const { store, actions } = setupActions(t);
  let calls = 0;
  let status = 402;
  const reasons = { 401: "Key无效", 402: "余额不足", 403: "模型权限不足", 404: "模型不存在", 429: "请求过于频繁", 503: "服务维护中" };
  t.mock.method(globalThis, "fetch", async () => {
    calls += 1;
    return new Response(JSON.stringify({ error: { message: reasons[status] } }), { status });
  });
  for (const failure of Object.keys(reasons).map(Number)) {
    status = failure;
    const before = calls;
    await actions.generateNatalAiNarrative();
    assert.equal(calls - before, 1, `HTTP ${status} must not trigger a billable format retry`);
    assert.match(store.natalAiState.error, new RegExp(String(status)));
    assert.ok(store.natalAiState.error.includes(reasons[status]));
    assert.doesNotMatch(store.natalAiState.error, /格式异常|自动重试/);
    assert.equal(store.natalAiState.status, "incomplete");
    assert.equal(store.natalAiState.loading, false);
  }
});

test("流年402只请求一次并显示余额原因", async t => {
  const { store, actions } = setupActions(t);
  const fetchMock = t.mock.method(globalThis, "fetch", async () => new Response(JSON.stringify({ error: { message: "余额不足，请充值API账户" } }), { status: 402 }));
  await actions.generateYearAiNarrative();
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.match(store.yearAiState.error, /402/);
  assert.match(store.yearAiState.error, /余额不足/);
  assert.doesNotMatch(store.yearAiState.error, /格式/);
  assert.equal(store.yearAiState.incomplete, true);
});

test("网络失败保留连接原因且不冒充JSON错误", async t => {
  const { store, actions } = setupActions(t);
  const fetchMock = t.mock.method(globalThis, "fetch", async () => { throw new TypeError("Failed to fetch"); });
  await actions.generateNatalAiNarrative();
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.match(store.natalAiState.error, /网络/);
  assert.doesNotMatch(store.natalAiState.error, /格式|JSON/);
  const timeout = normalizeAiRequestError(new DOMException("The operation was aborted", "AbortError"));
  assert.match(timeout.message, /超时/);
  assert.equal(timeout.code, "network_error");
});

test("流年自然语言兜底保留查看内容，但状态错误与提醒明确未完成", async t => {
  const { store, actions } = setupActions(t);
  const raw = "示例流年内容：当前倾向需要结合现实经历复核。";
  const fetchMock = t.mock.method(globalThis, "fetch", async () => completion(raw));
  await actions.generateYearAiNarrative();
  assert.equal(fetchMock.mock.callCount(), 2);
  assert.equal(store.yearAiState.text, raw);
  assert.equal(store.yearAiState.structured, null);
  assert.equal(store.yearAiState.status, "incomplete");
  assert.equal(store.yearAiState.incomplete, true);
  assert.match(store.yearAiState.error, /未通过结构化校验/);
  assert.ok(store.yearAiState.warnings.some(item => /结构化解析/.test(item)));
});

test("格式纠错期间HTTP失败保留初轮可读内容及真正失败原因", async () => {
  let calls = 0;
  const raw = "未按结构返回的初轮正文，仅供查看。";
  const outcome = await generateStageAiReport({
    settings: {}, prompt: {}, stage: "year",
    generate: async () => {
      calls += 1;
      if (calls === 1) return { text: raw, finishReason: "stop" };
      throw new Error("兼容服务请求失败（402）：余额不足");
    },
  });
  assert.equal(calls, 2);
  assert.equal(outcome.text, raw);
  assert.equal(outcome.status, "incomplete");
  assert.match(outcome.error, /402.*余额不足/);
  assert.equal(outcome.attempts[1].usable, false);
});

test("已解析但事实校验失败的内容仍可查看，不能标记完成", async () => {
  const outcome = await generateStageAiReport({
    settings: {}, stage: "year",
    prompt: { rawFactPack: { validation: { usable: false, errors: ["示例事实引用不匹配"] }, facts: [] }, candidatePack: {} },
    generate: async () => ({ text: JSON.stringify({ stage: "year", overallJudgment: "示例年度主线需要结合证据与现实经历复核。" }), finishReason: "stop" }),
  });
  assert.ok(outcome.structured);
  assert.equal(outcome.validation.usable, false);
  assert.equal(outcome.status, "incomplete");
  assert.equal(outcome.incomplete, true);
  assert.match(outcome.error, /未通过事实与规则校验/);
});

test("结构合格报告显式完成；截断即使能修复JSON仍不可作为成功", async () => {
  const text = JSON.stringify({ stage: "year", overallJudgment: "示例年度主线需要结合证据与现实经历复核。" });
  for (const finishReason of ["stop", "length"]) {
    let calls = 0;
    const outcome = await generateStageAiReport({ settings: {}, prompt: {}, stage: "year", generate: async () => { calls++; return { text, finishReason }; } });
    assert.equal(outcome.status, finishReason === "stop" ? "complete" : "incomplete");
    assert.equal(outcome.incomplete, finishReason === "length");
    assert.equal(calls, finishReason === "stop" ? 1 : 2);
    if (finishReason === "stop") assert.equal(outcome.error, "");
    else assert.match(outcome.error, /截断/);
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import { generateWithDeepSeek } from "../../js/services/ai/client/deepseekClient.js";

const settings = { enabled: true, provider: "compatible", deepseek: { apiKey: "synthetic-test-key", endpoint: "https://synthetic.example.test/v1/chat/completions", model: "synthetic-model" } };
const prompt = { system: "测试资料，不含真实个人信息", user: "只使用模拟响应" };
const request = extra => generateWithDeepSeek({ settings, prompt, ...extra });
const completion = content => new Response(JSON.stringify({ choices: [{ message: { content }, finish_reason: "stop" }] }), { headers: { "Content-Type": "application/json" } });

test("请求期限覆盖响应正文，收到头部后仍会结束挂起的读取", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let enteredBody;
  const bodyStarted = new Promise(resolve => { enteredBody = resolve; });
  let signal;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    signal = init.signal;
    return { ok: true, json() { enteredBody(); return new Promise(() => {}); } };
  });
  const pending = request();
  const rejected = assert.rejects(pending, /超时/);
  await bodyStarted;
  t.mock.timers.tick(90000);
  await rejected;
  assert.equal(signal.aborted, true);
});

test("报告长请求与HTTP错误正文也受完整期限约束", async t => {
  for (const ok of [true, false]) {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    let enteredBody;
    const bodyStarted = new Promise(resolve => { enteredBody = resolve; });
    const fetchMock = t.mock.method(globalThis, "fetch", async () => ({ ok, status: ok ? 200 : 503, json() { enteredBody(); return new Promise(() => {}); } }));
    const pending = request({ prompt: { ...prompt, responseFormat: "json_object" } });
    const rejected = assert.rejects(pending, /150秒内未完成/);
    await bodyStarted;
    t.mock.timers.tick(150000);
    await rejected;
    fetchMock.mock.restore();
    t.mock.timers.reset();
  }
});

test("SSE终行没有换行也保留正文与结束信息", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response('data: {"choices":[{"delta":{"content":"2023 年需复核。"},"finish_reason":"stop"}],"usage":{"total_tokens":7}}'));
  const deltas = [];
  const result = await request({ onDelta: text => deltas.push(text) });
  assert.equal(result.text, "2023 年需复核。");
  assert.equal(result.finishReason, "stop");
  assert.equal(result.usage.total_tokens, 7);
  assert.equal(deltas.at(-1), result.text);
});

test("SSE收到完成标记即返回，不等待服务端关闭连接", async t => {
  let reads = 0;
  let cancelled = false;
  const encoder = new TextEncoder();
  t.mock.method(globalThis, "fetch", async () => ({ ok: true, body: { getReader() { return {
    async read() { reads += 1; assert.equal(reads, 1, "完成后不能继续等下一行"); return { done: false, value: encoder.encode('data: {"choices":[{"delta":{"content":"成立条件：先核对经历。"},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n') }; },
    async cancel() { cancelled = true; }, releaseLock() {},
  }; } } }));
  const result = await request({ onDelta() {} });
  assert.equal(result.text, "成立条件：先核对经历。");
  assert.equal(reads, 1);
  assert.equal(cancelled, true);
});

test("流式挂起时空闲保护可以中断不响应取消信号的读取", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let enteredRead;
  const started = new Promise(resolve => { enteredRead = resolve; });
  t.mock.method(globalThis, "fetch", async () => ({ ok: true, body: { getReader() { return {
    read() { enteredRead(); return new Promise(() => {}); }, async cancel() {}, releaseLock() {},
  }; } } }));
  const rejected = assert.rejects(request({ onDelta() {} }), /超时/);
  await started;
  t.mock.timers.tick(60000);
  await rejected;
});

test("未知正文对象不再变成 [object Object]，标准文本分块正常接收", async t => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => completion({ internal: "不得直接显示" }));
  await assert.rejects(request(), error => /正文格式不受支持/.test(error.message) && !/object Object|internal/.test(error.message));
  fetchMock.mock.mockImplementation(async () => completion([{ type: "text", text: "断法依据：" }, { type: "text", text: "day藏干需复核。" }]));
  assert.equal((await request()).text, "断法依据：day藏干需复核。");
});

test("非JSON成功响应报明确失败，不把HTML或内部错误当正文", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response("<html><body>Bad gateway</body></html>"));
  await assert.rejects(request(), error => /未返回有效/.test(error.message) && !/html|gateway/.test(error.message));
});

test("HTTP错误保留状态和可读原因，遮住HTML、堆栈和其他密钥", async t => {
  let status = 502;
  let message = "<html>Bad gateway synthetic-test-key</html>";
  const fetchMock = t.mock.method(globalThis, "fetch", async () => new Response(JSON.stringify({ error: { message } }), { status }));
  await assert.rejects(request(), error => error.status === 502 && /服务暂时不可用/.test(error.message) && !/html|gateway|synthetic-test-key/.test(error.message));
  status = 401; message = "Error: invalid authentication";
  await assert.rejects(request(), /401.*密钥无效/);
  status = 402; message = "余额不足，synthetic-test-key 与 sk-syntheticothersecret123 已失效。";
  await assert.rejects(request(), error => /402.*余额不足/.test(error.message) && !/synthetic-test-key|syntheticothersecret/.test(error.message));
  fetchMock.mock.mockImplementation(async () => new Response("<html>服务维护</html>", { status: 503 }));
  await assert.rejects(request(), /503.*服务暂时不可用/);
});

test("流式正文结构或接口错误明确失败，不将已输出片段假装生成成功", async t => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => new Response('data: {"choices":[{"delta":{"content":"部分正文。"}}]}\n\ndata: {"error":{"status":429,"message":"额度不足 synthetic-test-key"}}\n\n'));
  await assert.rejects(request({ onDelta() {} }), error => /429/.test(error.message) && !/synthetic-test-key/.test(error.message));
  fetchMock.mock.mockImplementation(async () => new Response('data: {"choices":[{"delta":{"content":{"debug":"内部内容"}}}]}\n\n'));
  await assert.rejects(request({ onDelta() {} }), error => /正文格式不受支持/.test(error.message) && !/debug|object Object/.test(error.message));
});

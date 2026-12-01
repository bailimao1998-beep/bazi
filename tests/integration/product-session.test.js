import test from "node:test";
import assert from "node:assert/strict";
import { createProductSession } from "../../js/app/product/productSession.js";
import { createPrivateStorage } from "../../js/services/product/privateStorage.js";

const input = { birthDate: "1998-09-11", birthTime: "00:30", gender: "male", trueSolarTime: false, targetYear: 2026, selectedMonth: 5 };

test("产品开档恢复对应报告和最近问答，切年不串用其他年份报告", () => {
  const history = { reports: [
    { scope: "natal", context: "natal", text: "原局报告" },
    { scope: "year", context: "year:2026:5", text: "2026报告" },
    { scope: "year", context: "year:2035:5", text: "2035报告" },
  ], messages: Array.from({ length: 12 }, (_, i) => ({ question: `问题${i}`, answer: `回答${i}` })) };
  const session = createProductSession({ input, history });
  assert.equal(session.store.natalAiState.text, "原局报告");
  assert.equal(session.store.yearAiState.text, "2026报告");
  assert.equal(session.store.chatState.messages.length, 8);
  assert.equal(session.store.chatState.messages[0].question, "问题4");
  assert.equal(session.store.currentInput.preInterpretNatalAi, false);
  const originalChart = session.store.state.chart;
  session.selectYear(2035, undefined, history.reports);
  assert.equal(session.store.state.chart, originalChart);
  assert.equal(session.store.natalAiState.text, "原局报告");
  assert.equal(session.store.yearAiState.text, "2035报告");
  session.selectYear(2036, undefined, history.reports);
  assert.equal(session.store.yearAiState.text, "");
});

test("生成期间锁住岁运切换和其他生成动作，防止旧盘答案写入新上下文", async () => {
  const session = createProductSession({ input });
  session.store.natalAiState.loading = true;
  assert.throws(() => session.selectYear(2035), /等待/);
  assert.equal(session.store.currentInput.targetYear, 2026);
  await assert.rejects(session.generate("year"), /正在生成/);
  await assert.rejects(session.ask("哪年结婚"), /正在生成/);
  assert.throws(() => session.clearChat(), /等待/);
});

test("产品独立问答继续按完整时间复核，婚史不假定尚未结婚", async t => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("本地复核不能请求外部 AI"); });
  const session = createProductSession({ input });
  const result = await session.ask("这个人一生什么时候结婚？");
  assert.equal(result.error, "");
  assert.match(result.messages.at(-1).answer, /既往婚史复核[\s\S]*未来婚恋窗口/);
  assert.match(result.messages.at(-1).answer, /从 2014 年逐年复核/);
});

test("私有存储优先系统加密桥，坏数据报错且写失败可见", () => {
  let error = null;
  const bridge = {
    readPrivateValue() { return undefined; }, getPrivateStorageError() { return error; },
    writePrivateValue() { return false; }, removePrivateValue() { return false; },
  };
  const storage = createPrivateStorage({ bridge, fallback: { getItem() { throw new Error("不应退回明文库"); } } });
  assert.equal(storage.encrypted, true);
  assert.equal(storage.getItem("product.archive.v1"), null);
  error = "DECRYPT_FAILED";
  assert.throws(() => storage.getItem("product.archive.v1"), /解密/);
  assert.throws(() => storage.setItem("product.archive.v1", "{}"), /保存失败/);
  assert.throws(() => storage.removeItem("product.archive.v1"), /删除/);
  assert.throws(() => storage.getItem("arbitrary-key"), /不能写入/);
});

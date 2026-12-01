import test from "node:test";
import assert from "node:assert/strict";
import { createProductSession } from "../../js/app/product/productSession.js";
import { parseProductYearReportContext } from "../../js/shared/productReportContext.js";
import { humanReportContext, renderReportList } from "../../js/ui/product/productReportViews.js";

const input = { name: "合成会话保留验收", birthDate: "1998-09-11", birthTime: "00:30", gender: "male", trueSolarTime: false, targetYear: 2026, selectedMonth: 11 };
const report = text => ({ loading: false, text, structured: { title: text }, warnings: ["仅为合成验证内容"], status: "complete", incomplete: false, error: "" });

test("未落盘的原局报告在同一会话切年后保留正文、结构与警告", () => {
  const session = createProductSession({ input });
  const unsaved = report("尚未保存的原局报告");
  session.store.natalAiState = unsaved;
  session.selectYear(2035, 11);
  assert.equal(session.context("natal"), "natal");
  assert.deepEqual(session.store.natalAiState, unsaved);
});

test("同一大运内切年保留本次尚未落盘的大运报告", () => {
  const session = createProductSession({ input });
  const context = session.context("luck");
  const unsaved = report("尚未保存的本运报告");
  session.store.luckAiState = unsaved;
  session.selectYear(2025, 11);
  assert.equal(session.context("luck"), context);
  assert.deepEqual(session.store.luckAiState, unsaved);
});

test("流年报告按年份保留在会话中，切走再切回不会丢失或串年", () => {
  const session = createProductSession({ input });
  const first = report("2026年未落盘正文");
  session.store.yearAiState = first;
  session.selectYear(2035, 11);
  assert.equal(session.context("year"), "year:2035:11");
  assert.notEqual(session.store.yearAiState.text, first.text);
  const second = report("2035年未落盘正文");
  session.store.yearAiState = second;
  session.selectYear(2026, 11);
  assert.deepEqual(session.store.yearAiState, first);
  session.selectYear(2035, 11);
  assert.deepEqual(session.store.yearAiState, second);
});

test("同一流年的交运前后分别恢复报告，旧版仅凭年份的报告可从历史打开", () => {
  const before = { id: "before", scope: "year", context: "year:2029:10", text: "交运前已保存" };
  const legacy = { id: "legacy", scope: "year", context: "year:2029", text: "旧版流年报告" };
  const history = { reports: [before, legacy] };
  const session = createProductSession({
    input: { birthDate: "1971-10-03", birthTime: "00:40", gender: "male", trueSolarTime: false, targetYear: 2029, selectedMonth: 10 },
    history,
  });
  assert.equal(session.store.yearAiState.text, before.text);
  assert.equal(session.store.state.yearImageReport.yearItem.currentLuckItem.ganZhi, "壬辰");
  session.selectYear(2029, 11, history.reports);
  assert.equal(session.context("year"), "year:2029:11");
  assert.equal(session.store.state.yearImageReport.yearItem.currentLuckItem.ganZhi, "辛卯");
  assert.equal(session.store.yearAiState.text, "");
  const after = report("交运后未落盘");
  session.store.yearAiState = after;
  const stored = parseProductYearReportContext(before.context);
  assert.deepEqual(stored, { year: 2029, month: 10 });
  session.selectYear(stored.year, stored.month, history.reports);
  assert.equal(session.store.yearAiState.text, before.text);
  session.selectYear(2029, 11, history.reports);
  assert.deepEqual(session.store.yearAiState, after);
  assert.deepEqual(parseProductYearReportContext(legacy.context), { year: 2029, month: undefined });
  assert.equal(humanReportContext(legacy.context, "year"), "2029 年流年报告");
  assert.equal(humanReportContext(before.context, "year"), "2029 年流年报告 · 11 月定位");
  assert.equal(humanReportContext("year:2029:12", "year"), "2029 年流年报告 · 2030 年 1 月定位");
  const list = renderReportList([{ id: "chart", title: "合成验收盘" }], { get: () => history });
  assert.match(list, /data-id="legacy"/);
});

test("不同大运的未保存报告分别保留，返回原运恢复对应正文", () => {
  const session = createProductSession({ input });
  const firstContext = session.context("luck");
  const first = report("原大运未落盘正文");
  session.store.luckAiState = first;
  session.selectYear(2035, 11);
  assert.notEqual(session.context("luck"), firstContext);
  const second = report("下一大运未落盘正文");
  session.store.luckAiState = second;
  session.selectYear(2026, 11);
  assert.equal(session.context("luck"), firstContext);
  assert.deepEqual(session.store.luckAiState, first);
  session.selectYear(2035, 11);
  assert.deepEqual(session.store.luckAiState, second);
});

test("相同范围内的新会话正文不被较早的落盘报告覆盖", () => {
  const old = { id: "old-report", scope: "natal", context: "natal", text: "较早已保存正文", structured: { title: "较早已保存正文" }, warnings: [] };
  const session = createProductSession({ input, history: { reports: [old] } });
  assert.equal(session.store.natalAiState.text, old.text);
  const latest = report("新生成但尚未落盘的正文");
  session.store.natalAiState = latest;
  session.selectYear(2035, 11, [old]);
  assert.deepEqual(session.store.natalAiState, latest);
});

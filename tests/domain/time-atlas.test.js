/*
 * 时间图谱测试：年份↔干支必须精确；聊天载荷必须携带图谱与时间铁律。
 */
import test from "node:test";
import assert from "node:assert/strict";

import { yearGanZhiOf, buildTimeAtlas } from "../../js/domain/transit/buildTimeAtlas.js";
import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";
import { buildChatPrompt } from "../../js/services/ai/chat/buildChatPrompt.js";

test("年份干支对照精确（甲子锚点与常用年份）", () => {
  assert.equal(yearGanZhiOf(1984), "甲子");
  assert.equal(yearGanZhiOf(2024), "甲辰");
  assert.equal(yearGanZhiOf(2026), "丙午");
  assert.equal(yearGanZhiOf(2030), "庚戌");
  assert.equal(yearGanZhiOf(2033), "癸丑");
  assert.equal(yearGanZhiOf(2044), "甲子");
});

test("时间图谱：年份表带大运归属，大运表带起止", () => {
  const chart = calculateBazi({
    birthDate: "1998-08-09",
    birthTime: "10:30",
    gender: "male",
    location: { province: "山东省", city: "济南市" },
  });
  const atlas = buildTimeAtlas({ chart, fromYear: 2026 });
  assert.equal(atlas.years[0].year, 2025);
  assert.equal(atlas.years.length, 16);
  const y2030 = atlas.years.find((item) => item.year === 2030);
  assert.equal(y2030.ganZhi, "庚戌");
  assert.ok(y2030.luck, "2030应标注所属大运");
  assert.ok(atlas.luckCycles.length > 0);
  assert.ok(atlas.luckCycles.every((c) => Number.isFinite(c.startYear) && Number.isFinite(c.endYear)));
  assert.match(atlas.note, /立春/);
});

test("聊天载荷携带timeAtlas，系统提示词含时间铁律", () => {
  const chart = calculateBazi({
    birthDate: "1998-08-09",
    birthTime: "10:30",
    gender: "male",
    location: { province: "山东省", city: "济南市" },
  });
  const report = buildNatalImageReport({ chart, baseBaziViewModel: buildBaseBaziViewModel(chart) });
  const prompt = buildChatPrompt({
    question: "我2030年运势怎么样",
    contextPlan: { isBaziQuestion: true, timeScope: "singleYear", answerDepth: "standard", domainKeys: ["career"], limits: {} },
    natalImageReport: report,
    chart,
    currentInput: { targetYear: 2026 },
  });
  const payload = JSON.parse(prompt.user);
  assert.ok(payload.timeAtlas, "载荷缺少timeAtlas");
  assert.ok(payload.timeAtlas.years.some((item) => item.year === 2030 && item.ganZhi === "庚戌"));
  assert.match(prompt.system, /时间铁律/);
  assert.match(prompt.system, /禁止心算|严禁心算/);
});

test("月表：五虎遁+节气边界+十神精确", async () => {
  const { buildMonthTable } = await import("../../js/domain/transit/buildTimeAtlas.js");
  const table = buildMonthTable(2026, "戊");
  assert.equal(table.length, 12);
  assert.equal(table[0].ganZhi, "庚寅");           // 丙辛之年正月起庚寅
  assert.match(table[0].dateRange, /02\/04/);      // 立春分界
  assert.equal(table[0].stemTenGod, "食神");        // 戊见庚
  assert.equal(table[4].ganZhi, "甲午");
});

test("感情月级应期：候选月带引动原因与公历区间", async () => {
  const { calculateBazi } = await import("../../js/domain/bazi/calculateBazi.js");
  const { buildBaseBaziViewModel } = await import("../../js/domain/bazi/buildBaseBaziViewModel.js");
  const { buildNatalImageReport } = await import("../../js/domain/natal/reports/buildNatalImageReport.js");
  const { buildSpouseEvidence } = await import("../../js/domain/natal/spouse/buildSpouseEvidence.js");
  const chart = calculateBazi({ birthDate: "1998-08-09", birthTime: "10:30", gender: "male", location: { province: "山东省", city: "济南市" } });
  const report = buildNatalImageReport({ chart, baseBaziViewModel: buildBaseBaziViewModel(chart) });
  const ev = buildSpouseEvidence({ chart, natalImageReport: report, fromYear: 2026, horizon: 12 });
  assert.ok(ev.monthlyCandidates.length >= 1);
  const first = ev.monthlyCandidates[0];
  assert.ok(first.months.length > 0, "候选年应有月级命中");
  for (const m of first.months) {
    assert.ok(m.ganZhi && m.dateRange && m.reasons.length, "月级候选字段完整");
  }
});

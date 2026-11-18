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

test("窗口外请求年份必须入年表并带虚岁列", async () => {
  const { calculateBazi } = await import("../../js/domain/bazi/calculateBazi.js");
  const { buildTimeAtlas } = await import("../../js/domain/transit/buildTimeAtlas.js");
  const chart = calculateBazi({ birthDate: "1998-08-09", birthTime: "10:30", gender: "male", location: { province: "山东省", city: "济南市" } });
  const atlas = buildTimeAtlas({ chart, fromYear: 2026, extraYears: [2010, 2055], birthYear: 1998 });
  const y2010 = atlas.years.find((item) => item.year === 2010);
  const y2055 = atlas.years.find((item) => item.year === 2055);
  assert.ok(y2010, "过去请求年份必须入表");
  assert.equal(y2010.ganZhi, "庚寅");
  assert.equal(y2010.age, 13);
  assert.ok(y2010.luck, "过去年份也要有大运归属");
  assert.ok(y2055, "远期请求年份必须入表");
  assert.equal(y2055.age, 58);
});

test("岁数问题解析为年份（虚岁默认，裸岁给双候选）", async () => {
  const { buildYearSearchPlan } = await import("../../js/app/yearQuestionUtils.js");
  const plan = buildYearSearchPlan({ question: "我28岁那年发生了什么", baseYear: 2026, birthYear: 1998 });
  assert.equal(plan.mode, "explicit");
  assert.ok(plan.years.includes(2025), "虚岁28=2025");
  assert.ok(plan.years.includes(2026), "裸岁附带周岁候选2026");
  const plan2 = buildYearSearchPlan({ question: "30周岁运势", baseYear: 2026, birthYear: 1998 });
  assert.deepEqual(plan2.years, [2028]);
});

test("月表容量8且请求年份优先不被截断", async () => {
  const { calculateBazi } = await import("../../js/domain/bazi/calculateBazi.js");
  const { buildTimeAtlas } = await import("../../js/domain/transit/buildTimeAtlas.js");
  const chart = calculateBazi({ birthDate: "1998-08-09", birthTime: "10:30", gender: "male", location: { province: "山东省", city: "济南市" } });
  const atlas = buildTimeAtlas({ chart, fromYear: 2026, monthYears: [2010, 2014, 2018, 2022, 2030, 2034] });
  for (const year of [2010, 2014, 2018, 2022, 2030, 2034]) {
    assert.ok(atlas.months[year], `请求年份${year}的月表不得被截断`);
  }
  assert.ok(Object.keys(atlas.months).length <= 8);
});

test("感情应期候选保留人物线、夫妻宫、互动线与大运证据并分级", async () => {
  const { calculateBazi } = await import("../../js/domain/bazi/calculateBazi.js");
  const { buildBaseBaziViewModel } = await import("../../js/domain/bazi/buildBaseBaziViewModel.js");
  const { buildNatalImageReport } = await import("../../js/domain/natal/reports/buildNatalImageReport.js");
  const { buildSpouseEvidence } = await import("../../js/domain/natal/spouse/buildSpouseEvidence.js");
  const chart = calculateBazi({ birthDate: "1998-08-09", birthTime: "10:30", gender: "female", location: { province: "山东省", city: "济南市" } });
  const report = buildNatalImageReport({ chart, baseBaziViewModel: buildBaseBaziViewModel(chart) });
  const ev = buildSpouseEvidence({ chart, natalImageReport: report, fromYear: 2020, horizon: 16 });
  assert.ok(ev.timingCandidates.length > 0);
  for (const candidate of ev.timingCandidates) {
    assert.ok(candidate.grade, `候选年${candidate.year}必须有分级`);
    assert.ok(candidate.chainLevel, `候选年${candidate.year}必须有星宫链级别`);
    assert.ok(candidate.evidenceMatrix?.person, `候选年${candidate.year}必须保留人物线证据`);
    assert.ok(candidate.evidenceMatrix?.palace, `候选年${candidate.year}必须保留夫妻宫证据`);
    assert.ok(candidate.evidenceMatrix?.interaction, `候选年${candidate.year}必须保留互动线证据`);
  }
  const hitTypes = ev.timingCandidates.flatMap((c) => c.hits).join("|");
  assert.ok(/夫妻宫|配偶人物线|关系互动线/.test(hitTypes), "候选维度须包含人物线、互动线或夫妻宫作用");
  assert.ok(ev.relationshipAxes?.personSignals?.length, "人物线必须定位");
  assert.ok(ev.relationshipAxes?.interactionSignals?.length, "互动线必须定位");
  assert.ok(ev.method.some((line) => line.includes("人物星、夫妻宫、互动线")), "method须解释四层证据口径");
});

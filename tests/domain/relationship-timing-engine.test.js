import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalFeatureVector } from "../../js/domain/natal/natalFeatureVector.js";
import { buildTimingFactMatrix } from "../../js/domain/timing/buildTimingWindows.js";
import { buildRelationshipYearAnalysis } from "../../js/domain/timing/relationshipTimingEngine.js";

function referenceContext() {
  const chart = calculateBazi({
    birthDate: "1998-09-11",
    birthTime: "00:30",
    gender: "male",
    location: { province: "广东省", city: "广州市" },
  });
  const vector = buildNatalFeatureVector({
    chart,
    baseBaziViewModel: buildBaseBaziViewModel(chart),
  });
  const facts = buildTimingFactMatrix({
    pillars: vector.pillars,
    dayStem: vector.dayMaster.stem,
    birthYear: 1998,
    fromYear: 2017,
    toYear: 2026,
    luckCycles: [
      { stem: "壬", branch: "戌", label: "壬戌大运", startYear: 2009, endYear: 2018 },
      { stem: "癸", branch: "亥", label: "癸亥大运", startYear: 2019, endYear: 2028 },
    ],
  });
  const analyses = Object.fromEntries(facts.map((fact) => [
    fact.year,
    buildRelationshipYearAnalysis({
      fact,
      pillars: vector.pillars,
      dayStem: vector.dayMaster.stem,
      relationshipRoleProfile: vector.relationshipRoleProfile,
    }),
  ]));
  return { vector, analyses };
}

function edgeTypes(analysis, sourceValue, target) {
  return analysis.actionGraph.edges
    .filter((edge) => edge.sourceValue === sourceValue && edge.target === target)
    .map((edge) => edge.type);
}

test("2017—2026逐年保留具体作用目标，不把同支误报成整柱伏吟", () => {
  const { analyses } = referenceContext();

  assert.ok(edgeTypes(analyses[2017], "酉", "natal.day.branch").includes("same_branch"));
  assert.ok(edgeTypes(analyses[2017], "酉", "natal.day.branch").includes("branch_self_punish"));
  assert.ok(edgeTypes(analyses[2017], "酉", "natal.hour.branch").includes("branch_break"));
  assert.equal(analyses[2017].actionGraph.edges.some((edge) => edge.type === "pillar_repetition"), false);

  assert.ok(edgeTypes(analyses[2018], "戌", "natal.month.branch").includes("branch_harm"));
  assert.ok(edgeTypes(analyses[2018], "戌", "natal.day.branch").includes("branch_harm"));
  assert.equal(edgeTypes(analyses[2018], "戌", "natal.year.branch").includes("half_harmony"), false);

  assert.ok(edgeTypes(analyses[2019], "亥", "natal.year.branch").includes("branch_combine"));
  assert.ok(edgeTypes(analyses[2019], "亥", "natal.year.branch").includes("branch_break"));

  assert.ok(edgeTypes(analyses[2020], "子", "natal.day.branch").includes("branch_break"));
  assert.ok(edgeTypes(analyses[2020], "子", "natal.hour.branch").includes("same_branch"));

  assert.ok(edgeTypes(analyses[2021], "丑", "natal.day.branch").includes("half_harmony"));
  assert.ok(edgeTypes(analyses[2021], "丑", "natal.hour.branch").includes("branch_combine"));

  assert.ok(edgeTypes(analyses[2022], "寅", "natal.year.branch").includes("same_branch"));

  assert.ok(edgeTypes(analyses[2023], "卯", "natal.day.branch").includes("branch_clash"));
  assert.ok(edgeTypes(analyses[2023], "卯", "natal.hour.branch").includes("branch_punish"));

  assert.ok(edgeTypes(analyses[2024], "辰", "natal.day.branch").includes("branch_combine"));
  assert.ok(edgeTypes(analyses[2024], "辰", "natal.hour.branch").includes("half_harmony"));

  assert.ok(edgeTypes(analyses[2025], "巳", "natal.year.branch").includes("branch_harm"));
  assert.ok(edgeTypes(analyses[2025], "巳", "natal.year.branch").includes("branch_punish"));
  assert.ok(edgeTypes(analyses[2025], "巳", "natal.day.branch").includes("half_harmony"));

  assert.ok(edgeTypes(analyses[2026], "午", "natal.hour.branch").includes("branch_clash"));
  assert.ok(edgeTypes(analyses[2026], "丙", "natal.day.stem").includes("stem_combine"));
});

test("食神主线接受伤官同类到位，不把输出年漏成只有大运背景", () => {
  const { analyses } = referenceContext();
  const analysis = analyses[2019];

  assert.equal(analysis.summary.hasAnnualStarActivation, true);
  assert.notEqual(analysis.summary.chainLevel, "luck_background");
});

test("感情做功主线独立跑星、宫、运，不把外层财星混入主线", () => {
  const { analyses } = referenceContext();
  const track = (year) => analyses[year].methodTracks[0];

  assert.equal(track(2020).candidateBranch, "子");
  assert.equal(track(2020).chainLevel, "complete");
  assert.equal(track(2022).annualStarActivated, true, "伤官与食神同属输出主线，不能漏掉同类到位");
  assert.equal(track(2023).chainLevel, "complete");
  assert.equal(track(2025).annualStarActivated, true, "巳与子暗合/遥合也须保留");
  assert.equal(track(2026).annualStarActivated, true);
  assert.equal(analyses[2026].summary.mixed, true);
});

test("主线来源、成立条件和反证随年度证据一并输出", () => {
  const { analyses } = referenceContext();
  const analysis = analyses[2024];

  assert.equal(analysis.summary.methodDivergence, false);
  assert.deepEqual(analysis.methodTracks.map((track) => track.methodId), ["working_line"]);
  assert.ok(analysis.methodTracks.every((track) => track.sourceRuleIds.length > 0));
  assert.ok(analysis.conditions.some((line) => line.includes("星与宫同年接通")));
  assert.ok(analysis.counterEvidence.some((line) => line.includes("具体对象")));
  assert.ok(analysis.relevantEdges.every((edge) => edge.target && edge.type));
});

test("其他命盘可识别三合、三会、拱合与暗合，不只覆盖基准盘出现过的关系", () => {
  const baseFact = {
    year: 2024,
    ganZhi: "甲辰",
    stem: "甲",
    branch: "辰",
    stemGod: "比肩",
    branchGod: "偏财",
    luckSegments: [{
      cycle: { stem: "庚", branch: "申", label: "庚申大运" },
      stemGod: "七杀",
      branchGod: "七杀",
      months: 12,
    }],
  };
  const profile = {
    spousePalace: { branch: "子" },
    workingLine: { status: "unresolved", candidate: null },
  };
  const harmony = buildRelationshipYearAnalysis({
    fact: baseFact,
    dayStem: "甲",
    pillars: {
      year: { stem: "庚", branch: "申", hiddenStems: [] },
      month: { stem: "丁", branch: "卯", hiddenStems: [] },
      day: { stem: "甲", branch: "子", hiddenStems: [] },
      hour: { stem: "乙", branch: "未", hiddenStems: [] },
    },
    relationshipRoleProfile: profile,
  });
  assert.ok(harmony.actionGraph.edges.some((edge) =>
    edge.type === "three_harmony" && edge.formationGroup === "申子辰" && edge.target === "natal.day.branch",
  ));
  assert.equal(harmony.actionGraph.edges.some((edge) =>
    edge.type === "half_harmony" && edge.formationGroup === "申子辰",
  ), false, "三合条件齐时不重复报半合");

  const meeting = buildRelationshipYearAnalysis({
    fact: { ...baseFact, luckSegments: [] },
    dayStem: "甲",
    pillars: {
      year: { stem: "庚", branch: "寅", hiddenStems: [] },
      month: { stem: "丁", branch: "子", hiddenStems: [] },
      day: { stem: "甲", branch: "卯", hiddenStems: [] },
      hour: { stem: "乙", branch: "未", hiddenStems: [] },
    },
    relationshipRoleProfile: { ...profile, spousePalace: { branch: "卯" } },
  });
  assert.ok(meeting.actionGraph.edges.some((edge) =>
    edge.type === "three_meeting" && edge.formationGroup === "寅卯辰" && edge.target === "natal.day.branch",
  ));

  const arch = buildRelationshipYearAnalysis({
    fact: { ...baseFact, branch: "申", ganZhi: "甲申", luckSegments: [] },
    dayStem: "甲",
    pillars: {
      year: { stem: "乙", branch: "辰", hiddenStems: [] },
      month: { stem: "丙", branch: "寅", hiddenStems: [] },
      day: { stem: "甲", branch: "辰", hiddenStems: [] },
      hour: { stem: "丁", branch: "酉", hiddenStems: [] },
    },
    relationshipRoleProfile: { ...profile, spousePalace: { branch: "辰" } },
  });
  assert.ok(arch.actionGraph.edges.some((edge) => edge.type === "arch_harmony" && edge.formationGroup === "申子辰"));

  const hidden = buildRelationshipYearAnalysis({
    fact: { ...baseFact, branch: "巳", ganZhi: "甲巳", luckSegments: [] },
    dayStem: "甲",
    pillars: {
      year: { stem: "乙", branch: "辰", hiddenStems: [] },
      month: { stem: "丙", branch: "卯", hiddenStems: [] },
      day: { stem: "甲", branch: "子", hiddenStems: [] },
      hour: { stem: "丁", branch: "酉", hiddenStems: [] },
    },
    relationshipRoleProfile: profile,
  });
  assert.ok(edgeTypes(hidden, "巳", "natal.day.branch").includes("hidden_combine"));
});

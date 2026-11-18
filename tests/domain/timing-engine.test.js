import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";
import {
  buildTimingFactMatrix,
  buildTimingWindows,
} from "../../js/domain/timing/buildTimingWindows.js";

function fixture() {
  const chart = calculateBazi({
    name: "应期引擎基准盘", birthDate: "1998-09-11", birthTime: "00:30",
    birthProvince: "河北省", birthplace: "石家庄", gender: "male",
    calendarType: "solar", trueSolarTime: true,
  });
  const natal = buildNatalImageReport({ chart, viewModel: buildBaseBaziViewModel(chart) });
  return { chart, natal, fv: natal.featureVector };
}

test("统一事实矩阵在交运年同时保留前后两步大运", () => {
  const { chart, fv } = fixture();
  const matrix = buildTimingFactMatrix({
    pillars: fv.pillars, dayStem: fv.dayMaster.stem, birthYear: 1998,
    luckCycles: chart.luckCycles.cycles, fromYear: 2027, toYear: 2027,
  });
  assert.equal(matrix.length, 1);
  assert.equal(matrix[0].isLuckTransitionYear, true);
  assert.equal(matrix[0].luckSegments.length, 2);
});

test("事业与财务窗口共享证据引擎，并保留现实条件与反证", () => {
  const { chart, fv } = fixture();
  const result = buildTimingWindows({
    pillars: fv.pillars, dayStem: fv.dayMaster.stem, gender: "male", birthYear: 1998,
    luckCycles: chart.luckCycles.cycles, domains: ["career", "wealth"], currentYear: 2026, horizon: 20,
  });
  for (const domain of ["career", "wealth"]) {
    assert.ok(result?.[domain]?.length, `${domain} 应有可复核窗口`);
    const first = result[domain][0];
    assert.ok(first.conditions.length);
    assert.ok(first.counterEvidence.length);
    assert.ok(first.missingRealityFacts.length);
    assert.equal(new Set(first.evidence.map((item) => item.group)).size, first.evidence.length);
  }
  assert.ok(
    result.career.some((entry) => entry.matchedRules.some((rule) => rule.id === "career_officer_pressure_001" || rule.id === "career_output_delivery_001")),
    "data/rules 中的事业条件规则应参与年度窗口",
  );
});

test("现实状态齐备后，窗口不再标注现实条件待核", () => {
  const { chart, fv } = fixture();
  const result = buildTimingWindows({
    pillars: fv.pillars, dayStem: fv.dayMaster.stem, gender: "male", birthYear: 1998,
    luckCycles: chart.luckCycles.cycles, domains: ["career"], currentYear: 2026,
    realityContext: { careerStatus: "employed" },
  });
  assert.ok(result?.career?.length);
  assert.ok(result.career.every((entry) => !entry.tier.includes("现实条件待核")));
});

test("年度窗口会携带运行时命中的盲派规则及其条件", () => {
  const { chart, fv } = fixture();
  const result = buildTimingWindows({
    pillars: fv.pillars, dayStem: fv.dayMaster.stem, gender: "male", birthYear: 1998,
    luckCycles: chart.luckCycles.cycles, domains: ["marriage"], currentYear: 2026,
  });
  const entry = result?.marriage?.find((item) => item.matchedRules.length > 0);
  assert.ok(entry, "婚恋窗口应带有实际运行的盲派规则");
  assert.ok(entry.matchedRules.every((rule) => rule.matchedBy.length > 0));
  assert.ok(entry.matchedRules.some((rule) => rule.sourceRefs.length > 0));
  assert.ok(entry.conditions.length > 1, "窗口应合并事件条件与规则条件");
  assert.ok(
    result.marriage.some((item) => item.matchedRules.some((rule) => rule.id === "relationship_day_branch_trigger_001")),
    "data/rules 中的关系宫位规则应参与年度窗口",
  );
});

test("结构化规则评分与通用岁运规则审计分层保留", () => {
  const { chart, fv } = fixture();
  const result = buildTimingWindows({
    pillars: fv.pillars, dayStem: fv.dayMaster.stem, gender: "male", birthYear: 1998,
    luckCycles: chart.luckCycles.cycles, domains: ["career"], currentYear: 2026, horizon: 30,
  });
  const entries = result?.career ?? [];
  assert.ok(entries.length);
  assert.ok(entries.some((entry) => entry.ruleAudit.scored.includes("career_officer_pressure_001") || entry.ruleAudit.scored.includes("career_output_delivery_001")));
  assert.ok(entries.some((entry) => entry.ruleAudit.system.some((id) => id === "ten-god-officer" || id === "branch-punishment" || id === "relation-high-clash")));
  assert.ok(entries.every((entry) => entry.primaryEvidence.length + entry.supportingEvidence.length === entry.evidence.length));
  assert.ok(entries.every((entry) => entry.matchedRules.every((rule) => rule.sourceRefs.length > 0)));
});

test("盲派年度规则不以软特征单独入选，组合十神必须齐全", () => {
  const { chart, fv } = fixture();
  const result = buildTimingWindows({
    pillars: fv.pillars, dayStem: fv.dayMaster.stem, gender: "male", birthYear: 1998,
    luckCycles: chart.luckCycles.cycles, domains: ["marriage", "career"], currentYear: 2026, horizon: 30,
  });
  const blindRules = Object.values(result ?? {}).flat().flatMap((entry) => entry.matchedRules).filter((rule) => rule.triggerAudit);
  assert.ok(blindRules.length, "应保留真实硬触发的盲派规则");
  assert.ok(blindRules.every((rule) => rule.triggerAudit.hardTriggerHits > 0));
  assert.ok(blindRules.every((rule) => rule.triggerAudit.allRequiredTenGodGroupsHit));
});

test("星透临禄、原局同支与大运同星会作为独立应期机制保留", () => {
  const result = buildTimingWindows({
    pillars: {
      year: { stem: "壬", branch: "寅", hiddenStems: [] },
      month: { stem: "辛", branch: "酉", hiddenStems: [] },
      day: { stem: "辛", branch: "酉", hiddenStems: [] },
      hour: { stem: "丁", branch: "巳", hiddenStems: [] },
    },
    dayStem: "辛", gender: "male", birthYear: 1998,
    luckCycles: [{ stem: "甲", branch: "子", label: "甲子大运", startYear: 2030, endYear: 2039 }],
    domains: ["marriage"], currentYear: 2040, horizon: 1,
  });
  const entry = result?.marriage?.find((item) => item.year === 2034);
  assert.ok(entry);
  const mechanisms = entry.mechanisms.join("；");
  assert.match(mechanisms, /星透根实/);
  assert.match(mechanisms, /与原局年支同支重复/);
  assert.doesNotMatch(mechanisms, /整柱伏吟/, "只有地支相同不得写成整柱伏吟");
  assert.match(mechanisms, /岁运同类承接/);
});

test("已婚与离异状态不再按初婚窗口命名", () => {
  const { chart, fv } = fixture();
  const shared = {
    pillars: fv.pillars, dayStem: fv.dayMaster.stem, gender: "male", birthYear: 1998,
    luckCycles: chart.luckCycles.cycles, domains: ["marriage"], currentYear: 2026,
  };
  const married = buildTimingWindows({ ...shared, realityContext: { relationshipStatus: "married" } });
  const divorced = buildTimingWindows({ ...shared, realityContext: { relationshipStatus: "divorced" } });
  assert.ok(married?.marriage?.every((entry) => entry.eventTitle === "既有婚姻的阶段复核"));
  assert.ok(divorced?.marriage?.every((entry) => entry.eventTitle === "再婚或关系重建"));
});

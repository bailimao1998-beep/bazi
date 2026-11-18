import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalFeatureVector } from "../../js/domain/natal/natalFeatureVector.js";
import { buildTimingWindows } from "../../js/domain/timing/buildTimingWindows.js";
import { buildDomainAxisYearAnalysis } from "../../js/domain/timing/domainAxisTimingEngine.js";

function referenceFixture() {
  const chart = calculateBazi({
    birthDate: "1998-09-11",
    birthTime: "00:30",
    gender: "male",
    location: { province: "广东省", city: "广州市" },
  });
  const featureVector = buildNatalFeatureVector({
    chart,
    baseBaziViewModel: buildBaseBaziViewModel(chart),
  });
  return { chart, featureVector };
}

test("领域做功轴为六个领域保留主节点、宫位与复核边界", () => {
  const { featureVector } = referenceFixture();
  const axes = featureVector.domainWorkingAxes.axes;

  assert.deepEqual(Object.keys(axes), ["relationship", "study", "wealth", "career", "children", "family"]);
  assert.deepEqual(
    [axes.relationship.primary.branch, axes.relationship.primary.tenGod, axes.relationship.primary.pillarKey],
    ["寅", "正财", "year"],
    "婚恋轴的主取用应是关系人物线，而非互动线",
  );
  assert.deepEqual(
    [axes.relationship.supports[0].branch, axes.relationship.supports[0].tenGod, axes.relationship.supports[0].pillarKey],
    ["子", "食神", "hour"],
    "互动线必须作为独立辅助证据保留",
  );
  assert.match(axes.relationship.workMode.label, /人物线.*夫妻宫.*互动线/);
  for (const key of ["study", "wealth", "career", "children", "family"]) {
    assert.ok(axes[key].verification, `${key} 必须带现实复核边界`);
    assert.ok(Array.isArray(axes[key].palaceRefs), `${key} 必须保留领域宫位`);
    assert.ok(Array.isArray(axes[key].timingTargetNodeIds), `${key} 必须可提供岁运靶点`);
  }
  assert.equal(axes.wealth.primary.tenGod, "正财");
  assert.equal(axes.career.primary.tenGod, "正官");
  assert.equal(axes.children.primary.tenGod, "正官");
  assert.deepEqual(axes.children.palaceRefs, ["hour"]);
  assert.equal(axes.family.primary, null, "家庭不得偷换成父母或同辈中的单一主节点");
  assert.deepEqual(axes.wealth.workMode.chainIds, []);
  assert.doesNotMatch(axes.wealth.workMode.label, /做功线/, "没有真实原局链时不得冒充为做功线");
});

test("领域应期不把同一条月支作用重复算成主节点和宫位", () => {
  const fact = {
    year: 2021,
    ganZhi: "辛酉",
    stem: "辛",
    branch: "酉",
    stemGod: "比肩",
    branchGod: "比肩",
    luckSegments: [],
  };
  const pillars = {
    year: { stem: "甲", branch: "子", hiddenStems: [] },
    month: { stem: "乙", branch: "酉", hiddenStems: [] },
    day: { stem: "丙", branch: "寅", hiddenStems: [] },
    hour: { stem: "丁", branch: "卯", hiddenStems: [] },
  };
  const axis = {
    key: "career",
    label: "事业与官职",
    status: "resolved",
    primary: { pillarKey: "month", position: "branch.mainQi", visibility: "main_qi", branch: "酉", tenGod: "正官" },
    supports: [],
    palaceRefs: ["month"],
    targetTenGods: ["正官"],
    verification: "核对岗位与项目。",
    counterEvidence: [],
  };
  const result = buildDomainAxisYearAnalysis({ fact, pillars, dayStem: "丙", axis });

  assert.equal(result.summary.annualNodeActivated, true);
  assert.equal(result.summary.annualPalaceActivated, false, "同一条月支作用不得重复充当宫位证据");
  assert.equal(result.summary.chainLevel, "node_only");
});

test("藏干只有透出或同类十神到位才能算直接命中", () => {
  const fact = {
    year: 2021,
    ganZhi: "辛酉",
    stem: "辛",
    branch: "酉",
    stemGod: "比肩",
    branchGod: "比肩",
    luckSegments: [],
  };
  const pillars = {
    year: { stem: "甲", branch: "子", hiddenStems: [] },
    month: { stem: "乙", branch: "酉", hiddenStems: [] },
    day: { stem: "丙", branch: "寅", hiddenStems: [] },
    hour: { stem: "丁", branch: "卯", hiddenStems: [] },
  };
  const axis = {
    key: "career",
    label: "事业与官职",
    status: "needs_reality_calibration",
    primary: { pillarKey: "month", position: "branch.hidden.1", visibility: "hidden", stem: "壬", branch: "酉", tenGod: "七杀" },
    supports: [],
    palaceRefs: ["month"],
    targetTenGods: ["七杀"],
    verification: "核对岗位与项目。",
    counterEvidence: [],
  };
  const result = buildDomainAxisYearAnalysis({ fact, pillars, dayStem: "丙", axis });

  assert.equal(result.summary.annualNodeActivated, false, "流年同支不可直接等同于藏干被击中");
  assert.equal(result.summary.annualPalaceActivated, true);
  assert.equal(result.summary.chainLevel, "palace_only");
});

test("辅助节点不能替代主节点凑成领域完整承接", () => {
  const fact = {
    year: 2021,
    ganZhi: "辛酉",
    stem: "辛",
    branch: "酉",
    stemGod: "比肩",
    branchGod: "比肩",
    luckSegments: [],
  };
  const pillars = {
    year: { stem: "甲", branch: "寅", hiddenStems: [] },
    month: { stem: "乙", branch: "酉", hiddenStems: [] },
    day: { stem: "丙", branch: "子", hiddenStems: [] },
    hour: { stem: "丁", branch: "卯", hiddenStems: [] },
  };
  const axis = {
    key: "wealth",
    label: "财富与现金流",
    status: "resolved",
    primary: { pillarKey: "year", position: "branch.mainQi", visibility: "main_qi", branch: "寅", tenGod: "正财" },
    supports: [{ pillarKey: "month", position: "branch.mainQi", visibility: "main_qi", branch: "酉", tenGod: "食神" }],
    workMode: { chainIds: ["activated-example"] },
    palaceRefs: ["month"],
    targetTenGods: ["正财", "食神"],
    verification: "核对收入与回款。",
    counterEvidence: [],
  };
  const result = buildDomainAxisYearAnalysis({ fact, pillars, dayStem: "丙", axis });

  assert.equal(result.summary.annualSupportActivated, true);
  assert.equal(result.summary.annualNodeActivated, false);
  assert.equal(result.summary.chainLevel, "palace_only");
});

test("事业、财富、学业与子女应期只能围绕领域轴输出可复核候选", () => {
  const { chart, featureVector } = referenceFixture();
  const result = buildTimingWindows({
    pillars: featureVector.pillars,
    dayStem: featureVector.dayMaster.stem,
    gender: "male",
    birthYear: 1998,
    luckCycles: chart.luckCycles.cycles,
    domains: ["career", "wealth", "study", "children"],
    domainWorkingAxes: featureVector.domainWorkingAxes,
    currentYear: 2026,
    horizon: 8,
  });

  for (const domain of ["career", "wealth", "study", "children"]) {
    const entries = result?.[domain] ?? [];
    assert.ok(entries.length, `${domain} 应保留领域应期候选`);
    assert.ok(entries.every((entry) => entry.domainAxisAnalysis), `${domain} 不得跳过领域做功轴`);
    assert.ok(entries.every((entry) => entry.domainAxisAnalysis.axisPrimary?.nodeId));
    assert.ok(entries.every((entry) => entry.conditions.some((item) => /核对/.test(item))));
    assert.ok(entries.every((entry) => entry.counterEvidence.some((item) => /不直接/.test(item))));
  }
});

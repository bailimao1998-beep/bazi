import test from "node:test";
import assert from "node:assert/strict";

import {
  buildImageryRulePack,
  buildNatalRuleSignals,
} from "../../js/domain/shared/imagery/buildImageryRulePack.js";

function natalReport(gender = "男") {
  return {
    natalAiEvidencePack: {
      chartSummary: {
        gender,
        dayMaster: "辛",
        pillars: {
          year: { label: "戊寅", stem: "戊", branch: "寅", stemTenGod: "正印", branchMainTenGod: "正财", hiddenStems: [] },
          month: { label: "辛酉", stem: "辛", branch: "酉", stemTenGod: "比肩", branchMainTenGod: "比肩", hiddenStems: [] },
          day: { label: "辛酉", stem: "辛", branch: "酉", stemTenGod: "比肩", branchMainTenGod: "比肩", hiddenStems: [] },
          hour: { label: "戊子", stem: "戊", branch: "子", stemTenGod: "正印", branchMainTenGod: "食神", hiddenStems: [] },
        },
      },
      natalBaseline: {
        monthCommand: "酉",
        elements: { dominant: ["金"], weakest: ["火"] },
      },
    },
  };
}

function basePlan(domains, timeScope = "natal", answerDepth = "standard") {
  return {
    isBaziQuestion: true,
    domainKeys: domains,
    timeScope,
    answerDepth,
    limits: { methodologyRules: 18, imageryRules: 18 },
  };
}

test("感情问题召回配偶星、夫妻宫与比劫财星边界规则", () => {
  const pack = buildImageryRulePack({
    question: "我的感情和正缘怎么看，哪几年容易稳定？",
    plan: basePlan(["spouse"], "multiYear"),
    natalImageReport: natalReport("男"),
    luckImageReport: { luckItems: [{ ganZhi: "癸亥", tenGod: "食神", branchTenGod: "伤官", transitStructure: { facts: [] } }] },
    requestedYearReports: [],
  });

  const ids = new Set(pack.matchedRuleIds);
  assert.ok(ids.has("spouse_gender_primary_star"));
  assert.ok(ids.has("spouse_star_and_palace"));
  assert.ok(ids.has("spouse_timing_multi_condition"));
  assert.ok(pack.methodologyRules.length > 0);
});

test("英文性别值严格区分男女专用规则，不把 female 当成 male", () => {
  const femaleReport = natalReport("female");
  femaleReport.featureVector = { meta: { gender: "female" } };
  const femalePack = buildImageryRulePack({
    question: "婚姻感情和配偶星怎么看",
    plan: { ...basePlan(["spouse"], "natal", "deep"), includeScoredIds: true },
    natalImageReport: femaleReport,
  });

  assert.equal(buildNatalRuleSignals(femaleReport).includes("男命"), false);
  assert.ok(buildNatalRuleSignals(femaleReport).includes("女命"));
  assert.equal(femalePack.scoredRuleIds.includes("relationship_peer_wealth_male"), false);

  const maleReport = natalReport("male");
  maleReport.featureVector = { meta: { gender: "male" } };
  const malePack = buildImageryRulePack({
    question: "婚姻感情和配偶星怎么看",
    plan: { ...basePlan(["spouse"], "natal", "deep"), includeScoredIds: true },
    natalImageReport: maleReport,
  });
  assert.ok(malePack.scoredRuleIds.includes("relationship_peer_wealth_male"));
});

test("规则召回会依据真实关系，不会无条件塞入冲刑害破", () => {
  const pack = buildImageryRulePack({
    question: "这个人性格怎么样？",
    plan: basePlan(["self"], "natal"),
    natalImageReport: natalReport(),
  });

  const relationIds = pack.matchedRules
    .filter((item) => item.category === "relation")
    .map((item) => item.id);

  assert.equal(relationIds.length, 0);
});

test("职业问题会召回职业取象与食伤/印星工作方式规则", () => {
  const pack = buildImageryRulePack({
    question: "更适合技术还是管理，职业方向怎么选？",
    plan: basePlan(["career"], "natal", "deep"),
    natalImageReport: natalReport(),
  });

  const ids = new Set(pack.matchedRuleIds);
  assert.ok(ids.has("career_object_and_method"));
  assert.ok(ids.has("career_output_skill"));
  assert.ok(ids.has("career_resource_support"));
});

test("已有专业做功结构会桥接到书库规则，不再依赖同名叙事碰运气", () => {
  const report = natalReport();
  report.professionalPatterns = {
    images: [{
      ruleId: "professional_output_wealth_work_chain",
      title: "内部标题不含规则触发词",
      status: "structurally_supported",
      workStatus: "structurally_supported",
      supportingEvidence: ["做功链方向和力量达到结构支持标准"],
    }],
  };
  report.featureVector = {
    pillars: {
      year: { stem: "戊", branch: "寅", hiddenStems: [] },
      month: { stem: "辛", branch: "酉", hiddenStems: [] },
      day: { stem: "辛", branch: "酉", hiddenStems: [] },
      hour: { stem: "戊", branch: "子", hiddenStems: [] },
    },
    dayMaster: { stem: "辛", rootLevel: "strong" },
  };

  const pack = buildImageryRulePack({
    question: "事业和求财方式怎么看",
    plan: {
      ...basePlan(["career", "wealth"], "natal", "deep"),
      includeScoredIds: true,
    },
    natalImageReport: report,
  });

  const ids = new Set(pack.scoredRuleIds);
  assert.ok(ids.has("work_generate_discharge_use"));
  assert.ok(ids.has("work_transform_output_wealth"));
  assert.ok(pack.contextSummary.structuralSignals.includes("食伤生财"));
});

test("只有十神并见、尚无做功路径时不会伪装成食伤生财", () => {
  const report = natalReport();
  report.professionalPatterns = {
    images: [{
      ruleId: "professional_output_wealth_work_chain",
      title: "食伤财星并见，做功链待确认",
      status: "conditional",
      workStatus: "presence_only",
    }],
  };
  report.featureVector = {
    pillars: {
      year: { stem: "戊", branch: "寅", hiddenStems: [] },
      month: { stem: "辛", branch: "酉", hiddenStems: [] },
      day: { stem: "辛", branch: "酉", hiddenStems: [] },
      hour: { stem: "戊", branch: "子", hiddenStems: [] },
    },
    dayMaster: { stem: "辛", rootLevel: "strong" },
  };

  const pack = buildImageryRulePack({
    question: "事业和求财方式怎么看",
    plan: {
      ...basePlan(["career", "wealth"], "natal", "deep"),
      includeScoredIds: true,
    },
    natalImageReport: report,
  });

  assert.equal(pack.contextSummary.structuralSignals.includes("食伤生财"), false);
  assert.equal(pack.scoredRuleIds.includes("work_transform_output_wealth"), false);
});

test("墓库、连体、羊刃、带帽和干支互通从现有结构字段确定性生成", () => {
  const signals = buildNatalRuleSignals({
    featureVector: {
      dayMaster: { stem: "甲", rootLevel: "rooted" },
      pillars: {
        year: { stem: "丙", branch: "寅", hiddenStems: [{ stem: "甲" }] },
        month: { stem: "甲", branch: "午", hiddenStems: [{ stem: "丁" }] },
        day: { stem: "甲", branch: "辰", hiddenStems: [{ stem: "戊" }] },
        hour: { stem: "乙", branch: "卯", hiddenStems: [{ stem: "乙" }] },
      },
      storageFeatures: { count: 1, storagePillars: ["day"] },
      relationMatrix: { items: [] },
      workChains: { chains: [] },
    },
  });

  for (const signal of ["墓库", "通根连体", "羊刃", "带帽", "干克支", "干支互通", "分禄"]) {
    assert.ok(signals.includes(signal), signal);
  }
});

test("通根规则必须同时存在制用路径，不能只见根气就命中", () => {
  const withoutControl = natalReport();
  withoutControl.featureVector = {
    pillars: {
      year: { stem: "丙", branch: "寅", hiddenStems: [] },
      month: { stem: "甲", branch: "午", hiddenStems: [] },
      day: { stem: "甲", branch: "辰", hiddenStems: [] },
      hour: { stem: "乙", branch: "卯", hiddenStems: [] },
    },
    dayMaster: { stem: "甲", rootLevel: "rooted" },
    workChains: { chains: [] },
  };
  const first = buildImageryRulePack({
    question: "做功方式怎么看",
    plan: { ...basePlan(["career"], "natal", "deep"), includeScoredIds: true },
    natalImageReport: withoutControl,
  });
  assert.equal(first.scoredRuleIds.includes("work_root_connected_control"), false);

  withoutControl.featureVector.workChains.chains.push({
    chainType: "control_path",
    roleFlow: "body_to_use",
    activationLevel: "activated",
  });
  const second = buildImageryRulePack({
    question: "做功方式怎么看",
    plan: { ...basePlan(["career"], "natal", "deep"), includeScoredIds: true },
    natalImageReport: withoutControl,
  });
  assert.ok(second.scoredRuleIds.includes("work_root_connected_control"));
});

test("完整复核模式只返回有结构证据的全部规则，普通结果仍保持限量", () => {
  const report = natalReport();
  report.professionalPatterns = {
    images: [{
      ruleId: "professional_wealth_breaks_resource",
      title: "财印作用路径",
      status: "structurally_supported",
      workStatus: "structurally_supported",
    }],
  };
  report.featureVector = {
    pillars: {
      year: { stem: "戊", branch: "辰", hiddenStems: [{ stem: "癸" }] },
      month: { stem: "辛", branch: "酉", hiddenStems: [{ stem: "辛" }] },
      day: { stem: "辛", branch: "酉", hiddenStems: [{ stem: "辛" }] },
      hour: { stem: "戊", branch: "子", hiddenStems: [{ stem: "癸" }] },
    },
    dayMaster: { stem: "辛", rootLevel: "strong" },
    storageFeatures: { count: 1, storagePillars: ["year"] },
  };
  const pack = buildImageryRulePack({
    question: "原局综合取象命中",
    plan: {
      ...basePlan(["wealth"], "natal", "deep"),
      limits: { methodologyRules: 8, imageryRules: 6 },
      includeClaimSupportedRules: true,
    },
    natalImageReport: report,
  });

  assert.equal(pack.matchedRules.length, 6);
  assert.ok(pack.claimSupportedRules.length > pack.matchedRules.length);
  assert.ok(pack.claimSupportedRules.every((rule) => rule.claimSupportAllowed));
  assert.ok(pack.claimSupportedRules.some((rule) => rule.id === "work_wealth_control_resource"));
});

test("固定规则只在当前领域相关时优先，不挤占其他领域复核结果", () => {
  const pack = buildImageryRulePack({
    question: "健康和身体状态怎么看",
    plan: {
      ...basePlan(["health"], "natal", "deep"),
      limits: { methodologyRules: 8, imageryRules: 6 },
    },
    natalImageReport: natalReport(),
  });

  assert.equal(pack.matchedRuleIds.includes("career_object_and_method"), false);
  assert.equal(pack.matchedRuleIds.includes("career_output_skill"), false);
  assert.equal(pack.matchedRuleIds.includes("career_resource_support"), false);
});

test("十神柱位规则核对真实落点，不把盘中任意位置混作目标柱", () => {
  const report = natalReport();
  report.featureVector = {
    pillars: {
      year: { stem: "甲", branch: "寅", stemTenGod: "比肩", hiddenStems: [] },
      month: { stem: "丙", branch: "巳", stemTenGod: "食神", hiddenStems: [] },
      day: { stem: "甲", branch: "子", stemTenGod: "日主", hiddenStems: [] },
      hour: { stem: "辛", branch: "申", stemTenGod: "正官", hiddenStems: [] },
    },
    relationMatrix: { items: [] },
  };
  const pack = buildImageryRulePack({
    question: "原局十神落点",
    plan: { ...basePlan(["self"], "natal", "deep"), includeScoredIds: true },
    natalImageReport: report,
  });

  assert.ok(pack.scoredRuleIds.includes("tg_bijian_year_position"));
  assert.equal(pack.scoredRuleIds.includes("tg_bijian_day_position"), false);
  assert.equal(pack.scoredRuleIds.includes("tg_bijian_month_position"), false);
  assert.equal(pack.scoredRuleIds.includes("tg_bijian_hour_position"), false);
});

test("点名地支组合的规则要求两支齐全，不借别处的六合关系误命中", () => {
  const report = natalReport();
  report.featureVector = {
    pillars: {
      year: { stem: "甲", branch: "寅", hiddenStems: [] },
      month: { stem: "丙", branch: "巳", hiddenStems: [] },
      day: { stem: "戊", branch: "子", hiddenStems: [] },
      hour: { stem: "庚", branch: "申", hiddenStems: [] },
    },
    relationMatrix: {
      items: [{
        relationType: "branch_combine",
        raw: { type: "地支六合" },
        participants: [{ value: "巳" }, { value: "申" }],
      }],
    },
  };
  const pack = buildImageryRulePack({
    question: "六合关系怎么看",
    plan: { ...basePlan(["wealth"], "natal", "deep"), includeScoredIds: true },
    natalImageReport: report,
  });

  assert.ok(pack.scoredRuleIds.includes("yga_liuhe_sishen"));
  assert.equal(pack.scoredRuleIds.includes("yga_liuhe_yinhai"), false);
  assert.equal(pack.scoredRuleIds.includes("qib_hehua_zichou"), false);
});

test("点名地支组合不仅要两支齐全，还要两支之间确有对应关系", () => {
  const report = natalReport();
  report.featureVector = {
    pillars: {
      year: { stem: "甲", branch: "寅", hiddenStems: [] },
      month: { stem: "癸", branch: "亥", hiddenStems: [] },
      day: { stem: "戊", branch: "子", hiddenStems: [] },
      hour: { stem: "己", branch: "丑", hiddenStems: [] },
    },
    relationMatrix: {
      items: [{
        relationType: "branch_combine",
        raw: { type: "地支六合" },
        participants: [{ value: "子" }, { value: "丑" }],
      }],
    },
  };
  const pack = buildImageryRulePack({
    question: "六合关系怎么看",
    plan: { ...basePlan(["wealth"], "natal", "deep"), includeScoredIds: true },
    natalImageReport: report,
  });

  assert.ok(pack.scoredRuleIds.includes("qib_hehua_zichou"));
  assert.equal(pack.scoredRuleIds.includes("yga_liuhe_yinhai"), false);
});

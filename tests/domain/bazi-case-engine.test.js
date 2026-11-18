import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";
import { buildTimingFactMatrix } from "../../js/domain/timing/buildTimingWindows.js";
import {
  buildBaziCaseCatalog,
  buildBaziDomainCase,
} from "../../js/domain/case/buildBaziCaseEngine.js";
import { buildRelationshipCaseDecision } from "../../js/domain/case/relationship/buildRelationshipCaseDecision.js";
import { buildChatPrompt } from "../../js/services/ai/chat/buildChatPrompt.js";

function fixture() {
  const chart = calculateBazi({
    birthDate: "1998-09-11",
    birthTime: "00:30",
    gender: "male",
    location: { province: "广东省", city: "广州市" },
  });
  const natalImageReport = buildNatalImageReport({
    chart,
    baseBaziViewModel: buildBaseBaziViewModel(chart),
  });
  const vector = natalImageReport.featureVector;
  return {
    chart,
    natalImageReport,
    options: {
      pillars: vector.pillars,
      dayStem: vector.dayMaster.stem,
      gender: "male",
      birthYear: 1998,
      luckCycles: chart.luckCycles.cycles,
      relationshipRoleProfile: vector.relationshipRoleProfile,
      domainWorkingAxes: vector.domainWorkingAxes,
      currentYear: 2026,
      fromYear: 2017,
      toYear: 2037,
    },
  };
}

function relationshipStartAt({ chart, vector, birthYear, year }) {
  const fact = buildTimingFactMatrix({
    pillars: vector.pillars,
    dayStem: vector.dayMaster.stem,
    birthYear,
    luckCycles: chart.luckCycles.cycles,
    fromYear: year,
    toYear: year,
  })[0];
  return buildRelationshipCaseDecision({
    fact,
    pillars: vector.pillars,
    dayStem: vector.dayMaster.stem,
    relationshipRoleProfile: vector.relationshipRoleProfile,
    intent: "relationship_start",
  });
}

test("婚恋案件把人物线、互动线、夫妻宫与年份裁决拆开", () => {
  const { options } = fixture();
  const result = buildBaziDomainCase({ domain: "relationship", ...options });
  const marriageResult = buildBaziDomainCase({
    domain: "relationship",
    relationshipIntent: "marriage_timing",
    ...options,
  });

  assert.equal(result.domain, "relationship");
  assert.equal(result.natalMap.primary, undefined, "婚恋案件不能再被单一做功线接管");
  assert.equal(result.natalMap.spousePalace, "酉");
  assert.equal(result.natalMap.relationshipSignals.personSignals[0].branch, "寅", "人物线保留正财甲木");
  assert.equal(result.natalMap.relationshipSignals.interactionSignals[0].branch, "子", "互动线与实际做功线不混同");

  const entryOf = (year) => result.timeline.find((entry) => entry.year === year);
  const categoryOf = (year) => entryOf(year)?.classification?.category;
  assert.equal(categoryOf(2017), "progress", "短缘启动与夫妻宫同支时保留为关系开始候选");
  assert.equal(categoryOf(2018), "pressure", "既有关系的结束/变化由夫妻宫受害穿复核");
  assert.equal(categoryOf(2024), "progress", "财星透出加宫位承接不足以升级为婚期落实");
  assert.equal(categoryOf(2025), "pressure", "只有软合而无直接人物到位时，不把压力年伪装成推进");
  assert.equal(categoryOf(2033), "settlement_candidate", "大运人物到位、流年直接合动互动线并有夫妻宫旁证时，形成独立落实候选链");
  assert.equal(categoryOf(2035), "pressure");
  assert.equal(categoryOf(2036), "settlement_candidate", "日主五合、夫妻宫六合、互动承接和大运人物线汇合时，形成另一条落实候选链");
  assert.equal(
    marriageResult.timeline.find((entry) => entry.year === 2026)?.classification?.label,
    "关系启动并伴随调整",
    "婚期提问也不能抹掉本年已经命中的恋爱启动路径",
  );
  assert.ok(
    entryOf(2027)?.evidence?.some((item) => /甲子大运（本年约1个月）中的子/.test(item.text)),
    "交运年引用后一柱大运时必须标明该年实际覆盖月份，不能伪装成全年背景",
  );
  assert.match(result.natalMap.selectionReasons[0], /男命先以财星.*年柱寅中甲.*正财/);
  assert.match(result.natalMap.selectionReasons[2], /时柱子中癸.*食神.*与夫妻宫已有原局关系/);
  assert.equal(result.currentState.status, "reality_required");
  assert.match(result.currentState.summary, /不能确认当下是单身、恋爱、已婚或离异/);
  assert.deepEqual(result.futureWindows.settlement.map((entry) => entry.year), [2033, 2036]);
  assert.equal(categoryOf(2035), "pressure");
});

test("婚期、关系出现与关系变化走不同案件意图，不再共用一张年度结论", () => {
  const { options } = fixture();
  const catalog = buildBaziCaseCatalog({
    ...options,
    domains: ["marriage", "relationshipChange"],
  });
  const marriage = catalog.requestedCases.marriage;
  const change = catalog.requestedCases.relationshipChange;

  assert.equal(marriage.intent, "marriage_timing");
  assert.equal(change.intent, "relationship_change");
  assert.equal(
    marriage.timeline.find((entry) => entry.year === 2033)?.classification?.category,
    "settlement_candidate",
  );
  assert.notEqual(
    change.timeline.find((entry) => entry.year === 2033)?.classification?.category,
    "settlement_candidate",
  );
  assert.equal(
    catalog.windows.marriage.find((entry) => entry.year === 2036)?.caseClassification?.category,
    "settlement_candidate",
  );
});

test("婚恋开始与婚期落实分开：落实候选必须命中完整的独立路径", () => {
  const { options } = fixture();
  const caseResult = buildBaziDomainCase({
    domain: "marriage",
    relationshipIntent: "marriage_timing",
    ...options,
  });
  const entry = caseResult.timeline.find((item) => item.year === 2033);
  const analysis = entry.relationshipAnalysis;

  assert.equal(entry.classification.category, "settlement_candidate");
  assert.equal(analysis.evidenceMatrix.person.luck.active, true);
  assert.equal(analysis.evidenceMatrix.person.annual.directActive, false);
  assert.equal(analysis.evidenceMatrix.palace.annual.directActive, false);
  assert.equal(analysis.evidenceMatrix.interaction.annual.active, true);
  assert.deepEqual(
    analysis.evidenceMatrix.settlement.matchedRoutes.map((route) => route.id),
    ["luck_person_body_bridge"],
  );

  const fact2033 = buildTimingFactMatrix({
    pillars: options.pillars,
    dayStem: options.dayStem,
    birthYear: options.birthYear,
    luckCycles: options.luckCycles,
    fromYear: 2033,
    toYear: 2033,
  })[0];
  const start2017 = buildRelationshipCaseDecision({
    fact: buildTimingFactMatrix({
      pillars: options.pillars,
      dayStem: options.dayStem,
      birthYear: options.birthYear,
      luckCycles: options.luckCycles,
      fromYear: 2017,
      toYear: 2017,
    })[0],
    pillars: options.pillars,
    dayStem: options.dayStem,
    relationshipRoleProfile: options.relationshipRoleProfile,
    intent: "relationship_start",
  });
  assert.equal(start2017.verdict.category, "progress");
  assert.match(start2017.evidenceMatrix.start.annual.records[0].text, /丙午月.*短缘启动候选/);
  assert.deepEqual(
    start2017.evidenceMatrix.start.matchedRoutes.map((route) => route.id),
    ["short_peach_month_witness"],
    "2017只走短缘桃花经月令复核的路径，不能把它写成通用财星婚期公式",
  );

  const start2026 = buildRelationshipCaseDecision({
    fact: buildTimingFactMatrix({
      pillars: options.pillars,
      dayStem: options.dayStem,
      birthYear: options.birthYear,
      luckCycles: options.luckCycles,
      fromYear: 2026,
      toYear: 2026,
    })[0],
    pillars: options.pillars,
    dayStem: options.dayStem,
    relationshipRoleProfile: options.relationshipRoleProfile,
    intent: "relationship_start",
  });
  assert.equal(start2026.verdict.category, "progress");
  assert.match(start2026.evidenceMatrix.start.annual.records[0].text, /丙与日主辛形成天干五合.*午为丙之根/);
  assert.deepEqual(
    start2026.evidenceMatrix.start.matchedRoutes.map((route) => route.id),
    ["day_master_five_combine"],
    "2026走日主五合有根路径，不借用2017的短缘路径",
  );
  assert.equal(fact2033.year, 2033);
});

test("恋爱启动按多条路径回测：男女口径、缺项与软关系互不替代", () => {
  const { chart, natalImageReport, options } = fixture();
  const vector = natalImageReport.featureVector;

  const personPalaceWithoutInteraction = relationshipStartAt({ chart, vector, birthYear: options.birthYear, year: 2024 });
  assert.equal(personPalaceWithoutInteraction.verdict.category, "none");
  assert.equal(
    personPalaceWithoutInteraction.evidenceMatrix.start.routes
      .find((route) => route.id === "person_palace_interaction")?.status,
    "incomplete",
    "只有人物线和宫位承接，缺互动线时不能报开始恋爱",
  );

  const softOnly = relationshipStartAt({ chart, vector, birthYear: options.birthYear, year: 2021 });
  assert.equal(softOnly.verdict.category, "none");
  assert.equal(softOnly.evidenceMatrix.start.annual.records.length, 0,
    "半合、暗合或大运背景不能独自补出恋爱事件");

  const femaleChart = calculateBazi({
    birthDate: "1983-02-15",
    birthTime: "12:00",
    gender: "female",
  });
  const femaleVector = buildNatalImageReport({
    chart: femaleChart,
    baseBaziViewModel: buildBaseBaziViewModel(femaleChart),
  }).featureVector;
  const femaleStart = relationshipStartAt({ chart: femaleChart, vector: femaleVector, birthYear: 1983, year: 2018 });
  assert.equal(femaleStart.verdict.category, "progress");
  assert.ok(
    femaleStart.evidenceMatrix.start.matchedRoutes.some((route) => route.id === "short_peach_month_witness"),
    "女命样本须能走女命短缘路径；若同时满足常规三线，则两条路径并列留痕",
  );
  assert.match(femaleStart.evidenceMatrix.start.annual.records[0].text, /女命|偏财/,
    "女命短缘只按女命财星口径核验，不能沿用男命官杀条件");
});

test("事业、财富、学业、子女和家庭都走同一案件结构，家庭成员不合并", () => {
  const { options } = fixture();
  const catalog = buildBaziCaseCatalog({
    ...options,
    domains: ["wealth", "career", "study", "children", "family"],
  });

  for (const domain of ["wealth", "career", "study", "children"]) {
    const result = catalog.cases[domain];
    assert.ok(result?.natalMap?.primary, `${domain} 应有原局主节点`);
    assert.ok(result.currentState, `${domain} 应有当前阶段`);
    assert.deepEqual(
      Object.keys(result.futureWindows).sort(),
      ["activation", "adjustment", "pressure", "progress", "settlement"],
      `${domain} 的未来窗口必须按事件类别分开`,
    );
  }

  const family = catalog.cases.family;
  assert.equal(family.natalMap.primary, undefined);
  assert.deepEqual(family.subjects.map((item) => item.subject.key), ["father", "mother", "siblings"]);
  assert.equal(family.timeline.length, 0, "家庭不能伪造为一条整体时间线");
});

test("旧规则只进入复核证据，不能改写案件分类；非时间提问也注入领域案件", () => {
  const { chart, natalImageReport, options } = fixture();
  const catalog = buildBaziCaseCatalog({ ...options, domains: ["marriage"] });
  const window2035 = catalog.windows.marriage.find((entry) => entry.year === 2035);
  assert.equal(window2035.caseClassification.category, "pressure");
  assert.ok(Array.isArray(window2035.matchedRules), "书本规则仍可供师傅复核");

  const prompt = buildChatPrompt({
    question: "我的事业发展怎么样？",
    chart,
    natalImageReport,
    currentInput: { targetYear: 2026 },
  });
  const payload = JSON.parse(prompt.user);
  assert.equal(payload.timingCandidates.table.career, undefined, "非应期问题不发送旧式年度总表");
  assert.equal(payload.timingCandidates.cases.career.domain, "career");
  assert.ok(payload.timingCandidates.cases.career.natalMap.primary);
});

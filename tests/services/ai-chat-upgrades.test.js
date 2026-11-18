import test from "node:test";
import assert from "node:assert/strict";

import {
  buildTimingRealityContext,
  buildTimingCandidates,
  detectTimingDomains,
  formatTimingCandidates,
} from "../../js/services/ai/chat/buildTimingCandidates.js";
import { buildStarterQuestions } from "../../js/shared/chatSuggestionEngine.js";
import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";
import { buildChatPrompt } from "../../js/services/ai/chat/buildChatPrompt.js";

function buildFixtures() {
  const chart = calculateBazi({
    name: "基准命盘", birthDate: "1998-09-11", birthTime: "00:30",
    birthProvince: "河北省", birthplace: "石家庄",
    gender: "male", calendarType: "solar", trueSolarTime: true,
  });
  const viewModel = buildBaseBaziViewModel(chart);
  const natal = buildNatalImageReport({ chart, viewModel });
  return { chart, natal };
}

test("应期问题识别：时间词+领域词才触发", () => {
  assert.deepEqual(detectTimingDomains("我什么时候能结婚？"), ["marriage"]);
  assert.deepEqual(detectTimingDomains("我什么时候会离婚？"), ["relationshipChange"]);
  assert.ok(detectTimingDomains("我哪一年能翻身走好运？").includes("fortune"));
  assert.deepEqual(detectTimingDomains("我的性格怎么样？"), []);
  assert.deepEqual(detectTimingDomains("结婚要注意什么？"), []);
});

test("婚育与关系变动分开扫描，岁运同向单独标识", () => {
  const { chart, natal } = buildFixtures();
  const fv = natal.featureVector;
  const candidates = buildTimingCandidates({
    pillars: fv.pillars, dayStem: fv.dayMaster?.stem,
    gender: "male", birthYear: 1998, currentYear: 2026, horizon: 44,
    domains: ["marriage", "relationshipChange", "children"],
    luckCycles: chart.luckCycles.cycles,
    relationshipRoleProfile: fv.relationshipRoleProfile,
    domainWorkingAxes: fv.domainWorkingAxes,
  });

  assert.equal(candidates.caseResults.relationship.domain, "relationship");
  assert.equal(
    candidates?.marriage?.some((entry) => entry.caseClassification.category === "settlement_candidate"),
    true,
    "落实候选必须来自独立的星、宫、体、大运汇合路径，不能来自软合或大运背景单独凑象",
  );
  assert.ok(candidates?.children?.some((entry) => entry.caseClassification.category === "settlement_candidate"));
  assert.ok(candidates?.relationshipChange?.length);
  assert.match(formatTimingCandidates({ relationshipChange: candidates.relationshipChange }), /关系重大考验候选年/);
  assert.doesNotMatch(formatTimingCandidates({ relationshipChange: candidates.relationshipChange }), /离婚候选年/);
});

test("应期候选年表：机制确定可查、按年排列、带虚岁", () => {
  const { chart, natal } = buildFixtures();
  const fv = natal.featureVector;
  const candidates = buildTimingCandidates({
    pillars: fv.pillars, dayStem: fv.dayMaster?.stem,
    gender: "male", strengthState: "strong",
    birthYear: 1998, domains: ["marriage"],
    relationshipIntent: "marriage_timing",
    luckCycles: chart.luckCycles.cycles,
    relationshipRoleProfile: fv.relationshipRoleProfile,
    domainWorkingAxes: fv.domainWorkingAxes,
  });
  assert.ok(candidates?.marriage?.length >= 3);
  const y2024 = candidates.marriage.find((entry) => entry.year === 2024);
  assert.ok(y2024, "2024甲辰应为候选（感情主线与夫妻宫共同承接）");
  assert.equal(y2024.age, 27);
  assert.equal(y2024.caseClassification.category, "progress");
  assert.match(formatTimingCandidates(candidates), /【婚恋候选年】/);
});

test("应期表与铁律注入提示词；非应期问题不注入", () => {
  const { chart, natal } = buildFixtures();
  const prompt = buildChatPrompt({ question: "我什么时候能结婚？", chart, natalImageReport: natal });
  const userText = String(prompt.user);
  assert.ok(userText.includes("婚恋候选年"));
  assert.ok(String(prompt.system).includes("应期铁律"));
  assert.ok(String(prompt.system).includes("作答结构铁律"));
  assert.ok(String(prompt.system).includes("追问区块铁律"));

  const plain = buildChatPrompt({ question: "我的性格怎么样？", chart, natalImageReport: natal });
  assert.equal(String(plain.user).includes("婚恋候选年"), false);
});

test("应期现实条件只从明确陈述或结构化输入采纳", () => {
  assert.equal(buildTimingRealityContext("我什么时候结婚？").relationshipStatus, "");
  assert.equal(buildTimingRealityContext("哪一年有对象？").relationshipStatus, "");
  assert.equal(buildTimingRealityContext("我目前有对象，什么时候结婚？").relationshipStatus, "dating");
  assert.equal(buildTimingRealityContext("我已婚，什么时候适合协商分居？").relationshipStatus, "separated");
  assert.equal(buildTimingRealityContext("我离异后什么时候适合再婚？").relationshipStatus, "divorced");
  assert.equal(buildTimingRealityContext("什么时候换工作？", { realityContext: { careerStatus: "employed" } }).careerStatus, "employed");
});

test("推荐提问断语驱动：盘上结构生成问题优先于通用清单", () => {
  const { chart, natal } = buildFixtures();
  const questions = buildStarterQuestions({ chart, natalImageReport: natal, input: chart.input }, 8);
  const joined = questions.join("");
  assert.ok(/合伙|事业名分|体制/.test(joined), "应含本盘结构问题（财劫并透/官藏/印禄相随）");
  // 断语驱动问题排在通用兜底之前
  assert.match(questions[0], /反复|合伙|名分|体制/);
});

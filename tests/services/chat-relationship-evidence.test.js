import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";
import { buildChatPrompt } from "../../js/services/ai/chat/buildChatPrompt.js";
import { sanitizeChatResponse } from "../../js/services/ai/guards/chatResponseGuard.js";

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
  return { chart, natalImageReport };
}

test("感情提示载荷保留人物线、夫妻宫与互动线，不再把单一主线当婚期依据", () => {
  const { chart, natalImageReport } = fixture();
  const prompt = buildChatPrompt({
    question: "2017到2026年哪一年有对象，请比较感情做功",
    chart,
    natalImageReport,
    chatIntent: "multiYear",
    requestedYears: [2017, 2026],
    contextPlan: {
      timeScope: "multiYear",
      domainKeys: ["relationship"],
      answerDepth: "deep",
      limits: {},
    },
    currentInput: { targetYear: 2026 },
  });
  const payload = JSON.parse(prompt.user);

  assert.equal(payload.spouseEvidence.relationshipAxes.personSignals[0].branch, "寅");
  assert.equal(payload.spouseEvidence.relationshipAxes.spousePalace.branch, "酉");
  assert.equal(payload.spouseEvidence.relationshipAxes.interactionSignals[0].branch, "子");
  assert.equal(payload.spouseEvidence.currentState, undefined);
  assert.equal(payload.timingCandidates.cases.relationship.currentState.status, "reality_required");
  assert.equal(payload.timingCandidates.cases.relationship.currentState.source, "reality_required");
  assert.equal(payload.spouseEvidence.roleMethods, undefined);
  assert.equal(payload.spouseEvidence.timingCandidates, undefined);
  assert.equal(payload.spouseEvidence.monthlyCandidates, undefined);
  assert.equal(payload.timingCandidates.table.marriage.length, 10);
  assert.deepEqual(
    payload.timingCandidates.table.marriage.map((entry) => entry.year),
    [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
  );
  assert.doesNotMatch(prompt.user, /"actionGraph"/);
  assert.ok(prompt.user.length < 100_000, `感情载荷过大：${prompt.user.length}字符`);
});

test("只有明确问月时才发送精简流月候选", () => {
  const { chart, natalImageReport } = fixture();
  const prompt = buildChatPrompt({
    question: "2026年哪几个月感情容易有动静？",
    chart,
    natalImageReport,
    currentInput: { targetYear: 2026 },
  });
  const payload = JSON.parse(prompt.user);

  assert.ok(payload.spouseEvidence.monthlyCandidates.length > 0);
  assert.ok(payload.spouseEvidence.monthlyCandidates.every((year) => year.months.length <= 4));
  assert.ok(payload.spouseEvidence.monthlyCandidates.every((year) =>
    year.months.every((month) => month.reasons.length <= 4),
  ));
});

test("问结婚时，案例回退只保留婚期候选与现实状态缺口，不反推对象画像", () => {
  const { chart, natalImageReport } = fixture();
  const prompt = buildChatPrompt({
    question: "这个人什么时候结婚",
    chart,
    natalImageReport,
    currentInput: { targetYear: 2026 },
  });
  const cleaned = sanitizeChatResponse({
    text: [
      "## 直接回答",
      "他就是晚婚，2033年一定结婚，另一半很强势，双方家庭会深度介入。",
      "## 命理依据",
      "日支酉和子水说明谁都不愿意低头，2033年会领证买房。",
    ].join("\n"),
    prompt,
  });

  assert.match(cleaned, /婚期按先后看2033癸丑、2036丙辰/);
  assert.match(cleaned, /2026丙午显示“关系启动并伴随调整”/);
  assert.match(cleaned, /2027丁未/);
  assert.match(cleaned, /甲子大运（本年约1个月）中的子与夫妻宫形成破/);
  assert.match(cleaned, /2033癸丑/);
  assert.match(cleaned, /2036丙辰/);
  assert.match(cleaned, /男命先以财星定位关系人物.*年柱寅中甲（正财）/);
  assert.match(cleaned, /目前是单身、恋爱中、已婚还是离异/);
  assert.doesNotMatch(cleaned, /另一半很强势|双方家庭|领证|买房|一定结婚/);
});

test("问过去恋爱年份时从成年起回扫，不再只扫近六年漏掉2017", () => {
  const { chart, natalImageReport } = fixture();
  const prompt = buildChatPrompt({
    question: "我过去什么时候谈过恋爱？",
    chart,
    natalImageReport,
    currentInput: { targetYear: 2026 },
  });
  const payload = JSON.parse(prompt.user);
  const years = payload.timingCandidates.table.marriage.map((entry) => entry.year);

  assert.equal(payload.timingCandidates.cases.relationship.intent, "relationship_start");
  assert.deepEqual(years, [2017, 2026]);
});

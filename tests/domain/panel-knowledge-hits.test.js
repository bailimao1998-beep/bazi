/*
 * 固定面板知识库命中冒烟测试：
 * 原局与岁运面板的确定性规则命中必须有产出（不依赖AI），
 * master 高风险岁运提示只在真实引动时出现。
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";
import { buildLuckImageReport } from "../../js/domain/transit/reports/buildLuckImageReport.js";
import { buildYearImageReport } from "../../js/domain/transit/reports/buildYearImageReport.js";
import { buildImageryRulePack } from "../../js/domain/shared/imagery/buildImageryRulePack.js";
import { buildStageRulePack } from "../../js/domain/transit/buildStageRulePack.js";
import { setActiveLicense } from "../../js/services/activation/licenseState.js";
import {
  buildMasterMatchContext,
  buildStageEngagement,
  matchMasterRulesForStage,
} from "../../js/services/activation/masterContent.js";

const RESTRICTED = JSON.parse(
  fs.readFileSync("data/knowledge/imagery/rules-master-restricted.json", "utf8"),
).rules;

function buildFixtures() {
  const chart = calculateBazi({
    birthDate: "1998-08-09",
    birthTime: "10:30",
    gender: "male",
    location: { province: "山东省", city: "济南市" },
  });
  const baseBaziViewModel = buildBaseBaziViewModel(chart);
  const natal = buildNatalImageReport({ chart, baseBaziViewModel });
  const luck = buildLuckImageReport({
    chart, baseBaziViewModel, natalImageReport: natal, targetYear: 2026, selectedMonth: 6,
  });
  const year = buildYearImageReport({
    chart, baseBaziViewModel, natalImageReport: natal, luckImageReport: luck, targetYear: 2026,
  });
  return { chart, natal, luck, year };
}

test("原局面板固定命中：知识库确定性匹配非空", () => {
  const { natal } = buildFixtures();
  const pack = buildImageryRulePack({
    question: "原局综合取象命中",
    plan: {
      isBaziQuestion: true,
      timeScope: "natal",
      answerDepth: "deep",
      domainKeys: ["self", "career", "wealth", "spouse", "children", "parents", "health", "learning"],
      limits: { imageryRules: 12, methodologyRules: 8 },
    },
    natalImageReport: natal,
    selectedImagery: { role: "reference_only", natal: [] },
  });
  assert.ok(pack.matchedRules.length >= 4, `原局命中过少: ${pack.matchedRules.length}`);
  for (const rule of pack.matchedRules) {
    assert.ok(rule.title);
    assert.notEqual(rule.riskTier, "restricted", "受限规则不得进入固定面板普通命中");
  }
});

test("岁运面板固定命中：大运与流年确定性匹配非空", () => {
  const { natal, luck, year } = buildFixtures();
  const luckItem = luck.luckItems.find((item) => item.isCurrent);
  const luckPack = buildStageRulePack({
    stage: "luck", item: luckItem,
    natalImageReport: natal, luckImageReport: luck,
  });
  assert.ok(luckPack.matchedRules.length > 0, "大运固定命中为空");

  const yearPack = buildStageRulePack({
    stage: "year", item: year.yearItem,
    natalImageReport: natal, luckImageReport: luck, yearImageReport: year,
  });
  assert.ok(yearPack.matchedRules.length > 0, "流年固定命中为空");
});

test("master岁运高风险提示：真实引动才出现", () => {
  setActiveLicense({ tier: "master", name: "测试" });
  const { chart, natal, luck, year } = buildFixtures();
  const context = buildMasterMatchContext({ chart, natalImageReport: natal });

  // 2026丙午 冲日支子 → 引动成立，流年提示非空
  const yearEngagement = buildStageEngagement(context, year.yearItem);
  assert.equal(yearEngagement.engaged, true);
  const yearHits = matchMasterRulesForStage(RESTRICTED, context, { stage: "year", item: year.yearItem });
  assert.ok(yearHits.length > 0);
  assert.ok(yearHits.every((rule) => rule.scopes.includes("year")));

  // 当前大运壬戌与原局无冲穿刑破、不踩禄刃 → 不引动，大运提示为空
  const luckItem = luck.luckItems.find((item) => item.isCurrent);
  const luckHits = matchMasterRulesForStage(RESTRICTED, context, { stage: "luck", item: luckItem });
  assert.deepEqual(luckHits, []);
});

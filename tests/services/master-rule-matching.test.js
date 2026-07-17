/*
 * 高风险结构卡命中测试：
 * 卡片必须"结构真实命中才显示"——干净盘不出卡，重结构盘只出对应卡，
 * 杜绝按报告全文包含匹配造成的全量误显示。
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { setActiveLicense } from "../../js/services/activation/licenseState.js";
import { matchMasterRules, buildMasterMatchContext } from "../../js/services/activation/masterContent.js";
import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";

const RULES = JSON.parse(
  fs.readFileSync("data/knowledge/imagery/rules-master-restricted.json", "utf8"),
).rules;

function contextOf({ tenGods = [], features = [], branches = [] } = {}) {
  return {
    tenGods: new Set(tenGods),
    features: new Set(features),
    branches: new Set(branches),
  };
}

test("干净结构不命中任何高风险卡", () => {
  setActiveLicense({ tier: "master", name: "测试" });
  const matched = matchMasterRules(RULES, contextOf({
    tenGods: ["正印", "正官", "比肩", "正财"],
    features: ["印", "比劫", "财"],
    branches: ["寅", "午", "戌", "卯"],
  }));
  // 收紧后：官非卡需劫财（比肩不入），干净盘不得命中任何高风险卡
  assert.equal(matched.length, 0);
});

test("日支被穿/重制才出配偶宫与健康总纲卡：单一轻破不入", () => {
  setActiveLicense({ tier: "master", name: "测试" });
  // 单一轻受制（如一处六破）：重症级内参一律不亮
  const lightHarm = matchMasterRules(RULES, contextOf({ features: ["日支受制", "破", "日支被破"] }));
  assert.equal(lightHarm.some((r) => r.id === "mr_spouse_severe_structure"), false);
  assert.equal(lightHarm.some((r) => r.id === "mr_body_linked_god_damaged"), false);
  assert.equal(lightHarm.some((r) => r.id === "mr_balance_point_destroyed"), false);

  // 日支被穿：婚姻宫穿克与连体之神卡命中
  const pierced = matchMasterRules(RULES, contextOf({ features: ["日支受制", "穿", "日支被穿"] }));
  assert.ok(pierced.some((r) => r.id === "mr_spouse_severe_structure"));
  assert.ok(pierced.some((r) => r.id === "mr_body_linked_god_damaged"));

  // 重制（≥2处受制）：制衡点卡命中
  const doubled = matchMasterRules(RULES, contextOf({ features: ["日支受制", "日支重制", "破"] }));
  assert.ok(doubled.some((r) => r.id === "mr_balance_point_destroyed"));

  // 官非卡：比肩+财不入，劫财+财才入
  const bijian = matchMasterRules(RULES, contextOf({ tenGods: ["比肩", "正财"] }));
  assert.equal(bijian.some((r) => r.id === "mr_legal_risk_structures"), false);
  const jiecai = matchMasterRules(RULES, contextOf({ tenGods: ["劫财", "正财"] }));
  assert.ok(jiecai.some((r) => r.id === "mr_legal_risk_structures"));
});

test("禄被穿才出禄穿卡", () => {
  setActiveLicense({ tier: "master", name: "测试" });
  const luOnly = matchMasterRules(RULES, contextOf({ features: ["禄"] }));
  assert.equal(luOnly.some((r) => r.id === "mr_lu_pierced_avoid_lu_luck"), false);
  const pierced = matchMasterRules(RULES, contextOf({ features: ["禄被穿"] }));
  assert.ok(pierced.some((r) => r.id === "mr_lu_pierced_avoid_lu_luck"));
});

test("真实重结构盘：命中相关卡但绝不全量显示", () => {
  setActiveLicense({ tier: "master", name: "测试" });
  const chart = calculateBazi({
    birthDate: "1998-08-09",
    birthTime: "10:30",
    gender: "male",
    location: { province: "山东省", city: "济南市" },
  });
  const report = buildNatalImageReport({
    chart,
    baseBaziViewModel: buildBaseBaziViewModel(chart),
  });
  const context = buildMasterMatchContext({ chart, natalImageReport: report });

  // 该盘寅巳申三刑+寅申冲+寅巳穿、戊禄在巳被穿、透七杀
  assert.ok(context.features.has("刑"));
  assert.ok(context.features.has("禄被穿"));
  assert.ok(context.tenGods.has("七杀"));
  assert.equal(context.features.has("日支受制"), false);

  const matched = matchMasterRules(RULES, context);
  assert.ok(matched.length > 0);
  assert.ok(matched.length < RULES.length, "重结构盘也不允许全量命中");
  assert.equal(matched.some((r) => r.id === "mr_spouse_severe_structure"), false);
  assert.ok(matched.some((r) => r.id === "mr_lu_pierced_avoid_lu_luck"));
});

test("非master档位永远不返回卡片", () => {
  setActiveLicense({ tier: "pro", name: "测试" });
  const matched = matchMasterRules(RULES, contextOf({ features: ["日支受制", "禄被穿"] }));
  assert.deepEqual(matched, []);
  setActiveLicense({ tier: "master", name: "测试" });
});

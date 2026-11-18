import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalFeatureVector } from "../../js/domain/natal/natalFeatureVector.js";
import { buildRelationshipRoleProfile } from "../../js/domain/natal/spouse/buildRelationshipRoleProfile.js";

function referenceVector() {
  const chart = calculateBazi({
    birthDate: "1998-09-11",
    birthTime: "00:30",
    gender: "male",
    location: { province: "广东省", city: "广州市" },
  });
  return buildNatalFeatureVector({
    chart,
    baseBaziViewModel: buildBaseBaziViewModel(chart),
  });
}

test("戊寅辛酉辛酉戊子：内部候选收敛为时柱子水的感情做功主线", () => {
  const vector = referenceVector();
  assert.equal(
    Object.values(vector.pillars).map((pillar) => `${pillar.stem}${pillar.branch}`).join(" "),
    "戊寅 辛酉 辛酉 戊子",
  );

  const profile = vector.relationshipRoleProfile;
  assert.deepEqual(
    [profile.workingLine.candidate.branch, profile.workingLine.candidate.tenGod, profile.workingLine.candidate.pillarKey],
    ["子", "食神", "hour"],
  );
  assert.equal(profile.workingLine.status, "resolved");
  assert.ok(profile.workingLine.selectionReasons.some((item) => item.includes("夫妻宫")));
  assert.equal(profile.personSignals[0].tenGod, "正财");
  assert.equal(profile.personSignals[0].branch, "寅");
  assert.equal(profile.interactionSignals[0].tenGod, "食神");
  assert.equal(profile.interactionSignals[0].branch, "子");
  assert.equal(profile.methods, undefined);
  assert.equal(profile.comparison, undefined);
});

test("性别未知时不偷偷按男命或女命落单一路径", () => {
  const vector = referenceVector();
  const profile = buildRelationshipRoleProfile({
    gender: "unknown",
    dayMaster: vector.dayMaster,
    pillars: vector.pillars,
    relationMatrix: vector.relationMatrix,
  });

  assert.equal(profile.gender, "unknown");
  assert.ok(profile.warnings.includes("gender_required_for_relationship_role_resolution"));
  assert.equal(profile.workingLine.status, "unresolved");
});

test("常规配偶星缺席时，日主五合只作为备用人物线，不把空缺误判为无缘", () => {
  const chart = calculateBazi({
    birthDate: "1972-07-15",
    birthTime: "12:00",
    gender: "male",
  });
  const vector = buildNatalFeatureVector({
    chart,
    baseBaziViewModel: buildBaseBaziViewModel(chart),
  });
  const profile = vector.relationshipRoleProfile;

  assert.equal(
    Object.values(vector.pillars).map((pillar) => `${pillar.stem}${pillar.branch}`).join(" "),
    "壬子 丁未 丁未 丙午",
  );
  assert.equal(profile.personSignals[0]?.stem, "壬");
  assert.equal(profile.personSignals[0]?.locator, "day_master_combine_fallback");
  assert.equal(
    profile.locatorRoutes.find((route) => route.id === "standard_gender_star")?.status,
    "not_found",
  );
  assert.equal(
    profile.locatorRoutes.find((route) => route.id === "day_master_combine_fallback")?.status,
    "resolved",
  );
  assert.ok(
    profile.personSignals[0]?.sourceRuleIds.includes("qjmr_spouse_star_locating"),
    "备用定位必须保留出处，后续仍需夫妻宫与岁运共同复核",
  );
});

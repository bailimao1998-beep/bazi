import test from "node:test";
import assert from "node:assert/strict";

import { buildNatalStructureSynopsis } from "../../js/domain/natal/structure/buildNatalStructureSynopsis.js";

function makeVector({ pillars, weightedCounts, stemVisibleCounts = {}, branchMainQiCounts = {} }) {
  return {
    dayMaster: { stem: "甲", element: "木", strengthLevel: "中和" },
    pillars,
    tenGods: { stemVisibleCounts, branchMainQiCounts, weightedCounts },
    elements: { counts: { wood: 2, fire: 2, earth: 2, metal: 1, water: 1 } },
    climateProfile: {},
    meta: { gender: "male" },
  };
}

test("总纲含做工方式与财官归属初判且为候选口径", () => {
  const synopsis = buildNatalStructureSynopsis(makeVector({
    pillars: {
      year: { stem: "丙", branch: "午", stemTenGod: "食神", branchMainTenGod: "伤官", hiddenStems: [{ stem: "丁", tenGod: "伤官", role: "主气" }] },
      month: { stem: "戊", branch: "戌", stemTenGod: "偏财", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }] },
      day: { stem: "甲", branch: "寅", branchMainTenGod: "比肩", hiddenStems: [{ stem: "甲", tenGod: "比肩", role: "主气" }] },
      hour: { stem: "丁", branch: "卯", stemTenGod: "伤官", branchMainTenGod: "劫财", hiddenStems: [{ stem: "乙", tenGod: "劫财", role: "主气" }] },
    },
    stemVisibleCounts: { 食神: 1, 伤官: 1, 偏财: 1 },
    branchMainQiCounts: { 伤官: 1, 偏财: 1, 比肩: 1, 劫财: 1 },
    weightedCounts: { 食神: 1, 伤官: 1.7, 偏财: 1.7, 比肩: 1.7, 劫财: 0.7 },
  }));

  assert.equal(synopsis.gongfang.workLabel, "食伤生财");
  assert.match(synopsis.gongfang.workLine, /初判/);
  assert.match(synopsis.gongfang.ownershipLine, /候选|初判/);
  assert.ok(synopsis.keyPoints.some((line) => line.startsWith("做工方式初判")));
  assert.ok(synopsis.keyPoints.some((line) => line.startsWith("财官归属初判")));
  assert.match(synopsis.boundary, /做工方式与财官归属均属初判候选/);
});

test("官印相生且财官在年月得偏公家平台档", () => {
  const synopsis = buildNatalStructureSynopsis(makeVector({
    pillars: {
      year: { stem: "庚", branch: "申", stemTenGod: "七杀", branchMainTenGod: "七杀", hiddenStems: [{ stem: "庚", tenGod: "七杀", role: "主气" }] },
      month: { stem: "辛", branch: "酉", stemTenGod: "正官", branchMainTenGod: "正官", hiddenStems: [{ stem: "辛", tenGod: "正官", role: "主气" }] },
      day: { stem: "甲", branch: "子", branchMainTenGod: "正印", hiddenStems: [{ stem: "癸", tenGod: "正印", role: "主气" }] },
      hour: { stem: "乙", branch: "亥", stemTenGod: "劫财", branchMainTenGod: "偏印", hiddenStems: [{ stem: "壬", tenGod: "偏印", role: "主气" }] },
    },
    stemVisibleCounts: { 七杀: 1, 正官: 1, 劫财: 1 },
    branchMainQiCounts: { 七杀: 1, 正官: 1, 正印: 1, 偏印: 1 },
    weightedCounts: { 七杀: 1.7, 正官: 1.7, 正印: 0.7, 偏印: 0.7, 劫财: 1 },
  }));

  assert.equal(synopsis.gongfang.workLabel, "官印相生");
  assert.equal(synopsis.gongfang.ownershipLabel, "偏公家平台");
  assert.match(synopsis.gongfang.ownershipLine, /印星承接/);
});

test("财官尽落日时判偏个人自主，财官不显判待引动", () => {
  const inner = buildNatalStructureSynopsis(makeVector({
    pillars: {
      year: { stem: "壬", branch: "子", stemTenGod: "偏印", branchMainTenGod: "正印", hiddenStems: [{ stem: "癸", tenGod: "正印", role: "主气" }] },
      month: { stem: "癸", branch: "亥", stemTenGod: "正印", branchMainTenGod: "偏印", hiddenStems: [{ stem: "壬", tenGod: "偏印", role: "主气" }] },
      day: { stem: "甲", branch: "戌", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }] },
      hour: { stem: "戊", branch: "辰", stemTenGod: "偏财", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }] },
    },
    stemVisibleCounts: { 偏印: 1, 正印: 1, 偏财: 1 },
    branchMainQiCounts: { 正印: 1, 偏印: 1, 偏财: 2 },
    weightedCounts: { 偏印: 1.7, 正印: 1.7, 偏财: 2.4 },
  }));

  assert.equal(inner.gongfang.ownershipLabel, "偏个人自主");

  const bare = buildNatalStructureSynopsis(makeVector({
    pillars: {
      year: { stem: "壬", branch: "子", stemTenGod: "偏印", branchMainTenGod: "正印", hiddenStems: [{ stem: "癸", tenGod: "正印", role: "主气" }] },
      month: { stem: "癸", branch: "亥", stemTenGod: "正印", branchMainTenGod: "偏印", hiddenStems: [{ stem: "壬", tenGod: "偏印", role: "主气" }] },
      day: { stem: "甲", branch: "寅", branchMainTenGod: "比肩", hiddenStems: [{ stem: "甲", tenGod: "比肩", role: "主气" }] },
      hour: { stem: "乙", branch: "卯", stemTenGod: "劫财", branchMainTenGod: "劫财", hiddenStems: [{ stem: "乙", tenGod: "劫财", role: "主气" }] },
    },
    stemVisibleCounts: { 偏印: 1, 正印: 1, 劫财: 1 },
    branchMainQiCounts: { 正印: 1, 偏印: 1, 比肩: 1, 劫财: 1 },
    weightedCounts: { 偏印: 1.7, 正印: 1.7, 比肩: 1.7, 劫财: 1.7 },
  }));

  assert.equal(bare.gongfang.ownershipLabel, "归属待引动");
  assert.equal(bare.gongfang.workLabel, "印比承载");
});

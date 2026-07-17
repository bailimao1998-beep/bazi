import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";
import { buildDomainStructureVerdicts } from "../../js/domain/natal/domains/buildDomainStructureVerdicts.js";

function buildReport(input) {
  const chart = calculateBazi(input);
  return buildNatalImageReport({ chart, viewModel: buildBaseBaziViewModel(chart) });
}

test("己丑癸酉甲子甲子男命：结构断语落在真实结构上", () => {
  const report = buildReport({
    birthDate: "2009-09-15", birthTime: "23:30",
    birthProvince: "北京市", birthplace: "北京",
    gender: "male", calendarType: "solar", trueSolarTime: false,
  });
  const domains = Object.fromEntries(report.twelveDomains.map((d) => [d.key, d]));

  const spouseTexts = (domains.spouse.structureVerdicts ?? []).map((v) => v.text).join("");
  assert.match(spouseTexts, /夫妻宫（日支）被月柱之支所破/);
  assert.match(spouseTexts, /日柱伏吟/);
  assert.match(spouseTexts, /财星（妻星）透于年柱干/);
  assert.ok((domains.spouse.checkPoints ?? []).length >= 1);

  const parentTexts = (domains.parents.structureVerdicts ?? []).map((v) => v.text).join("");
  assert.match(parentTexts, /日主与年干相合/);

  const careerTexts = (domains.career.structureVerdicts ?? []).map((v) => v.text).join("");
  assert.match(careerTexts, /官星藏于月柱支，其根又被破/);

  const healthTexts = (domains.health.structureVerdicts ?? []).map((v) => v.text).join("");
  assert.match(healthTexts, /受破所伤/);
  assert.doesNotMatch(healthTexts, /受冲/);
  assert.match(healthTexts, /非病断/);

  const wealthTexts = (domains.wealth.structureVerdicts ?? []).map((v) => v.text).join("");
  assert.match(wealthTexts, /日主亲合财星/);
});

test("断语安全纪律：无死亡红线词、无岁运字样", () => {
  const report = buildReport({
    birthDate: "2009-09-15", birthTime: "23:30",
    birthProvince: "北京市", birthplace: "北京",
    gender: "male", calendarType: "solar", trueSolarTime: false,
  });
  const all = report.twelveDomains
    .flatMap((d) => (d.structureVerdicts ?? []).map((v) => v.text).concat(d.checkPoints ?? []))
    .join("");
  assert.doesNotMatch(all, /横死|自杀|自残|夭折|丧命|必死|离婚|死亡/);
  assert.doesNotMatch(all, /大运|流年|流月|岁运/);
});

test("无对应结构不出断语：干净盘不硬凑", () => {
  const verdicts = buildDomainStructureVerdicts({
    pillars: {
      year: { stem: "丙", branch: "寅", stemTenGod: "食神", branchMainTenGod: "比肩", hiddenStems: [{ stem: "甲", tenGod: "比肩", role: "主气" }] },
      month: { stem: "庚", branch: "寅", stemTenGod: "七杀", branchMainTenGod: "比肩", hiddenStems: [{ stem: "甲", tenGod: "比肩", role: "主气" }] },
      day: { stem: "甲", branch: "辰", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }] },
      hour: { stem: "乙", branch: "亥", stemTenGod: "劫财", branchMainTenGod: "偏印", hiddenStems: [{ stem: "壬", tenGod: "偏印", role: "主气" }] },
    },
    relations: [],
    dayMaster: { stem: "甲" },
    gender: "male",
  });

  assert.equal(verdicts.spouse?.verdicts?.some((v) => /被.*所(破|冲|穿|刑)/.test(v.text)) ?? false, false);
  assert.ok((verdicts.movement?.verdicts ?? []).some((v) => /原局地支无冲/.test(v.text)));
});

test("四项登记断法：库物已透+印禄相随+暗合+财归属岁运", async () => {
  // 宋庆龄盘：辰水库癸透（库物已透）＋官印相连（印禄相随）
  const song = buildDomainStructureVerdicts({
    pillars: {
      year: { stem: "壬", branch: "辰", stemTenGod: "偏印", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }, { stem: "癸", tenGod: "正印" }] },
      month: { stem: "癸", branch: "丑", stemTenGod: "正印", branchMainTenGod: "正财", hiddenStems: [{ stem: "己", tenGod: "正财", role: "主气" }, { stem: "辛", tenGod: "正官" }] },
      day: { stem: "甲", branch: "子", branchMainTenGod: "正印", hiddenStems: [{ stem: "癸", tenGod: "正印", role: "主气" }] },
      hour: { stem: "甲", branch: "子", stemTenGod: "比肩", branchMainTenGod: "正印", hiddenStems: [{ stem: "癸", tenGod: "正印", role: "主气" }] },
    },
    relations: [], dayMaster: { stem: "甲" }, gender: "female", strengthState: "weak",
  });
  const songAll = Object.values(song).flatMap((e) => e.verdicts.map((v) => v.text)).join("\n");
  assert.match(songAll, /库中癸（正印）已透于天干——库不闭锁/);
  assert.match(songAll, /官印紧贴成链|官印相连，印有官护/);
  assert.match(songAll, /印禄相随/);

  // 暗合：男命财星藏巳中庚、时干乙与之乙庚暗合
  const secret = buildDomainStructureVerdicts({
    pillars: {
      year: { stem: "戊", branch: "午", stemTenGod: "食神", branchMainTenGod: "伤官", hiddenStems: [{ stem: "丁", tenGod: "伤官", role: "主气" }] },
      month: { stem: "丁", branch: "巳", stemTenGod: "伤官", branchMainTenGod: "食神", hiddenStems: [{ stem: "丙", tenGod: "食神", role: "主气" }, { stem: "庚", tenGod: "偏财" }] },
      day: { stem: "甲", branch: "戌", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }] },
      hour: { stem: "乙", branch: "亥", stemTenGod: "劫财", branchMainTenGod: "偏印", hiddenStems: [{ stem: "壬", tenGod: "偏印", role: "主气" }] },
    },
    relations: [], dayMaster: { stem: "甲" }, gender: "male", strengthState: "strong",
  });
  const spouseText = (secret.spouse?.verdicts ?? []).map((v) => v.text).join("\n");
  assert.match(spouseText, /暗合——姻缘有暗线牵引/);

  // 财归属入岁运：劫财临流年干＋原局财在月干（公家位）
  const { buildStageStructureVerdicts } = await import("../../js/domain/transit/buildStageStructureVerdicts.js");
  const stage = buildStageStructureVerdicts({
    stage: "year",
    item: { stem: "丁", branch: "酉", tenGod: "劫财", branchTenGod: "正财", relationToNatal: [] },
    dayMaster: { stem: "丙" }, strengthState: "weak",
    natalPillars: {
      year: { stem: "壬", stemTenGod: "七杀", branch: "子", branchMainTenGod: "正官" },
      month: { stem: "庚", stemTenGod: "偏财", branch: "戌", branchMainTenGod: "食神" },
      day: { stem: "丙", branch: "子", branchMainTenGod: "正官" },
      hour: { stem: "丁", stemTenGod: "劫财", branch: "酉", branchMainTenGod: "正财" },
    },
    upperLayers: [],
  });
  const stageText = stage.map((v) => v.text).join("\n");
  assert.match(stageText, /劫财临年干而原局财星坐公家位/);
});

test("断法收口批次：合闭库+财星暗合+原局驿马桃花+岁运闭库暗合", async () => {
  // 宋庆龄盘（补子丑合结构）：丑金库被子合闭＋配偶星入库
  const song = buildDomainStructureVerdicts({
    pillars: {
      year: { stem: "壬", branch: "辰", stemTenGod: "偏印", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }, { stem: "癸", tenGod: "正印" }] },
      month: { stem: "癸", branch: "丑", stemTenGod: "正印", branchMainTenGod: "正财", hiddenStems: [{ stem: "己", tenGod: "正财", role: "主气" }, { stem: "辛", tenGod: "正官" }] },
      day: { stem: "甲", branch: "子", branchMainTenGod: "正印", hiddenStems: [{ stem: "癸", tenGod: "正印", role: "主气" }] },
      hour: { stem: "甲", branch: "子", stemTenGod: "比肩", branchMainTenGod: "正印", hiddenStems: [{ stem: "癸", tenGod: "正印", role: "主气" }] },
    },
    relations: [], dayMaster: { stem: "甲" }, gender: "female", strengthState: "weak",
  });
  const songAll = Object.values(song).flatMap((e) => e.verdicts.map((v) => v.text)).join("\n");
  assert.match(songAll, /金库.*被.*合闭——库中辛（正官）深藏难出/);
  assert.match(songAll, /配偶星入金库且库被合闭/);

  // 财星暗合＋原局桃花：甲日 财庚藏巳与乙暗合；日支戌（寅午戌）桃花卯在盘
  const secret = buildDomainStructureVerdicts({
    pillars: {
      year: { stem: "戊", branch: "卯", stemTenGod: "偏财", branchMainTenGod: "劫财", hiddenStems: [{ stem: "乙", tenGod: "劫财", role: "主气" }] },
      month: { stem: "丁", branch: "巳", stemTenGod: "伤官", branchMainTenGod: "食神", hiddenStems: [{ stem: "丙", tenGod: "食神", role: "主气" }, { stem: "庚", tenGod: "七杀" }] },
      day: { stem: "甲", branch: "戌", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }] },
      hour: { stem: "乙", branch: "亥", stemTenGod: "劫财", branchMainTenGod: "偏印", hiddenStems: [{ stem: "壬", tenGod: "偏印", role: "主气" }] },
    },
    relations: [], dayMaster: { stem: "甲" }, gender: "male", strengthState: "strong",
  });
  const secretAll = Object.values(secret).flatMap((e) => e.verdicts.map((v) => v.text)).join("\n");
  assert.match(secretAll, /原局自带桃花（卯支在盘）/);

  // 岁运侧：运支酉合原局辰库（闭库）＋运干乙暗合原局巳中庚官
  const { buildStageStructureVerdicts } = await import("../../js/domain/transit/buildStageStructureVerdicts.js");
  const closing = buildStageStructureVerdicts({
    stage: "year",
    item: { stem: "乙", branch: "酉", tenGod: "劫财", branchTenGod: "正官", relationToNatal: [] },
    dayMaster: { stem: "甲" }, strengthState: "strong",
    natalPillars: {
      year: { stem: "戊", branch: "辰", stemTenGod: "偏财", branchMainTenGod: "偏财", hiddenStems: [{ stem: "戊", tenGod: "偏财", role: "主气" }, { stem: "癸", tenGod: "正印" }] },
      month: { stem: "丁", branch: "巳", stemTenGod: "伤官", branchMainTenGod: "食神", hiddenStems: [{ stem: "丙", tenGod: "食神", role: "主气" }, { stem: "庚", tenGod: "七杀" }] },
      day: { stem: "甲", branch: "寅", branchMainTenGod: "比肩", hiddenStems: [{ stem: "甲", tenGod: "比肩", role: "主气" }] },
      hour: { stem: "丙", branch: "子", stemTenGod: "食神", branchMainTenGod: "正印", hiddenStems: [{ stem: "癸", tenGod: "正印", role: "主气" }] },
    },
    upperLayers: [],
  });
  const closingText = closing.map((v) => v.text).join("\n");
  assert.match(closingText, /运支酉合原局年支辰（水库）——合主闭/);
  assert.match(closingText, /运干乙暗合原局月支所藏庚（七杀）/);
});

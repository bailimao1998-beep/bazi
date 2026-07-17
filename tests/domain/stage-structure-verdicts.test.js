import test from "node:test";
import assert from "node:assert/strict";

import { buildStageStructureVerdicts } from "../../js/domain/transit/buildStageStructureVerdicts.js";

test("岁运断语：干星主线+宫位引动+得根+强弱方向", () => {
  const verdicts = buildStageStructureVerdicts({
    stage: "year",
    item: {
      stem: "丙",
      branch: "午",
      tenGod: "正官",
      branchTenGod: "七杀",
      relationToNatal: [
        { type: "冲", natalPillar: "时支子", natalBranch: "子", description: "冲时支子" },
      ],
    },
    dayMaster: { stem: "辛" },
    strengthState: "strong",
  });
  const texts = verdicts.map((v) => v.text).join("\n");
  assert.match(texts, /丙正官临年干/);
  assert.match(texts, /子女宫被冲/);
  assert.match(texts, /用事之运/);
  for (const entry of verdicts) {
    assert.ok(
      (entry.text.match(/——/g) ?? []).length <= 1,
      `断语内破折号超过一处: ${entry.text}`,
    );
  }
});

test("岁运断语：日主得根与身弱帮身口径", () => {
  const verdicts = buildStageStructureVerdicts({
    stage: "luck",
    item: { stem: "庚", branch: "申", tenGod: "劫财", branchTenGod: "劫财", relationToNatal: [] },
    dayMaster: { stem: "辛" },
    strengthState: "weak",
  });
  const texts = verdicts.map((v) => v.text).join("\n");
  assert.match(texts, /日主于申得根/);
  assert.match(texts, /身弱之命尤其受用/);
  assert.match(texts, /帮身之运/);
});

test("岁运断语安全纪律：无红线词", () => {
  const verdicts = buildStageStructureVerdicts({
    stage: "month",
    item: {
      stem: "乙", branch: "未", tenGod: "偏财", branchTenGod: "偏印",
      relationToNatal: [
        { type: "穿", natalPillar: "日支子", natalBranch: "子", description: "穿日支" },
        { type: "刑", natalPillar: "月支戌", natalBranch: "戌", description: "刑月支" },
      ],
    },
    dayMaster: { stem: "辛" },
    strengthState: "balanced",
  });
  const texts = verdicts.map((v) => v.text).join("");
  assert.match(texts, /夫妻宫被穿害/);
  assert.match(texts, /门户宫逢刑/);
  assert.doesNotMatch(texts, /横死|自杀|自残|夭折|丧命|必死|死亡|离婚/);
});

test("身弱丙寅运（甲日癸月）：夺食入断、半帮半泄不说全帮、食神线打折", () => {
  const verdicts = buildStageStructureVerdicts({
    stage: "luck",
    item: { stem: "丙", branch: "寅", tenGod: "食神", branchTenGod: "比肩", relationToNatal: [] },
    dayMaster: { stem: "甲" },
    strengthState: "weak",
    natalPillars: {
      year: { stem: "己", stemTenGod: "正财" },
      month: { stem: "癸", stemTenGod: "正印" },
      day: { stem: "甲" },
      hour: { stem: "甲", stemTenGod: "比肩" },
    },
  });
  const texts = verdicts.map((v) => v.text).join("\n");
  assert.match(texts, /夺食之象/);
  assert.match(texts, /唯身弱泄秀耗神/);
  assert.match(texts, /半帮半泄|支下帮身、干上费神/);
  assert.doesNotMatch(texts, /帮身之运，先稳后进/);
});

test("跨层联动：流年丙食神制流月庚杀＋寅午半合入断", () => {
  const verdicts = buildStageStructureVerdicts({
    stage: "month",
    item: { stem: "庚", branch: "寅", tenGod: "七杀", branchTenGod: "比肩", relationToNatal: [] },
    dayMaster: { stem: "甲" },
    strengthState: "weak",
    natalPillars: { month: { stem: "壬", stemTenGod: "偏印" } },
    upperLayers: [
      { label: "流年", item: { stem: "丙", branch: "午", tenGod: "食神" } },
    ],
  });
  const texts = verdicts.map((v) => v.text).join("\n");
  assert.match(texts, /食神制杀之象/);
  assert.match(texts, /寅与流年支午半合火局/);
});

test("五合优先于克：戊印合癸食走合绊夺食口径", () => {
  const verdicts = buildStageStructureVerdicts({
    stage: "luck",
    item: { stem: "癸", branch: "亥", tenGod: "食神", branchTenGod: "伤官", relationToNatal: [] },
    dayMaster: { stem: "辛" },
    strengthState: "strong",
    natalPillars: { year: { stem: "戊", stemTenGod: "正印" } },
  });
  const texts = verdicts.map((v) => v.text).join("\n");
  assert.match(texts, /合绊夺食之象/);
  assert.doesNotMatch(texts, /被原局年干戊所克/);
});

test("同干承上合并成一条：主线内容与同气加力同句", () => {
  const verdicts = buildStageStructureVerdicts({
    stage: "year",
    item: { stem: "丙", branch: "午", tenGod: "食神", branchTenGod: "伤官", relationToNatal: [] },
    dayMaster: { stem: "甲" },
    strengthState: "weak",
    natalPillars: {},
    upperLayers: [{ label: "大运", item: { stem: "丙", branch: "寅", tenGod: "食神" } }],
  });
  const first = verdicts[0]?.text ?? "";
  assert.match(first, /丙食神临年干，与大运同干/);
  assert.match(first, /表达与产出的窗口打开/);
  assert.match(first, /上下同气，此题层层加力/);
  assert.match(first, /唯身弱泄秀耗神/);
  // 午寅半合火局照断
  const texts = verdicts.map((v) => v.text).join("\n");
  assert.match(texts, /午与大运支寅半合火局/);
});

test("两宫齐冲合并成一条加重断语，不再零碎两句或挤掉一句", () => {
  const verdicts = buildStageStructureVerdicts({
    stage: "year",
    item: {
      stem: "丙", branch: "午", tenGod: "食神", branchTenGod: "伤官",
      relationToNatal: [
        { type: "冲", natalPillar: "日支子", natalBranch: "子", description: "午冲日支子" },
        { type: "冲", natalPillar: "时支子", natalBranch: "子", description: "午冲时支子" },
      ],
    },
    dayMaster: { stem: "甲" },
    strengthState: "weak",
    natalPillars: { month: { stem: "癸", stemTenGod: "正印" } },
    upperLayers: [{ label: "大运", item: { stem: "丙", branch: "寅", tenGod: "食神" } }],
  });
  const texts = verdicts.map((v) => v.text).join("\n");
  assert.match(texts, /夫妻宫、子女宫同被冲——两宫齐动/);
  assert.doesNotMatch(texts, /夫妻宫被冲——此宫之事/);
  // 夺食、半合、方向线都还在
  assert.match(texts, /夺食之象/);
  assert.match(texts, /半合火局/);
  assert.match(texts, /耗身之运|量力而行/);
});

test("三维度：透干引动+冲开墓库+驿马桃花", () => {
  const natalPillars = {
    year: { stem: "癸", branch: "酉", stemTenGod: "偏财", hiddenStems: [{ stem: "辛", tenGod: "食神", role: "主气" }] },
    month: { stem: "辛", branch: "酉", stemTenGod: "食神", hiddenStems: [{ stem: "辛", tenGod: "食神", role: "主气" }] },
    day: { stem: "己", branch: "亥", hiddenStems: [{ stem: "壬", tenGod: "正财", role: "主气" }, { stem: "甲", tenGod: "正官" }] },
    hour: { stem: "戊", branch: "辰", stemTenGod: "劫财", hiddenStems: [{ stem: "戊", tenGod: "劫财", role: "主气" }, { stem: "癸", tenGod: "偏财" }] },
  };
  const opened = buildStageStructureVerdicts({
    stage: "year",
    item: { stem: "甲", branch: "戌", tenGod: "正官", branchTenGod: "劫财",
      relationToNatal: [{ type: "冲", natalPillar: "时支辰", description: "戌冲辰" }] },
    dayMaster: { stem: "己" }, strengthState: "weak", natalPillars, upperLayers: [],
  });
  const openedTexts = opened.map((v) => v.text).join("\n");
  assert.match(openedTexts, /运干甲引出原局日支所藏正官/);
  assert.match(openedTexts, /冲开原局时支辰（水库）——库中癸（偏财）翻出/);

  const horse = buildStageStructureVerdicts({
    stage: "year",
    item: { stem: "丁", branch: "巳", tenGod: "偏印", branchTenGod: "正印", relationToNatal: [] },
    dayMaster: { stem: "己" }, strengthState: "weak", natalPillars, upperLayers: [],
  });
  assert.match(horse.map((v) => v.text).join("\n"), /巳为驿马/);

  const flower = buildStageStructureVerdicts({
    stage: "year",
    item: { stem: "庚", branch: "子", tenGod: "伤官", branchTenGod: "偏财", relationToNatal: [] },
    dayMaster: { stem: "己" }, strengthState: "weak", natalPillars, upperLayers: [],
  });
  assert.match(flower.map((v) => v.text).join("\n"), /子为桃花/);
});

test("原局缺口修复：财劫并透+夫妻宫坐星+夫星不现兜底", async () => {
  const { buildDomainStructureVerdicts } = await import("../../js/domain/natal/domains/buildDomainStructureVerdicts.js");
  // 1972坤：庚财透月+丁劫透时 → 财劫并透断语
  const v1 = buildDomainStructureVerdicts({
    pillars: {
      year: { stem: "壬", branch: "子", stemTenGod: "七杀", branchMainTenGod: "正官", hiddenStems: [{ stem: "癸", tenGod: "正官", role: "主气" }] },
      month: { stem: "庚", branch: "戌", stemTenGod: "偏财", branchMainTenGod: "食神", hiddenStems: [{ stem: "戊", tenGod: "食神", role: "主气" }] },
      day: { stem: "丙", branch: "子", branchMainTenGod: "正官", hiddenStems: [{ stem: "癸", tenGod: "正官", role: "主气" }] },
      hour: { stem: "丁", branch: "酉", stemTenGod: "劫财", branchMainTenGod: "正财", hiddenStems: [{ stem: "辛", tenGod: "正财", role: "主气" }] },
    },
    relations: [], dayMaster: { stem: "丙" }, gender: "female", strengthState: "weak",
  });
  const wealth1 = (v1.wealth?.verdicts ?? []).map((v) => v.text).join("");
  assert.match(wealth1, /财与比劫并透——明财明劫/);
  const spouse1 = (v1.spouse?.verdicts ?? []).map((v) => v.text).join("");
  assert.match(spouse1, /夫妻宫坐正官/);

  // 丁火坤命全盘无官：夫星不现兜底
  const v2 = buildDomainStructureVerdicts({
    pillars: {
      year: { stem: "丁", branch: "巳", stemTenGod: "比肩", branchMainTenGod: "劫财", hiddenStems: [{ stem: "丙", tenGod: "劫财", role: "主气" }] },
      month: { stem: "丁", branch: "未", stemTenGod: "比肩", branchMainTenGod: "食神", hiddenStems: [{ stem: "己", tenGod: "食神", role: "主气" }] },
      day: { stem: "丁", branch: "卯", branchMainTenGod: "偏印", hiddenStems: [{ stem: "乙", tenGod: "偏印", role: "主气" }] },
      hour: { stem: "乙", branch: "巳", stemTenGod: "偏印", branchMainTenGod: "劫财", hiddenStems: [{ stem: "丙", tenGod: "劫财", role: "主气" }] },
    },
    relations: [], dayMaster: { stem: "丁" }, gender: "female", strengthState: "strong",
  });
  const spouse2 = (v2.spouse?.verdicts ?? []).map((v) => v.text).join("");
  assert.match(spouse2, /官星（夫星）不现于原局/);
  assert.match(spouse2, /夫妻宫坐偏印——偏星得正位/);
});

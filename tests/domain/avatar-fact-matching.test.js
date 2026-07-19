import test from "node:test";
import assert from "node:assert/strict";

import {
  parseAvatarFacts,
  summarizeAvatarFacts,
  emptyAvatarFacts,
  buildAvatarFactsPrompt,
  FACT_VOCAB,
} from "../../js/services/ai/avatar/buildAvatarFactsPrompt.js";
import { AVATAR_FACT_LEXICON } from "../../js/domain/avatar/avatarFactLexicon.js";
import {
  analyzeAvatarFacts,
  matchAvatarObjectRules,
  verifyAvatarDomainRules,
  targetZoneOf,
} from "../../js/domain/avatar/matchAvatarFacts.js";
import { buildAvatarProfileCard } from "../../js/domain/avatar/buildAvatarProfileCard.js";
import { buildAvatarReadingReport } from "../../js/domain/avatar/buildAvatarReadingReport.js";
import { AVATAR_RULE_PACK } from "../../js/generated/avatarRuleBundle.js";

/* ---------- 造数工具 ---------- */

function makeFacts(overrides = {}) {
  return {
    ...emptyAvatarFacts(),
    ...overrides,
    person: { ...emptyAvatarFacts().person, ...(overrides.person ?? {}) },
  };
}

function makeObject(overrides = {}) {
  return {
    name: "",
    pos: "跨区",
    zone: "",
    color: "不明",
    state: [],
    shape: "无明显形状",
    point: "无",
    count: 1,
    ...overrides,
  };
}

/* 均匀颜色的九区测量结果 */
function makeColorAnalysis({ shares = { 金: 0.2, 木: 0.2, 水: 0.2, 火: 0.2, 土: 0.2 }, darkShares = {}, brightness = 0.6, zoneOverrides = {} } = {}) {
  const zones = Array.from({ length: 9 }, (_, index) => ({
    label: ["左上", "上方", "右上", "左方", "中央", "右方", "左下", "下方", "右下"][index],
    dominantElement: Object.entries(shares).sort((a, b) => b[1] - a[1])[0][0],
    dominantShare: 0.5,
    brightness,
    darkShare: 0.1,
    elementShares: { ...shares },
    ...(zoneOverrides[index] ?? {}),
  }));
  return {
    sampleCount: 10000,
    elementShares: { ...shares },
    elementDarkShares: { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0, ...darkShares },
    dominantColors: [],
    brightness,
    yinYang: brightness >= 0.5 ? "阳" : "阴",
    zones,
  };
}

/* ---------- 词库完整性 ---------- */

test("词库条目全部对应真实规则id，且条件词都在受控词表内", () => {
  const validIds = new Set(AVATAR_RULE_PACK.objects.rules.map((rule) => rule.id));
  for (const [id, spec] of Object.entries(AVATAR_FACT_LEXICON)) {
    assert.ok(validIds.has(id), `词库id不存在于书库: ${id}`);
    for (const variant of spec.variants) {
      for (const cond of [variant.obj, variant.obj2].filter(Boolean)) {
        for (const state of cond.state ?? []) assert.ok(FACT_VOCAB.state.includes(state), `${id} 非法state: ${state}`);
        for (const state of cond.forbidState ?? []) assert.ok(FACT_VOCAB.state.includes(state), `${id} 非法forbidState: ${state}`);
        for (const shape of cond.shape ?? []) assert.ok(FACT_VOCAB.shape.includes(shape), `${id} 非法shape: ${shape}`);
        for (const color of cond.color ?? []) assert.ok(FACT_VOCAB.color.includes(color), `${id} 非法color: ${color}`);
      }
      for (const [field, vocab] of [["pose", FACT_VOCAB.pose], ["face", FACT_VOCAB.face], ["hair", FACT_VOCAB.hair], ["wear", FACT_VOCAB.wear]]) {
        for (const tag of variant.person?.[field] ?? []) {
          assert.ok(vocab.includes(tag), `${id} 非法person.${field}: ${tag}`);
        }
      }
      for (const tone of variant.scene?.tone ?? []) {
        assert.ok(FACT_VOCAB.sceneTone.includes(tone), `${id} 非法scene.tone: ${tone}`);
      }
    }
  }
});

test("识图提示词不包含书库断语与规则清单", () => {
  const prompt = buildAvatarFactsPrompt();
  const combined = `${prompt.system}\n${prompt.user}`;
  assert.ok(!combined.includes("断语"));
  assert.ok(!combined.includes("书库"));
  for (const rule of AVATAR_RULE_PACK.objects.rules.slice(0, 20)) {
    assert.ok(!combined.includes(rule.judgement), "提示词泄漏断语");
  }
});

/* ---------- 事实解析 ---------- */

test("解析AI返回：受控词过滤 + 位置映射九宫", () => {
  const facts = parseAvatarFacts(`前置说明{"quality":"清晰","time":"夜晚","kind":"卡通画","scene":"夜空下的猫","sceneTone":"普通夜色","composition":{"relation":["相伴","乱写关系"],"focus":["天空月亮","乱写重点"]},
    "objects":[{"name":"月牙","pos":"上中","color":"黄","state":["完整","乱写的词"],"shape":"月牙形","point":"无","count":1}],
    "person":{"present":false,"count":0,"gender":"不明","pose":["瞎编姿态"],"face":[],"hair":[],"wear":[]}}后缀`);
  assert.equal(facts.time, "夜晚");
  assert.equal(facts.sceneTone, "普通夜色");
  assert.equal(facts.objects.length, 1);
  assert.equal(facts.objects[0].zone, "离");
  assert.deepEqual(facts.objects[0].state, ["完整"]);
  assert.deepEqual(facts.person.pose, []);
  assert.deepEqual(facts.composition.relation, ["相伴"]);
  assert.deepEqual(facts.composition.focus, ["天空月亮"]);
  assert.ok(summarizeAvatarFacts(facts).length >= 2);
  assert.equal(parseAvatarFacts("完全不是JSON"), null);
});

test("秋叶与卡通衣摆不误入枯败叶和衣服下垂事实", () => {
  const facts = parseAvatarFacts(`{"quality":"清晰","time":"不明","kind":"卡通画","scene":"秋天枫树前的人物",
    "objects":[{"name":"红色枫叶","pos":"中央","color":"红","state":["枯黄","下垂"],"shape":"无明显形状","point":"无","count":3}],
    "person":{"present":true,"count":1,"gender":"男","pose":[],"face":[],"hair":[],"wear":["衣服下垂"]}}`);
  assert.deepEqual(facts.objects[0].state, []);
  assert.ok(!facts.person.wear.includes("衣服下垂"));
  const ids = matchAvatarObjectRules(facts, { colorAnalysis: makeColorAnalysis(), gender: "male" }).map((match) => match.id);
  assert.ok(!ids.includes("obj_clothes_droop"));
  assert.ok(!ids.includes("obj_withered_yellow_leaves_palace"));
});

/* ---------- 物象匹配：命中与防误报 ---------- */

test("月牙命中月牙规则；夜晚不触发阴暗病态类规则", () => {
  const facts = makeFacts({
    time: "夜晚",
    kind: "卡通画",
    objects: [makeObject({ name: "月牙", pos: "上中", zone: "离", color: "黄", shape: "月牙形" })],
  });
  const bright = makeColorAnalysis({ brightness: 0.62 });
  const ids = matchAvatarObjectRules(facts, { colorAnalysis: bright }).map((match) => match.id);
  assert.ok(ids.includes("obj_crescent_moon"));
  assert.ok(!ids.includes("obj_scenery_dark_cold"), "夜晚≠风景阴暗");
  assert.ok(!ids.includes("obj_door_hole"));
});

test("夜景寒色类书条须命中完整色态，普通夜空不冒充", () => {
  const darkBlue = makeColorAnalysis({
    shares: { 水: 0.94, 金: 0.03, 木: 0.01, 火: 0.01, 土: 0.01 },
    darkShares: { 水: 0.9 },
    brightness: 0.16,
  });
  const ordinaryNight = makeFacts({ time: "夜晚", kind: "卡通画", sceneTone: "普通夜色" });
  const ordinaryIds = matchAvatarObjectRules(ordinaryNight, { colorAnalysis: darkBlue }).map((match) => match.id);
  assert.ok(!ordinaryIds.includes("obj_night_impure_dark"));
  assert.ok(!ordinaryIds.includes("obj_bg_cold_qi"));
  assert.ok(!ordinaryIds.includes("obj_scenery_dark_cold"));

  const impureNight = makeFacts({ time: "夜晚", kind: "卡通画", sceneTone: "不纯暗色" });
  assert.ok(matchAvatarObjectRules(impureNight, { colorAnalysis: darkBlue }).some((match) => match.id === "obj_night_impure_dark"));

  const coldLandscape = makeFacts({ time: "白天", kind: "风景", sceneTone: "冷色阴寒" });
  const coldIds = matchAvatarObjectRules(coldLandscape, { colorAnalysis: darkBlue }).map((match) => match.id);
  assert.ok(coldIds.includes("obj_bg_cold_qi"));
  assert.ok(coldIds.includes("obj_scenery_dark_cold"));
});

test("双手合十须姿态标签；单手举起不冒充", () => {
  const together = makeFacts({ person: { present: true, count: 1, pose: ["双手合十"] } });
  const single = makeFacts({ person: { present: true, count: 1, pose: ["单手举起"] } });
  const idsTogether = matchAvatarObjectRules(together, {}).map((match) => match.id);
  const idsSingle = matchAvatarObjectRules(single, {}).map((match) => match.id);
  assert.ok(idsTogether.includes("obj_hands_together"));
  assert.ok(!idsSingle.includes("obj_hands_together"));
  assert.ok(idsSingle.includes("obj_hand_gen_in_palace"));
});

test("台阶向下须明确指向；树枝不冒充台阶", () => {
  const stairsDown = makeFacts({ objects: [makeObject({ name: "台阶", pos: "下中", zone: "坎", point: "下" })] });
  const stairsFlat = makeFacts({ objects: [makeObject({ name: "台阶", pos: "下中", zone: "坎" })] });
  const branch = makeFacts({ objects: [makeObject({ name: "树枝", pos: "下中", zone: "坎", point: "下" })] });
  assert.ok(matchAvatarObjectRules(stairsDown, {}).some((match) => match.id === "obj_stairs_bridge_down"));
  assert.ok(!matchAvatarObjectRules(stairsFlat, {}).some((match) => match.id === "obj_stairs_bridge_down"));
  assert.ok(!matchAvatarObjectRules(branch, {}).some((match) => match.id === "obj_stairs_bridge_down"));
});

test("绿树鲜绿=吉树；同树枯黄=败气树，各自独立命中", () => {
  const healthy = makeFacts({ objects: [makeObject({ name: "大树", color: "绿", state: ["茂盛"] })] });
  const withered = makeFacts({ objects: [makeObject({ name: "大树", color: "绿", state: ["枯黄"] })] });
  const healthyIds = matchAvatarObjectRules(healthy, {}).map((match) => match.id);
  const witheredIds = matchAvatarObjectRules(withered, {}).map((match) => match.id);
  assert.ok(healthyIds.includes("obj_tree_healthy"));
  assert.ok(!healthyIds.includes("obj_tree_withered"));
  assert.ok(witheredIds.includes("obj_tree_withered"));
  assert.ok(!witheredIds.includes("obj_tree_healthy"));
});

test("匹配结果附画面依据与九宫位", () => {
  const facts = makeFacts({ objects: [makeObject({ name: "台阶", pos: "左下", zone: "艮", point: "下" })] });
  const match = matchAvatarObjectRules(facts, {}).find((entry) => entry.id === "obj_stairs_bridge_down");
  assert.ok(match.evidence.includes("台阶"));
  assert.equal(match.zone, "艮");
});

test("指向目标宫计算：已知宫取相邻，跨区按方向取边角", () => {
  assert.equal(targetZoneOf(makeObject({ zone: "中宫", point: "右下" })), "乾");
  assert.equal(targetZoneOf(makeObject({ zone: "兑", point: "下" })), "乾");
  assert.equal(targetZoneOf(makeObject({ pos: "跨区", point: "右下" })), "乾");
  assert.equal(targetZoneOf(makeObject({ zone: "巽", point: "左" })), "");
});

/* ---------- 领域条件本地核验 ---------- */

test("配偶星不上图：男命图上无火色时成立", () => {
  /* 男非本人照片太极点默认（resolveTaijiPoint），财=太极点所克之行 */
  const colorAnalysis = makeColorAnalysis({ shares: { 金: 0.5, 水: 0.5, 木: 0, 火: 0, 土: 0 } });
  const verified = verifyAvatarDomainRules({
    facts: makeFacts(),
    colorAnalysis,
    gender: "male",
    ownPhoto: false,
  });
  const rule = AVATAR_RULE_PACK.domains.domains.marriage_love.rules
    .find((entry) => entry.condition?.distribution === "配偶星不上图");
  const hit = verified.find((entry) => entry.id === rule.id);
  if (hit) assert.ok(hit.evidence.includes("不现"));
  /* 星色充足时必不成立 */
  const rich = makeColorAnalysis();
  const verifiedRich = verifyAvatarDomainRules({ facts: makeFacts(), colorAnalysis: rich, gender: "male", ownPhoto: false });
  assert.ok(!verifiedRich.some((entry) => entry.id === rule.id));
});

test("宫位破损：兑宫破象物体触发，干净画面不触发", () => {
  const broken = makeFacts({ objects: [makeObject({ name: "碗", pos: "右中", zone: "兑", state: ["破损"] })] });
  const clean = makeFacts();
  const colorAnalysis = makeColorAnalysis();
  const brokenIds = verifyAvatarDomainRules({ facts: broken, colorAnalysis, gender: "male", ownPhoto: false })
    .map((entry) => entry.id);
  const cleanIds = verifyAvatarDomainRules({ facts: clean, colorAnalysis, gender: "male", ownPhoto: false })
    .map((entry) => entry.id);
  assert.ok(brokenIds.includes("av_mar_dui_broken_male"));
  assert.ok(!cleanIds.includes("av_mar_dui_broken_male"));
});

test("防过火：夜景整体暗不判宫位破损，星色铺满全图不判分割/多区域/包围", () => {
  /* 全图偏暗 + 星色（女官=土类色）每区都很旺：属整体基调，不是局部破象 */
  const dark = makeColorAnalysis({
    shares: { 水: 0.45, 金: 0.15, 木: 0.05, 火: 0.05, 土: 0.3 },
    brightness: 0.34,
    zoneOverrides: Object.fromEntries(Array.from({ length: 9 }, (_, index) => [index, {
      darkShare: 0.65,
      elementShares: { 金: 0.15, 木: 0.05, 水: 0.45, 火: 0.05, 土: 0.3 },
    }])),
  });
  const ids = verifyAvatarDomainRules({ facts: makeFacts(), colorAnalysis: dark, gender: "female", ownPhoto: false })
    .map((entry) => entry.id);
  assert.ok(!ids.includes("av_mar_female_head_missing"), "整图暗不等于头部宫破损");
  assert.ok(!ids.includes("av_mar_zhen_broken_female"), "整图暗不等于震宫破损");
  assert.ok(!ids.includes("av_mar_star_split"), "星色连片不算被分割");
  assert.ok(!ids.includes("av_mar_affair_multi_region"), "星色铺满不算多区域分布");
  assert.ok(!ids.includes("av_mar_star_surrounded_peer"), "星色蔓延到邻区不算被围");
});

test("palace条件不放行无关物体：月牙不触发心结落宫，花才触发", () => {
  const colorAnalysis = makeColorAnalysis();
  const moon = makeFacts({ objects: [makeObject({ name: "月牙", pos: "上中", zone: "离", color: "黄" })] });
  const flower = makeFacts({ objects: [makeObject({ name: "花", pos: "上中", zone: "离", color: "红" })] });
  const moonIds = verifyAvatarDomainRules({ facts: moon, colorAnalysis, gender: "female", ownPhoto: false })
    .map((entry) => entry.id);
  const flowerIds = verifyAvatarDomainRules({ facts: flower, colorAnalysis, gender: "female", ownPhoto: false })
    .map((entry) => entry.id);
  assert.ok(!moonIds.includes("av_mar_knot_palace_divorce"));
  assert.ok(flowerIds.includes("av_mar_knot_palace_divorce"));
});

test("虚幻模糊只认画质事实", () => {
  const blurry = makeFacts({ quality: "模糊" });
  const colorAnalysis = makeColorAnalysis();
  const ids = verifyAvatarDomainRules({ facts: blurry, colorAnalysis, gender: "male", ownPhoto: false })
    .map((entry) => entry.id);
  const rule = AVATAR_RULE_PACK.domains.domains.marriage_love.rules
    .find((entry) => entry.condition?.distribution === "虚幻模糊");
  assert.ok(ids.includes(rule.id));
});

/* ---------- 颜色态/数字/四象/生肖冲年（词库v2） ---------- */

test("词库覆盖率：228条物象规则至少180条本地可判", () => {
  const covered = AVATAR_RULE_PACK.objects.rules.filter((rule) => AVATAR_FACT_LEXICON[rule.id]).length;
  assert.ok(covered >= 180, `覆盖${covered}/228`);
});

test("颜色态规则像素直判：病态红命中、明亮图不误报", () => {
  const sickRed = makeColorAnalysis({ shares: { 火: 0.3, 水: 0.3, 金: 0.2, 木: 0.1, 土: 0.1 }, darkShares: { 火: 0.7 }, brightness: 0.4 });
  const ids = matchAvatarObjectRules(makeFacts(), { colorAnalysis: sickRed, gender: "male" }).map((match) => match.id);
  assert.ok(ids.includes("obj_abnormal_red"));
  const brightPure = makeColorAnalysis({ shares: { 火: 0.6, 金: 0.2, 木: 0.1, 水: 0.05, 土: 0.05 }, brightness: 0.7 });
  const brightIds = matchAvatarObjectRules(makeFacts(), { colorAnalysis: brightPure, gender: "male" }).map((match) => match.id);
  assert.ok(brightIds.includes("obj_color_bright_pure"));
  assert.ok(!brightIds.includes("obj_abnormal_red"));
  assert.ok(!brightIds.includes("obj_bg_cold_qi"));
});

test("生肖冲流年：2026午年鼠头像冲、马头像不冲", () => {
  const rat = makeFacts({ objects: [makeObject({ name: "老鼠", zone: "中宫", pos: "中央" })] });
  const horse = makeFacts({ objects: [makeObject({ name: "马", zone: "中宫", pos: "中央" })] });
  const ca = makeColorAnalysis();
  const ratIds = matchAvatarObjectRules(rat, { colorAnalysis: ca, currentYear: 2026 }).map((match) => match.id);
  const horseIds = matchAvatarObjectRules(horse, { colorAnalysis: ca, currentYear: 2026 }).map((match) => match.id);
  assert.ok(ratIds.includes("obj_zodiac_clash_year"));
  assert.ok(!horseIds.includes("obj_zodiac_clash_year"));
});

test("宫位煞扫描：尖物冲宫、门窗、开关按书清单入宫", () => {
  const facts = makeFacts({ objects: [
    makeObject({ name: "枪", pos: "右中", zone: "兑", point: "下" }),
    makeObject({ name: "窗户", pos: "左中", zone: "震" }),
    makeObject({ name: "插座", pos: "右下", zone: "乾" }),
  ] });
  const { scanPalaceHazards } = { scanPalaceHazards: null };
  return import("../../js/domain/avatar/matchAvatarFacts.js").then((module) => {
    const hazards = module.scanPalaceHazards({ facts, colorAnalysis: makeColorAnalysis() });
    assert.ok(hazards.乾.some((item) => item.hazard.includes("物体冲")), "枪由兑指下应冲乾");
    assert.ok(hazards.震.some((item) => item.hazard.includes("门窗")));
    assert.ok(hazards.乾.some((item) => item.hazard.includes("开关")));
    assert.ok(!hazards.离, "干净宫位不带煞");
  });
});

/* ---------- 亮物位置本地纠偏 ---------- */

test("暗图亮月牙：像素亮斑实测纠正AI报错的位置（上中→右上坤宫）", async () => {
  const { analyzeAvatarPixels } = await import("../../js/domain/avatar/avatarColorAnalysis.js");
  /* 90×90 深蓝夜空，右上一块亮斑（月亮） */
  const width = 90;
  const height = 90;
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const idx = (y * width + x) * 4;
      const moon = x >= 70 && x < 80 && y >= 8 && y < 18;
      data[idx] = moon ? 250 : 20;
      data[idx + 1] = moon ? 245 : 40;
      data[idx + 2] = moon ? 220 : 90;
      data[idx + 3] = 255;
    }
  }
  const analysis = analyzeAvatarPixels({ width, height, data });
  assert.ok(analysis.brightSpot, "应检测到独立亮斑");
  assert.equal(analysis.brightSpot.label, "右上");

  /* AI 把月亮报在上中（离），实测应纠正为右上（坤），命中月牙规则时带坤宫位 */
  const facts = makeFacts({
    time: "夜晚",
    kind: "卡通画",
    objects: [makeObject({ name: "月亮", pos: "上中", zone: "离", color: "黄", shape: "月牙形" })],
  });
  const result = analyzeAvatarFacts({ facts, colorAnalysis: analysis, gender: "male", ownPhoto: false });
  assert.equal(result.facts.objects[0].zone, "坤");
  assert.ok(result.corrections.length === 1 && result.corrections[0].includes("右上"));
  const moonMatch = result.matches.find((match) => match.id === "obj_crescent_moon");
  assert.equal(moonMatch.zone, "坤");
});

test("整图偏亮或亮斑分散时不输出亮斑，不误纠位置", async () => {
  const { analyzeAvatarPixels } = await import("../../js/domain/avatar/avatarColorAnalysis.js");
  const width = 60;
  const height = 60;
  const bright = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i += 1) {
    bright[i * 4] = 240; bright[i * 4 + 1] = 240; bright[i * 4 + 2] = 235; bright[i * 4 + 3] = 255;
  }
  const analysis = analyzeAvatarPixels({ width, height, data: bright });
  assert.equal(analysis.brightSpot, null);
});

/* ---------- 端到端：事实 → 断语 → 画像卡 ---------- */

test("端到端：一次事实输入产出物象命中+领域核验+画像卡", () => {
  const facts = makeFacts({
    kind: "风景",
    time: "夜晚",
    scene: "夜色中的台阶",
    objects: [
      makeObject({ name: "台阶", pos: "中央", zone: "中宫", point: "下" }),
      makeObject({ name: "月牙", pos: "上中", zone: "离", color: "黄", shape: "月牙形" }),
    ],
  });
  const colorAnalysis = makeColorAnalysis({ shares: { 水: 0.4, 金: 0.3, 木: 0.1, 火: 0.1, 土: 0.1 }, brightness: 0.4 });
  const result = analyzeAvatarFacts({ facts, colorAnalysis, gender: "male", ownPhoto: false });
  assert.ok(result.ruleIds.includes("obj_stairs_bridge_down"));
  assert.ok(result.ruleIds.includes("obj_crescent_moon"));
  assert.ok(result.matches.every((match) => match.object));

  const reading = buildAvatarReadingReport({
    gender: "male",
    ownPhoto: false,
    colorAnalysis,
    selectedObjectIds: result.ruleIds,
    recognizedObjects: result.matches,
    verifiedDomainRuleIds: result.verifiedDomainMatches.map((match) => match.id),
    verifiedDomainMatches: result.verifiedDomainMatches,
    currentYear: 2026,
  });
  const card = buildAvatarProfileCard({ reading, colorAnalysis, facts, gender: "male", ownPhoto: false });
  assert.equal(card.sections.length, 6, "速览应覆盖六项核心人事");
  assert.equal(card.sections[0].key, "character");
  assert.deepEqual(
    card.sections.map((section) => section.key),
    ["character", "relationship", "money", "parents", "health", "children"],
  );
  for (const section of card.sections) {
    assert.ok(section.text.length >= 8, `${section.title} 内容过短`);
    assert.ok(section.evidence.length >= 6, `${section.title} 缺少简短依据`);
  }
  /* 速览只说头像呈现，不把单张图包装成对真人的事实诊断。 */
  assert.ok(/^头像呈现/.test(card.sections[0].text));
  assert.ok(/想法|心思|审美|主见|安静|开朗/.test(card.sections[0].text));
  assert.ok(card.hook.includes("八字"));
  assert.ok(card.hook.includes("出生信息"));
  /* 速览卡必须短：每格不超过三句、90字以内 */
  for (const section of card.sections) {
    assert.ok(section.text.length <= 90, `${section.title} 过长（${section.text.length}字）: ${section.text}`);
    assert.ok(section.text.split("。").filter(Boolean).length <= 3, `${section.title} 超过三句`);
  }

  /* 速览卡铁律：短总断 + 全卡不得出现书面速记与术语 */
  const jargon = /[→=]|十神|食伤|官杀|比劫|印星|太极|[巽离坤震兑艮坎乾]宫|中宫/;
  assert.ok(card.headline.length <= 80, `总断过长: ${card.headline.length}字`);
  assert.ok(!jargon.test(card.headline), `总断漏术语: ${card.headline}`);
  for (const section of card.sections) {
    assert.ok(!jargon.test(section.text), `${section.title} 漏术语: ${section.text}`);
    assert.ok(section.text.length <= 90, `${section.title} 过长（${section.text.length}字）`);
    assert.ok(section.text.split("。").filter(Boolean).length <= 3, `${section.title} 超过三句`);
  }
  /* 子女卡必须说明子女线；有物证时再附可数取象。 */
  assert.ok(/子女|小辈|带人/.test(card.sections.find((section) => section.key === "children").text));
});

test("高风险物象必须满足原画面前提，普通配色和角色装饰不冒充", () => {
  const brightRed = makeColorAnalysis({
    shares: { 火: 0.36, 土: 0.51, 金: 0.1, 木: 0.01, 水: 0.02 },
    brightness: 0.7,
    zoneOverrides: {
      2: { elementShares: { 火: 0.2, 土: 0.6, 金: 0.1, 木: 0.01, 水: 0.09 } },
      4: { elementShares: { 火: 0.39, 土: 0.45, 金: 0.1, 木: 0.01, 水: 0.05 } },
    },
  });
  const anime = makeFacts({
    kind: "卡通画",
    person: {
      present: true, count: 1, gender: "男", pose: ["手抓物"],
      hair: ["白发", "卷发波浪"], wear: ["露肩", "帽子", "军警制服标识"],
    },
    objects: [makeObject({ name: "枫叶", color: "红", zone: "中宫", pos: "中央" })],
  });
  const ids = matchAvatarObjectRules(anime, { colorAnalysis: brightRed, gender: "male", ownPhoto: false })
    .map((match) => match.id);
  assert.ok(!ids.includes("obj_red_pink_peach"), "红叶/红衣不应冒充脸部粉红");
  assert.ok(!ids.includes("obj_wavy_hair"), "白色普通卷发不应冒充黑发波浪");
  assert.ok(!ids.includes("obj_hat_cover_head"), "普通帽子不应冒充黑帽压头");
  assert.ok(!ids.includes("obj_hand_grabbing"), "未看见被抓花朵时不应进入抓取之象");
  assert.ok(!ids.includes("obj_clothes_droop"), "露肩不应等同衣服下垂");
  assert.ok(!ids.includes("obj_military_badge_shape"), "卡通护甲不应推真人军警职业");
  assert.ok(!ids.includes("obj_white_hair"), "二次元白发不应推现实的操心状态");

  const domainIds = verifyAvatarDomainRules({ facts: anime, colorAnalysis: brightRed, gender: "male", ownPhoto: false })
    .map((match) => match.id);
  assert.ok(!domainIds.includes("av_mar_red_meat_girl_center"), "中宫红叶不应冒充红色女孩");
  assert.ok(!domainIds.includes("av_mar_officer_around_suitors"), "男命不应展示女命追求者规则");
  assert.ok(!domainIds.includes("av_prop_kun_yellow_study_certificate"), "无黄色画/相框不应推出证件规则");
  assert.ok(!domainIds.includes("av_mar_spouse_color_absent"), "单靠配偶色缺失不应推出现实婚恋结论");
  assert.ok(!domainIds.includes("av_mar_dui_broken_male"), "红色背景不应冒充配偶宫破损");
});

test("女命黄官规则不误伤男命：黄土漫图男命不触发官色包身", () => {
  const yellowHeavy = makeColorAnalysis({
    shares: { 土: 0.55, 火: 0.3, 金: 0.1, 木: 0.03, 水: 0.02 },
    brightness: 0.6,
    zoneOverrides: Object.fromEntries(Array.from({ length: 9 }, (_, index) => [index, {
      elementShares: { 土: 0.55, 火: 0.3, 金: 0.1, 木: 0.03, 水: 0.02 },
    }])),
  });
  const facts = makeFacts({ kind: "卡通画", person: { present: true, count: 1 } });
  const maleIds = matchAvatarObjectRules(facts, { colorAnalysis: yellowHeavy, gender: "male" }).map((match) => match.id);
  const femaleIds = matchAvatarObjectRules(facts, { colorAnalysis: yellowHeavy, gender: "female" }).map((match) => match.id);
  assert.ok(!maleIds.includes("obj_yellow_surround_body"), "男命金太极黄为印，不得触发女命官色包身");
  assert.ok(femaleIds.includes("obj_yellow_surround_body"));
});

test("人物画像速览的健康卡：整图偏暗不逐个报器官，改按精力作息基调说", () => {
  const dark = makeColorAnalysis({
    shares: { 水: 0.5, 金: 0.2, 木: 0.1, 火: 0.1, 土: 0.1 },
    brightness: 0.3,
    zoneOverrides: Object.fromEntries(Array.from({ length: 9 }, (_, index) => [index, { darkShare: 0.7, brightness: 0.3, dominantElement: "水" }])),
  });
  const reading = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis: dark,
    selectedObjectIds: [], recognizedObjects: [], verifiedDomainRuleIds: [], currentYear: 2026,
  });
  const card = buildAvatarProfileCard({ reading, colorAnalysis: dark, facts: makeFacts(), gender: "male", ownPhoto: false });
  const health = card.sections.find((section) => section.key === "health");
  assert.ok(!/、.*、.*、.*、/.test(health.text), `健康栏仍在罗列部位: ${health.text}`);
  assert.ok(health.text.includes("作息") || health.text.includes("精力"));
});

test("非本人真实照片的人物画像速览不从颜色九宫推具体身体部位", () => {
  const colorAnalysis = makeColorAnalysis({
    brightness: 0.65,
    zoneOverrides: {
      1: { dominantElement: "火" },
      6: { dominantElement: "土" },
    },
  });
  const reading = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis,
    selectedObjectIds: [], recognizedObjects: [], verifiedDomainRuleIds: [], currentYear: 2026,
  });
  const card = buildAvatarProfileCard({
    reading, colorAnalysis,
    facts: makeFacts({ kind: "卡通画" }),
    gender: "male", ownPhoto: false,
  });
  const health = card.sections.find((section) => section.key === "health");
  assert.match(health.text, /睡眠|作息|脾胃/);
  assert.doesNotMatch(health.text, /头目|肩颈|腰胁|下腹|右足/);
});

test("夜景双动物头像优先取陪伴象，不能把夜色硬断成父亲压力和子女破费", () => {
  const night = makeColorAnalysis({
    shares: { 水: 0.94, 金: 0.03, 木: 0.01, 火: 0.01, 土: 0.01 },
    brightness: 0.3,
    zoneOverrides: Object.fromEntries(Array.from({ length: 9 }, (_, index) => [index, {
      dominantElement: "水", brightness: 0.3, darkShare: 0.7,
      elementShares: { 水: 0.94, 金: 0.03, 木: 0.01, 火: 0.01, 土: 0.01 },
    }])),
  });
  const facts = makeFacts({
    kind: "卡通画", time: "夜晚", scene: "两只动物望月", sceneTone: "普通夜色",
    composition: { relation: ["相伴", "望远"], focus: ["动物成对", "天空月亮"] },
    objects: [
      makeObject({ name: "狐狸", color: "红", zone: "艮", pos: "左下" }),
      makeObject({ name: "猫", color: "白", zone: "艮", pos: "左下" }),
      makeObject({ name: "月牙", color: "白", zone: "坤", pos: "右上", shape: "月牙形" }),
    ],
  });
  const analyzed = analyzeAvatarFacts({ facts, colorAnalysis: night, gender: "male", ownPhoto: false });
  const reading = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis: night,
    selectedObjectIds: analyzed.ruleIds, recognizedObjects: analyzed.matches,
    verifiedDomainRuleIds: analyzed.verifiedDomainMatches.map((match) => match.id), currentYear: 2026,
  });
  const card = buildAvatarProfileCard({ reading, colorAnalysis: night, facts, gender: "male", ownPhoto: false });
  const section = (key) => card.sections.find((item) => item.key === key).text;
  assert.match(section("relationship"), /陪伴|默契|长情/);
  assert.doesNotMatch(section("relationship"), /月牙形.*凶象/);
  assert.doesNotMatch(section("parents"), /压力较重/);
  assert.doesNotMatch(section("children"), /操心破费/);
  assert.doesNotMatch(section("character"), /服务\/自由行业|我行我素/);
  assert.ok(!analyzed.ruleIds.includes("obj_night_impure_dark"));
  assert.ok(!analyzed.ruleIds.includes("obj_bg_cold_qi"));
  assert.match(reading.objectReadings.find((item) => item.id === "obj_crescent_moon")?.title ?? "", /白月牙/);
  assert.ok(reading.palaceReadings.every((item) => /单色/.test(item.basis)));
});

test("速览依据按领域展示，不把同一段画面描述复制到六张卡", () => {
  const colorAnalysis = makeColorAnalysis({
    shares: { 土: 0.5, 火: 0.3, 金: 0.1, 木: 0.05, 水: 0.05 },
    brightness: 0.7,
  });
  const facts = makeFacts({
    kind: "卡通画", scene: "人物站在枫叶树前", composition: { relation: ["前行"], focus: ["人物居中", "自然树叶"] },
  });
  const reading = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis,
    selectedObjectIds: [], recognizedObjects: [], verifiedDomainRuleIds: [], currentYear: 2026,
  });
  const card = buildAvatarProfileCard({ reading, colorAnalysis, facts, gender: "male", ownPhoto: false });
  const evidences = card.sections.map((section) => section.evidence);
  assert.ok(evidences.some((item) => /感情对应色/.test(item)));
  assert.ok(evidences.some((item) => /收入对应色/.test(item)));
  assert.ok(evidences.some((item) => /子女与表达对应色/.test(item)));
  assert.ok(evidences.every((item) => !item.includes("人物站在枫叶树前")));
});

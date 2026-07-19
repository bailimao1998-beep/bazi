/*
 * 人物画像卡（本地合成，零AI）："看一眼就知道大概情况"的速览卡。
 * 文风铁律：每格只出一两个短句、只给判断；不给建议、不讲方法、不引书面速记
 * （→、=、十神术语、宫名一律不上卡）。细节与依据全部留给下方分层报告。
 */
import { AVATAR_RULE_PACK } from "../../generated/avatarRuleBundle.js";
import { computeTenGodShares, resolveTaijiPoint, tenGodOfElement, tierOfShare } from "./buildAvatarLocalReport.js";

const GOD_PLAIN = {
  比劫: "朋友与自我节奏的气最重",
  食伤: "心思才艺、表达输出的气最重",
  财: "财与情缘的气最重",
  官杀: "工作与压力的气最重",
  印: "学业文书、长辈庇荫的气最重",
};

const TIER_PLAIN = { 不现: "淡", 弱: "偏淡", 平: "平稳", 旺: "活跃", 过旺: "过了头" };

/* 断语腔：直接断人，不绕弯 */
const CHARACTER_SHORT = {
  比劫: "头像呈现出主见强、重自主的一面",
  食伤: "头像呈现出心思活、重表达的一面",
  财: "头像呈现出务实、重结果的一面",
  官杀: "头像呈现出要强、重要求的一面",
  印: "头像呈现出稳重、念旧的一面",
};

const JARGON_PATTERN = /[→=]|十神|食伤|官杀|比劫|印星|太极|[巽离坤震兑艮坎乾]宫|中宫/;

function tierOf(tenGodShares, god) {
  return tierOfShare(Number(tenGodShares?.[god] ?? 0));
}

function headlineVerdict({ tenGodShares, yinYang }) {
  const ranked = Object.entries(tenGodShares ?? {})
    .filter(([, share]) => share >= 0.12)
    .sort((a, b) => b[1] - a[1]);
  const topGod = ranked[0]?.[0] ?? "";
  return `这张头像的主色主题偏${GOD_PLAIN[topGod] ?? "五色均平"}；` +
    `${yinYang === "阳" ? "整体明亮、外放" : "整体偏暗、内收"}。`;
}

/* 书库 tenGodPersonality：按主星旺弱抽书面性格断语（取不含术语的短句） */
function bookPersonalityClause(god, tier, gender) {
  const entry = AVATAR_RULE_PACK.methodology?.tenGodPersonality?.[god];
  if (!entry) return "";
  const strong = tier === "平" || tier === "旺" || tier === "过旺";
  const source = [
    strong ? entry.wang : entry.weak,
    strong ? entry[gender === "female" ? "gender_female" : "gender_male"] : "",
  ].filter(Boolean).join("；");
  const clause = String(source)
    .split(/[；。]/)
    .map((part) => part.trim())
    .filter((part) => part && !JARGON_PATTERN.test(part))[0] ?? "";
  /* 书面长句截前三个顿点段，保持卡面短 */
  return clause.split("，").slice(0, 3).join("，");
}

function isNightScenery(facts, ownPhoto) {
  return ownPhoto !== true
    && facts?.time === "夜晚"
    && /风景|卡通画|动物/.test(String(facts?.kind ?? ""));
}

function hasComposition(facts, values = []) {
  const current = [
    ...(facts?.composition?.relation ?? []),
    ...(facts?.composition?.focus ?? []),
  ];
  return values.some((value) => current.includes(value));
}

const GUA_ZONE_INDEX = { 巽: 0, 离: 1, 坤: 2, 震: 3, 中宫: 4, 兑: 5, 艮: 6, 坎: 7, 乾: 8 };

function sharePercent(tenGodShares, god) {
  return Math.round(Number(tenGodShares?.[god] ?? 0) * 100);
}

function zoneEvidence(colorAnalysis, guas = []) {
  const parts = guas.map((gua) => {
    const zone = colorAnalysis?.zones?.[GUA_ZONE_INDEX[gua]];
    if (!zone) return "";
    const color = ELEMENT_COLOR_PLAIN[zone.dominantElement] ?? "主色";
    const light = Number(zone.brightness ?? 0.5) >= 0.55 ? "偏亮" : Number(zone.darkShare ?? 0) >= 0.6 ? "偏暗" : "明暗适中";
    return `${zone.label}${color}${light}`;
  }).filter(Boolean);
  return parts.join("；");
}

function compositionEvidence(facts, values = []) {
  const relations = (facts?.composition?.relation ?? []).filter((item) => values.includes(item));
  const focus = (facts?.composition?.focus ?? []).filter((item) => values.includes(item));
  const items = [...relations, ...focus];
  return items.length ? `构图：${items.join("、")}` : "";
}

function characterText({ tenGodShares, yinYang, gender, facts, ownPhoto }) {
  const top = Object.entries(tenGodShares ?? {})
    .filter(([, share]) => share >= 0.12)
    .sort((a, b) => b[1] - a[1])[0]?.[0];
  const base = CHARACTER_SHORT[top] ?? "这人性子中和";
  const quiet = yinYang === "阴" || isNightScenery(facts, ownPhoto);
  const detailByGod = {
    比劫: quiet ? "外表安静，内里有主见，认定的事不太爱让人替自己作主" : "人前有主见，做事喜欢自己拿主意",
    食伤: quiet ? "想法多、审美和表达欲都在，但表达很挑人和场合" : "脑子转得快，喜欢新鲜感，也愿意把想法做出来",
    财: quiet ? "看着克制，心里很重实际结果和安全感" : "务实重结果，待人有分寸也讲效率",
    官杀: quiet ? "责任感强，很多压力更习惯自己压着消化" : "要强重标准，做事有推进力",
    印: quiet ? "心思细、念旧，遇事会先想稳妥再行动" : "稳重讲分寸，做事喜欢有准备、有依靠",
  };
  return `${base}；${detailByGod[top] ?? (quiet ? "性子偏静，心里有自己的想法" : "待人自然，做事有自己的节奏")}。`;
}

function stateOf(palaceReadings, gua) {
  return palaceReadings.find((item) => item.gua === gua)?.state ?? "steady";
}

/* 物象断语净化：去括号举例、"→"只留结论段 */
function cleanMeaning(text = "") {
  return String(text)
    .replace(/（[^）]*）/g, "")
    .split("→")
    .pop()
    .replaceAll("十神", "相关主题")
    .split(/[；。]/)[0]
    .trim();
}

/* 与主题相关的物象命中；速览只带最强一条，完整命中留在第二层。 */
function objectHintsFor(objectReadings = [], pattern, limit = Infinity) {
  const ruleById = new Map(AVATAR_RULE_PACK.objects.rules.map((rule) => [rule.id, rule]));
  return objectReadings
    .filter((item) => {
      const rule = ruleById.get(item.id);
      return rule && pattern.test(`${rule.judgement ?? ""}${item.meaning ?? ""}`);
    })
    .map((item) => {
      const rule = ruleById.get(item.id);
      const name = String(rule.object ?? "").split(/[（(/]/)[0].trim();
      const tag = rule.polarity === "凶" ? "凶象" : rule.polarity === "吉" ? "吉象" : "取象";
      return `图中『${name}』${tag}——${cleanMeaning(item.meaning) || "见物象卡"}`;
    })
    .slice(0, limit)
    .join("；");
}

/* 明说单身/有伴倾向（书口径：配偶星+配偶宫定婚恋状态，只报倾向不下死断） */
function companionAnimalScene(facts) {
  const animals = (facts?.objects ?? []).filter((object) => /狐狸|猫|狗|兔|鹿|鸟|动物/.test(object.name));
  const hasMoon = (facts?.objects ?? []).some((object) => /月牙|月亮|弯月|残月|新月/.test(object.name) || object.shape === "月牙形");
  return (hasComposition(facts, ["相伴", "动物成对"]) || animals.reduce((count, object) => count + Math.max(1, Number(object.count ?? 1)), 0) >= 2) && hasMoon;
}

function crescentIsSpouseSymbol({ facts, colorAnalysis, gender, ownPhoto }) {
  const taiji = resolveTaijiPoint({ gender, ownPhoto });
  const spouseGod = gender === "female" ? "官杀" : "财";
  const elementByColor = { 白: "金", 金黄: "土", 黄: "土", 青: "木", 绿: "木", 黑: "水", 蓝: "水", 红: "火", 紫: "火", 粉: "火" };
  const moon = (facts?.objects ?? []).find((object) => /月牙|月亮|弯月|残月|新月/.test(object.name) || object.shape === "月牙形");
  return Boolean(moon && taiji && tenGodOfElement(taiji.element, elementByColor[moon.color]) === spouseGod);
}

function relationshipText({ tenGodShares, gender, palaceReadings, objectReadings, facts, colorAnalysis, ownPhoto }) {
  const spouseGod = gender === "female" ? "官杀" : "财";
  const tier = tierOf(tenGodShares, spouseGod);
  const palaceState = stateOf(palaceReadings, gender === "female" ? "震" : "兑");
  let base;
  if (companionAnimalScene(facts)) base = "画面是两只动物相伴望月，感情里很看陪伴和默契；外表安静，真正投入后会比较长情，不愿将就";
  else if (tier === "不现" || tier === "弱") base = "感情上更像单身或关系尚未落定；有感觉也会先观察，确认对方是否持续投入";
  else if (tier === "过旺") base = "桃花杂——身边人多心乱，关系不专不稳";
  else if (palaceState === "pressure") base = "有关系但多摩擦——处着累，落定难";
  else if (tier === "旺") base = "异性缘旺——更像有对象或正在热络推进";
  else base = palaceState === "support"
    ? "婚恋星有位、配偶宫有扶——更像有伴或关系将成之象"
    : "感情平稳，有缘分有位置";
  const hints = crescentIsSpouseSymbol({ facts, colorAnalysis, gender, ownPhoto })
    ? objectHintsFor(objectReadings, /恋爱|感情|婚姻|对象|伴侣|桃花/, 1)
    : objectHintsFor(objectReadings.filter((item) => item.id !== "obj_crescent_moon"), /恋爱|感情|婚姻|对象|伴侣|桃花/, 1);
  return `${base}。${hints ? `${hints}。` : ""}`;
}

function moneyText({ tenGodShares, palaceReadings }) {
  const wealthTier = tierOf(tenGodShares, "财");
  const outputTier = tierOf(tenGodShares, "食伤");
  const officerTier = tierOf(tenGodShares, "官杀");
  const sealTier = tierOf(tenGodShares, "印");
  const strong = (tier) => tier === "平" || tier === "旺" || tier === "过旺";
  let money;
  if ((wealthTier === "不现" || wealthTier === "弱") && strong(outputTier)) money = "钱更靠专业、作品或手上本事慢慢换来，重在留存";
  else if (stateOf(palaceReadings, "巽") === "pressure") money = "有进项也有持续开支，钱要靠规划才能留下";
  else if (wealthTier === "旺" || wealthTier === "过旺") money = "进出动静较大，适合把机会和账目分开管";
  else if (wealthTier === "不现" || wealthTier === "弱") money = "赚钱更偏稳定积累，不像一笔到位的路子";
  else money = "收入节奏较稳，靠持续输出比靠运气更见效";
  let work;
  if (strong(officerTier) && strong(sealTier)) work = "事业看重规则、专业门槛和平台认可";
  else if (strong(outputTier)) work = "更靠技术、表达或项目交付立住";
  else if (strong(officerTier)) work = "工作上常被推到扛责任的位置";
  else work = "工作以守住现有节奏、把基础做实为主";
  return `${money}；${work}。`;
}

function parentsText({ tenGodShares, palaceReadings, facts, ownPhoto }) {
  const qianPressure = stateOf(palaceReadings, "乾") === "pressure";
  const kunPressure = stateOf(palaceReadings, "坤") === "pressure";
  const sealTier = tierOf(tenGodShares, "印");
  if (isNightScenery(facts, ownPhoto)) return "父母家庭更像各自把责任放在心里的一种相处，和父亲或男性长辈沟通偏少，但遇到事仍会互相牵挂。";
  if (qianPressure && kunPressure) return "父母两边都要照应，家事牵扯多。";
  if (qianPressure) return "父亲或男性长辈要求较重，彼此不太走黏连路线；遇到责任和原则问题，容易各自有坚持。";
  if (kunPressure) return "母亲与家事这条线牵扯较多，家里的事容易落到自己身上操心。";
  if (sealTier === "不现" || sealTier === "弱") return "长辈助力薄，凡事靠自己。";
  if (sealTier === "旺" || sealTier === "过旺") return "长辈分量重，受荫也受管。";
  return "父母家庭平稳。";
}

/* 子女数须走书中三关取象；速览先说子女缘与带人、产出主题。 */
const CHILD_COUNT_RULE_IDS = new Set(["obj_lower_two_hands", "obj_li_two_horns"]);

function childrenText({ tenGodShares, palaceReadings, objectReadings = [], facts, ownPhoto }) {
  const genPressure = stateOf(palaceReadings, "艮") === "pressure";
  const outputTier = tierOf(tenGodShares, "食伤");
  let base;
  if (isNightScenery(facts, ownPhoto) && outputTier !== "不现" && outputTier !== "弱") base = "对子女、小辈或自己带的人比较有耐心，容易投入在培养、陪伴和项目产出上";
  else if (genPressure) base = "为子女小辈下属操心破费";
  else if (outputTier === "旺" || outputTier === "过旺") base = "输出旺；未育者应在带人和作品上";
  else if (outputTier === "不现" || outputTier === "弱") base = "子女线不算早显，眼下更体现为带人、培养晚辈或项目产出；这部分不是当前生活重心";
  else base = "子女下属之事平顺";
  const countHits = objectReadings.filter((item) => CHILD_COUNT_RULE_IDS.has(item.id));
  const childHints = objectHintsFor(objectReadings, /胎|子女|生育|怀孕|姊妹|兄弟/);
  const count = countHits.length
    ? `画面有可数取象：${countHits.map((item) => item.pictureInfo).join("；")}，子女线可再细看`
    : "子女线同时映在带人、培养晚辈和项目产出上";
  return `${base}。${count}。${childHints ? `${childHints}。` : ""}`;
}

/*
 * 健康信息只在“本人真实照片 + 识图确认真人照片”时才允许落到身体部位。
 * 卡通画、风景图与他人照片里的颜色和构图都不是本人身体体征，最多作为
 * 作息、精力主题的象义提示，不能借九宫色块硬点具体器官。
 */
function healthText({ palaceReadings, yinYang, allowSpecificBodyParts = false }) {
  const bodyMap = AVATAR_RULE_PACK.jiugong.bodyMap?.map ?? {};
  const plain = { 离: "用眼与头目状态需留意", 艮: "脾胃与腿脚状态需留意", 震: "腰胁状态需留意", 坎: "睡眠精力与下腹状态需留意", 中宫: "情绪与生活节奏需留意", 巽: "肩颈筋骨状态需留意", 坤: "右肩颈状态需留意", 兑: "沟通压力与右胁状态需留意", 乾: "头部与右足状态需留意" };
  const areas = Object.keys(bodyMap)
    .map((gua) => ({ gua, name: plain[gua] ?? `${bodyMap[gua]}要留意` }));
  const watch = areas.filter((area) => stateOf(palaceReadings, area.gua) === "pressure");
  let base;
  if (!allowSpecificBodyParts) {
    base = yinYang === "阴"
      ? "精力容易被情绪和作息拖累，睡眠、脾胃与长期疲劳是重点"
      : "整体精力底子不差，但忙起来容易先乱作息，睡眠和脾胃要稳住";
  } else if (watch.length >= 5 || (yinYang === "阴" && watch.length >= 4)) {
    base = "阴气偏重，精力差，睡眠不好";
  } else if (watch.length) {
    base = `${watch.map((area) => area.name).join("；")}；其余部位九宫无受压信号`;
  } else {
    base = "身体无大碍，九宫无受压部位";
  }
  return { base, watch: allowSpecificBodyParts ? watch : [] };
}

const YEAR_THEME_SHORT = [
  [/伴侣关系|工作责任或重要选择/, "感情有动静、有选择"],
  [/桃花|感情接触/, "有桃花、有进项苗头"],
  [/工作责任、竞争/, "工作压力大、竞争多"],
  [/学习考证|手续证件/, "办证文书、长辈事有动静"],
  [/作品表达|项目交付/, "输出忙、为小辈操心"],
  [/收入、回款/, "进钱与回款是重头"],
  [/合作、同辈/, "合伙与开支要分清"],
];

function recentText(years = []) {
  const picks = years.slice(0, 2).map((year) => {
    const first = String(year.verdict ?? "").split("；")[0];
    const short = YEAR_THEME_SHORT.find(([pattern]) => pattern.test(first))?.[1] ?? first.replace(/（[^）]*）/g, "").slice(0, 14);
    const weak = first.includes("此色弱") ? "（图上此色弱，应象打折）" : "";
    return `${year.year}年${short}${weak}`;
  });
  return picks.length ? `${picks.join("；")}。` : "未取得年份序列。";
}

const ELEMENT_COLOR_PLAIN = { 金: "白金", 木: "青绿", 水: "黑蓝", 火: "红紫", 土: "黄褐" };

function clipText(source = "", max = 72) {
  const text = String(source).replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const boundary = text.slice(0, max).lastIndexOf("，");
  return `${text.slice(0, boundary >= Math.floor(max * 0.55) ? boundary : max)}…`;
}

function colorEvidence(colorAnalysis = {}) {
  const [element, share] = Object.entries(colorAnalysis.elementShares ?? {})
    .sort(([, left], [, right]) => Number(right) - Number(left))[0] ?? [];
  const color = ELEMENT_COLOR_PLAIN[element] ?? "主色";
  const percent = Math.round(Number(share ?? 0) * 100);
  const light = colorAnalysis.yinYang === "阴" ? "整体偏暗" : "整体偏亮";
  return percent ? `画面以${color}约${percent}%为主，${light}` : "颜色测量信息不足";
}

function colorThemeSignal({ tenGodShares, yinYang, colorAnalysis }) {
  const [god, share] = Object.entries(tenGodShares ?? {})
    .sort(([, left], [, right]) => Number(right) - Number(left))[0] ?? [];
  if (!god || Number(share) < 0.2) return null;
  const textByGod = {
    比劫: "头像主题更偏自主、朋友往来和合作竞争，很多事更想自己掌握节奏。",
    食伤: "头像主题更偏表达、作品、输出或带人，眼下容易把精力放在做事和呈现结果上。",
    财: "头像主题更偏结果、收入与关系互动，眼下对现实回报和人际感受会更敏感。",
    官杀: "头像主题更偏工作责任、规则与结果要求，容易有需要扛住或推进的事情。",
    印: "头像主题更偏学习、文书、长辈支持与稳定感，心里会更在意基础和把事情理顺。",
  };
  return {
    key: "current-theme",
    title: "当前主线",
    text: textByGod[god] ?? "头像的颜色主题较均衡，近期更适合从已识别物象继续细看。",
    evidence: colorEvidence({ ...colorAnalysis, yinYang }),
  };
}

function objectSignal(item) {
  const meaning = clipText(cleanMeaning(item.meaning), 48);
  return {
    key: `object-${item.id}`,
    title: `画面重点：${clipText(String(item.ruleName ?? item.title ?? "关键物象"), 20)}`,
    text: `${clipText(item.pictureInfo, 36)}。${meaning || "这项细节值得继续核对。"}。`,
    evidence: "这条只在识图确认该细节清晰可见时显示",
  };
}

function verifiedRuleSignal(rule) {
  return {
    key: `rule-${rule.id}`,
    title: rule.title,
    text: clipText(rule.text, 74),
    evidence: `画面依据：${clipText(rule.evidence, 48)}`,
  };
}

function addVerifiedRule(base, rules = [], maxLength = 86) {
  const rule = rules[0];
  if (!rule?.text) return { text: base, evidence: "" };
  const remaining = maxLength - String(base).length;
  if (remaining < 16) {
    return {
      text: clipText(base, maxLength),
      evidence: `画面依据：${clipText(rule.evidence, 48)}`,
    };
  }
  const ruleText = clipText(rule.text, Math.max(12, remaining - 9));
  return {
    text: `${base}。本图命中：${ruleText}。`,
    evidence: `画面依据：${clipText(rule.evidence, 48)}`,
  };
}

/*
 * 人物画像是直播第一屏的完整概览，不是只断三条：六项固定人事都要有话说。
 * 但每项只保留一句结论与一行依据；出现完整核验规则时再加“本图强命中”。
 * 九宫细断、全部物象与年份主题仍留给下方分层报告。
 */
function buildQuickSections({ tenGodShares, yinYang, gender, colorAnalysis, reading, facts, ownPhoto, objectReadings }) {
  const palaceReadings = reading.palaceReadings ?? [];
  const verified = reading.verifiedDomainRuleReadings ?? [];
  const rulesFor = (...keys) => verified.filter((rule) => keys.includes(rule.key));
  const allowSpecificBodyParts = ownPhoto === true && facts?.kind === "真人照片";
  const health = healthText({ palaceReadings, yinYang, allowSpecificBodyParts });
  const healthHints = allowSpecificBodyParts
    ? objectHintsFor(objectReadings, /肾|脾胃|暗疾|血光|病态|身体|腰|头部|眼/)
    : "";
  const relationship = addVerifiedRule(
    relationshipText({ tenGodShares, gender, palaceReadings, objectReadings, facts, colorAnalysis, ownPhoto }),
    rulesFor("marriage_love"),
  );
  const money = addVerifiedRule(
    moneyText({ tenGodShares, palaceReadings }),
    rulesFor("wealth", "career"),
  );
  const parents = addVerifiedRule(
    parentsText({ tenGodShares, palaceReadings, facts, ownPhoto }),
    rulesFor("parents_health"),
  );
  const children = addVerifiedRule(
    childrenText({ tenGodShares, palaceReadings, objectReadings, facts, ownPhoto }),
    rulesFor("children"),
  );
  const spouseGod = gender === "female" ? "官杀" : "财";
  const relationshipComposition = compositionEvidence(facts, ["相伴", "对望", "望远", "独处", "背向"]);
  const relationshipEvidence = relationship.evidence
    || relationshipComposition
    || `感情对应色约${sharePercent(tenGodShares, spouseGod)}%；${zoneEvidence(colorAnalysis, [gender === "female" ? "震" : "兑"])}。`;
  const moneyEvidence = money.evidence
    || `收入对应色约${sharePercent(tenGodShares, "财")}%，工作责任对应色约${sharePercent(tenGodShares, "官杀")}%；${zoneEvidence(colorAnalysis, ["巽", "乾"])}。`;
  const parentsEvidence = parents.evidence
    || `${zoneEvidence(colorAnalysis, ["坤", "乾"])}；长辈与家庭对应色约${sharePercent(tenGodShares, "印")}%。`;
  const healthEvidence = allowSpecificBodyParts
    ? `${zoneEvidence(colorAnalysis, ["离", "艮", "坎"])}。`
    : `整体${yinYang === "阴" ? "偏暗" : "偏亮"}；${zoneEvidence(colorAnalysis, ["艮", "坎"])}。`;
  const childrenEvidence = children.evidence
    || `子女与表达对应色约${sharePercent(tenGodShares, "食伤")}%；${zoneEvidence(colorAnalysis, ["艮", "坎"])}。`;
  return [
    {
      key: "character",
      title: "性格底色",
      text: characterText({ tenGodShares, yinYang, gender, facts, ownPhoto }),
      evidence: colorEvidence(colorAnalysis),
    },
    {
      key: "relationship",
      title: "感情·关系",
      text: relationship.text,
      evidence: relationshipEvidence,
    },
    {
      key: "money",
      title: "事业·收入",
      text: money.text,
      evidence: moneyEvidence,
    },
    {
      key: "parents",
      title: "父母·家庭",
      text: parents.text,
      evidence: parentsEvidence,
    },
    {
      key: "health",
      title: "身体·精力",
      text: `${health.base}。${healthHints ? `${healthHints}。` : ""}`,
      evidence: healthEvidence,
    },
    {
      key: "children",
      title: "子女·小辈",
      text: children.text,
      evidence: childrenEvidence,
    },
  ];
}

export function buildAvatarProfileCard({
  reading = null,
  colorAnalysis = null,
  facts = null,
  gender = "male",
  ownPhoto = false,
} = {}) {
  if (!reading) return null;
  const taiji = resolveTaijiPoint({ gender, ownPhoto });
  const tenGodShares = taiji && colorAnalysis
    ? computeTenGodShares(taiji.element, colorAnalysis.elementShares ?? {})
    : {};
  const yinYang = colorAnalysis?.yinYang;
  const objectReadings = reading.objectReadings ?? [];
  const sections = buildQuickSections({
    tenGodShares,
    yinYang,
    gender,
    colorAnalysis,
    reading,
    facts,
    ownPhoto,
    objectReadings,
  }).map((section) => ({
    ...section,
    /* 只清书面速记符号，不再整句剔除——命中的信息一条不丢 */
    text: section.text.replaceAll("→", "，主").replaceAll(/\s+/g, " ").trim() || "详见下方报告。",
    evidence: String(section.evidence ?? "").replaceAll(/\s+/g, " ").trim(),
  }));

  return {
    headline: headlineVerdict({ tenGodShares, yinYang }),
    sections,
    /* 引流钩子：先以头像建立信任，再进入八字工作台。 */
    hook: "先核对感情、家庭和工作这几条；对得上后，再补出生信息排八字，就能把事情落到具体年份和现实取舍。",
    note: "速览把六项人事压缩成短句；完整九宫、全部物象命中与年份主题见下方。",
  };
}

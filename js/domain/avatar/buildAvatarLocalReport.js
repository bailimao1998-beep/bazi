/*
 * 头像本地断语引擎（确定性，零AI）——边永涛《微信头像铁口断》体系，断命化版：
 * 输出按看相顺序组卷：总断定调 → 六领域直断（星色旺弱定吉凶＋领域宫位生克＋书库细则）
 * → 九宫警讯 → 物体取象（吉凶前置）。
 * 文风：命书直断腔、候选口径；方法论教学句不进正文（仅gender条件的书库规则视为教学句剔除）。
 * 安全铁律（寿命死亡类断法不入库不输出）已在库层执行。
 */
import { AVATAR_RULE_PACK } from "../../generated/avatarRuleBundle.js";
import { branchMainStem, getTenGod } from "../bazi/tenGods.js";
import { createPillarFromYear } from "../bazi/pillarMath.js";

const ELEMENT_GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const ELEMENT_CONTROLS = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };

const ELEMENT_COLOR_LABELS = {
  金: "白（金）", 火: "红紫（火）", 土: "黄（土）", 木: "绿青（木）", 水: "黑蓝（水）",
};

/* 九宫落图：图片视角上南下北、左东右西（书证：巽=左肩、坤=右肩、艮=左足、乾=右足） */
export const ZONE_GUA_ORDER = ["巽", "离", "坤", "震", "中宫", "兑", "艮", "坎", "乾"];

/* 十神显象/旺/弱 阈值（领域断语条件求值口径） */
const PRESENT_SHARE = 0.12;
const STRONG_SHARE = 0.25;
const WEAK_SHARE = 0.10;

export function tenGodOfElement(taijiElement, colorElement) {
  if (!taijiElement || !colorElement) return "";
  if (taijiElement === colorElement) return "比劫";
  if (ELEMENT_GENERATES[taijiElement] === colorElement) return "食伤";
  if (ELEMENT_CONTROLS[taijiElement] === colorElement) return "财";
  if (ELEMENT_CONTROLS[colorElement] === taijiElement) return "官杀";
  if (ELEMENT_GENERATES[colorElement] === taijiElement) return "印";
  return "";
}

export function resolveTaijiPoint({ gender = "male", ownPhoto = false } = {}) {
  const match = AVATAR_RULE_PACK.core.taijiPoints.find((rule) => {
    const cond = rule.condition ?? {};
    if (cond.ownPhoto === true) return ownPhoto === true;
    return ownPhoto === false && cond.gender === gender;
  });
  return match ?? null;
}

/* 十神→占比表：以太极点为我，把五行占比折到五神头上 */
export function computeTenGodShares(taijiElement, elementShares = {}) {
  const shares = { 比劫: 0, 食伤: 0, 财: 0, 官杀: 0, 印: 0 };
  for (const [element, share] of Object.entries(elementShares)) {
    const god = tenGodOfElement(taijiElement, element);
    if (god) shares[god] += share;
  }
  return shares;
}

/* 领域断语条件求值：只判本地可确定的键；含不可判键（palaceBroken等）返回 null=跳过 */
export function evaluateDomainCondition(condition = {}, context = {}) {
  const { gender, ownPhoto, tenGodShares = {}, yinYang, selectedObjectNames = [] } = context;
  for (const [key, value] of Object.entries(condition)) {
    if (key === "gender") {
      if (value !== gender) return false;
    } else if (key === "ownPhoto") {
      if (Boolean(value) !== Boolean(ownPhoto)) return false;
    } else if (key === "tenGod") {
      /* 值可为 "官杀/印"：任一显象即可 */
      const gods = String(value).split("/");
      if (!gods.some((god) => (tenGodShares[god] ?? 0) >= PRESENT_SHARE)) return false;
    } else if (key === "tenGodStrong") {
      const gods = String(value).split("/");
      if (!gods.some((god) => (tenGodShares[god] ?? 0) >= STRONG_SHARE)) return false;
    } else if (key === "tenGodWeak") {
      const gods = String(value).split("/");
      if (!gods.some((god) => (tenGodShares[god] ?? 0) <= WEAK_SHARE)) return false;
    } else if (key === "color") {
      if (value === "暗淡" && yinYang !== "阴") return false;
      else if (value === "明亮" && yinYang !== "阳") return false;
    } else if (key === "object") {
      const wanted = String(value).split("/");
      if (!wanted.some((word) => selectedObjectNames.some((name) => name.includes(word)))) return false;
    } else {
      /* palaceBroken / distribution / palace / surroundedBy 等需识图，本地不可判 */
      return null;
    }
  }
  return true;
}

/* 星色五档：不现/弱/平/旺/过旺 */
export function tierOfShare(share = 0) {
  if (share < 0.02) return "不现";
  if (share <= 0.10) return "弱";
  if (share < 0.25) return "平";
  if (share < 0.40) return "旺";
  return "过旺";
}

function pct(share) {
  return `${Math.round(share * 100)}%`;
}

function shortPerson(text = "") {
  return String(text).split(/[（(；;]/)[0].split("、").slice(0, 3).join("、");
}

function shortMeaning(text = "") {
  return String(text).split(/[，,]/)[0];
}

/*
 * 六领域直断模板：每档一句直断（命书腔、候选口径）。
 * {p}=占比。星名按性别注入。
 */
const DOMAIN_STAR_LINES = {
  marriage_love: {
    star: (gender) => (gender === "female" ? "官杀" : "财"),
    starName: (gender) => (gender === "female" ? "夫星（官）" : "妻星（财）"),
    palace: (gender) => (gender === "female" ? "震" : "兑"),
    lines: {
      不现: (n) => `${n}之色于图上不现——感情之事不在此像当家：缘分动静小、心思不在情上`,
      弱: (n, p) => `${n}之色只得淡淡几分（约${p}）——感情有其位而不旺，正处平淡经营之期`,
      平: (n, p) => `${n}之色安稳一席（约${p}）——婚恋有位置、不喧宾，感情质量随色之明暗走`,
      旺: (n, p) => `${n}之色成势（约${p}）——感情占心重、缘分动静大，来往热络`,
      过旺: (n, p) => `${n}之色铺得过开（约${p}）——星多变桃花之象：身边异性缘杂，感情线上人多事杂`,
    },
    dark: "唯整图色暗，此星蒙尘——感情质量打折，事多在暗里磨",
  },
  wealth: {
    star: () => "财",
    starName: () => "财星",
    palace: () => "",
    lines: {
      不现: (n) => `${n}之色于图上不现——此像不带聚财之气，财上心思淡、进项平平`,
      弱: (n, p) => `${n}之色浅淡（约${p}）——财来如细水，宜守不宜搏`,
      平: (n, p) => `${n}之色有一席（约${p}）——财路平稳，量入为出自然安`,
      旺: (n, p) => `${n}之色成势（约${p}）——财上有胃口、有动静，进出都放大`,
      过旺: (n, p) => `${n}之色漫图（约${p}）——财多身逸之象，贪多反不聚，见好就收`,
    },
    dark: "唯整图色暗，财色蒙尘——进财的路子发闷，防暗耗漏财",
  },
  career: {
    star: () => "官杀",
    starName: () => "官杀",
    palace: () => "乾",
    lines: {
      不现: (n) => `${n}之色于图上不现——名分约束之心不重，自在有余、平台不足`,
      弱: (n, p) => `${n}之色浅淡（约${p}）——事业、工作平顺少压，升迁名分之事动静不大`,
      平: (n, p) => `${n}之色有一席（约${p}）——事业、工作有位置有奔头，压力在可担之内`,
      旺: (n, p) => `${n}之色成势（约${p}）——事业、工作压身，担子重、竞争多，官司灾病之气也随之而重`,
      过旺: (n, p) => `${n}之色漫图（约${p}）——事业、工作之压铺天盖地，担子先到名分后到，官司灾病之气亦重，须防压力过载`,
    },
    dark: "唯整图色暗，官星无光——工作之事多暗流，名分之争宜避锋",
  },
  children: {
    star: () => "食伤",
    starName: () => "子女星（食伤）",
    palace: () => "",
    lines: {
      不现: (n) => `${n}之色于图上不现——子女、下属之缘在此像上偏淡，产出表达之心也收着`,
      弱: (n, p) => `${n}之色浅淡（约${p}）——子女下属之事平平，才艺产出细水长流`,
      平: (n, p) => `${n}之色有一席（约${p}）——子女、下属、技艺各有其位，输出顺畅`,
      旺: (n, p) => `${n}之色成势（约${p}）——心思才艺外放、子女下属之事占心重`,
      过旺: (n, p) => `${n}之色漫图（约${p}）——泄气过甚之象：操心子女下属、输出多而收成散`,
    },
    dark: "唯整图色暗，子女星之色发沉——为小辈下属操的多是暗心",
  },
  parents_health: {
    star: () => "印",
    starName: () => "印星",
    palace: () => "坤",
    lines: {
      不现: (n) => `${n}之色于图上不现——长辈庇荫之力薄，凡事多靠自己张罗`,
      弱: (n, p) => `${n}之色浅淡（约${p}）——长辈之助时有时无，文书保障之事宜自己上心`,
      平: (n, p) => `${n}之色有一席（约${p}）——上有庇荫、后有靠山，长辈缘分安稳`,
      旺: (n, p) => `${n}之色成势（约${p}）——长辈之力厚重，受荫也受管，母亲长辈在生活中分量重`,
      过旺: (n, p) => `${n}之色漫图（约${p}）——荫重反滞之象：受照拂多、自主少，惰性暗生`,
    },
    dark: "整像阴气偏重，身体气机发沉——作息情绪先自查（此为传统取象，仅供参考，不构成医学诊断）",
  },
  property: {
    star: () => "印",
    starName: () => "印星",
    palace: () => "",
    lines: {
      不现: (n) => `${n}之色不现——房车证件之事在此像上不显，置业之心未起`,
      弱: (n, p) => `${n}之色浅淡（约${p}）——房车证件之事进展慢，文书手续多磨`,
      平: (n, p) => `${n}之色有一席（约${p}）——房车证件之事有着落，按部就班可成`,
      旺: (n, p) => `${n}之色成势（约${p}）——置业添产之气足，房车证件之事有动静`,
      过旺: null /* 与父母健康档重叠，过旺档不重复出置业断语 */,
    },
    dark: "",
  },
};

const DOMAIN_ORDER = ["marriage_love", "wealth", "career", "children", "parents_health", "property"];

/* 教学句剔除：条件只有 gender（或空）的书库规则是方法论叙述，不作为个体断语输出 */
function isTeachingRule(condition = {}) {
  const keys = Object.keys(condition);
  return keys.length === 0 || keys.every((key) => key === "gender");
}

/* 流年干支（口径与八字侧一致：(年-4)%10 / %12） */
const YEAR_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const YEAR_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const STEM_ELEMENT = { 甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土", 己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水" };
const BRANCH_ELEMENT = { 寅: "木", 卯: "木", 巳: "火", 午: "火", 申: "金", 酉: "金", 亥: "水", 子: "水", 辰: "土", 戌: "土", 丑: "土", 未: "土" };

const BAZI_YEAR_THEME = {
  正财: "财务安排、合作回款与男命感情", 偏财: "机会财、项目往来与男命感情",
  正官: "工作名分、规则责任与女命感情", 七杀: "压力、竞争与执行事项",
  正印: "证件、学习、长辈资源与房产文书", 偏印: "学习转向、技能与资源调整",
  食神: "作品产出、表达、子女下属事项", 伤官: "表达输出、项目变化与规则摩擦",
  比肩: "同辈协作、竞争与自我投入", 劫财: "合作分配、开支与竞争关系",
};

/* 九宫不直接展示五行过程，而要翻译成直播时能直接说的“人和事”。 */
const PALACE_EVENT_LINES = {
  乾: {
    issue: "工作平台、领导关系或父亲/男性长辈这条线有牵扯，容易遇到责任加重、沟通费力或需要多照应的事。",
    favorable: "工作平台、领导资源或父亲/男性长辈这条线较有助力，适合推进职位、项目和重要沟通。",
    steady: "工作平台与父亲/男性长辈这条线是可经营项，事情能否推进更看主动沟通和承担。",
  },
  坎: {
    issue: "精力、睡眠作息和家中祖上资源这条线需留意，先把休息节奏与家庭事务安排稳。",
    favorable: "精力恢复、家庭后盾与长期积累这条线较有承接，适合整理家事和长期计划。",
    steady: "精力与家庭基础不是明显压力点，保持规律作息和稳定节奏即可。",
  },
  艮: {
    issue: "存款、子女/小辈以及脾胃腿脚的日常状态需留意，容易有花费、操心或劳累累积。",
    favorable: "储蓄、子女/小辈和技能沉淀这条线较有承接，适合做长期储蓄与培养计划。",
    steady: "存款、子女/小辈与技能积累按节奏推进即可，不宜急于求成。",
  },
  震: {
    issue: "家中男性、女命伴侣关系或执行推进这条线有阻力，容易卡在沟通、行动力或外部压力上。",
    favorable: "家中男性、女命伴侣关系或执行推进这条线较有动力，适合把关系和计划往前推。",
    steady: "家中男性、女命伴侣关系与行动计划需要靠持续沟通来推进。",
  },
  巽: {
    issue: "收入、回款、名气与情绪节奏这条线有压力，先守住现金流，不宜冲动投入。",
    favorable: "收入、回款和名气曝光这条线较有机会，适合谈合作、做推广并落实回款。",
    steady: "收入与名气是可经营项，重点在稳定输出、清晰报价与回款节奏。",
  },
  离: {
    issue: "学习考试、表达曝光与用眼休息这条线需留意，容易感到压力堆积或注意力被分散。",
    favorable: "学习考试、表达曝光与作品呈现这条线较有助力，适合展示、考试和发布成果。",
    steady: "学习、表达和曝光可按计划推进，关键在专注度与持续输出。",
  },
  坤: {
    issue: "母亲、家庭事务与居住安排这条线需要多联系和照应，容易有家务、情绪或生活节奏的牵扯。",
    favorable: "母亲、家庭与居住安排这条线较有支撑，适合处理家事、居住和照应长辈的安排。",
    steady: "母亲、家庭和居住事务按常规经营即可，保持沟通能减少消耗。",
  },
  兑: {
    issue: "男命伴侣关系、女性缘分或口舌互动这条线有反复，容易因表达方式、边界或节奏出现摩擦。",
    favorable: "男命伴侣关系、女性缘分与协商互动这条线较有助力，适合谈关系、合作和重要沟通。",
    steady: "男命伴侣关系、女性缘分和沟通协商靠清晰边界来稳定推进。",
  },
  中宫: {
    issue: "本人状态、内心压力与家中核心事务需留意，先把身体节奏和日常安排稳住。",
    favorable: "本人状态与家庭核心事务较有承接，适合把重心放在自身计划和家庭秩序上。",
    steady: "本人状态和家庭核心事务保持稳定，按自己的节奏推进即可。",
  },
};

function palaceState(palace, zone) {
  const palaceElement = String(palace?.wuxing ?? "").slice(-1);
  const zoneElement = zone?.dominantElement;
  const controlled = Boolean(zoneElement && ELEMENT_CONTROLS[zoneElement] === palaceElement);
  const dim = Number(zone?.brightness ?? 0.5) < 0.38;
  const supported = Boolean(zoneElement && (ELEMENT_GENERATES[zoneElement] === palaceElement || zoneElement === palaceElement));
  return { controlled, dim, supported, kind: controlled || dim ? "issue" : supported || Number(zone?.brightness ?? 0.5) >= 0.55 ? "favorable" : "steady" };
}

function palaceEventText(gua, state) {
  return PALACE_EVENT_LINES[gua]?.[state?.kind] ?? "该宫所主的人事按实际生活节奏推进。";
}

export function yearGanZhiOf(year) {
  const offset = Number(year) - 4;
  return {
    stem: YEAR_STEMS[((offset % 10) + 10) % 10],
    branch: YEAR_BRANCHES[((offset % 12) + 12) % 12],
  };
}

export function buildAvatarLocalReport({
  gender = "male",
  ownPhoto = false,
  colorAnalysis = null,
  selectedObjectIds = [],
  /* 第二轮视觉核验通过的领域条目。带位置、遮挡、分布等前提的书条只能由它进入。 */
  verifiedDomainRuleIds = [],
  birthDate = "",
  currentYear = new Date().getFullYear(),
  /* 头像开始使用的年份；未知时由界面传入今年，作为十二年应期起点。 */
  avatarStartYear = currentYear,
  includeYearTiming = true,
  /* 命像合参（可选）：{dayStem, dayElement, strengthLevel}——由八字引擎排盘而来 */
  bazi = null,
} = {}) {
  const pack = AVATAR_RULE_PACK;
  const taiji = resolveTaijiPoint({ gender, ownPhoto });
  const meanings = pack.core.tenGodMeanings[gender === "female" ? "female" : "male"] ?? {};
  const verdicts = [];
  const add = (text, basis, group) => {
    if (text && !verdicts.some((entry) => entry.text === text)) {
      verdicts.push({ text, basis: basis ?? "", group: group ?? "总断" });
    }
  };

  /* ---------- 物体先行整理（总断要用最重的凶象） ---------- */
  const objectRuleById = new Map(pack.objects.rules.map((rule) => [rule.id, rule]));
  const selectedRules = selectedObjectIds
    .map((id) => objectRuleById.get(id))
    .filter(Boolean);
  const selectedObjectNames = selectedRules.map((rule) => String(rule.object ?? ""));
  const worstObject = selectedRules.find((rule) => rule.polarity === "凶");

  const isDark = colorAnalysis?.yinYang === "阴";
  const tenGodShares = colorAnalysis && taiji
    ? computeTenGodShares(taiji.element, colorAnalysis.elementShares)
    : {};
  /* 每个十神的暗色占比（书口径：明星为好、暗星质量打折） */
  const tenGodDarkShares = {};
  if (colorAnalysis && taiji) {
    const darkWeighted = { 比劫: 0, 食伤: 0, 财: 0, 官杀: 0, 印: 0 };
    for (const [element, share] of Object.entries(colorAnalysis.elementShares ?? {})) {
      const god = tenGodOfElement(taiji.element, element);
      if (!god) continue;
      darkWeighted[god] += share * (colorAnalysis.elementDarkShares?.[element] ?? (isDark ? 1 : 0));
    }
    for (const god of Object.keys(darkWeighted)) {
      tenGodDarkShares[god] = (tenGodShares[god] ?? 0) > 0 ? darkWeighted[god] / tenGodShares[god] : 0;
    }
  }
  /* 单色统御：一色占比过大时，分宫之断不立（夜景类图防全家轰炸） */
  const rankedElements = Object.entries(colorAnalysis?.elementShares ?? {}).sort((a, b) => b[1] - a[1]);
  const monochrome = (rankedElements[0]?.[1] ?? 0) >= 0.75;

  /* ---------- 一、总断（定盘） ---------- */
  if (taiji) {
    add(`定太极点：${taiji.text}。以下六亲十神皆以${taiji.element}为"我"定位。`, `书p${taiji.page}`, "总断");
  }
  if (colorAnalysis && taiji) {
    const ranked = Object.entries(colorAnalysis.elementShares)
      .filter(([, share]) => share >= PRESENT_SHARE)
      .sort((a, b) => b[1] - a[1]);
    const [top, second] = ranked;
    if (top) {
      const topGod = tenGodOfElement(taiji.element, top[0]);
      const secondGod = second ? tenGodOfElement(taiji.element, second[0]) : "";
      add(
        `此像${isDark ? "阴气为底、为阴神之象——事多走暗线" : "阳气为底、为阳神之象——事在明处"}；` +
          `${ELEMENT_COLOR_LABELS[top[0]]}当家（约${pct(top[1])}），定位${topGod}——${shortMeaning(meanings[topGod])}之事领衔` +
          `${second && meanings[secondGod] ? `；${ELEMENT_COLOR_LABELS[second[0]]}为${secondGod}辅之` : ""}（候选）`,
        "颜色定十神＋阴阳明暗（书p8-10）", "总断",
      );
    }
    if (worstObject) {
      add(
        `图中${shortPerson(worstObject.object)}为凶象，此像先失一分底色（细断见物体取象）`,
        `物体取象（书p${worstObject.page ?? "?"}）`, "总断",
      );
    }

    /* 白话总讲：给不看术语的人一句人话 */
    const topGod = ranked[0] ? tenGodOfElement(taiji.element, ranked[0][0]) : "";
    const GOD_PLAIN = {
      比劫: "朋友同伴的气最重", 食伤: "心思才艺、表达输出的气最重",
      财: "财与情缘的气最重", 官杀: "工作与压力的气最重", 印: "学业文书、长辈庇荫的气最重",
    };
    const TIER_PLAIN = { 不现: "淡", 弱: "偏淡", 平: "平稳", 旺: "活跃", 过旺: "过了头" };
    const mTier = tierOfShare(tenGodShares[gender === "female" ? "官杀" : "财"] ?? 0);
    const wTier = tierOfShare(tenGodShares.财 ?? 0);
    const cTier = tierOfShare(tenGodShares.官杀 ?? 0);
    add(
      `白话总讲：这张头像${GOD_PLAIN[topGod] ?? "五色均平"}；感情${TIER_PLAIN[mTier]}、财运${TIER_PLAIN[wTier]}、事业${TIER_PLAIN[cTier]}` +
        `${isDark ? "，整体色调偏暗、气场偏静" : "，整体色调明亮、气场开朗"}` +
        `${worstObject ? `；图里的${shortPerson(worstObject.object)}属不吉之象，介意可换图` : ""}。`,
      "由上列断语汇出", "总断",
    );
  }

  /* ---------- 二、六领域直断 ---------- */
  const palaceByGua = Object.fromEntries((pack.jiugong.palaces ?? []).map((palace) => [palace.gua, palace]));
  const zoneByGua = {};
  (colorAnalysis?.zones ?? []).forEach((zone, index) => {
    zoneByGua[ZONE_GUA_ORDER[index]] = zone;
  });

  const context = {
    gender, ownPhoto, tenGodShares,
    yinYang: colorAnalysis?.yinYang ?? "",
    selectedObjectNames,
  };
  const verifiedDomainRuleIdSet = new Set(verifiedDomainRuleIds);
  const VISUAL_CONDITION_KEYS = new Set(["object", "palace", "palaceBroken", "distribution", "surroundedBy"]);

  if (colorAnalysis && taiji) {
    for (const domainKey of DOMAIN_ORDER) {
      const config = DOMAIN_STAR_LINES[domainKey];
      const domain = pack.domains.domains?.[domainKey];
      if (!config || !domain) continue;
      const group = domain.label;

      /* ①星色旺弱直断 */
      const god = config.star(gender);
      const share = tenGodShares[god] ?? 0;
      const tier = tierOfShare(share);
      const lineFn = config.lines[tier];
      if (lineFn) {
        add(`${lineFn(config.starName(gender), pct(share))}（候选）`, `${god}色占比${pct(share)}（颜色定十神）`, group);
        /* 暗星口径：此星自身之色偏暗才打折（明星为好、暗星有负担），不再拿整图明暗一刀切 */
        if (config.dark && tier !== "不现" && (tenGodDarkShares[god] ?? 0) > 0.6) {
          add(`${config.dark}（候选）`, `此星之色偏暗（暗色占${pct(tenGodDarkShares[god])}，书p8-10明暗定质量）`, group);
        }
      }

      /* ②领域宫位生克（书：色宫相生为吉、相克不吉）；单色统御时分宫不立 */
      const palaceGua = config.palace(gender);
      const palace = palaceGua && !monochrome ? palaceByGua[palaceGua] : null;
      const zone = palaceGua ? zoneByGua[palaceGua] : null;
      if (palace && zone?.dominantElement) {
        const palaceElement = String(palace.wuxing ?? "").slice(-1);
        const zoneElement = zone.dominantElement;
        if (ELEMENT_CONTROLS[zoneElement] === palaceElement) {
          add(
            `${zone.label}${palaceGua}宫（主${shortPerson(palace.person)}）被${ELEMENT_COLOR_LABELS[zoneElement]}所克——此宫人事受制减力（候选）`,
            `色宫生克（书p${palace.page ?? "233"}）`, group,
          );
        } else if (ELEMENT_GENERATES[zoneElement] === palaceElement && tier !== "不现") {
          /* 只认色生宫为护持；宫生色属泄宫不作吉断；星不现时宫吉亦不出（星宫互参，防自相矛盾） */
          add(
            `${zone.label}${palaceGua}宫得色相生——宫有生气，${shortPerson(palace.person)}一路有护持（候选）`,
            `色宫相生为吉（书p${palace.page ?? "233"}）`, group,
          );
        }
      }

      /* ③书库细则（剔除教学句，只出个体条件命中的） */
      for (const rule of domain.rules ?? []) {
        if (isTeachingRule(rule.condition ?? {})) continue;
        const hasVisualCondition = Object.keys(rule.condition ?? {}).some((key) => VISUAL_CONDITION_KEYS.has(key));
        /* 视觉条件不能只靠“有一只手/一片叶子”猜中；须由第二轮核验完整形态、位置后放行。 */
        if (verifiedDomainRuleIdSet.has(rule.id) || (!hasVisualCondition && evaluateDomainCondition(rule.condition ?? {}, context) === true)) {
          add(rule.text, `书p${rule.page ?? "?"}`, group);
        }
      }
    }
  }

  /* ---------- 二·四、命像合参（填生日才有）：八字强弱×头像五行，判此像养人还是耗人 ---------- */
  if (colorAnalysis && bazi?.dayElement && rankedElements[0]) {
    const group = "命像合参";
    const dayElement = String(bazi.dayElement);
    const level = String(bazi.strengthLevel ?? "");
    const levelLabel = level === "strong" ? "身强" : level === "weak" ? "身弱" : "中和";
    add(
      `命主${bazi.dayStem ?? ""}${dayElement}日主，强弱初判${levelLabel}（以出生信息排盘而来）`,
      "八字排盘·强弱初判", group,
    );

    /* 五行补泄常理：身弱喜同我生我，身强宜我生我克克我 */
    const generatorOfDay = Object.entries(ELEMENT_GENERATES).find(([, to]) => to === dayElement)?.[0];
    let favorable = null;
    if (level === "weak") favorable = [dayElement, generatorOfDay].filter(Boolean);
    else if (level === "strong") favorable = [ELEMENT_GENERATES[dayElement], ELEMENT_CONTROLS[dayElement], Object.entries(ELEMENT_CONTROLS).find(([, to]) => to === dayElement)?.[0]].filter(Boolean);

    const [topElement] = rankedElements[0];
    if (!favorable) {
      add("命局趋于中和——头像取色明亮、五色平衡即可，无须偏补（候选）", "命像合参·五行补泄常理", group);
    } else if (favorable.includes(topElement)) {
      add(
        `头像主色${ELEMENT_COLOR_LABELS[topElement]}正合命局${levelLabel}所需——此像养人，与命局同向（候选）`,
        "命像合参·五行补泄常理", group,
      );
    } else {
      add(
        `头像主色${ELEMENT_COLOR_LABELS[topElement]}与命局${levelLabel}的补益方向相悖——此像之气偏耗命主；换图可往${favorable.map((el) => ELEMENT_COLOR_LABELS[el]).join("、")}色系走（候选）`,
        "命像合参·五行补泄常理＋择像宜忌", group,
      );
    }
  }

  /* 流年不再只截取“今年”一条；十二年序列在重点断事后统一生成。 */

  /* ---------- 三、九宫警讯（全盘扫，不限领域宫；单色统御时合并为一条） ---------- */
  if (colorAnalysis && taiji && monochrome) {
    const [topElement, topShare] = rankedElements[0];
    const controlledGuas = (pack.jiugong.palaces ?? [])
      .filter((palace) => ELEMENT_CONTROLS[topElement] === String(palace.wuxing ?? "").slice(-1))
      .map((palace) => palace.gua);
    add(
      `全图${ELEMENT_COLOR_LABELS[topElement]}一色统御九宫（约${pct(topShare)}）——分宫之断不立，九宫以整体色论` +
        (controlledGuas.length ? `；${controlledGuas.join("、")}宫五行被此色所克（色克宫），所主人事整体减力（候选）` : ""),
      "单色统御·色宫生克（书p233）", "九宫警讯",
    );
  } else if (colorAnalysis && taiji) {
    const dimYangGuas = [];
    (colorAnalysis.zones ?? []).forEach((zone, index) => {
      const gua = ZONE_GUA_ORDER[index];
      const palace = palaceByGua[gua];
      if (!palace || !zone.dominantElement) return;
      const palaceElement = String(palace.wuxing ?? "").slice(-1);
      if (!ELEMENT_CONTROLS[palaceElement]) return;
      if (ELEMENT_CONTROLS[zone.dominantElement] === palaceElement) {
        const heavy = zone.dominantShare >= 0.5 ? "且此色成势，减力更甚" : "";
        add(
          `${zone.label}${gua}宫（主${shortPerson(palace.person)}）被${ELEMENT_COLOR_LABELS[zone.dominantElement]}所克——色克宫，此宫所主人事减力${heavy}（候选）`,
          `色宫生克（书p${palace.page ?? "233"}）`, "九宫警讯",
        );
      } else if (String(palace.yinYang ?? "").includes("阳") && zone.brightness < 0.35) {
        dimYangGuas.push(gua);
      }
    });
    /* 阳宫暗沉：整图本暗时逐宫复读无义，合并一条说透 */
    if (dimYangGuas.length >= 2) {
      add(
        `${dimYangGuas.join("、")}诸阳宫皆色调暗沉——阴气侵阳宫，家中男丁与阳面人事整体气机受抑（候选）`,
        "阳宫宜明（书九宫章）", "九宫警讯",
      );
    } else if (dimYangGuas.length === 1) {
      const palace = palaceByGua[dimYangGuas[0]];
      add(
        `${dimYangGuas[0]}宫为阳宫而色调暗沉——阴气侵阳宫，${shortPerson(palace?.person)}之事气机受抑（候选）`,
        "阳宫宜明（书九宫章）", "九宫警讯",
      );
    }
  }

  /* ---------- 四、物体取象（吉凶前置） ---------- */
  for (const rule of selectedRules) {
    const tag = rule.polarity === "凶" ? "【凶】" : rule.polarity === "吉" ? "【吉】" : "【象】";
    add(
      `${tag}图中有${rule.object}——${rule.judgement}`,
      `物体取象（书p${rule.page ?? "?"}）`, "物体取象",
    );
  }

  /* ---------- 五、重点断事：把九宫、十神、物象收成直播可先说的人话 ---------- */
  const eventSummary = [];
  const palaceEvents = [];
  const yearTimeline = [];
  let overallSummary = null;
  const addEvent = (title, verdict, basis, condition) => {
    if (verdict && !eventSummary.some((item) => item.title === title)) {
      eventSummary.push({ title, verdict, basis, condition });
    }
  };
  const palacePressure = (gua) => {
    const palace = palaceByGua[gua];
    const zone = zoneByGua[gua];
    if (!palace || !zone?.dominantElement) return null;
    const palaceElement = String(palace.wuxing ?? "").slice(-1);
    return {
      palace,
      zone,
      controlled: ELEMENT_CONTROLS[zone.dominantElement] === palaceElement,
      dim: zone.brightness < 0.38,
    };
  };
  const godTierText = (god) => {
    const share = tenGodShares[god] ?? 0;
    const tier = tierOfShare(share);
    return { share, tier, label: { 不现: "不显", 弱: "偏弱", 平: "平稳", 旺: "活跃", 过旺: "过旺" }[tier] ?? "平稳" };
  };

  if (colorAnalysis && taiji) {
    for (const palace of pack.jiugong.palaces ?? []) {
      const zone = zoneByGua[palace.gua];
      if (!zone?.dominantElement) continue;
      const state = palaceState(palace, zone);
      palaceEvents.push({
        title: `${palace.gua}宫 · ${zone.label}`,
        verdict: palaceEventText(palace.gua, state),
        basis: `${zone.label}主色${ELEMENT_COLOR_LABELS[zone.dominantElement]}、亮度${pct(zone.brightness)}；${state.controlled ? "该色克本宫" : state.dim ? "本宫偏暗" : state.supported ? "该色生扶/同气于本宫" : "本宫色气中等"}。`,
        condition: "仅按此头像对应区域的颜色、明暗取象；人物真实处境仍以实际反馈为准。",
        state: state.kind,
      });
    }
  }

  if (colorAnalysis && taiji) {
    const spouseGod = gender === "female" ? "官杀" : "财";
    const spouse = godTierText(spouseGod);
    const spousePalace = palacePressure(gender === "female" ? "震" : "兑");
    const spouseIssue = spousePalace?.controlled || spousePalace?.dim;
    addEvent(
      "感情·关系",
      spouseIssue
        ? `感情关系有反复或受压的信号：${gender === "female" ? "夫宫震" : "妻宫兑"}的颜色状态偏弱，关系推进更容易卡在沟通、节奏或外部压力上。`
        : spouse.tier === "旺" || spouse.tier === "过旺"
          ? `感情与桃花是近期较活跃的主题，容易出现关系推进、选择增多或互动变频繁的情况。`
          : spouse.tier === "不现" || spouse.tier === "弱"
            ? `感情落地的力量偏弱，容易停在观察、反复或投入不足的阶段。`
            : "感情主题处于平稳状态，关系质量更取决于相处节奏与现实投入。",
      `配偶星${spouseGod}占比${pct(spouse.share)}；${gender === "female" ? "震" : "兑"}宫${spousePalace ? `${ELEMENT_COLOR_LABELS[spousePalace.zone.dominantElement]}色、亮度${pct(spousePalace.zone.brightness)}` : "未取得稳定宫色"}。`,
      "按男看财女看官，并结合配偶宫颜色、明暗成立。",
    );

    const wealth = godTierText("财");
    const xun = palacePressure("巽");
    addEvent(
      "财运·收入",
      xun?.controlled || xun?.dim
        ? "财务上更要留意现金流、支出和回款节奏，收入机会有但不宜用高风险方式硬冲。"
        : wealth.tier === "旺" || wealth.tier === "过旺"
          ? "财务和项目往来较活跃，进出都会放大，重点在于把机会变成留得住的收入。"
          : wealth.tier === "不现" || wealth.tier === "弱"
            ? "财运呈细水型，当前更适合守住现金流、稳定积累，不宜把预期放得过大。"
            : "财务节奏相对平稳，适合按计划推进收入与储蓄事项。",
      `财星占比${pct(wealth.share)}；巽宫${xun ? `${ELEMENT_COLOR_LABELS[xun.zone.dominantElement]}色、亮度${pct(xun.zone.brightness)}` : "未取得稳定宫色"}。`,
      "按财星颜色与巽宫财帛主题共同成立。",
    );

    const career = godTierText("官杀");
    const qian = palacePressure("乾");
    addEvent(
      "事业·工作",
      qian?.controlled || qian?.dim
        ? "工作与平台关系有压力，容易遇到责任加重、规则限制或上级沟通成本上升的情况。"
        : career.tier === "旺" || career.tier === "过旺"
          ? "事业推进和竞争压力会同时变强，适合把重心放在职责、职位、项目结果上。"
          : career.tier === "不现" || career.tier === "弱"
            ? "工作名分与晋升动静偏小，适合先沉淀技能、作品和稳定的平台资源。"
            : "工作处于可承接的推进期，关键是把责任和节奏安排清楚。",
      `官杀占比${pct(career.share)}；乾宫${qian ? `${ELEMENT_COLOR_LABELS[qian.zone.dominantElement]}色、亮度${pct(qian.zone.brightness)}` : "未取得稳定宫色"}。`,
      "按官杀颜色与乾宫工作主题共同成立。",
    );

    const gen = palacePressure("艮");
    const kan = palacePressure("坎");
    addEvent(
      "健康·状态",
      gen?.controlled || gen?.dim
        ? "脾胃、腿脚与作息状态需留意，先看饮食规律、睡眠与久坐劳累带来的反应。"
        : kan?.controlled || kan?.dim
          ? "精力、睡眠和下焦相关的日常状态需留意，先减少疲劳累积并稳住作息。"
          : "身体状态没有明显受压信号，日常以规律作息、饮食和运动维持即可。",
      `艮宫${gen?.controlled || gen?.dim ? "受制或偏暗" : "色气平稳"}；坎宫${kan?.controlled || kan?.dim ? "受制或偏暗" : "色气平稳"}。`,
      "这是头像九宫的健康取象，只提示日常状态观察，不替代医疗判断。",
    );

    const kun = palacePressure("坤");
    addEvent(
      "父母·家庭",
      qian?.controlled || qian?.dim || kun?.controlled || kun?.dim
        ? "父母或家中长辈这条线需要多做联系与照应，尤其要把工作压力、生活节奏或家事安排说开。"
        : "父母与家庭的基础关系较平稳，适合主动安排团聚、家事和长期照应。",
      `乾宫（父亲/男性长辈）${qian?.controlled || qian?.dim ? "受制或偏暗" : "色气平稳"}；坤宫（母亲/家庭）${kun?.controlled || kun?.dim ? "受制或偏暗" : "色气平稳"}。`,
      "按乾宫、坤宫所主的父母家庭主题共同成立。",
    );

    const children = godTierText("食伤");
    addEvent(
      "子女·下属·产出",
      gen?.controlled || gen?.dim
        ? "子女、小辈、下属或项目交付这条线更容易让人操心，先把时间、支出和责任边界安排清楚。"
        : children.tier === "旺" || children.tier === "过旺"
          ? "子女、下属或作品产出是较活跃的主题，事情多但也适合把成果推出去。"
          : children.tier === "不现" || children.tier === "弱"
            ? "子女、下属和项目产出不是当前最强主线，适合先做培养、打基础和流程整理。"
            : "子女、下属与项目产出处在可推进状态，关键是持续投入和清晰分工。",
      `食伤占比${pct(children.share)}；艮宫${gen?.controlled || gen?.dim ? "受制或偏暗" : "色气平稳"}。`,
      "按食伤主子女/下属/输出，并结合艮宫生产与储蓄主题成立。",
    );

    const seal = godTierText("印");
    const li = palacePressure("离");
    addEvent(
      "房产·证件·学习",
      seal.tier === "旺" || seal.tier === "过旺"
        ? "房产、证件、学习进修或长辈资源这条线有动静，适合把手续、资格和长期安排落实。"
        : li?.controlled || li?.dim
          ? "学习、证件或居住相关事务容易拖延，先梳理材料、时间节点和沟通流程。"
          : "房产、证件与学习可按计划推进，适合做资料整理、资格准备和长期安排。",
      `印星占比${pct(seal.share)}；离宫${li?.controlled || li?.dim ? "受制或偏暗" : "色气平稳"}。`,
      "按印星与离宫学习、资料主题共同成立。",
    );
  }

  /* ---------- 六、十二年应期：从头像启用年起，逐年以地支落宫；未知启用年即按今年起算 ---------- */
  const startYear = Number.isFinite(Number(avatarStartYear)) ? Number(avatarStartYear) : Number(currentYear);
  if (colorAnalysis && taiji && includeYearTiming && Number.isFinite(startYear)) {
    const avatarYearTheme = (gods) => {
      const spouseGod = gender === "female" ? "官杀" : "财";
      if (gods.includes(spouseGod)) return gender === "female" ? "感情关系、工作责任与重要选择" : "感情互动、项目收入与资源往来";
      if (gods.includes("财")) return "收入、回款与项目资源";
      if (gods.includes("官杀")) return "工作责任、竞争与职位推进";
      if (gods.includes("印")) return "学习证件、房产文书与长辈事务";
      if (gods.includes("食伤")) return "项目输出、子女/下属与表达呈现";
      return "合作竞争、朋友往来与投入分配";
    };
    for (let offset = 0; offset < 12; offset += 1) {
      const year = startYear + offset;
      const { stem, branch } = yearGanZhiOf(year);
      const mapping = (pack.jiugong.palaceYearMapping?.map ?? []).find((entry) => String(entry.dizhi ?? "").includes(branch));
      const palace = mapping ? palaceByGua[mapping.palace] : null;
      const zone = mapping ? zoneByGua[mapping.palace] : null;
      const state = palace && zone ? palaceState(palace, zone) : null;
      let theme = "合作竞争、朋友往来与投入分配";
      let annualBasis = "头像太极点流年＋地支落九宫";
      if (bazi?.dayStem) {
        const annual = createPillarFromYear(year, "流年");
        const annualGods = [getTenGod(bazi.dayStem, annual.stem), getTenGod(bazi.dayStem, branchMainStem(annual.branch))];
        theme = [...new Set(annualGods.map((god) => BAZI_YEAR_THEME[god]).filter(Boolean))].join("、") || theme;
        const luck = (bazi.luckCycles ?? []).find((cycle) => year >= Number(cycle.startYear) && year <= Number(cycle.endYear));
        annualBasis = `日主${bazi.dayStem}，流年${annual.label}为${annualGods.join("/")}${luck ? `，行${luck.label}大运` : ""}；地支${branch}落${mapping?.palace ?? "对应"}宫。`;
      } else {
        const avatarGods = [...new Set([STEM_ELEMENT[stem], BRANCH_ELEMENT[branch]]
          .map((element) => tenGodOfElement(taiji.element, element))
          .filter(Boolean))];
        theme = avatarYearTheme(avatarGods);
        annualBasis = `以${taiji.element}为头像太极点，${stem}${branch}年显${avatarGods.join("/") || "五行"}；地支${branch}落${mapping?.palace ?? "对应"}宫。`;
      }
      yearTimeline.push({
        title: `${year}${stem}${branch}年 · ${mapping?.palace ?? "九宫"}宫应期`,
        verdict: `${theme}会成为这一年的重点；${palaceEventText(mapping?.palace, state)}`,
        basis: annualBasis,
        condition: `以${startYear}年开始使用此头像为起点；若实际启用年份不同，请改填后重算。`,
        year,
        ganZhi: `${stem}${branch}`,
        branch,
        palace: mapping?.palace ?? "",
        position: zone?.label ?? "",
      });
    }
  }

  if (colorAnalysis && taiji) {
    const [topElement] = rankedElements;
    const topGod = topElement ? tenGodOfElement(taiji.element, topElement[0]) : "";
    const topTheme = {
      财: gender === "female" ? "收入、项目和资源" : "感情互动、收入和资源",
      官杀: gender === "female" ? "感情选择、工作责任和压力" : "工作责任、平台与竞争",
      印: "学习证件、长辈与房产文书",
      食伤: "子女/下属、作品与表达输出",
      比劫: "合作竞争、朋友往来与投入分配",
    }[topGod] ?? "现实关系与生活安排";
    const pressure = palaceEvents.filter((item) => item.state === "issue").map((item) => item.title.replace(/ · .*/, "")).slice(0, 3);
    overallSummary = {
      verdict: pressure.length
        ? `这张头像的主线落在${topTheme}；目前最容易牵扯事情的是${pressure.join("、")}，先把这些宫位对应的人和事安排稳，再谈放大机会。`
        : `这张头像的主线落在${topTheme}；九宫没有明显的重压点，适合把重心放在当前主线的长期推进和落实上。`,
      basis: `主色${ELEMENT_COLOR_LABELS[topElement?.[0]] ?? "未取得"}定位${topGod || "主气"}；九宫逐宫颜色、明暗已参与判断。`,
      condition: "只按头像颜色九宫与已核验物象取象；具体事实仍须以当事人的实际经历核对。",
    };
  }

  return {
    taiji,
    tenGodShares,
    verdicts,
    eventSummary,
    overallSummary,
    palaceEvents,
    yearTimeline,
    zones: (colorAnalysis?.zones ?? []).map((zone, index) => ({
      ...zone, gua: ZONE_GUA_ORDER[index],
    })),
    zoneNote: "九宫按书口径落图：上南下北、左东右西（巽离坤/震中兑/艮坎乾）。",
    meta: {
      book: pack.core.source.book,
      objectRuleCount: pack.objects.rules.length,
      domainRuleCount: Object.values(pack.domains.domains ?? {}).reduce((sum, d) => sum + d.rules.length, 0),
    },
  };
}

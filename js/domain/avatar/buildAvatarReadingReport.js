/*
 * 头像断事结果引擎。
 *
 * 这层不再把九宫/颜色作为说明文字展示，而是把已命中的书条、九宫状态与
 * 十二年落宫重新编排为“断什么人、什么事、何时应”的结果报告。
 */
import { AVATAR_RULE_PACK } from "../../generated/avatarRuleBundle.js";
import { buildAvatarLocalReport, ZONE_GUA_ORDER } from "./buildAvatarLocalReport.js";

const ELEMENT_GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const ELEMENT_CONTROLS = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
const COLOR_LABELS = { 金: "白金", 木: "绿青", 水: "黑蓝", 火: "红紫", 土: "黄色" };
const STEM_ELEMENT = { 甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土", 己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水" };
const BRANCH_ELEMENT = { 寅: "木", 卯: "木", 巳: "火", 午: "火", 申: "金", 酉: "金", 亥: "水", 子: "水", 辰: "土", 戌: "土", 丑: "土", 未: "土" };
const PRESENT_SHARE = 0.12;

const DOMAIN_ORDER = [
  ["marriage_love", "感情·关系"],
  ["wealth", "财运·收入"],
  ["career", "事业·工作"],
  ["parents_health", "父母·健康"],
  ["children", "子女·下属"],
  ["property", "房产·证件"],
];

const DOMAIN_PALACES = {
  marriage_love: { male: ["兑", "乾"], female: ["震", "乾"] },
  wealth: { all: ["巽"] },
  career: { all: ["乾", "震", "离"] },
  parents_health: { all: ["乾", "坤", "艮", "坎", "离"] },
  children: { all: ["艮", "震", "坎"] },
  property: { all: ["中宫", "离", "兑", "坤"] },
};

const DOMAIN_FALLBACK_TITLES = {
  marriage_love: ["感情·关系"],
  wealth: ["财运·收入"],
  career: ["事业·工作"],
  parents_health: ["父母·家庭", "健康·状态"],
  children: ["子女·下属·产出"],
  property: ["房产·证件·学习"],
};

const PALACE_NEUTRAL_EVENTS = {
  乾: "工作平台、领导关系和父亲/男性长辈这条线以沟通、责任分配为重点。",
  坎: "家庭基础、精力恢复和长期积累这条线以稳定节奏为重点。",
  艮: "储蓄、子女/小辈和技能沉淀这条线以耐心积累为重点。",
  震: "家中男性、行动推进和女命伴侣关系这条线以沟通和执行为重点。",
  巽: "收入、回款、名气和对外合作这条线以持续输出为重点。",
  离: "学习、表达、展示和证件事项这条线以专注落实为重点。",
  坤: "母亲、家庭事务和居住安排这条线以照应和协调为重点。",
  兑: "男命伴侣关系、女性缘分和协商互动这条线以边界和表达为重点。",
  中宫: "本人状态与家庭核心事务以稳住生活节奏为重点。",
};

/* 只保留“颜色关系/明暗”本身能成立的九宫书意，不把路冲、破损等未识别条件混进来。 */
const PALACE_COLOR_EVENTS = {
  乾: {
    controlled: "乾宫主父亲、领导与工作平台；本宫受克时，这条线容易有压力或沟通阻滞。",
    dark: "乾为阳宫而色暗，父亲、男性长辈和工作平台这条线需多留意。",
    support: "乾宫色气明丽有扶，父亲、领导资源与工作平台较有承接。",
  },
  坎: {
    controlled: "坎宫主家庭根基、祖上资源和精力状态；本宫受克时，这条线容易出现消耗或支持不足。",
    dark: "坎为阳位而色暗，家庭后盾、睡眠精力与长期积累需多留意。",
    support: "坎宫色气较明有扶，家庭根基与长期积累较有承接。",
  },
  艮: {
    controlled: "艮宫主存款、子女/小辈与脾胃腿脚；本宫受克时，储蓄与小辈事务容易让人操心。",
    dark: "艮为阳宫而色暗，存款、子女/小辈和作息状态需多留意。",
    support: "艮宫色气较明有扶，储蓄、子女/小辈和技能积累较有承接。",
  },
  震: {
    controlled: "震宫主家中男性、行动推进与女命伴侣；本宫受克时，关系推进和执行力容易受牵制。",
    dark: "震为阳宫而色暗，家中男性、行动推进和女命伴侣这条线需多留意。",
    support: "震宫色气较明有扶，家中男性、行动推进和女命伴侣这条线较有动力。",
  },
  巽: {
    controlled: "巽宫主财帛、名气与回款；本宫受克时，收入、回款和对外合作容易有消耗。",
    support: "巽宫色气较明有扶，收入、名气与对外合作较有承接。",
  },
  离: {
    controlled: "离宫主学习、表达、展示与证件；本宫受克时，注意力、学习推进和公开呈现容易有压力。",
    support: "离宫色气较明有扶，学习、表达、展示和证件事项较有助力。",
  },
  坤: {
    controlled: "坤宫主母亲、家庭与居住安排；本宫受克时，家事、照应和生活节奏容易有牵扯。",
    support: "坤宫色气较明有扶，母亲、家庭与居住安排较有承接。",
  },
  兑: {
    controlled: "兑宫主男命伴侣、女性缘分与沟通协商；本宫受克时，感情互动和边界协商容易出现摩擦。",
    support: "兑宫整齐明丽，男命伴侣关系、女性缘分和协商互动较有承接。",
  },
  中宫: {
    controlled: "中宫主本人和家庭核心；本宫受克时，本人状态、家庭节奏与母亲事务容易有压力。",
    support: "中宫色气较稳，本人状态与家庭核心事务较有承接。",
  },
};

/* 项目不输出寿命、确定性伤害或疾病诊断；保留书条所指的现实主题。 */
export function softenAvatarBookText(source = "") {
  return String(source ?? "")
    .replaceAll("必定", "容易")
    .replaceAll("一定", "容易")
    .replaceAll("必然", "容易")
    .replaceAll("离婚", "感情关系明显变化")
    .replaceAll("婚变", "感情关系变化")
    .replaceAll("外遇", "感情边界压力")
    .replaceAll("破财", "财务损耗")
    .replaceAll("发财", "财务机会")
    .replaceAll("负债", "借贷与回款压力")
    .replaceAll("官司", "纠纷压力")
    .replaceAll("牢狱", "法律与纠纷压力")
    .replaceAll("坐牢", "法律与纠纷压力")
    .replaceAll("短寿", "健康风险")
    .replaceAll("死亡", "健康风险")
    .replaceAll("去世", "健康风险")
    .replaceAll("流产", "孕育计划受阻")
    .replaceAll("伤男丁", "子女/小辈事项受牵扯")
    .replaceAll("肾虚", "精力与作息状态偏弱")
    .replaceAll("脾胃不好", "脾胃状态需留意")
    .replaceAll("腰腿不好", "腰腿状态需留意")
    .replaceAll("肝不好", "肝胆状态需留意")
    .replaceAll("心脏问题", "心肺状态需留意")
    .replaceAll("血压不好", "身体状态需留意")
    .replaceAll("得病", "健康状态需留意")
    .replaceAll("有病", "健康状态需留意")
    .replaceAll("工作辛苦不顺心", "工作辛苦、回报感偏弱")
    .replaceAll("感情婚姻不稳定", "感情婚姻有波动")
    .replaceAll("不好", "偏弱")
    .replaceAll("不利", "需留意")
    .replaceAll("（候选）", "")
    .replace(/\s+/g, " ")
    .trim();
}

function palaceColorState(palace, zone) {
  const palaceElement = String(palace?.wuxing ?? "").slice(-1);
  const element = zone?.dominantElement;
  const dark = Number(zone?.darkShare ?? 0) >= 0.6;
  const yang = String(palace?.yinYang ?? "").includes("阳");
  const controlled = Boolean(element && ELEMENT_CONTROLS[element] === palaceElement);
  const supported = Boolean(element && (ELEMENT_GENERATES[element] === palaceElement || element === palaceElement));
  return {
    controlled,
    dark,
    supported,
    kind: controlled || (dark && yang) ? "pressure" : supported || (!dark && Number(zone?.brightness ?? 0.5) >= 0.55) ? "support" : "steady",
  };
}

function shortBookClause(text = "") {
  const clean = softenAvatarBookText(text);
  const parts = clean.split(/[；。]/).map((part) => part.trim()).filter(Boolean);
  return parts.slice(0, 2).join("；") || clean;
}

function isDirectRuleVerdict(entry = {}) {
  const text = String(entry.text ?? "");
  const basis = String(entry.basis ?? "");
  if (!text || !/^书p/.test(basis)) return false;
  if (/^定太极点|^白话总讲/.test(text)) return false;
  /* 这些是算法说明，不是某个人已经命中的现实断事。 */
  if (/^男人对象.*看[『“]|^女性恋爱.*看[『“]|^断.*以.*为主/.test(text)) return false;
  return true;
}

function uniqueByText(items = []) {
  const seen = new Set();
  return items.filter((item) => {
    const key = item.verdict;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildPalaceReadings({ colorAnalysis, recognizedObjects = [] } = {}) {
  const palaceByGua = new Map((AVATAR_RULE_PACK.jiugong.palaces ?? []).map((item) => [item.gua, item]));
  const objectByZone = new Map();
  for (const item of recognizedObjects) {
    const zone = String(item?.zone ?? "");
    if (!zone) continue;
    const values = objectByZone.get(zone) ?? [];
    values.push(item);
    objectByZone.set(zone, values);
  }

  return (colorAnalysis?.zones ?? []).map((zone, index) => {
    const gua = ZONE_GUA_ORDER[index];
    const palace = palaceByGua.get(gua);
    if (!palace || !zone?.dominantElement) return null;
    const state = palaceColorState(palace, zone);
    const objects = objectByZone.get(gua) ?? [];
    const colorEvent = state.controlled
      ? PALACE_COLOR_EVENTS[gua]?.controlled
      : state.dark
        ? PALACE_COLOR_EVENTS[gua]?.dark
        : state.kind === "support"
          ? PALACE_COLOR_EVENTS[gua]?.support
          : "";
    const objectText = objects
      .map((item) => String(item?.judgement ?? ""))
      .filter(Boolean)
      .map(shortBookClause)
      .join("；");
    return {
      gua,
      title: `${gua}宫 · ${zone.label}`,
      verdict: objectText || colorEvent || PALACE_NEUTRAL_EVENTS[gua],
      basis: `${zone.label}主色为${COLOR_LABELS[zone.dominantElement] ?? zone.dominantElement}，亮度${Math.round(zone.brightness * 100)}%，暗色占${Math.round((zone.darkShare ?? 0) * 100)}%；${state.controlled ? "颜色克本宫" : state.dark ? "本宫暗色占比较高" : state.supported ? "颜色生扶或同气于本宫" : "宫色中等"}${objects.length ? `；本宫识别到${objects.map((item) => item.object).join("、")}` : ""}。`,
      condition: "按该头像九宫位置的颜色、明暗及已识别物象成立；不把未识别的形态当作宫位煞。",
      state: state.kind,
      bookText: colorEvent ?? "",
    };
  }).filter(Boolean);
}

function domainPalaces(key, gender) {
  const config = DOMAIN_PALACES[key] ?? {};
  return config[gender] ?? config.all ?? [];
}

function buildDomainReadings({ localReport, gender, palaceReadings }) {
  const fallbackByTitle = new Map((localReport.eventSummary ?? []).map((item) => [item.title, item]));
  const readings = [];
  for (const [key, title] of DOMAIN_ORDER) {
    const domainLabel = AVATAR_RULE_PACK.domains.domains?.[key]?.label;
    const direct = uniqueByText(
      (localReport.verdicts ?? [])
        .filter((entry) => entry.group === domainLabel && isDirectRuleVerdict(entry))
        .map((entry) => ({ verdict: softenAvatarBookText(entry.text), basis: String(entry.basis ?? "") })),
    ).slice(0, 3);
    const related = palaceReadings.filter((item) => domainPalaces(key, gender).includes(item.gua));
    const fallbacks = (DOMAIN_FALLBACK_TITLES[key] ?? [title])
      .map((fallbackTitle) => fallbackByTitle.get(fallbackTitle))
      .filter(Boolean);
    const fallback = fallbacks[0];
    const fallbackVerdict = fallbacks.map((item) => item.verdict).join("；");
    const primary = direct[0]?.verdict || fallbackVerdict || related[0]?.verdict || "当前图片没有足够清晰的条件形成该领域主断。";
    const details = uniqueByText([
      ...direct.slice(1),
      ...related.filter((item) => item.state === "pressure").map((item) => ({ verdict: item.verdict, basis: item.basis })),
    ]).slice(0, 2);
    readings.push({
      key,
      title,
      verdict: primary,
      details,
      basis: direct[0]?.basis || fallbacks.map((item) => item.basis).filter(Boolean).join("；") || related[0]?.basis || "未取得稳定条件。",
      condition: direct.length
        ? "此条由书库条件、头像颜色测量或已核验物象共同命中。"
        : fallback?.condition || "需要对应五行与宫位状态保持一致。",
      palaceGuas: domainPalaces(key, gender),
      directRuleCount: direct.length,
    });
  }
  return readings;
}

function buildObjectReadings({ selectedObjectIds = [], recognizedObjects = [] } = {}) {
  const ruleById = new Map((AVATAR_RULE_PACK.objects.rules ?? []).map((item) => [item.id, item]));
  const matchById = new Map(recognizedObjects.map((item) => [item.id, item]));
  return selectedObjectIds.map((id) => {
    const rule = ruleById.get(id);
    if (!rule) return null;
    const match = matchById.get(id) ?? {};
    return {
      id,
      title: rule.object,
      verdict: softenAvatarBookText(rule.judgement),
      basis: String(match.evidence ?? "画面中该物象清晰可辨。"),
      zone: String(match.zone ?? ""),
      condition: "仅在该物象确实是画面主体或清晰关键细节时成立。",
    };
  }).filter(Boolean);
}

function buildOverall({ domains = [], palaceReadings = [], objectReadings = [] } = {}) {
  const directDomains = domains
    .filter((item) => item.directRuleCount > 0)
    .sort((left, right) => right.directRuleCount - left.directRuleCount)
    .slice(0, 2);
  const pressurePalaces = palaceReadings.filter((item) => item.state === "pressure").slice(0, 3);
  const leadingDomain = directDomains[0] ?? domains.find((item) => item.details.length > 0);
  const special = objectReadings[0]?.verdict;
  const parts = [];
  if (leadingDomain) parts.push(`主线落在${leadingDomain.title}：${shortBookClause(leadingDomain.verdict)}。`);
  if (pressurePalaces.length) {
    parts.push(`优先留意${pressurePalaces.map((item) => `${item.gua}宫：${shortBookClause(item.verdict).replace(new RegExp(`^${item.gua}宫`), "")}`).join("；")}。`);
  }
  if (special) parts.push(`画面中的特殊物象另提示：${special}`);
  if (!parts.length) parts.push("当前以九宫颜色和明暗为主，只能形成基础取象，尚无足够清晰的特殊物象加断。");
  return {
    verdict: parts.join(""),
    basis: `直接书条${directDomains.length}条；受压九宫${pressurePalaces.length}宫；已核验物象${objectReadings.length}项。`,
    condition: "结果只使用已测得的颜色、明暗和已核验物象；不以普通背景臆测人物现实经历。",
  };
}

function avatarGodsForYear({ year, taiji }) {
  const stem = String(year?.ganZhi ?? "").slice(0, 1);
  const branch = String(year?.branch ?? "");
  const elementToGod = (element) => {
    if (!element || !taiji?.element) return "";
    if (element === taiji.element) return "比劫";
    if (ELEMENT_GENERATES[taiji.element] === element) return "食伤";
    if (ELEMENT_CONTROLS[taiji.element] === element) return "财";
    if (ELEMENT_CONTROLS[element] === taiji.element) return "官杀";
    if (ELEMENT_GENERATES[element] === taiji.element) return "印";
    return "";
  };
  return [...new Set([
    elementToGod(STEM_ELEMENT[stem]),
    elementToGod(BRANCH_ELEMENT[branch]),
  ].filter(Boolean))];
}

function hasAvatarGod(localReport, god) {
  return Number(localReport?.tenGodShares?.[god] ?? 0) >= PRESENT_SHARE;
}

/*
 * 年份不是把十二宫的说明重新读一遍：先用流年十神确定“哪件事会动”，
 * 再用地支落宫确定“动到谁/哪个生活场景”，最后才叠加画面里的物象。
 */
function annualEventLines({ year, localReport, gender, bazi }) {
  const gods = avatarGodsForYear({ year, taiji: localReport.taiji });
  const spouseGod = gender === "female" ? "官杀" : "财";
  const lines = [];
  if (gods.includes(spouseGod)) {
    if (hasAvatarGod(localReport, spouseGod)) {
      lines.push(gender === "female"
        ? "女命官星被流年引动，伴侣关系、工作责任或重要选择更容易有推进。"
        : "男命财星被流年引动，桃花互动、感情投入与项目收入更容易有动静。");
    } else {
      lines.push(gender === "female"
        ? "女命流年见官，伴侣关系或工作名分会起头；本图官色不显，落实程度更看当年落宫。"
        : "男命流年见财，桃花、感情接触或项目收入会起头；本图财色不显，落实程度更看当年落宫。");
    }
  }
  if (gods.includes("官杀") && spouseGod !== "官杀") {
    lines.push("官杀被流年引动，工作责任、竞争、职位或与规则有关的事会被推到前台。");
  }
  if (gods.includes("财") && spouseGod !== "财") {
    lines.push("财星被流年引动，收入、回款、项目资源和支出安排会成为实际议题。");
  }
  if (gods.includes("印")) {
    lines.push("印星被流年引动，学习考证、手续证件、房产文书或长辈事务更容易有进展。");
  }
  if (gods.includes("食伤")) {
    lines.push("食伤被流年引动，作品表达、项目交付、子女/小辈或下属事务会更占精力。");
  }
  if (gods.includes("比劫")) {
    lines.push("比劫被流年引动，合作、同辈竞争、资金分配和自身投入需要讲清边界。");
  }
  if (bazi?.dayStem) {
    const natalTheme = String(year.verdict ?? "").split("；")[0].replace(/会成为这一年的重点。?$/, "");
    if (natalTheme) lines.push(`出生盘同参时，这一年也以${natalTheme.replace(/^.*年：/, "")}为重点。`);
  }
  return [...new Set(lines)]
    .slice(0, 2)
    .map((line) => String(line).replace(/[。；\s]+$/u, ""));
}

function buildYearReadings({ localReport, palaceReadings, currentYear, gender, bazi }) {
  const palaceByGua = new Map(palaceReadings.map((item) => [item.gua, item]));
  return (localReport.yearTimeline ?? []).map((year) => {
    const palace = palaceByGua.get(year.palace);
    const phase = Number(year.year) < Number(currentYear) ? "回看" : Number(year.year) === Number(currentYear) ? "当年" : "后续";
    const events = annualEventLines({ year, localReport, gender, bazi });
    const palaceLine = String(palace?.verdict ?? "该年以本宫所主人事取应。")
      .replace(/[。；\s]+$/u, "");
    const fallback = String(year.verdict ?? "").split("；")[0].replace(/[。；\s]+$/u, "");
    return {
      ...year,
      verdict: `${phase}${year.year}${year.ganZhi}年：${events.join("；") || fallback}；落${year.palace}宫：${palaceLine}。`,
      basis: `${year.basis}${palace ? ` 本宫依据：${palace.basis}` : ""}`,
      condition: `${year.condition} 年份断事须同时满足流年十神与当年落宫；若提供出生日期，再以出生盘与大运叠加。`,
    };
  });
}

export function buildAvatarReadingReport({
  gender = "male",
  ownPhoto = false,
  colorAnalysis = null,
  selectedObjectIds = [],
  recognizedObjects = [],
  verifiedDomainRuleIds = [],
  avatarStartYear,
  currentYear = new Date().getFullYear(),
  bazi = null,
} = {}) {
  const normalizedGender = gender === "female" ? "female" : "male";
  const objectReadings = buildObjectReadings({ selectedObjectIds, recognizedObjects });
  const localReport = buildAvatarLocalReport({
    gender: normalizedGender,
    ownPhoto,
    colorAnalysis,
    selectedObjectIds,
    verifiedDomainRuleIds,
    avatarStartYear,
    currentYear,
    includeYearTiming: true,
    bazi,
  });
  const recognizedWithJudgements = recognizedObjects.map((match) => ({
    ...match,
    judgement: objectReadings.find((item) => item.id === match.id)?.verdict ?? "",
  }));
  const palaceReadings = buildPalaceReadings({ colorAnalysis, recognizedObjects: recognizedWithJudgements });
  const domains = buildDomainReadings({ localReport, gender: normalizedGender, palaceReadings });
  const years = buildYearReadings({
    localReport,
    palaceReadings,
    currentYear,
    gender: normalizedGender,
    bazi,
  });
  return {
    overall: buildOverall({ domains, palaceReadings, objectReadings }),
    domains,
    palaceReadings,
    years,
    objectReadings,
    facts: {
      taiji: localReport.taiji,
      startYear: years[0]?.year ?? Number(avatarStartYear ?? currentYear),
      currentYear: Number(currentYear),
      recognizedObjects,
    },
  };
}

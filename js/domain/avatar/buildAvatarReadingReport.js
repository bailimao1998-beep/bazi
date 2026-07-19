/*
 * 头像断事结果引擎。
 *
 * 这层不再把九宫/颜色作为说明文字展示，而是把已命中的书条、九宫状态与
 * 十二年落宫重新编排为“断什么人、什么事、何时应”的结果报告。
 */
import { AVATAR_RULE_PACK } from "../../generated/avatarRuleBundle.js";
import { buildAvatarLocalReport, tenGodOfElement, ZONE_GUA_ORDER } from "./buildAvatarLocalReport.js";

const ELEMENT_GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const ELEMENT_CONTROLS = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
const COLOR_LABELS = { 金: "白金", 木: "绿青", 水: "黑蓝", 火: "红紫", 土: "黄色" };
const STEM_ELEMENT = { 甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土", 己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水" };
const BRANCH_ELEMENT = { 寅: "木", 卯: "木", 巳: "火", 午: "火", 申: "金", 酉: "金", 亥: "水", 子: "水", 辰: "土", 戌: "土", 丑: "土", 未: "土" };
const PRESENT_SHARE = 0.12;
const ROLE_LABELS = {
  male: { 财: "收入和感情", 官杀: "工作和责任", 印: "学习、证件和长辈支持", 食伤: "子女、作品和表达", 比劫: "朋友、合作与竞争" },
  female: { 财: "收入和资源", 官杀: "伴侣关系和工作责任", 印: "学习、证件和长辈支持", 食伤: "子女、作品和表达", 比劫: "朋友、合作与竞争" },
};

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

/*
 * 九宫的“看什么”必须先说成人话。书库中的宫名、六亲和象义仍保留在
 * 规则包里；结果页只把本次头像的位置、颜色和物象落到具体生活场景。
 */
const PALACE_REPRESENTATIONS = {
  巽: "左上这格主要看收入、回款、名气和对外合作。",
  离: "上方中间这格主要看学习、表达、公开展示、证件，以及头目和用眼状态。",
  坤: "右上这格主要看母亲、家庭事务、居住安排和日常照应。",
  震: "左方这格主要看行动推进、家中男性；选女性时也重点看伴侣关系。",
  中宫: "中央这格主要看本人状态、内心节奏和家庭的核心事务。",
  兑: "右方这格主要看沟通协商、女性缘分；选男性时也重点看伴侣关系。",
  艮: "左下这格主要看存款、子女或小辈、技能积累，以及脾胃和腿脚状态。",
  坎: "下方中间这格主要看家庭根基、睡眠精力、长期积累和下腹日常状态。",
  乾: "右下这格主要看父亲、男性长辈、领导关系和工作平台。",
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

/*
 * 给界面使用的“颜色读法”事实：不是另起一套判断，而是把上面已经用于出断的
 * 色宫关系、占比与明暗展开，让使用者能看明白每一宫为什么这样判。
 */
function palaceColorInfo(palace, zone) {
  const palaceElement = String(palace?.wuxing ?? "").slice(-1);
  const element = String(zone?.dominantElement ?? "");
  const share = Number(zone?.dominantShare ?? 0);
  const darkShare = Number(zone?.darkShare ?? 0);
  const brightness = Number(zone?.brightness ?? 0);
  let relation = "色宫相见";
  let relationType = "平看";
  let relationGuide = "本格颜色与本宫五行未形成直接生克，继续兼看明暗和清晰物象。";
  /* 关系本身是画面颜色事实；是否可据此逐宫下断，仍由上层的 state/单色口径决定。 */
  if (ELEMENT_CONTROLS[element] === palaceElement) {
    relation = `${element}色克${palaceElement}宫`;
    relationType = "相克：色克宫";
    relationGuide = `本格${element}色克本宫${palaceElement}，先按“色克宫”复核本宫人事。`;
  } else if (ELEMENT_CONTROLS[palaceElement] === element) {
    relation = `${palaceElement}宫克${element}色`;
    relationType = "相克：宫克色";
    relationGuide = `本宫${palaceElement}克本格${element}色，先记录为“宫克色”，再兼看明暗与物象。`;
  } else if (element === palaceElement) {
    relation = `${element}色与${palaceElement}宫同气`;
    relationType = "同气";
    relationGuide = `本格${element}色与本宫${palaceElement}同气，先看本宫颜色是否明净、有势。`;
  } else if (ELEMENT_GENERATES[element] === palaceElement) {
    relation = `${element}色生${palaceElement}宫`;
    relationType = "相生：色生宫";
    relationGuide = `本格${element}色生本宫${palaceElement}，先按“色生宫”观察本宫人事。`;
  } else if (ELEMENT_GENERATES[palaceElement] === element) {
    relation = `${palaceElement}宫生${element}色（气向外泄）`;
    relationType = "相生：宫生色（泄）";
    relationGuide = `本宫${palaceElement}生本格${element}色，属于“宫生色（泄）”，需再看本宫明暗和物象。`;
  }
  const brightnessLabel = darkShare >= 0.6
    ? "本格偏暗"
    : brightness >= 0.55 ? "本格较明" : "本格明暗适中";
  return {
    element,
    palaceElement,
    share,
    darkShare,
    brightness,
    relation,
    relationType,
    relationGuide,
    brightnessLabel,
  };
}

/* 同一格主色还要回到太极点，看它对“我”属于哪一种五行关系。 */
function colorToTaijiInfo(taijiElement, colorElement) {
  const taiji = String(taijiElement ?? "");
  const color = String(colorElement ?? "");
  if (!taiji || !color) return { relation: "太极关系待核", tenGod: "" };
  const tenGod = tenGodOfElement(taiji, color);
  if (taiji === color) return { relation: `${taiji}与${color}同气`, tenGod };
  if (ELEMENT_GENERATES[taiji] === color) return { relation: `${taiji}生${color}`, tenGod };
  if (ELEMENT_CONTROLS[taiji] === color) return { relation: `${taiji}克${color}`, tenGod };
  if (ELEMENT_CONTROLS[color] === taiji) return { relation: `${color}克${taiji}`, tenGod };
  if (ELEMENT_GENERATES[color] === taiji) return { relation: `${color}生${taiji}`, tenGod };
  return { relation: "太极关系待核", tenGod };
}

function shortBookClause(text = "") {
  const clean = softenAvatarBookText(text);
  const parts = clean.split(/[；。]/).map((part) => part.trim()).filter(Boolean);
  return parts.slice(0, 2).join("；") || clean;
}

function roleLabel(god, gender = "male") {
  return ROLE_LABELS[gender === "female" ? "female" : "male"]?.[god] ?? god;
}

/* 书中术语保留在规则层，面向使用者的结果统一翻译成人和事。 */
function userFacingRuleText(source = "", gender = "male") {
  const official = roleLabel("官杀", gender);
  const wealth = roleLabel("财", gender);
  return softenAvatarBookText(source)
    .replaceAll("官过多亦耗财+图中阴暗位置多→借贷与回款压力", `${official}偏多时，也容易挤压收入与现金流`)
    .replaceAll("工作和责任偏多亦耗财+图中阴暗位置多→借贷与回款压力", "工作和责任偏多时，也容易挤压收入与现金流")
    .replaceAll("官（黄）", official)
    .replaceAll("财（红）", wealth)
    .replaceAll("官过多", `${official}偏多`)
    .replaceAll("得财少", "收入回报偏少")
    .replaceAll("耗财", "挤压收入")
    .replaceAll("财星", `${wealth}相关的颜色`)
    .replaceAll("官星", `${official}相关的颜色`)
    .replaceAll("官杀", official)
    .replaceAll("食伤", roleLabel("食伤", gender))
    .replaceAll("印星", roleLabel("印", gender))
    .replaceAll("比劫", roleLabel("比劫", gender))
    .replaceAll("巽宫", "图片左上")
    .replaceAll("离宫", "图片上方中间")
    .replaceAll("坤宫", "图片右上")
    .replaceAll("震宫", "图片左方")
    .replaceAll("中宫", "图片中央")
    .replaceAll("兑宫", "图片右方")
    .replaceAll("艮宫", "图片左下")
    .replaceAll("坎宫", "图片下方中间")
    .replaceAll("乾宫", "图片右下");
}

function shortUserClause(text = "", gender = "male") {
  const clean = userFacingRuleText(text, gender);
  const parts = clean.split(/[；。]/).map((part) => part.trim()).filter(Boolean);
  return parts.slice(0, 2).join("；") || clean;
}

function friendlyRuleBasis(entry = {}, localReport = {}, gender = "male") {
  const rule = Object.values(AVATAR_RULE_PACK.domains.domains ?? {})
    .flatMap((domain) => domain.rules ?? [])
    .find((item) => item.text === entry.text);
  const condition = rule?.condition ?? {};
  const clues = [];
  const shareFor = (god) => Math.round(Number(localReport.tenGodShares?.[god] ?? 0) * 100);
  if (condition.tenGodStrong) {
    const god = String(condition.tenGodStrong).split("/")[0];
    clues.push(`图中代表${roleLabel(god, gender)}的颜色占比较高（约${shareFor(god)}%）`);
  }
  if (condition.tenGodWeak) {
    const god = String(condition.tenGodWeak).split("/")[0];
    clues.push(`图中代表${roleLabel(god, gender)}的颜色偏少（约${shareFor(god)}%）`);
  }
  if (condition.tenGod) {
    const god = String(condition.tenGod).split("/")[0];
    clues.push(`图中能看到代表${roleLabel(god, gender)}的颜色`);
  }
  if (condition.color) clues.push(`整张图片色调${condition.color}`);
  if (condition.object) clues.push(`识图确认了“${condition.object}”这个关键细节`);
  if (condition.palace) clues.push(`该细节的位置已核对到图片九格中的${condition.palace}位置`);
  if (condition.distribution) clues.push(`画面分布符合“${condition.distribution}”`);
  if (condition.surroundedBy) clues.push(`画面关系符合“${condition.surroundedBy}”`);
  return clues.join("；") || "图片里的颜色组合和关键细节与这条规则相符。";
}

function friendlyPalaceBasis({ zone, state, objects = [] } = {}) {
  const color = COLOR_LABELS[zone?.dominantElement] ?? zone?.dominantElement ?? "当前颜色";
  const light = Number(zone?.brightness ?? 0.5) >= 0.55 ? "整体偏亮" : Number(zone?.darkShare ?? 0) >= 0.6 ? "整体偏暗" : "明暗适中";
  const relation = state?.controlled ? "这块颜色对该位置形成压力" : state?.supported ? "这块颜色对该位置有支撑" : "这块颜色没有明显压制";
  const objectText = objects.length ? `；这里还识别到${objects.map((item) => item.object).join("、")}` : "";
  return `图片${zone?.label ?? "对应位置"}以${color}为主，${light}，${relation}${objectText}。`;
}

function userFacingPalaceText(source = "", gua = "", zone = {}) {
  return String(source ?? "")
    .replaceAll(`${gua}宫`, `${zone.label ?? "这个"}位置`)
    .replaceAll("本宫", "这里")
    .replaceAll("阳宫", "这个位置")
    .replaceAll("阳位", "这个位置");
}

function isDirectRuleVerdict(entry = {}) {
  const text = String(entry.text ?? "");
  const basis = String(entry.basis ?? "");
  /* 用户侧不展示书页；命中身份由本地报告的规则依据标记承接，不能再依赖页码文本。 */
  if (!text || !/^(规则依据|书p)/.test(basis)) return false;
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

function avatarShare(localReport = {}, god) {
  return Number(localReport?.tenGodShares?.[god] ?? 0);
}

/*
 * 九宫卡不能只写“有承接/有压力”。这一层把颜色十神、宫位和物象合成
 * 用户真正需要的现实断事。句子仍保留“主断/易应”的余地，但不再把术语
 * 当作结果。
 */
function palaceCaseVerdict({ gua, state, localReport, gender = "male", objects = [], yinYang = "" } = {}) {
  const output = avatarShare(localReport, "食伤");
  const wealth = avatarShare(localReport, "财");
  const officer = avatarShare(localReport, "官杀");
  const seal = avatarShare(localReport, "印");
  const spouseGod = gender === "female" ? "官杀" : "财";
  const spouseWeak = avatarShare(localReport, spouseGod) < 0.08;
  const darkBase = yinYang === "阴";
  /* 物象提示只取"→"后的结论段、去括号举例；命中几条列几条 */
  const objectHint = objects
    .map((item) => {
      const clean = String(item?.judgement ?? "")
        .replace(/（[^）]*）/g, "")
        .split("→")
        .pop()
        .replaceAll("十神", "主事");
      return shortUserClause(userFacingRuleText(clean, gender), gender);
    })
    .filter(Boolean)
    .join("；");
  let verdict = "";

  /* 断语腔：一格一句，只断不劝 */
  switch (gua) {
    case "巽":
      if (wealth < 0.08 && output >= PRESENT_SHARE) {
        verdict = "钱靠手上技术、内容和交付挣，回款慢，钱留得不轻松。";
      } else if (state === "pressure") {
        verdict = "收入有耗，回款和开支反复。";
      } else {
        verdict = "收入靠持续输出积累，不是一笔到位的财。";
      }
      break;
    case "离":
      if (state === "pressure") {
        verdict = "工作学习卡在流程、证件或上级评价上；熬神、用眼多。";
      } else if (officer < 0.08 && seal < 0.08) {
        verdict = "不靠头衔证书吃饭，公开表达和进阶靠自己。";
      } else {
        verdict = "学习表达是上升线，能出成果。";
      }
      break;
    case "坤":
      if (state === "pressure" || seal < 0.08) {
        verdict = "母亲、家事多操心，跑动落在自己身上。";
      } else {
        verdict = "家里有人照应，家事责任要分清。";
      }
      break;
    case "震":
      if (gender === "female" && spouseWeak) {
        verdict = "伴侣偏被动，关系靠自己推。";
      } else if (state === "pressure") {
        verdict = "行动受牵制，决定拖久生变。";
      } else {
        verdict = "事要主动启动才动，动比等强。";
      }
      break;
    case "中宫":
      if (darkBase) {
        verdict = "事压在心里自己消化，耗情绪耗精力。";
      } else {
        verdict = "重心在自己和家里，主次清就顺。";
      }
      break;
    case "兑":
      if (spouseWeak) {
        verdict = gender === "male"
          ? "感情没有完全落稳，多停在联系试探。"
          : "感情人际想得多，要看现实回应。";
      } else if (state === "pressure") {
        verdict = "感情沟通易起摩擦，多因钱和边界。";
      } else {
        verdict = "感情人际有机会，谈得清条件的留得住。";
      }
      break;
    case "艮":
      if (output >= PRESENT_SHARE) {
        verdict = "为小辈、下属或项目交付操心耗力；未育者应在带人产出上。";
      } else if (state === "pressure") {
        verdict = "存钱难，脾胃腿脚要留意。";
      } else {
        verdict = "储蓄技能慢慢攒，做深一门最有用。";
      }
      break;
    case "坎":
      if (darkBase) {
        verdict = "底子精力弱，熬夜久坐伤得快。";
      } else if (state === "pressure") {
        verdict = "家底和休息有消耗，先稳作息。";
      } else {
        verdict = "家底靠规律积累，急不得。";
      }
      break;
    case "乾":
      if (officer < 0.08 && seal < 0.08) {
        verdict = "不靠单位平台，靠本事和人脉站住。";
      } else if (state === "pressure") {
        verdict = "工作压身，领导长辈线要扛事。";
      } else {
        verdict = "平台有支撑，职责权限要讲清。";
      }
      break;
    default:
      verdict = "此格人事有动静，按颜色明暗与清晰物象合断。";
  }
  return objectHint ? `${verdict} 物象另提示：${objectHint}。` : verdict;
}

function buildPalaceReadings({ colorAnalysis, recognizedObjects = [], localReport, gender = "male" } = {}) {
  const palaceByGua = new Map((AVATAR_RULE_PACK.jiugong.palaces ?? []).map((item) => [item.gua, item]));
  const monochrome = localReport?.monochrome === true;
  const [monochromeElement, monochromeShare] = Object.entries(colorAnalysis?.elementShares ?? {})
    .sort(([, left], [, right]) => Number(right) - Number(left))[0] ?? [];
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
    const state = monochrome
      ? { controlled: false, dark: false, supported: false, kind: "steady" }
      : palaceColorState(palace, zone);
    const colorInfo = {
      ...palaceColorInfo(palace, zone),
      taijiRelation: colorToTaijiInfo(localReport?.taiji?.element, zone.dominantElement),
      independentReading: !monochrome,
    };
    const objects = objectByZone.get(gua) ?? [];
    const colorEvent = monochrome ? "" : state.controlled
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
    const pictureInfo = monochrome
      ? `全图以${COLOR_LABELS[monochromeElement] ?? "主色"}约${Math.round(Number(monochromeShare ?? 0) * 100)}%统御；按书中单色口径，本格不单以颜色断人事。`
      : friendlyPalaceBasis({ zone, state, objects });
    const caseVerdict = monochrome
      ? (objects.length ? "全图单色，本格只按已识别物象取象。" : "全图单色，本格不单按颜色断事。")
      : palaceCaseVerdict({
        gua,
        state: state.kind,
        localReport,
        gender,
        objects,
        yinYang: colorAnalysis?.yinYang,
      });
    /* 书口径全录：宫主之人、象义、人体部位（bodyMap）直接取库，保证"每格管什么"说全 */
    const cleanBook = (text) => String(text ?? "").replace(/（[^）]*）/g, "").replace(/\s+/g, "");
    const bodyPart = AVATAR_RULE_PACK.jiugong.bodyMap?.map?.[gua] ?? "";
    const bookRepresentation = [
      palace.person ? `人：${cleanBook(palace.person)}` : "",
      palace.xiang ? `象：${cleanBook(palace.xiang)}` : "",
      bodyPart ? `体：${cleanBook(bodyPart)}` : "",
    ].filter(Boolean).join("；");
    return {
      gua,
      title: `${gua === "中宫" ? "中宫" : `${gua}宫`} · ${zone.label}`,
      representation: PALACE_REPRESENTATIONS[gua] ?? "这格对应一类具体的人和生活事务。",
      palaceInfo: {
        direction: palace.dir ?? "",
        wuxing: palace.wuxing ?? "",
        yinYang: palace.yinYang ?? "",
        element: String(palace.wuxing ?? "").slice(-1),
      },
      bookRepresentation,
      pictureInfo,
      colorInfo,
      verdict: caseVerdict,
      ruleVerdict: userFacingPalaceText(objectText || colorEvent || (monochrome ? "全图单色统御，本格不单按颜色断事。" : PALACE_NEUTRAL_EVENTS[gua]), gua, zone),
      basis: pictureInfo,
      condition: monochrome
        ? "全图单色时，只保留整体色与本格清晰物象；不把同一主色重复解释成九宫各自的断事。"
        : "按该头像九宫位置的颜色、明暗及已识别物象成立；不把未识别的形态当作宫位煞。",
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
    /* 命中即显：书条直断不设条数上限 */
    const direct = uniqueByText(
      (localReport.verdicts ?? [])
        .filter((entry) => entry.group === domainLabel && isDirectRuleVerdict(entry))
        .map((entry) => ({
          verdict: userFacingRuleText(entry.text, gender),
          basis: friendlyRuleBasis(entry, localReport, gender),
        })),
    );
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
    ]);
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

function buildObjectReadings({ selectedObjectIds = [], recognizedObjects = [], gender = "male" } = {}) {
  const ruleById = new Map((AVATAR_RULE_PACK.objects.rules ?? []).map((item) => [item.id, item]));
  const matchById = new Map(recognizedObjects.map((item) => [item.id, item]));
  return selectedObjectIds.map((id) => {
    const rule = ruleById.get(id);
    if (!rule) return null;
    const match = matchById.get(id) ?? {};
    const pictureInfo = String(match.evidence ?? "画面中该物象清晰可辨。");
    const meaning = userFacingRuleText(rule.judgement, gender);
    const factObject = match.factObject ?? {};
    const title = rule.id === "obj_crescent_moon" && factObject.color && factObject.color !== "不明"
      ? `月牙形（本图${factObject.color}月牙）`
      : rule.object;
    return {
      id,
      title,
      ruleName: title,
      polarity: rule.polarity ?? "",
      pictureInfo,
      meaning,
      verdict: meaning,
      basis: pictureInfo,
      zone: String(match.zone ?? ""),
      condition: "仅在该物象确实是画面主体或清晰关键细节时成立。",
    };
  }).filter(Boolean);
}

/* 领域规则的原文会夹带五行推演和书中年份举例；速览只取其中的现实主题。 */
function quickRuleVerdict(source = "", gender = "male") {
  const text = userFacingRuleText(source, gender)
    .replace(/（[^）]*）/g, "")
    .replace(/书例[^；。]*/g, "")
    .replaceAll("感情婚姻不稳", "感情关系有波动")
    .replaceAll("感情不稳", "感情关系有波动")
    .replaceAll("应期", "主题更明显");
  const conclusions = text
    .split(/[；。]/)
    .map((part) => part.trim())
    .map((part) => part.includes("主") ? part.split("主").pop().trim() : "")
    .filter(Boolean);
  return conclusions.slice(0, 2).join("；") || shortUserClause(text, gender);
}

/*
 * 速览只能使用本次事实引擎实际核验通过的领域规则。
 * buildAvatarLocalReport 里的颜色书条仍会完整保留给下方分层报告，但不能
 * 因为“某色比例高”就被冒充成直播首屏的现实断事。
 */
function buildVerifiedDomainRuleReadings({ verifiedDomainMatches = [], gender = "male" } = {}) {
  const ruleEntries = Object.entries(AVATAR_RULE_PACK.domains.domains ?? {})
    .flatMap(([key, domain]) => (domain.rules ?? []).map((rule) => ({
      ...rule,
      domainKey: key,
      domainTitle: domain.label,
    })));
  const ruleById = new Map(ruleEntries.map((rule) => [rule.id, rule]));
  const seen = new Set();
  return verifiedDomainMatches.flatMap((match) => {
    const rule = ruleById.get(match?.id);
    if (!rule || seen.has(rule.id) || !match?.evidence) return [];
    seen.add(rule.id);
    return [{
      id: rule.id,
      key: rule.domainKey,
      title: rule.domainTitle,
      text: quickRuleVerdict(rule.text, gender),
      evidence: String(match.evidence),
    }];
  });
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
    basis: `画面中有${directDomains.length}组颜色/细节触发了具体规则，并重点看${pressurePalaces.length}个受牵扯的位置${objectReadings.length ? `，另识别到${objectReadings.length}个关键细节` : ""}。`,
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
        ? "感情、责任与重要选择有推进。"
        : "桃花、感情或项目收入有动静。");
    } else {
      lines.push(gender === "female"
        ? "感情或名分容易起头（图上此色弱，应象打折）。"
        : "桃花、感情接触或项目收入容易起头（图上此色弱，应象打折）。");
    }
  }
  if (gods.includes("官杀") && spouseGod !== "官杀") {
    lines.push("工作责任、竞争与职位上前台。");
  }
  if (gods.includes("财") && spouseGod !== "财") {
    lines.push("收入、回款与开支是主题。");
  }
  if (gods.includes("印")) {
    lines.push("考证、证件、房产文书或长辈事有动静。");
  }
  if (gods.includes("食伤")) {
    lines.push("输出交付、小辈下属事占精力。");
  }
  if (gods.includes("比劫")) {
    lines.push("合作竞争、开支分配要清边界。");
  }
  if (bazi?.dayStem) {
    const natalTheme = String(year.verdict ?? "").split("；")[0].replace(/会成为这一年的重点。?$/, "");
    if (natalTheme) lines.push(`结合出生日期再看时，这一年也以${natalTheme.replace(/^.*年：/, "")}为重点。`);
  }
  return [...new Set(lines)]
    .slice(0, 2)
    .map((line) => String(line).replace(/[。；\s]+$/u, ""));
}

function buildYearReadings({ localReport, palaceReadings, gender, bazi }) {
  const palaceByGua = new Map(palaceReadings.map((item) => [item.gua, item]));
  return (localReport.yearTimeline ?? []).map((year) => {
    const palace = palaceByGua.get(year.palace);
    const events = annualEventLines({ year, localReport, gender, bazi });
    const palaceLine = String(palace?.verdict ?? "以本宫人事取应。")
      .replace(/[。；\s]+$/u, "");
    const fallback = String(year.verdict ?? "").split("；")[0].replace(/[。；\s]+$/u, "");
    return {
      ...year,
      title: `${year.year}${year.ganZhi}年 · 图片${year.position || "对应位置"}`,
      verdict: `${events.join("；") || fallback}；对应图片${year.position || "对应位置"}：${palaceLine}。`,
      basis: `这一年对应图片的${year.position || "相应位置"}；${palace?.basis ?? "图片没有取得足够清晰的位置颜色。"}`,
      condition: year.condition,
    };
  });
}

function profileBookHints(domain, limit = Infinity) {
  if (!domain?.directRuleCount) return [];
  return uniqueByText([
    { verdict: domain.verdict, basis: domain.basis },
    ...(domain.details ?? []),
  ]).map((item) => item.verdict).slice(0, limit);
}

function buildLifeProfiles({ domains = [], palaceReadings = [], localReport = {}, gender = "male", objectReadings = [], yinYang = "" } = {}) {
  const domainByKey = new Map(domains.map((item) => [item.key, item]));
  const palaceByGua = new Map(palaceReadings.map((item) => [item.gua, item]));
  const stateOf = (gua) => palaceByGua.get(gua)?.state ?? "steady";
  const spouseGod = gender === "female" ? "官杀" : "财";
  const spousePlace = gender === "female" ? "震" : "兑";
  const spouseShare = Number(localReport.tenGodShares?.[spouseGod] ?? 0);
  const relationshipDomain = domainByKey.get("marriage_love");
  const relationshipHints = profileBookHints(relationshipDomain);
  const shares = localReport.tenGodShares ?? {};
  const officer = Number(shares.官杀 ?? 0);
  const seal = Number(shares.印 ?? 0);
  const output = Number(shares.食伤 ?? 0);
  const wealth = Number(shares.财 ?? 0);
  const relationshipObjectHint = objectReadings
    .map((item) => item.meaning ?? item.verdict ?? "")
    .find((text) => /恋爱|感情|婚姻|对象|伴侣/.test(text));
  let relationshipVerdict = "感情有信息，但更像处在观察和经营阶段，关系稳定度仍要看双方现实投入。";
  if (spouseShare <= 0.1) {
    relationshipVerdict = "感情不是当前最稳的一条线：有互动也容易停在联系、试探或节奏对不上，眼下这段关系更像没有完全定下来。";
  } else if (spouseShare >= 0.25 && stateOf(spousePlace) === "support") {
    relationshipVerdict = "感情讯号较明显，更像已有稳定对象，或正处在认真推进关系的阶段。";
  } else if (stateOf(spousePlace) === "pressure") {
    relationshipVerdict = "感情并非没有，但沟通、边界或相处节奏容易反复，更像关系未完全落稳的状态。";
  }
  if (relationshipObjectHint) {
    relationshipVerdict += ` 图里的特殊物象又提示：${shortUserClause(relationshipObjectHint, gender)}。`;
  }

  const bodyAreas = [
    { gua: "离", name: "头目、用眼与心肺状态" },
    { gua: "艮", name: "脾胃、膝盖与腿脚状态" },
    { gua: "震", name: "腰腿与肝胆状态" },
    { gua: "坎", name: "睡眠精力、泌尿与下腹状态" },
    { gua: "巽", name: "筋骨与风湿类日常状态" },
    { gua: "中宫", name: "腹部、脾胃与整体节奏" },
  ];
  const bodyWatchAll = bodyAreas.filter((item) => stateOf(item.gua) === "pressure").map((item) => item.name);
  /* 部位列表全亮=整图偏暗的基调问题，逐个报器官等于什么都没说；只点最多两处 */
  const baseToneDark = bodyWatchAll.length >= 4 || (yinYang === "阴" && bodyWatchAll.length >= 3);
  const bodyWatch = baseToneDark ? [] : bodyWatchAll.slice(0, 2);
  const bodySteady = bodyAreas.filter((item) => stateOf(item.gua) !== "pressure").map((item) => item.name);
  const healthDomain = domainByKey.get("parents_health");
  const healthHints = profileBookHints(healthDomain)
    .filter((text) => /身体|脾胃|腰腿|睡眠|精力|肾|泌尿|头|眼|心|肝|筋骨/.test(text));
  const healthVerdict = baseToneDark
    ? "整体色调偏暗，身体上的主信号是精力和作息，不指向某个具体部位：先把睡眠稳住、少熬夜久坐、情绪别一直闷着；这是日常状态提示，不是医疗诊断。"
    : bodyWatch.length
      ? `最需要留意的是${bodyWatch.join("和")}，常见表现是熬夜、用眼久、久坐或情绪压着以后不舒服；这是日常状态提示，不是医疗诊断。`
      : output >= 0.5 && yinYang === "阴"
        ? "精力容易被熬夜、久坐和情绪闷着消耗，先把睡眠、饮食和运动规律起来；身体上更像慢性疲惫，不是一下子爆发的问题。"
        : `没有看到特别突出的受压部位；${bodySteady.slice(0, 3).join("、")}相对平稳，日常仍以作息和饮食为主。`;

  let workVerdict = "工作更适合走长期积累和项目配合，不适合只等一个固定机会自己落下来。";
  if (officer >= PRESENT_SHARE && seal >= PRESENT_SHARE) {
    workVerdict = "更像在有流程、有职责的环境中做事，适合管理、项目执行、证件手续、教育培训、工程协调或组织型岗位。";
  } else if (output >= PRESENT_SHARE) {
    workVerdict = "你更像靠专业技能、表达、内容、服务、技术或项目交付吃饭，不太是单靠职级和单位平台的路；做得多时，最该盯的是结果怎样变成钱。";
  } else if (wealth >= PRESENT_SHARE && output >= PRESENT_SHARE) {
    workVerdict = "更像靠项目、销售、服务、资源整合或对外合作获得收入，工作节奏与人际往来联系较紧。";
  } else if (officer >= PRESENT_SHARE) {
    workVerdict = "工作责任和规则感较重，更像承担岗位、管理、执行或需要对结果负责的事务。";
  }
  const careerDomain = domainByKey.get("career");
  const careerHints = profileBookHints(careerDomain);

  const wealthDomain = domainByKey.get("wealth");
  const moneyVerdict = wealth < 0.08 && output >= PRESENT_SHARE
    ? "钱主要靠手上活、项目、技术或带人输出一点点做出来，不是轻松拿固定财的状态；收入进来以后，回款、分成和日常支出更容易把钱摊薄。"
    : stateOf("巽") === "pressure"
    ? "收入和回款有机会，但现金流、支出和合作分配需要管紧，钱不适合靠冲动投入来赚。"
    : wealth >= 0.25 && stateOf("艮") !== "pressure"
      ? "赚钱与项目资源是比较活跃的主题，收入有承接，但仍应把回款和储蓄分开管理。"
      : "财运更像细水长流型，适合稳定做收入、守住开支与储蓄，而不是追求短期暴涨。";
  const wealthHints = profileBookHints(wealthDomain);

  const familyVerdict = seal < 0.08 || stateOf("乾") === "pressure" || stateOf("坤") === "pressure"
    ? "父母、长辈或家中事务需要多照应，工作压力和家事容易互相牵扯，提前沟通会少很多消耗。"
    : "父母与家庭基础相对平稳，适合主动处理家事、居住安排和长期照应。";
  const familyDomain = domainByKey.get("parents_health");
  const familyHints = profileBookHints(familyDomain)
    .filter((text) => /父母|母亲|父亲|长辈|家庭|家中|居住/.test(text));

  const childrenDomain = domainByKey.get("children");
  const childrenHints = profileBookHints(childrenDomain);
  const countHint = objectReadings.find((item) => /一胎|二胎|三胎|几个孩子|儿子|女儿/.test(item.verdict));
  const childrenVerdict = stateOf("艮") === "pressure"
    ? "子女、小辈、下属或项目交付更容易让人操心，时间、支出和责任边界要提前安排。"
    : output >= PRESENT_SHARE
      ? "子女、小辈、下属或项目产出是较活跃的一条线，投入多，但也更容易看到成果。"
      : "子女和小辈信息不算强，更多表现为培养、带人或慢慢积累成果的阶段。";
  const childrenCount = countHint
    ? `图片里有可用于子女数量的细节提示：${shortUserClause(countHint.verdict, gender)}。`
    : "图片没有识别到可数、且与子女直接对应的图形，因此不凭颜色硬报具体孩子数。";

  return [
    {
      key: "relationship",
      title: "感情状态",
      verdict: relationshipVerdict,
      details: relationshipHints,
      basis: `图片${palaceByGua.get(spousePlace)?.title.split(" · ")[1] ?? "对应位置"}的颜色状态，加上代表感情的颜色强弱共同判断。`,
    },
    {
      key: "health",
      title: "身体状态",
      verdict: healthVerdict,
      details: healthHints,
      basis: baseToneDark
        ? "整图明暗偏暗，多个身体位置同时显受压，按整体基调取象而不逐一报部位。"
        : bodyWatch.length
          ? `图片${bodyAreas.filter((item) => stateOf(item.gua) === "pressure").map((item) => palaceByGua.get(item.gua)?.title.split(" · ")[1]).filter(Boolean).join("、")}的颜色状态较受牵扯。`
          : "相关身体位置的颜色没有出现特别突出的受压信号。",
    },
    {
      key: "work",
      title: "工作与职业方向",
      verdict: workVerdict,
      details: careerHints,
      basis: `图片中工作、技能、学习和项目相关颜色的比例，以及右下、左方和上方中间的位置共同判断。`,
    },
    {
      key: "money",
      title: "收入与钱",
      verdict: moneyVerdict,
      details: wealthHints,
      basis: `图片左上代表收入、回款和对外合作；左下也同时看储蓄与长期积累。`,
    },
    {
      key: "family",
      title: "父母与家庭",
      verdict: familyVerdict,
      details: familyHints,
      basis: `图片右下、右上分别对应父亲/男性长辈与母亲/家庭事务。`,
    },
    {
      key: "children",
      title: "子女与小辈",
      verdict: childrenVerdict,
      details: [...childrenHints, childrenCount],
      basis: `图片左下重点看子女、小辈、储蓄和项目产出。`,
    },
  ];
}

export function buildAvatarReadingReport({
  gender = "male",
  ownPhoto = false,
  colorAnalysis = null,
  selectedObjectIds = [],
  recognizedObjects = [],
  verifiedDomainRuleIds = [],
  verifiedDomainMatches = [],
  avatarStartYear,
  currentYear = new Date().getFullYear(),
  bazi = null,
} = {}) {
  const normalizedGender = gender === "female" ? "female" : "male";
  const normalizedVerifiedMatches = verifiedDomainMatches.filter((match) => match?.id && match?.evidence);
  const allVerifiedDomainRuleIds = [...new Set([
    ...verifiedDomainRuleIds,
    ...normalizedVerifiedMatches.map((match) => match.id),
  ])];
  const objectReadings = buildObjectReadings({ selectedObjectIds, recognizedObjects, gender: normalizedGender });
  const localReport = buildAvatarLocalReport({
    gender: normalizedGender,
    ownPhoto,
    colorAnalysis,
    selectedObjectIds,
    verifiedDomainRuleIds: allVerifiedDomainRuleIds,
    avatarStartYear,
    currentYear,
    includeYearTiming: true,
    bazi,
  });
  const recognizedWithJudgements = recognizedObjects.map((match) => ({
    ...match,
    object: objectReadings.find((item) => item.id === match.id)?.title ?? "",
    judgement: objectReadings.find((item) => item.id === match.id)?.verdict ?? "",
  }));
  const palaceReadings = buildPalaceReadings({
    colorAnalysis,
    recognizedObjects: recognizedWithJudgements,
    localReport,
    gender: normalizedGender,
  });
  const domains = buildDomainReadings({ localReport, gender: normalizedGender, palaceReadings });
  const years = buildYearReadings({
    localReport,
    palaceReadings,
    gender: normalizedGender,
    bazi,
  });
  const lifeProfiles = buildLifeProfiles({
    domains,
    palaceReadings,
    localReport,
    gender: normalizedGender,
    objectReadings,
    yinYang: colorAnalysis?.yinYang,
  });
  return {
    overall: buildOverall({ domains, palaceReadings, objectReadings }),
    domains,
    palaceReadings,
    years,
    objectReadings,
    verifiedDomainRuleReadings: buildVerifiedDomainRuleReadings({
      verifiedDomainMatches: normalizedVerifiedMatches,
      gender: normalizedGender,
    }),
    lifeProfiles,
    facts: {
      taiji: localReport.taiji,
      startYear: years[0]?.year ?? Number(avatarStartYear ?? currentYear),
      currentYear: Number(currentYear),
      recognizedObjects,
    },
  };
}

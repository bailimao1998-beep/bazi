/*
 * 直播头像初判报告：把“画面事实”和“书库取象”分层展示。
 * 不用颜色比例或单一物象直接推断婚姻、健康、父母、财务、流年等现实事实；
 * 书库规则只有在主播确认画面条件后才会进入复核卡片。
 */
import { AVATAR_RULE_PACK } from "../../generated/avatarRuleBundle.js";
import {
  computeTenGodShares,
  evaluateDomainCondition,
  resolveTaijiPoint,
} from "./buildAvatarLocalReport.js";

const COLOR_LABELS = {
  金: "白灰", 木: "绿青", 水: "黑蓝", 火: "红紫", 土: "黄褐",
};

const ELEMENT_GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const ELEMENT_CONTROLS = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
const ZONE_GUA_ORDER = ["巽", "离", "坤", "震", "中宫", "兑", "艮", "坎", "乾"];

function pct(value = 0) {
  return `${Math.round(Number(value || 0) * 100)}%`;
}

function softenReading(source = "") {
  return String(source)
    .trim()
    .replaceAll("婚变", "感情关系起伏")
    .replaceAll("离婚", "感情关系变化")
    .replaceAll("外遇", "感情边界问题")
    .replaceAll("破财", "财务压力")
    .replaceAll("发财", "财务机会")
    .replaceAll("脾胃不好", "脾胃状态需留意")
    .replaceAll("身体不好", "身体状态需留意")
    .replaceAll("得病", "健康状态需留意")
    .replaceAll("腰腿不好", "腰腿状态需留意")
    .replaceAll("扁桃体不好", "咽喉状态需留意")
    .replaceAll("子宫肌瘤", "妇科健康需留意")
    .replaceAll("抑郁", "情绪低落风险")
    .replaceAll("牢狱", "法律与纠纷压力")
    .replaceAll("坐牢", "法律与纠纷压力")
    .replaceAll("去世", "健康风险")
    .replaceAll("死亡", "健康风险")
    .replaceAll("不好", "偏弱")
    .replaceAll("不利", "需留意");
}

function directReadingFor(rule = {}) {
  const source = String(rule.judgement ?? "").trim();
  if (!source) return "该物象在书库中暂无展开断语。";
  return softenReading(source);
}

function symbolicMeaningFor(rule = {}) {
  const category = String(rule.category ?? "物象").split("/")[0];
  if (rule.polarity === "凶") return `${category}为凶象，书中以形、色、位推看相关主题的波动与受制。`;
  if (rule.polarity === "吉") return `${category}为吉象，书中以形、色、位推看相关主题的助力与顺畅。`;
  return `${category}为辅助取象，结合画面主体和位置定其所主主题。`;
}

function palaceTheme(palace = {}) {
  const people = String(palace.person ?? "本宫所主的人事").split(/[；，、]/).slice(0, 2).join("、");
  const matters = String(palace.xiang ?? "本宫主题").split(/[；，、]/).slice(0, 3).join("、");
  return `${people}；主题包括${matters}`;
}

function palaceColorJudgement(palaceElement, zoneElement, brightness) {
  const brightnessText = brightness >= 0.55 ? "色泽偏明" : brightness < 0.38 ? "色泽偏暗" : "色泽中等";
  if (ELEMENT_CONTROLS[zoneElement] === palaceElement) {
    return `${COLOR_LABELS[zoneElement]}色克${palaceElement}宫，本宫主题有受压之象；${brightnessText}。`;
  }
  if (ELEMENT_GENERATES[zoneElement] === palaceElement) {
    return `${COLOR_LABELS[zoneElement]}色生${palaceElement}宫，本宫主题有补益之象；${brightnessText}。`;
  }
  if (zoneElement === palaceElement) {
    return `${COLOR_LABELS[zoneElement]}与本宫同气，本宫主题在图中较显；${brightnessText}。`;
  }
  if (ELEMENT_GENERATES[palaceElement] === zoneElement) {
    return `${palaceElement}宫生${COLOR_LABELS[zoneElement]}色，本宫气向外分流，相关事项更看投入与承接；${brightnessText}。`;
  }
  return `${palaceElement}宫见${COLOR_LABELS[zoneElement]}色，本宫主题需靠主动经营；${brightnessText}。`;
}

function buildPalaceCards(colorAnalysis = null) {
  const palaces = new Map((AVATAR_RULE_PACK.jiugong.palaces ?? []).map((palace) => [palace.gua, palace]));
  return (colorAnalysis?.zones ?? []).map((zone, index) => {
    const gua = ZONE_GUA_ORDER[index];
    const palace = palaces.get(gua);
    if (!palace || !zone.dominantElement) return null;
    const palaceElement = String(palace.wuxing ?? "").slice(-1);
    const yangPalace = String(palace.yinYang ?? "").includes("阳");
    const yinYangNote = yangPalace && zone.brightness < 0.38
      ? "阳宫色暗，本宫力量会打折。"
      : zone.brightness >= 0.55 ? "宫色较明，本宫显象较清。" : "宫色不偏明，按中等力度取象。";
    return {
      id: `palace_${gua}`,
      title: `${gua}宫 · ${zone.label}`,
      result: palaceColorJudgement(palaceElement, zone.dominantElement, zone.brightness),
      visibleEvidence: `${zone.label}区域主色为${COLOR_LABELS[zone.dominantElement]}（${zone.dominantElement}），约${pct(zone.dominantShare)}，亮度${pct(zone.brightness)}。`,
      symbolism: palaceTheme(palace),
      condition: `本条只按九宫区域的颜色与明暗成立；${yinYangNote} 高低、物体冲煞、遮挡和具体人物状态须另有清晰画面证据才会加断。`,
    };
  }).filter(Boolean);
}

function domainConditionText(condition = {}, objectName = "", ruleText = "") {
  const labels = [];
  if (condition.object) labels.push(`画面中的“${condition.object}”与已识别的“${objectName}”为同一关键物象`);
  if (condition.gender) labels.push(condition.gender === "female" ? "使用者选择女性" : "使用者选择男性");
  if (condition.ownPhoto !== undefined) labels.push(condition.ownPhoto ? "头像类型为本人照片" : "头像类型为图画/图片");
  if (condition.tenGodStrong) labels.push(`${condition.tenGodStrong}在画面五行中达到明显占比`);
  if (condition.tenGodWeak) labels.push(`${condition.tenGodWeak}在画面五行中占比偏弱`);
  if (condition.tenGod) labels.push(`${condition.tenGod}在画面五行中有显象`);
  if (condition.color) labels.push(`整体色调为${condition.color}`);
  const visualQualifier = String(ruleText).split("→")[0].trim();
  if (visualQualifier) labels.push(`并同时符合书中画面条件：“${visualQualifier}”`);
  return labels.length ? `${labels.join("，且")}时，此条成立。` : "画面条件与书中描述相符时成立。";
}

function verificationRequirementFor({ condition = {}, sourceRule = {}, sourceMatch = {}, ruleText = "" } = {}) {
  const requirements = [];
  if (condition.object) requirements.push(`画面中清晰存在“${condition.object}”对应的关键物象`);
  if (condition.palace) requirements.push(`该物象或关键形态明确落在${condition.palace}宫（九宫位置必须可辨）`);
  if (condition.palaceBroken) requirements.push(`${condition.palaceBroken}宫必须确有破损、冲煞或受损形态`);
  if (condition.distribution) requirements.push(`物象分布必须符合“${condition.distribution}”`);
  if (condition.surroundedBy) requirements.push(`画面关系必须符合被“${condition.surroundedBy}”围绕/遮挡`);
  if (sourceMatch.zone) requirements.push(`首轮定位该物象在${sourceMatch.zone}宫，需复核这一位置`);
  const qualifier = String(ruleText).split("→")[0].trim();
  if (qualifier) requirements.push(`并符合书中画面前提：“${qualifier}”`);
  return requirements.join("；") || `复核“${sourceRule.object ?? "该物象"}”是否完整符合本条画面前提`;
}

function domainRuleCandidates({ confirmedRules, objectMatches = [], gender, ownPhoto, colorAnalysis }) {
  const taiji = resolveTaijiPoint({ gender, ownPhoto });
  if (!taiji || !confirmedRules.length) return [];
  const selectedObjectNames = confirmedRules.map((rule) => String(rule.object ?? ""));
  const context = {
    gender,
    ownPhoto,
    yinYang: colorAnalysis?.yinYang ?? "",
    tenGodShares: computeTenGodShares(taiji.element, colorAnalysis?.elementShares ?? {}),
    selectedObjectNames,
  };
  const sourceByObject = new Map();
  const matchById = new Map(objectMatches.map((match) => [match.id, match]));
  for (const rule of confirmedRules) {
    const name = String(rule.object ?? "");
    for (const domain of Object.values(AVATAR_RULE_PACK.domains.domains ?? {})) {
      for (const domainRule of domain.rules ?? []) {
        const condition = domainRule.condition ?? {};
        if (!condition.object || evaluateDomainCondition(condition, context) !== true) continue;
        const word = String(condition.object).split("/").find((item) => name.includes(item));
        if (word && !sourceByObject.has(domainRule.id)) {
          sourceByObject.set(domainRule.id, {
            domain,
            domainRule,
            sourceRule: rule,
            sourceMatch: matchById.get(rule.id) ?? {},
            matchedWord: word,
          });
        }
      }
    }
  }

  return [...sourceByObject.values()]
    .sort((a, b) => Object.keys(b.domainRule.condition ?? {}).length - Object.keys(a.domainRule.condition ?? {}).length)
    .slice(0, 30)
    .map(({ domain, domainRule, sourceRule, sourceMatch }) => ({
      id: domainRule.id,
      title: `${domain.label}：${sourceRule.object}`,
      result: softenReading(domainRule.text),
      symbolism: `“${sourceRule.object}”在书中可延伸到${domain.label}这一主题。`,
      visibleEvidence: `已识别：${sourceRule.object}。`,
      condition: domainConditionText(domainRule.condition, sourceRule.object, domainRule.text),
      verificationRequirement: verificationRequirementFor({
        condition: domainRule.condition,
        sourceRule,
        sourceMatch,
        ruleText: domainRule.text,
      }),
      kind: "domain",
    }));
}

export function buildAvatarReviewReport({
  observations = [],
  colorAnalysis = null,
  confirmedRuleIds = [],
  matchEvidenceById = {},
  objectMatches = [],
  gender = "male",
  ownPhoto = false,
  verifiedDomainRuleIds = [],
  domainEvidenceById = {},
} = {}) {
  const ruleById = new Map(AVATAR_RULE_PACK.objects.rules.map((rule) => [rule.id, rule]));
  const confirmedRules = [...new Set(confirmedRuleIds)]
    .map((id) => ruleById.get(id))
    .filter(Boolean);
  const colors = Object.entries(colorAnalysis?.elementShares ?? {})
    .filter(([, share]) => share >= 0.1)
    .sort((a, b) => b[1] - a[1])
    .map(([element, share]) => `${COLOR_LABELS[element] ?? element}${pct(share)}`);

  const facts = [...new Set(observations.map((item) => String(item ?? "").trim()).filter(Boolean))].slice(0, 8);
  const visualSummary = colors.length
    ? `主色为${colors.join("、")}，整体亮度${colorAnalysis?.yinYang === "阳" ? "偏明亮" : "偏暗"}。`
    : "暂未取得稳定的颜色测量结果。";

  const directCards = confirmedRules.map((rule) => ({
    id: rule.id,
    title: rule.object,
    result: directReadingFor(rule),
    symbolism: symbolicMeaningFor(rule),
    visibleEvidence: String(matchEvidenceById[rule.id] ?? "").trim() || "AI未提供具体画面依据。",
    condition: `画面中“${rule.object}”清晰可辨，且是主体或关键细节时成立。`,
    kind: "object",
  }));

  const domainCandidates = domainRuleCandidates({ confirmedRules, objectMatches, gender, ownPhoto, colorAnalysis });
  const verifiedIds = new Set(verifiedDomainRuleIds);
  return {
    facts,
    visualSummary,
    palaceCards: buildPalaceCards(colorAnalysis),
    cards: directCards,
    /* 候选仅交给第二轮视觉核验；未经核验不显示给用户。 */
    domainCandidates,
    domainCards: domainCandidates
      .filter((card) => verifiedIds.has(card.id))
      .map((card) => ({
        ...card,
        visibleEvidence: String(domainEvidenceById[card.id] ?? "").trim() || card.visibleEvidence,
      })),
  };
}

import { buildTransitActionGraph } from "../../timing/relationshipTimingEngine.js";
import { branchMainStem } from "../../bazi/tenGods.js";
import { stemElements } from "../../bazi/fiveElements.js";
import { buildMonthTable } from "../../transit/buildTimeAtlas.js";

export const RELATIONSHIP_CASE_DECISION_VERSION = "relationship-case-decision-v3";

const CONNECTION_TYPES = new Set([
  "branch_combine",
  "half_harmony",
  "hidden_combine",
  "arch_harmony",
  "three_harmony",
  "three_meeting",
  "stem_combine",
  "stem_generate",
  "hidden_stem_revealed",
  "ten_god_class_arrival",
]);

/*
 * 半合、暗合、拱合和同支重复可以作为复核线索，但不能单独充当
 * “该年出现对象/开始交往”的事件门槛。此前把它们和六合、五合混在一起，
 * 会把大运背景或两支凑象误判为真实恋爱发生年。
 */
const DIRECT_CONNECTION_TYPES = new Set([
  "branch_combine",
  "three_harmony",
  "three_meeting",
  "stem_combine",
  "hidden_stem_revealed",
]);

const STEM_COMBINE_PARTNERS = {
  甲: "己", 己: "甲", 乙: "庚", 庚: "乙", 丙: "辛",
  辛: "丙", 丁: "壬", 壬: "丁", 戊: "癸", 癸: "戊",
};
const OFFICER_GODS = new Set(["正官", "七杀"]);
const WEALTH_GODS = new Set(["正财", "偏财"]);

const TENSION_TYPES = new Set([
  "branch_clash",
  "branch_harm",
  "branch_break",
  "branch_punish",
  "branch_self_punish",
  "stem_clash",
  "stem_control",
  "three_punishment",
]);

const RELATION_LABELS = {
  same_branch: "同支重复",
  branch_self_punish: "自刑",
  branch_combine: "六合",
  branch_clash: "冲",
  branch_harm: "害/穿",
  branch_break: "破",
  branch_punish: "刑",
  half_harmony: "半合",
  hidden_combine: "暗合",
  arch_harmony: "拱合",
  three_harmony: "三合",
  three_meeting: "三会",
  three_punishment: "三刑",
  same_stem: "同干重复",
  stem_combine: "天干五合",
  stem_clash: "天干相冲",
  stem_control: "天干相克",
  stem_generate: "天干相生",
  pillar_repetition: "整柱伏吟",
  hidden_stem_revealed: "藏干透出",
};

const EVENT_LABELS = {
  activation: "对象与关系接触线被引动",
  progress: "关系推进候选",
  settlement_candidate: "关系落实候选",
  adjustment: "关系推进中的调整",
  pressure: "关系压力与改变候选",
  none: "未形成独立婚恋事件链",
};

/*
 * 感情案件不是先挑一条“最强主线”再套全年。
 * 它把人物星、夫妻宫、互动线和大运作为四个独立证据层；不同问题
 * （遇人、初婚、关系变化、再婚）再用不同的成立条件裁决年度类别。
 */
export function buildRelationshipCaseDecision({
  fact = {},
  pillars = {},
  dayStem = "",
  relationshipRoleProfile = {},
  intent = "relationship_overview",
} = {}) {
  const actionGraph = buildTransitActionGraph({ fact, pillars, dayStem });
  const personNodes = relationshipRoleProfile?.personSignals ?? [];
  const interactionNodes = relationshipRoleProfile?.interactionSignals ?? [];
  const spousePalace = relationshipRoleProfile?.spousePalace ?? {
    branch: pillars?.day?.branch ?? "",
    pillarKey: "day",
  };
  const person = buildRoleEvidence({
    role: "person",
    label: "配偶人物线",
    nodes: personNodes,
    fact,
    actionGraph,
  });
  const palace = buildPalaceEvidence({ spousePalace, fact, actionGraph });
  const interaction = buildRoleEvidence({
    role: "interaction",
    label: "关系互动线",
    nodes: interactionNodes,
    fact,
    actionGraph,
  });
  const start = buildRelationshipStartEvidence({
    fact,
    dayStem,
    gender: relationshipRoleProfile?.gender,
    spousePalace,
    person,
    palace,
    interaction,
  });
  const settlement = buildRelationshipSettlementEvidence({
    fact,
    dayStem,
    person,
    palace,
    interaction,
  });
  const verdict = classifyRelationshipEvent({ intent, person, palace, interaction, start, settlement });
  const signals = sortRelationshipSignals(uniqueSignals([
    ...person.signals,
    ...palace.signals,
    ...interaction.signals,
    ...start.signals,
    ...settlement.signals,
  ]));

  return {
    version: RELATIONSHIP_CASE_DECISION_VERSION,
    intent,
    year: fact.year,
    ganZhi: fact.ganZhi,
    actionGraph,
    evidenceMatrix: { person, palace, interaction, start, settlement },
    verdict,
    summary: {
      chainLevel: verdict.chainLevel,
      chainDirection: verdict.direction,
      chainLabel: verdict.reason,
      hasAnnualStarActivation: person.annual.directActive || start.annual.active,
      hasAnnualPalaceActivation: palace.annual.directActive,
      hasLuckBackground: person.luck.active || palace.luck.active || interaction.luck.active,
      hasConnection: verdict.hasConnection,
      hasTension: verdict.hasTension,
      startRouteIds: start.matchedRoutes.map((route) => route.id),
      settlementRouteIds: settlement.matchedRoutes.map((route) => route.id),
      mixed: verdict.direction === "mixed",
      methodDivergence: false,
    },
    signals,
    conditions: verdict.conditions,
    counterEvidence: verdict.counterEvidence,
  };
}

export function resolveRelationshipCaseIntent(value = "") {
  const intent = String(value ?? "");
  if (["marriage", "marriage_timing", "initial_marriage"].includes(intent)) return "marriage_timing";
  if (["relationshipChange", "relationship_change"].includes(intent)) return "relationship_change";
  if (["relationshipStart", "relationship_start"].includes(intent)) return "relationship_start";
  if (["remarriage", "remarriage_timing"].includes(intent)) return "remarriage_timing";
  return "relationship_overview";
}

export function relationshipRealityState({
  intent = "relationship_overview",
  relationshipStatus = "",
  currentEntry = null,
} = {}) {
  const confirmed = String(relationshipStatus ?? "");
  if (confirmed) {
    return {
      source: "user_confirmed",
      status: "user_confirmed",
      label: "现实阶段已确认",
      confidence: "confirmed",
      summary: `现实关系阶段已确认：${relationshipStatusLabel(confirmed)}。年度结构只用于复核该阶段内的推进、调整或压力，不覆盖现实事实。`,
      alternative: "",
      verification: verificationForIntent(intent, confirmed),
      evidence: [],
      timeline: currentEntry ? [currentEntry] : [],
    };
  }
  return {
    source: "reality_required",
    status: "reality_required",
    label: "现实关系阶段待核",
    confidence: "low",
    summary: "盘面不能确认当下是单身、恋爱、已婚或离异；未提供现实状态时，不从近年结构反推正在发生的感情事实。",
    alternative: currentEntry?.classification?.category && currentEntry.classification.category !== "none"
      ? `${currentEntry.year}年只保留“${currentEntry.classification.label}”的结构记录，需结合现实对象和关系基础复核。`
      : "当前年度没有足够结构记录，先补充现实关系阶段。",
    verification: verificationForIntent(intent),
    evidence: [],
    timeline: currentEntry ? [currentEntry] : [],
  };
}

function buildRoleEvidence({ role, label, nodes = [], fact, actionGraph }) {
  const normalizedNodes = Array.isArray(nodes) ? nodes.filter(Boolean) : [];
  const annualEdges = actionGraph.edges.filter((edge) =>
    edge.sourceLayer === "year" && normalizedNodes.some((node) => edgeMatchesNode(edge, node)),
  );
  const luckEdges = actionGraph.edges.filter((edge) =>
    edge.sourceLayer === "luck" && normalizedNodes.some((node) => edgeMatchesNode(edge, node)),
  );
  const annualClass = classArrivals({ fact, nodes: normalizedNodes, layer: "year" });
  const luckClass = (fact?.luckSegments ?? []).flatMap((segment) => classArrivals({
    fact: {
      stem: segment?.cycle?.stem,
      branch: segment?.cycle?.branch,
      stemGod: segment?.stemGod,
      branchGod: segment?.branchGod,
      months: segment?.months,
      cycleLabel: normalizeLuckLabel(segment?.cycle),
    },
    nodes: normalizedNodes,
    layer: "luck",
  }));
  return normalizeEvidenceLayer({
    role,
    label,
    annualEdges,
    luckEdges,
    annualClass,
    luckClass,
    fact,
  });
}

function buildPalaceEvidence({ spousePalace = {}, fact = {}, actionGraph }) {
  const palaceBranch = String(spousePalace?.branch ?? "");
  const matchesPalace = (edge) => edge.target === "natal.day.branch" ||
    (edge.targetPillar === "day" && edge.targetValue === palaceBranch && /branch/.test(edge.target));
  const annualEdges = actionGraph.edges.filter((edge) => edge.sourceLayer === "year" && matchesPalace(edge));
  const luckEdges = actionGraph.edges.filter((edge) => edge.sourceLayer === "luck" && matchesPalace(edge));
  return normalizeEvidenceLayer({
    role: "palace",
    label: "夫妻宫",
    annualEdges,
    luckEdges,
    annualClass: [],
    luckClass: [],
    fact,
  });
}

function normalizeEvidenceLayer({ role, label, annualEdges, luckEdges, annualClass, luckClass, fact }) {
  const annualRecords = [
    ...annualEdges.map((edge) => edgeRecord({ edge, role, label, layer: "year", fact })),
    ...annualClass.map((item) => classRecord({ ...item, role, label })),
  ];
  const luckRecords = [
    ...luckEdges.map((edge) => edgeRecord({ edge, role, label, layer: "luck", fact })),
    ...luckClass.map((item) => classRecord({ ...item, role, label })),
  ];
  return {
    role,
    label,
    annual: summarizeRecords(annualRecords),
    luck: summarizeRecords(luckRecords),
    signals: uniqueSignals([...annualRecords, ...luckRecords]),
  };
}

function summarizeRecords(records = []) {
  const source = uniqueSignals(records);
  return {
    active: source.length > 0,
    directActive: source.some((item) => item.direct),
    connection: source.some((item) => item.nature === "connection"),
    directConnection: source.some((item) => item.nature === "connection" && item.direct),
    tension: source.some((item) => item.nature === "tension"),
    directTension: source.some((item) => item.nature === "tension" && item.direct),
    records: source,
  };
}

function classArrivals({ fact = {}, nodes = [], layer }) {
  const targetGods = new Set(nodes.map((node) => node?.tenGod).filter(Boolean));
  if (!targetGods.size) return [];
  return [
    { source: "stem", value: fact.stem, tenGod: fact.stemGod },
    { source: "branch", value: fact.branch, tenGod: fact.branchGod },
  ].filter((item) => targetGods.has(item.tenGod) && item.value)
    .map((item) => ({
      ...item,
      layer,
      months: fact?.months,
      cycleLabel: fact?.cycleLabel,
    }));
}

function edgeMatchesNode(edge, node) {
  if (!node) return false;
  if (node.position === "stem") {
    return edge.target === `natal.${node.pillarKey}.stem` ||
      (edge.type === "hidden_stem_revealed" && edge.targetPillar === node.pillarKey && edge.targetValue === node.stem);
  }
  return (edge.target === `natal.${node.pillarKey}.branch` && edge.targetValue === node.branch) ||
    (edge.type === "hidden_stem_revealed" && edge.targetPillar === node.pillarKey && edge.targetValue === node.stem);
}

function edgeRecord({ edge, role, label, layer, fact }) {
  const relation = RELATION_LABELS[edge.type] ?? edge.type;
  const nature = TENSION_TYPES.has(edge.type)
    ? "tension"
    : CONNECTION_TYPES.has(edge.type)
      ? "connection"
      : "activation";
  const source = layer === "luck" ? luckEdgeSource(fact, edge) : "流年";
  const subject = layer === "luck" ? `${source}中的${edge.sourceValue}` : `${source}${edge.sourceValue}`;
  return {
    group: `relationship:${role}:${layer}:${edge.source}:${edge.target}:${edge.type}`,
    layer: layer === "luck" ? "luck" : "year-relationship",
    weight: evidenceWeight({ role, nature, layer }),
    role,
    nature,
    direct: TENSION_TYPES.has(edge.type) || DIRECT_CONNECTION_TYPES.has(edge.type),
    text: `${subject}与${label}${relation ? `形成${relation}` : "发生作用"}`,
  };
}

function classRecord({ source, value, tenGod, layer, role, label, months, cycleLabel }) {
  const transit = layer === "luck"
    ? `${cycleLabel || "大运"}${Number.isFinite(Number(months)) && Number(months) < 12 ? `（本年约${months}个月）` : ""}中的${value}`
    : `流年${value}`;
  return {
    group: `relationship:${role}:${layer}:class:${source}:${value}:${tenGod}`,
    layer: layer === "luck" ? "luck" : "year-relationship",
    weight: evidenceWeight({ role, nature: "connection", layer }),
    role,
    nature: "connection",
    direct: true,
    text: `${transit}为${tenGod}，触及${label}`,
  };
}

function normalizeLuckLabel(cycle = {}) {
  const raw = String(cycle?.label || `${cycle?.stem ?? ""}${cycle?.branch ?? ""}`).trim();
  if (!raw) return "大运";
  return /大运/.test(raw) ? raw : `${raw}大运`;
}

function luckEdgeSource(fact = {}, edge = {}) {
  const cycleKey = String(edge?.source ?? "").match(/^luck\.([^.]+)\./)?.[1] ?? "";
  const segment = (fact?.luckSegments ?? []).find((item) => {
    const cycle = item?.cycle ?? {};
    return `${cycle.stem ?? ""}${cycle.branch ?? ""}` === cycleKey || String(cycle.label ?? "") === cycleKey;
  });
  if (!segment) return "大运";
  const cycle = segment?.cycle ?? {};
  const label = normalizeLuckLabel(cycle);
  const months = Number(segment?.months);
  return `${label}${Number.isFinite(months) && months < 12 ? `（本年约${months}个月）` : ""}`;
}

function evidenceWeight({ role, nature, layer }) {
  const base = role === "palace" ? 4 : role === "person" ? 4 : 3;
  const layerWeight = layer === "luck" ? -1 : 0;
  const natureWeight = nature === "tension" ? 1 : nature === "connection" ? 0 : -1;
  return Math.max(1, base + layerWeight + natureWeight);
}

function classifyRelationshipEvent({ intent, person, palace, interaction, start, settlement }) {
  /*
   * 大运只能提供阶段背景。人物线必须由流年直接到位，不能因为大运碰过
   * 人物线，就替任意一年补出“有对象”的证据。
   */
  const personAnnual = person.annual.directActive;
  const palaceAnnual = palace.annual.directActive;
  const interactionAnnual = interaction.annual.directActive;
  const directStart = start.annual.active;
  const directSettlement = settlement.annual.active;
  const hasAnnualAction = personAnnual || palaceAnnual || interactionAnnual || directStart || directSettlement;
  // 大运只负责提供背景承接，不能把流年的单纯冲、破、刑、害改写成
  // “有连接也有冲突”。年度类别的方向只看本年新增作用。
  const hasConnection = [person, palace, interaction]
    .some((axis) => axis.annual.directConnection) || directStart || directSettlement;
  const hasTension = [person, palace, interaction]
    .some((axis) => axis.annual.directTension);
  const connected = hasConnection && !hasTension;
  const mixed = hasConnection && hasTension;
  const personPalaceBridge = personAnnual && palaceAnnual;
  const luckSupport = person.luck.active || palace.luck.active || interaction.luck.active;
  const settlementStructure = directSettlement && connected;
  const progressStructure = personAnnual && (palaceAnnual || interactionAnnual) && !hasTension;
  /*
   * “对象星被碰到”并不等于“开始恋爱”。若没有专用启动证据，至少要让
   * 人物、夫妻宫、互动三线在流年同时直接承接，才保留为关系开始候选。
   */
  const structuralStart = personAnnual && palaceAnnual && interactionAnnual && connected;
  const pressureTargeted = hasTension && (personAnnual || palaceAnnual || interactionAnnual || directStart);

  let category = "none";
  if (intent === "relationship_change") {
    if (pressureTargeted) category = mixed ? "adjustment" : "pressure";
    else if (personPalaceBridge || (palaceAnnual && interactionAnnual)) category = "activation";
  } else if (intent === "relationship_start") {
    if (directStart || structuralStart) category = "progress";
  } else if (intent === "marriage_timing" || intent === "remarriage_timing") {
    if (pressureTargeted) category = mixed ? "adjustment" : "pressure";
    else if (settlementStructure) category = "settlement_candidate";
    else if (progressStructure) category = "progress";
    else if (personAnnual || directStart || (palaceAnnual && interactionAnnual)) category = "activation";
  } else {
    if (directStart) category = "progress";
    else if (pressureTargeted) category = mixed ? "adjustment" : "pressure";
    else if (settlementStructure) category = "settlement_candidate";
    else if (progressStructure) category = "progress";
    else if (hasAnnualAction) category = "activation";
  }

  const label = category === "adjustment" && directStart
    ? "关系启动并伴随调整"
    : EVENT_LABELS[category];

  return {
    category,
    label,
    direction: mixed ? "mixed" : hasTension ? "tension" : hasConnection ? "connection" : "neutral",
    chainLevel: settlementStructure ? "complete"
      : personPalaceBridge ? "star_palace"
        : progressStructure || directStart ? "stage_linked"
          : hasAnnualAction ? "activation"
            : "inactive",
    hasConnection,
    hasTension,
    reason: reasonFor({ category, personAnnual, palaceAnnual, interactionAnnual, start, settlement, hasTension }),
    conditions: conditionsFor({ intent, category }),
    counterEvidence: counterEvidenceFor({ intent, category }),
  };
}

function reasonFor({ category, personAnnual, palaceAnnual, interactionAnnual, start, settlement, hasTension }) {
  if (category === "settlement_candidate") {
    return settlement.annual.records[0]?.text ?? "人物线有承接，夫妻宫与互动线同年被引动，具备关系落实的结构候选。";
  }
  if (["pressure", "adjustment"].includes(category)) {
    if (category === "adjustment" && start.annual.active && hasTension) {
      return `${start.annual.records[0]?.text ?? "本年形成关系启动证据"}；互动线同时受到张力作用，属于启动与调整并见。`;
    }
    return hasTension
      ? "关系关键线受到冲、破、刑、害等张力作用，先看现实关系是否已有基础。"
      : "年度结构需要结合现实关系阶段复核。";
  }
  if (category === "progress") {
    if (start.annual.active) return start.annual.records[0]?.text ?? "流年出现了独立的关系启动证据。";
    return "人物线已被引动，并与夫妻宫或互动线形成承接，属于关系推进候选。";
  }
  if (category === "activation") {
    return personAnnual || palaceAnnual || interactionAnnual
      ? "婚恋相关线被引动，但尚未满足婚嫁落实所需的多层承接。"
      : "没有形成独立婚恋事件链。";
  }
  return "本年没有形成可单列的婚恋案件链。";
}

/*
 * “开始交往”有三条彼此独立的入口，不能把其中一条盘的实证直接变成
 * 所有人的恋爱公式：
 *
 * - 常规人物线、夫妻宫、互动线同年直连，是结构型开始路径；
 * - 崔氏五合：流年天干与日主五合，且流年支有根（或有月令复核），是
 *   接触/交往候选；它仍不是结婚证据；
 * - 崔氏短缘：男逢官、女逢财只代表短缘扰动，仍须夫妻宫同步、月令五合
 *   复核，才进入开始交往候选。
 *
 * 半合、暗合、拱合、同支和大运只保留为旁证，不能补足任一路径的必备项。
 */
function buildRelationshipStartEvidence({
  fact = {},
  dayStem = "",
  gender = "",
  spousePalace = {},
  person = {},
  palace = {},
  interaction = {},
}) {
  const normalizedGender = String(gender ?? "").toLowerCase();
  const records = [];
  const annualStem = String(fact.stem ?? "");
  const annualBranch = String(fact.branch ?? "");
  const palaceBranch = String(spousePalace?.branch ?? "");
  const annualGod = String(fact.stemGod ?? "");
  const partnerStem = STEM_COMBINE_PARTNERS[String(dayStem ?? "")];
  const factYear = Number(fact.year);
  const monthlyBodyCombine = partnerStem && Number.isFinite(factYear)
    ? buildMonthTable(factYear, dayStem).find((month) => {
        const ganZhi = String(month?.ganZhi ?? "");
        const monthStem = ganZhi.charAt(0);
        const monthBranch = ganZhi.charAt(1);
        return monthStem === partnerStem &&
          stemElements[monthStem] === stemElements[branchMainStem(monthBranch)];
      })
    : null;
  const rootedAnnualCombine = partnerStem && annualStem === partnerStem &&
    stemElements[annualStem] === stemElements[branchMainStem(annualBranch)];
  const annualBodyCombine = partnerStem && annualStem === partnerStem;
  const shortRelationshipGods = normalizedGender === "male"
    ? OFFICER_GODS
    : normalizedGender === "female"
      ? WEALTH_GODS
      : new Set();
  const shortRelationshipRole = shortRelationshipGods.has(annualGod);
  const palaceResonance = Boolean(annualBranch && annualBranch === palaceBranch);
  const structuralStart = person?.annual?.directActive &&
    palace?.annual?.directActive &&
    interaction?.annual?.directActive &&
    !person?.annual?.directTension &&
    !palace?.annual?.directTension &&
    !interaction?.annual?.directTension;

  const routes = [
    evidenceRoute({
      id: "person_palace_interaction",
      label: "人物线、夫妻宫与互动线同年直连",
      ruleIds: ["spouse_star_and_palace", "qjmr_timing_formula"],
      matched: structuralStart,
      requirements: [
        { label: "人物线流年直接到位", met: Boolean(person?.annual?.directActive) },
        { label: "夫妻宫流年直接被作用", met: Boolean(palace?.annual?.directActive) },
        { label: "互动线流年直接承接", met: Boolean(interaction?.annual?.directActive) },
        { label: "三线未同时受直接冲、破、刑、害", met: !(person?.annual?.directTension || palace?.annual?.directTension || interaction?.annual?.directTension) },
      ],
    }),
    evidenceRoute({
      id: "day_master_five_combine",
      label: "日主五合有根/有月令复核",
      ruleIds: ["cuim_wuhe_marriage"],
      matched: Boolean(annualBodyCombine && (rootedAnnualCombine || monthlyBodyCombine)),
      requirements: [
        { label: "流年天干为日主五合对象", met: Boolean(annualBodyCombine) },
        { label: "流年地支为合神之根，或同年有五合有根月令复核", met: Boolean(rootedAnnualCombine || monthlyBodyCombine) },
      ],
    }),
    evidenceRoute({
      id: "short_peach_month_witness",
      label: "短缘桃花经夫妻宫与月令复核",
      ruleIds: ["cuim_peach_blossom_structures", "cuim_wuhe_marriage"],
      applicable: normalizedGender === "male" || normalizedGender === "female",
      matched: Boolean(shortRelationshipRole && palaceResonance && monthlyBodyCombine),
      requirements: [
        { label: normalizedGender === "female" ? "女命流年为财星短缘提示" : "男命流年为官杀短缘提示", met: Boolean(shortRelationshipRole) },
        { label: "流年地支与夫妻宫同支", met: palaceResonance },
        { label: "同年有日主五合且有根的月令复核", met: Boolean(monthlyBodyCombine) },
      ],
    }),
  ];

  if (annualBodyCombine && (rootedAnnualCombine || monthlyBodyCombine)) {
    records.push({
      group: `relationship:start:day_stem_combine:${fact.year}:${annualStem}`,
      layer: "year-relationship",
      weight: rootedAnnualCombine ? 5 : 4,
      role: "start",
      nature: "connection",
      direct: true,
      ruleId: "cuim_wuhe_marriage",
      routeId: "day_master_five_combine",
      text: `流年${annualStem}与日主${dayStem}形成天干五合${rootedAnnualCombine ? `，${annualBranch}为${annualStem}之根` : `，同年${monthlyBodyCombine.ganZhi}月五合有根复核`}，构成关系接触候选`,
    });
  }

  if (shortRelationshipRole && palaceResonance) {
    /*
     * 年级的“短缘”只提供窗口，必须有同年日主五合的月级复核才升级为
     * 开始交往候选。这样同支重复本身不会被误写成恋爱事实。
     */
    if (monthlyBodyCombine) {
      const monthGanZhi = String(monthlyBodyCombine.ganZhi ?? "");
      records.push({
        group: `relationship:start:short_peach:${fact.year}:${annualStem}${annualBranch}`,
        layer: "year-relationship",
        weight: 4,
        role: "start",
        nature: "connection",
        direct: true,
        ruleId: "cuim_peach_blossom_structures",
        routeId: "short_peach_month_witness",
        text: `流年${annualStem}为${annualGod}，且${annualBranch}与夫妻宫同支；同年${monthGanZhi}月与日主${dayStem}五合且有根，构成短缘启动候选`,
      });
    }
  }

  return startEvidenceFromRecords(records, routes);
}

function evidenceRoute({ id, label, ruleIds = [], requirements = [], matched = false, applicable = true }) {
  const missing = requirements.filter((item) => !item.met).map((item) => item.label);
  return {
    id,
    label,
    ruleIds,
    applicable,
    status: !applicable ? "not_applicable" : matched ? "matched" : "incomplete",
    matched: Boolean(matched),
    requirements,
    missing,
  };
}

/*
 * 婚期落实与“出现对象”分开。这里允许三条独立路径：
 * 1. 流年人物、宫位、互动三线直接接通；
 * 2. 大运人物线到位，流年合动食伤等互动线，并有夫妻宫旁证；
 * 3. 大运人物线到位，流年日主五合、六合夫妻宫，并由互动线承接。
 * 每条都要求年度无直接冲、破、刑、害；现实中还须已有稳定对象和婚嫁安排。
 */
function buildRelationshipSettlementEvidence({
  fact = {},
  dayStem = "",
  person = {},
  palace = {},
  interaction = {},
}) {
  const annualStem = String(fact.stem ?? "");
  const partnerStem = STEM_COMBINE_PARTNERS[String(dayStem ?? "")];
  const annualBodyCombine = Boolean(partnerStem && annualStem === partnerStem);
  const annualTension = Boolean(
    person?.annual?.directTension ||
    palace?.annual?.directTension ||
    interaction?.annual?.directTension
  );
  const luckSupport = Boolean(
    (person?.luck?.directConnection && !person?.luck?.directTension) ||
    (palace?.luck?.directConnection && !palace?.luck?.directTension) ||
    (interaction?.luck?.directConnection && !interaction?.luck?.directTension)
  );
  const luckPerson = Boolean(person?.luck?.directConnection && !person?.luck?.directTension);
  const annualPerson = Boolean(person?.annual?.directConnection);
  const annualPalaceDirect = Boolean(palace?.annual?.directConnection);
  const annualPalaceAny = Boolean(palace?.annual?.connection);
  const annualInteractionDirect = Boolean(interaction?.annual?.directConnection);
  const annualInteractionAny = Boolean(interaction?.annual?.connection);

  const routes = [
    evidenceRoute({
      id: "annual_three_axis_settlement",
      label: "流年人物、夫妻宫与互动线三线直连",
      ruleIds: ["spouse_star_and_palace", "spouse_timing_multi_condition"],
      matched: annualPerson && annualPalaceDirect && annualInteractionDirect && luckSupport && !annualTension,
      requirements: [
        { label: "流年人物线直接到位", met: annualPerson },
        { label: "流年直接合动夫妻宫", met: annualPalaceDirect },
        { label: "流年互动线直接承接", met: annualInteractionDirect },
        { label: "大运提供阶段承接", met: luckSupport },
        { label: "年度无直接冲、破、刑、害", met: !annualTension },
      ],
    }),
    evidenceRoute({
      id: "luck_person_body_bridge",
      label: "大运人物到位、流年合体并承接夫妻宫",
      ruleIds: ["qjmr_timing_formula", "cuim_marry_timing_methods", "spouse_timing_multi_condition"],
      matched: luckPerson && annualInteractionDirect && annualPalaceAny && !annualTension,
      requirements: [
        { label: "大运人物线直接到位", met: luckPerson },
        { label: "流年直接合动互动/身体线", met: annualInteractionDirect },
        { label: "夫妻宫同年有连接旁证", met: annualPalaceAny },
        { label: "年度无直接冲、破、刑、害", met: !annualTension },
      ],
    }),
    evidenceRoute({
      id: "wuhe_palace_settlement",
      label: "日主五合、夫妻宫直合与大运人物线汇合",
      ruleIds: ["cuim_wuhe_marriage", "qjmr_timing_formula", "spouse_timing_multi_condition"],
      matched: luckPerson && annualBodyCombine && annualPalaceDirect && annualInteractionAny && !annualTension,
      requirements: [
        { label: "大运人物线直接到位", met: luckPerson },
        { label: "流年天干与日主五合", met: annualBodyCombine },
        { label: "流年直接合动夫妻宫", met: annualPalaceDirect },
        { label: "互动线同年承接", met: annualInteractionAny },
        { label: "年度无直接冲、破、刑、害", met: !annualTension },
      ],
    }),
  ];
  const matchedRoutes = routes.filter((route) => route.matched);
  const records = matchedRoutes.map((route) => ({
    group: `relationship:settlement:${route.id}:${fact.year}`,
    layer: "year-relationship",
    weight: 6,
    role: "settlement",
    nature: "connection",
    direct: true,
    ruleIds: route.ruleIds,
    routeId: route.id,
    text: `${route.label}，构成关系落实候选链`,
  }));
  return {
    role: "settlement",
    label: "婚期落实专用线",
    routes,
    matchedRoutes,
    annual: summarizeRecords(records),
    luck: summarizeRecords([]),
    signals: records,
  };
}

function startEvidenceFromRecords(records = [], routes = []) {
  const matchedRoutes = routes.filter((route) => route.matched);
  return {
    role: "start",
    label: "关系启动专用线",
    routes,
    matchedRoutes,
    annual: {
      active: records.length > 0,
      directActive: records.length > 0,
      connection: records.length > 0,
      directConnection: records.length > 0,
      tension: false,
      directTension: false,
      records,
    },
    luck: {
      active: false,
      directActive: false,
      connection: false,
      directConnection: false,
      tension: false,
      directTension: false,
      records: [],
    },
    signals: records,
  };
}

function conditionsFor({ intent, category }) {
  const common = ["先核对当年是否存在具体对象、持续互动或既有关系"];
  if (intent === "marriage_timing" || intent === "remarriage_timing") {
    if (category === "settlement_candidate") {
      common.push("婚期还需要已有稳定对象、双方现实安排与关系确认共同承接");
    } else {
      common.push("没有稳定关系基础时，不把本年直接写成结婚年份");
    }
  }
  if (intent === "relationship_change") {
    common.push("关系变化只在已有关系或婚姻基础上判断，不从单个冲合推定分手或离异");
  }
  return common;
}

function counterEvidenceFor({ intent, category }) {
  const counter = ["单见人物星、夫妻宫或互动线之一时，只保留相应线索，不升级为具体感情事实"];
  if (intent === "marriage_timing" || intent === "remarriage_timing") {
    counter.push("没有稳定对象或现实安排时，落实候选只代表关系结构较易承接，不等同于结婚事实");
  }
  if (["pressure", "adjustment"].includes(category)) {
    counter.push("压力或调整候选不等同于分手、离婚或关系破裂");
  }
  return counter;
}

function verificationForIntent(intent, status = "") {
  if (intent === "marriage_timing") {
    return status === "dating"
      ? "核对当前对象的持续时间、双方是否已确认关系及是否已有现实婚嫁安排。"
      : "先确认未婚/恋爱/已婚/离异，以及既往对象出现、关系确认与现实安排的大致年份。";
  }
  if (intent === "relationship_change") {
    return "先确认是否存在既有关系或婚姻，再核对变化、分居或重新协商的实际年份。";
  }
  return "核对具体对象出现、关系确认、推进与变化的年份是否由同一条关系线连续承接。";
}

function relationshipStatusLabel(status = "") {
  return {
    unmarried: "未婚/单身",
    dating: "有稳定对象",
    married: "已婚",
    separated: "分居/协商中",
    divorced: "离异",
  }[status] ?? status;
}

function uniqueSignals(items = []) {
  const seen = new Set();
  return items.filter((item) => {
    const key = item?.group ?? item?.text;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function sortRelationshipSignals(signals = []) {
  return [...signals].sort((left, right) => {
    const layerRank = (item) => item?.layer === "luck" ? 1 : 0;
    return layerRank(left) - layerRank(right) ||
      Number(right?.weight ?? 0) - Number(left?.weight ?? 0) ||
      String(left?.group ?? "").localeCompare(String(right?.group ?? ""));
  });
}

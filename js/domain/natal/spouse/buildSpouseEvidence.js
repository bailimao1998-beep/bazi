/*
 * 婚恋案件的结构化证据。
 * 人物线、夫妻宫和互动线分别保留；年份、当前状态统一由案件引擎给出，
 * 此模块只承担角色定位与流月复核，不能另起一套应期算法。
 */
import { branchMainStem } from "../../bazi/tenGods.js";
import { buildMonthTable } from "../../transit/buildTimeAtlas.js";
import { buildBaziDomainCase } from "../../case/buildBaziCaseEngine.js";
import { buildRelationshipRoleProfile } from "./buildRelationshipRoleProfile.js";
import { buildRelationshipCaseDecision } from "../../case/relationship/buildRelationshipCaseDecision.js";

const STEM_ELEMENT = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};
const PILLAR_LABEL = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" };

function spouseStarsFor(gender) {
  return String(gender).toLowerCase() === "female" || gender === "女"
    ? ["正官", "七杀"]
    : ["正财", "偏财"];
}

export function buildSpouseEvidence({
  chart,
  natalImageReport,
  fromYear,
  horizon = 10,
  realityContext = {},
  currentYear = new Date().getFullYear(),
  monthlyFocusYears = [],
  relationshipIntent = "relationship_overview",
} = {}) {
  const featureVector = natalImageReport?.featureVector
    ?? natalImageReport?.natalDebug?.featureVector
    ?? {};
  const summary = natalImageReport?.natalAiEvidencePack?.chartSummary
    ?? natalImageReport?.natalDebug?.natalAiEvidencePack?.chartSummary;
  if (!summary?.pillars || !chart) return null;

  const pillars = summary.pillars;
  const gender = summary.gender ?? chart.input?.gender ?? "male";
  const dayStem = pillars.day?.stem ?? "";
  if (!dayStem) return null;

  const stars = spouseStarsFor(gender);
  const relationshipRoleProfile = featureVector.relationshipRoleProfile
    ?? buildRelationshipRoleProfile({
      gender,
      dayMaster: featureVector.dayMaster ?? { stem: dayStem },
      pillars: featureVector.pillars ?? pillars,
      relationMatrix: featureVector.relationMatrix ?? {},
    });

  // 1) 配偶星定位（宫→家→全盘），区分明透/主气/藏干
  const positions = [];
  for (const key of ["year", "month", "day", "hour"]) {
    const pillar = pillars[key];
    if (!pillar) continue;
    if (stars.includes(pillar.stemTenGod)) {
      positions.push({ pillar: PILLAR_LABEL[key], via: "天干明透", star: pillar.stemTenGod, char: pillar.stem });
    }
    if (stars.includes(pillar.branchMainTenGod)) {
      positions.push({ pillar: PILLAR_LABEL[key], via: "地支主气", star: pillar.branchMainTenGod, char: pillar.branch });
    }
    for (const hidden of Array.isArray(pillar.hiddenStems) ? pillar.hiddenStems : []) {
      if (hidden.role !== "主气" && stars.includes(hidden.tenGod)) {
        positions.push({ pillar: PILLAR_LABEL[key], via: `藏干${hidden.role}`, star: hidden.tenGod, char: hidden.stem });
      }
    }
  }

  const inPalace = positions.filter((item) => item.pillar === "日柱");
  const inHome = positions.filter((item) => ["日柱", "时柱"].includes(item.pillar));
  const transparent = positions.filter((item) => item.via === "天干明透");
  // 虚透：明透但全盘无同五行地支根（主气口径）
  const branchElements = new Set(
    ["year", "month", "day", "hour"]
      .map((key) => STEM_ELEMENT[branchMainStem(pillars[key]?.branch ?? "")] ?? null)
      .filter(Boolean),
  );
  const floating = transparent.filter((item) => !branchElements.has(STEM_ELEMENT[item.char]));

  const locateStep = buildLocateSummary(relationshipRoleProfile, {
    inPalace,
    inHome,
    positions,
  });

  // 2) 夫妻宫关系
  const palaceBranch = pillars.day?.branch ?? "";
  const palaceRelations = (Array.isArray(chart.relations) ? chart.relations : [])
    .filter((relation) => (relation?.pillars ?? []).includes("日柱"))
    .map((relation) => ({
      type: relation.type,
      with: (relation.pillars ?? []).filter((name) => name !== "日柱").join("、"),
      members: (relation.members ?? []).join(""),
    }));
  const palaceCombined = palaceRelations.some((relation) => /六合|暗合|半合|三合/.test(relation.type));
  const palaceDamaged = palaceRelations.some((relation) => /六冲|六害|刑|六破/.test(relation.type));

  // 3) 统一调用岁运做功引擎，不再在配偶证据层维护第二套年份算法。
  const startYear = Number.isFinite(Number(fromYear)) ? Math.trunc(Number(fromYear)) : new Date().getFullYear();
  const cycles = chart.luckCycles?.cycles ?? [];
  const birthYear = Number(chart?.input?.birthYear)
    || Number(String(chart?.input?.birthDate ?? "").slice(0, 4));
  const asOfYear = Number.isFinite(Number(currentYear))
    ? Math.trunc(Number(currentYear))
    : new Date().getFullYear();
  const relationshipCase = buildBaziDomainCase({
    domain: "relationship",
    pillars: featureVector.pillars ?? pillars,
    dayStem,
    gender,
    birthYear,
    luckCycles: cycles,
    currentYear: asOfYear,
    realityContext,
    // 当前状态至少回看六年；年度候选仍只从调用方指定起点开始输出。
    fromYear: Math.min(startYear, asOfYear - 6),
    toYear: startYear + Math.max(1, Number(horizon) || 10) - 1,
    horizon,
    relationshipRoleProfile,
    domainWorkingAxes: featureVector.domainWorkingAxes ?? {},
    relationshipIntent,
  });
  const currentState = relationshipCase?.currentState ?? null;
  const timing = (relationshipCase?.timeline ?? [])
    .filter((entry) => entry.year >= startYear)
    .filter((entry) => !["none", "background"].includes(entry.classification?.category))
    .map((entry) => ({
    year: entry.year,
    ganZhi: entry.ganZhi,
    score: entry.classification?.structuralRank ?? 0,
    hits: (entry.evidence ?? []).map((item) => item.text),
    luckContext: (entry.luckSegments ?? []).map((item) => item.label).join("；"),
    grade: entry.classification?.label ?? "",
    chainLevel: entry.chain?.level ?? "",
    evidenceMatrix: compactRelationshipEvidenceMatrix(entry.relationshipAnalysis?.evidenceMatrix),
    conditions: entry.conditions,
    counterEvidence: entry.counterEvidence,
    matchedRuleIds: [],
  }));

  return {
    gender: String(gender).toLowerCase() === "female" || gender === "女" ? "女" : "男",
    spouseStars: stars,
    locateStep,
    relationshipAxes: compactRelationshipAxes(relationshipRoleProfile),
    positions: positions.slice(0, 8),
    floatingStars: floating.map((item) => `${item.char}（${item.star}，明透无根=虚透）`),
    palace: {
      branch: palaceBranch,
      relations: palaceRelations,
      combined: palaceCombined,
      combinedNote: palaceCombined ? "夫妻宫被合（含暗合半合）：暗中桃花/外力牵动候选" : "",
      damaged: palaceDamaged,
    },
    timingCandidates: timing,
    currentState,

    // 月级按与年度相同的多证据案件模型复核，不能退回单一做功主线。
    monthlyCandidates: selectMonthlyTimingCandidates({ timing, monthlyFocusYears })
      .sort((left, right) => right.score - left.score || left.year - right.year)
      .slice(0, 3)
      .sort((left, right) => left.year - right.year)
      .map((candidate) => {
        const table = buildMonthTable(candidate.year, dayStem);
        const hits = [];
        for (const entry of table) {
          const monthStem = (entry.ganZhi ?? "").slice(0, 1);
          const monthBranch = (entry.ganZhi ?? "").slice(1);
          const analysis = buildRelationshipCaseDecision({
            fact: {
              year: candidate.year,
              ganZhi: entry.ganZhi,
              stem: monthStem,
              branch: monthBranch,
              stemGod: entry.stemTenGod,
              branchGod: entry.branchTenGod,
              luckSegments: [],
            },
            pillars: featureVector.pillars ?? pillars,
            dayStem,
            relationshipRoleProfile,
            intent: relationshipIntent,
          });
          const reasons = analysis.signals
            .filter((signal) => signal.weight > 0)
            .map((signal) => signal.text.replace(/^流年/, "流月"));
          const hasExactCandidateAction =
            analysis.evidenceMatrix.person.annual.active ||
            analysis.evidenceMatrix.interaction.annual.active;
          const monthStrength =
            (analysis.evidenceMatrix.palace.annual.active ? 3 : 0) +
            (hasExactCandidateAction ? 2 : 0) +
            (analysis.summary.hasAnnualStarActivation ? 1 : 0);
          if (reasons.length && monthStrength >= 2) {
            hits.push({
              month: entry.month,
              ganZhi: entry.ganZhi,
              dateRange: entry.dateRange,
              chainLevel: analysis.summary.chainLevel,
              strength: monthStrength,
              reasons,
            });
          }
        }
        return {
          year: candidate.year,
          yearScore: candidate.score,
          months: hits
            .sort((left, right) => right.strength - left.strength || left.month - right.month)
            .slice(0, 8)
            .sort((left, right) => left.month - right.month),
        };
      }),
    method: [
      "婚恋同时保留人物星、夫妻宫、互动线与大运承接，不压缩为单一主线",
      "应期按具体事项分别裁决：恋爱出现、婚期、关系变化与再婚不共用同一套结论",
      "同支重复与整柱伏吟严格区分；刑冲合害破保留具体目标柱位",
      "AI只翻译结构化证据，不得重新选择取用、另造应期年份或把候选写成既成事实",
    ],
  };
}

function selectMonthlyTimingCandidates({ timing = [], monthlyFocusYears = [] } = {}) {
  const focus = new Set(
    (Array.isArray(monthlyFocusYears) ? monthlyFocusYears : [monthlyFocusYears])
      .map((year) => Math.trunc(Number(year)))
      .filter(Number.isFinite),
  );
  if (focus.size) return timing.filter((candidate) => focus.has(candidate.year));

  // 未指定年份时只选最接近当前的有效候选，避免把多年不同事件类别混成一个“最强月”。
  return [...timing]
    .sort((left, right) => left.year - right.year)
    .slice(0, 3);
}

function buildLocateSummary(profile, legacy = {}) {
  const person = profile?.personSignals?.[0];
  const interaction = profile?.interactionSignals?.[0];
  const palace = profile?.spousePalace;
  if (person || interaction || palace?.branch) {
    const parts = [];
    if (person) parts.push(`人物线在${formatRelationshipNode(person)}`);
    if (palace?.branch) parts.push(`夫妻宫为日支${palace.branch}`);
    if (interaction) parts.push(`互动线在${formatRelationshipNode(interaction)}`);
    return parts.join("；");
  }
  if (legacy.inPalace?.length) return "传统配偶星在夫妻宫（日支）";
  if (legacy.inHome?.length) return "传统配偶星在家里（日时）";
  if (legacy.positions?.length) return "传统配偶星在年月外层，须结合宫位联动";
  return "原局传统配偶星无明确落点，等待岁运与宫位复核";
}

function compactRelationshipAxes(profile = {}) {
  return {
    personSignals: (profile.personSignals ?? []).map(compactRelationshipNode).filter(Boolean).slice(0, 4),
    spousePalace: profile.spousePalace?.branch
      ? {
          branch: profile.spousePalace.branch,
          pillarKey: profile.spousePalace.pillarKey ?? "day",
          pillarLabel: profile.spousePalace.pillarLabel ?? "日柱",
        }
      : undefined,
    interactionSignals: (profile.interactionSignals ?? []).map(compactRelationshipNode).filter(Boolean).slice(0, 4),
  };
}

function compactRelationshipNode(node = {}) {
  if (!node) return undefined;
  return {
    nodeId: node.nodeId,
    pillarKey: node.pillarKey,
    pillarLabel: node.pillarLabel ?? PILLAR_LABEL[node.pillarKey],
    position: node.position,
    stem: node.stem,
    branch: node.branch,
    tenGod: node.tenGod,
  };
}

function formatRelationshipNode(node = {}) {
  const location = node.pillarLabel ?? PILLAR_LABEL[node.pillarKey] ?? "原局";
  const char = node.position === "stem" ? node.stem : node.branch;
  return `${location}${char ?? ""}${node.tenGod ? `（${node.tenGod}）` : ""}`;
}

function compactRelationshipEvidenceMatrix(matrix = {}) {
  return Object.fromEntries(["person", "palace", "interaction"].map((key) => {
    const axis = matrix?.[key] ?? {};
    return [key, {
      annual: compactEvidencePeriod(axis.annual),
      luck: compactEvidencePeriod(axis.luck),
    }];
  }));
}

function compactEvidencePeriod(period = {}) {
  return {
    active: Boolean(period?.active),
    connection: Boolean(period?.connection),
    tension: Boolean(period?.tension),
    records: (period?.records ?? []).slice(0, 4).map((item) => item.text),
  };
}

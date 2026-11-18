import { branchMainStem, getTenGod } from "../bazi/tenGods.js";
import { stemElements } from "../bazi/fiveElements.js";

export const RELATIONSHIP_TIMING_ENGINE_VERSION =
  "relationship-timing-engine-v1";

const PILLAR_KEYS = ["year", "month", "day", "hour"];
const PILLAR_LABELS = {
  year: "年柱",
  month: "月柱",
  day: "日柱",
  hour: "时柱",
};
const BRANCH_COMBINES = pairs(["子丑", "寅亥", "卯戌", "辰酉", "巳申", "午未"]);
const BRANCH_CLASHES = pairs(["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"]);
const BRANCH_HARMS = pairs(["子未", "丑午", "寅巳", "卯辰", "申亥", "酉戌"]);
const BRANCH_BREAKS = pairs(["子酉", "卯午", "辰丑", "未戌", "寅亥", "巳申"]);
const BRANCH_PUNISHMENTS = pairs([
  "子卯",
  "寅巳", "巳申", "申寅",
  "丑戌", "戌未", "未丑",
]);
const BRANCH_HIDDEN_COMBINES = pairs(["寅丑", "午亥", "卯申", "子巳"]);
const SELF_PUNISH_BRANCHES = new Set(["辰", "午", "酉", "亥"]);
const HARMONY_GROUPS = ["申子辰", "亥卯未", "寅午戌", "巳酉丑"];
const MEETING_GROUPS = ["寅卯辰", "巳午未", "申酉戌", "亥子丑"];
const PUNISHMENT_GROUPS = ["寅巳申", "丑戌未"];
const ARCH_HARMONY_GROUPS = [
  { pair: "申辰", middle: "子", group: "申子辰" },
  { pair: "亥未", middle: "卯", group: "亥卯未" },
  { pair: "寅戌", middle: "午", group: "寅午戌" },
  { pair: "巳丑", middle: "酉", group: "巳酉丑" },
];
const STEM_COMBINES = pairs(["甲己", "乙庚", "丙辛", "丁壬", "戊癸"]);
const STEM_CLASHES = pairs(["甲庚", "乙辛", "丙壬", "丁癸"]);
const CONTROLS = {
  wood: "earth",
  earth: "water",
  water: "fire",
  fire: "metal",
  metal: "wood",
};
const GENERATES = {
  wood: "fire",
  fire: "earth",
  earth: "metal",
  metal: "water",
  water: "wood",
};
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
  ten_god_class_arrival: "同类关系星到",
};
const TENSION_RELATIONS = new Set([
  "branch_clash",
  "branch_harm",
  "branch_break",
  "branch_punish",
  "branch_self_punish",
  "stem_clash",
  "stem_control",
  "three_punishment",
]);
const DIRECT_STEM_TARGET_RELATIONS = new Set([
  "same_stem",
  "stem_combine",
  "stem_clash",
  "pillar_repetition",
  "hidden_stem_revealed",
]);
const CONNECTION_RELATIONS = new Set([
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
const CHAIN_RANK = {
  complete: 6,
  star_palace: 5,
  stage_linked: 4,
  star_only: 3,
  palace_only: 2,
  luck_background: 1,
  inactive: 0,
};
const CHAIN_LABELS = {
  complete: "星、宫与大运共同接通",
  star_palace: "夫妻星与夫妻宫同年接通",
  stage_linked: "大运承接后由流年继续引动",
  star_only: "夫妻星或实际应象点单独引动",
  palace_only: "夫妻宫单独引动",
  luck_background: "只有大运背景承接",
  inactive: "本年没有形成独立婚恋做功链",
};

/**
 * 对单个流年构建婚恋作用图，并按已经收敛的感情做功主线评价。
 */
export function buildRelationshipYearAnalysis({
  fact = {},
  pillars = {},
  dayStem = "",
  relationshipRoleProfile = {},
} = {}) {
  const actionGraph = buildTransitActionGraph({ fact, pillars, dayStem });
  const palaceBranch = String(
    relationshipRoleProfile?.spousePalace?.branch ??
    pillars?.day?.branch ??
    "",
  );
  const methods = resolveWorkingLineMethods(relationshipRoleProfile);
  const methodTracks = methods
    .flatMap((method) => buildMethodTracks({
      method,
      fact,
      actionGraph,
      palaceBranch,
    }))
    .sort(compareTracks);

  const bestTrack = methodTracks[0] ?? null;
  const relevantEdges = collectRelevantEdges({
    actionGraph,
    methodTracks,
    palaceBranch,
  });
  const annualRelevant = relevantEdges.filter((edge) => edge.sourceLayer === "year");
  const hasConnection = annualRelevant.some((edge) => CONNECTION_RELATIONS.has(edge.type));
  const hasTension = annualRelevant.some((edge) => TENSION_RELATIONS.has(edge.type));
  /*
   * 做功主线可用来确定链条强度，但方向必须同时看主线与夫妻宫的年度作用。
   * 否则像“主线被合、夫妻宫同时受刑/破”的年份会被错误写成单纯推进。
   */
  const chainDirection = hasConnection && hasTension
    ? "mixed"
    : hasTension
      ? "tension"
      : hasConnection
        ? "connection"
        : "neutral";
  const summary = {
    chainLevel: bestTrack?.chainLevel ?? "inactive",
    chainLabel: relationshipChainLabel({
      chainLevel: bestTrack?.chainLevel ?? "inactive",
      chainDirection,
    }),
    chainDirection,
    bestMethodId: bestTrack?.methodId ?? "",
    bestCandidateId: bestTrack?.candidateId ?? "",
    bestCandidateNodeId: bestTrack?.candidateNodeId ?? "",
    hasAnnualStarActivation: methodTracks.some((track) => track.annualStarActivated),
    hasAnnualPalaceActivation: methodTracks.some((track) => track.annualPalaceActivated),
    hasLuckBackground: methodTracks.some((track) => track.luckBackgroundActivated),
    hasConnection,
    hasTension,
    mixed: chainDirection === "mixed",
    methodDivergence: false,
  };

  return {
    version: RELATIONSHIP_TIMING_ENGINE_VERSION,
    year: fact.year,
    ganZhi: fact.ganZhi,
    actionGraph,
    methodTracks,
    relevantEdges,
    summary,
    signals: buildRelationshipSignals({
      fact,
      methodTracks,
      bestTrack,
      relevantEdges,
      summary,
      relationshipRoleProfile,
    }),
    conditions: buildConditions({ summary, relationshipRoleProfile }),
    counterEvidence: buildCounterEvidence({ summary }),
  };
}

function resolveWorkingLineMethods(profile = {}) {
  const line = profile?.workingLine;
  const candidate = line?.candidate;
  if (candidate && line.status !== "unresolved") {
    return [{
      id: "working_line",
      label: "感情做功主线",
      boundary: line.verification,
      sourceRuleIds: line.sourceRuleIds ?? [],
      targetTenGods: candidate.tenGod ? [candidate.tenGod] : [],
      candidates: [{
        ...candidate,
        id: "working_line:primary",
        methodId: "working_line",
        role: "relationship_working_line",
        status: line.status,
      }],
    }];
  }
  return [];
}

export function buildTransitActionGraph({ fact, pillars, dayStem }) {
  const nodes = [];
  const edges = [];
  const yearStemNode = transitNode("year", "stem", fact.stem, fact.stemGod);
  const yearBranchNode = transitNode("year", "branch", fact.branch, fact.branchGod);
  nodes.push(yearStemNode, yearBranchNode);

  for (const pillarKey of PILLAR_KEYS) {
    const pillar = pillars?.[pillarKey] ?? {};
    const stemNode = natalNode(
      pillarKey,
      "stem",
      pillar.stem,
      pillarKey === "day" ? "日主" : pillar.stemTenGod || getTenGod(dayStem, pillar.stem),
    );
    const branchNode = natalNode(
      pillarKey,
      "branch",
      pillar.branch,
      pillar.branchMainTenGod || getTenGod(dayStem, branchMainStem(pillar.branch)),
    );
    if (stemNode.value) {
      nodes.push(stemNode);
      edges.push(...stemRelationEdges(yearStemNode, stemNode));
    }
    if (branchNode.value) {
      nodes.push(branchNode);
      edges.push(...branchRelationEdges(yearBranchNode, branchNode));
    }
    if (
      fact.stem && fact.branch &&
      fact.stem === pillar.stem &&
      fact.branch === pillar.branch
    ) {
      edges.push(createEdge({
        source: `year.pillar`,
        target: `natal.${pillarKey}.pillar`,
        sourceLayer: "year",
        targetLayer: "natal",
        type: "pillar_repetition",
        nature: "repetition",
        sourceValue: fact.ganZhi,
        targetValue: `${pillar.stem}${pillar.branch}`,
        targetPillar: pillarKey,
      }));
    }

    for (const hidden of Array.isArray(pillar.hiddenStems) ? pillar.hiddenStems : []) {
      if (!hidden?.stem || hidden.stem !== fact.stem) continue;
      edges.push(createEdge({
        source: yearStemNode.id,
        target: `natal.${pillarKey}.branch.hidden.${hidden.stem}`,
        sourceLayer: "year",
        targetLayer: "natal",
        type: "hidden_stem_revealed",
        nature: "connection",
        sourceValue: fact.stem,
        targetValue: hidden.stem,
        targetPillar: pillarKey,
        targetTenGod: hidden.tenGod || getTenGod(dayStem, hidden.stem),
      }));
    }
  }

  for (const segment of fact.luckSegments ?? []) {
    const cycle = segment?.cycle ?? {};
    const segmentKey = `${cycle.stem ?? ""}${cycle.branch ?? ""}` || String(cycle.label ?? "luck");
    const luckStemNode = transitNode(
      `luck.${segmentKey}`,
      "stem",
      cycle.stem,
      segment.stemGod,
      "luck",
    );
    const luckBranchNode = transitNode(
      `luck.${segmentKey}`,
      "branch",
      cycle.branch,
      segment.branchGod,
      "luck",
    );
    nodes.push(luckStemNode, luckBranchNode);
    edges.push(...stemRelationEdges(yearStemNode, luckStemNode, "year", "luck"));
    edges.push(...branchRelationEdges(yearBranchNode, luckBranchNode, "year", "luck"));

    for (const pillarKey of PILLAR_KEYS) {
      const pillar = pillars?.[pillarKey] ?? {};
      const natalStemNode = natalNode(
        pillarKey,
        "stem",
        pillar.stem,
        pillarKey === "day" ? "日主" : pillar.stemTenGod || getTenGod(dayStem, pillar.stem),
      );
      const natalBranchNode = natalNode(
        pillarKey,
        "branch",
        pillar.branch,
        pillar.branchMainTenGod || getTenGod(dayStem, branchMainStem(pillar.branch)),
      );
      if (luckStemNode.value && natalStemNode.value) {
        edges.push(...stemRelationEdges(luckStemNode, natalStemNode, "luck", "natal"));
      }
      if (luckBranchNode.value && natalBranchNode.value) {
        edges.push(...branchRelationEdges(luckBranchNode, natalBranchNode, "luck", "natal"));
      }
      for (const hidden of Array.isArray(pillar.hiddenStems) ? pillar.hiddenStems : []) {
        if (!hidden?.stem || hidden.stem !== cycle.stem) continue;
        edges.push(createEdge({
          source: luckStemNode.id,
          target: `natal.${pillarKey}.branch.hidden.${hidden.stem}`,
          sourceLayer: "luck",
          targetLayer: "natal",
          type: "hidden_stem_revealed",
          nature: "connection",
          sourceValue: cycle.stem,
          targetValue: hidden.stem,
          targetPillar: pillarKey,
          targetTenGod: hidden.tenGod || getTenGod(dayStem, hidden.stem),
        }));
      }
    }
  }

  const formationEdges = multiBranchFormationEdges({ fact, pillars });
  const completedHarmonyGroups = new Set(
    formationEdges
      .filter((edge) => edge.type === "three_harmony")
      .map((edge) => edge.formationGroup),
  );
  const pairEdges = edges.filter((edge) => !(
    edge.type === "half_harmony" &&
    completedHarmonyGroups.has(edge.formationGroup)
  ));

  return {
    nodes: dedupe(nodes.filter((node) => node.value), (node) => node.id),
    edges: dedupe([...pairEdges, ...formationEdges], edgeKey),
  };
}

function buildMethodTracks({ method, fact, actionGraph, palaceBranch }) {
  const candidates = (method?.candidates ?? []).slice(0, 6);
  const abstractCandidate = !candidates.length && (method?.fallbackTenGods ?? []).length
    ? [{
        id: `${method.id}:abstract`,
        nodeId: "",
        tenGod: "",
        stem: "",
        branch: "",
        position: "abstract",
        pillarKey: "",
        status: "conditional",
      }]
    : [];

  return [...candidates, ...abstractCandidate].map((candidate) => {
    const candidateEdges = actionGraph.edges.filter((edge) =>
      edgeAffectsCandidate(edge, candidate),
    );
    const palaceEdges = actionGraph.edges.filter((edge) =>
      (
        edge.target === "natal.day.branch" ||
        (
          edge.targetPillar === "day" &&
          edge.targetValue === palaceBranch &&
          /branch/.test(edge.target)
        )
      ) &&
      !candidateEdges.includes(edge),
    );
    const annualCandidateEdges = candidateEdges.filter((edge) => edge.sourceLayer === "year");
    const luckCandidateEdges = candidateEdges.filter((edge) => edge.sourceLayer === "luck");
    const annualPalaceEdges = palaceEdges.filter((edge) => edge.sourceLayer === "year");
    const luckPalaceEdges = palaceEdges.filter((edge) => edge.sourceLayer === "luck");
    const annualClassActivations = classActivations({
      method,
      candidate,
      fact,
      layer: "year",
    });
    const luckClassActivations = (fact.luckSegments ?? []).flatMap((segment) =>
      classActivations({
        method,
        candidate,
        fact: {
          stem: segment?.cycle?.stem,
          branch: segment?.cycle?.branch,
          stemGod: segment?.stemGod,
          branchGod: segment?.branchGod,
        },
        layer: "luck",
      }),
    );
    const annualStarActivated = annualCandidateEdges.length > 0 || annualClassActivations.length > 0;
    const annualPalaceActivated = annualPalaceEdges.length > 0;
    const luckStarActivated = luckCandidateEdges.length > 0 || luckClassActivations.length > 0;
    const luckPalaceActivated = luckPalaceEdges.length > 0;
    const luckBackgroundActivated = luckStarActivated || luckPalaceActivated;
    const bridge = annualStarActivated && annualPalaceActivated;
    const stageBridge = luckBackgroundActivated && (annualStarActivated || annualPalaceActivated);
    const chainLevel = resolveChainLevel({
      annualStarActivated,
      annualPalaceActivated,
      luckBackgroundActivated,
      bridge,
      stageBridge,
    });
    const relevant = [
      ...annualCandidateEdges,
      ...annualPalaceEdges,
      ...luckCandidateEdges,
      ...luckPalaceEdges,
      ...annualClassActivations,
      ...luckClassActivations,
    ];
    const annualRelevant = relevant.filter((edge) => edge.sourceLayer === "year");
    const annualHasConnection = annualRelevant.some((edge) => CONNECTION_RELATIONS.has(edge.type));
    const annualHasTension = annualRelevant.some((edge) => TENSION_RELATIONS.has(edge.type));
    const chainDirection = annualHasConnection && annualHasTension
      ? "mixed"
      : annualHasTension
        ? "tension"
        : annualHasConnection
          ? "connection"
          : "neutral";

    return {
      methodId: method.id,
      methodLabel: method.label,
      methodBoundary: method.boundary,
      sourceRuleIds: method.sourceRuleIds ?? [],
      candidateId: candidate.id,
      candidateNodeId: candidate.nodeId,
      candidateRole: candidate.role,
      candidateStatus: candidate.status,
      candidateTenGod: candidate.tenGod,
      candidateStem: candidate.stem,
      candidateBranch: candidate.branch,
      candidatePillarKey: candidate.pillarKey,
      candidatePosition: candidate.position,
      annualStarActivated,
      annualPalaceActivated,
      luckStarActivated,
      luckPalaceActivated,
      luckBackgroundActivated,
      bridge,
      stageBridge,
      chainLevel,
      chainDirection,
      chainLabel: relationshipChainLabel({ chainLevel, chainDirection }),
      mixed: chainDirection === "mixed",
      annualCandidateEdges,
      annualPalaceEdges,
      luckCandidateEdges,
      luckPalaceEdges,
      annualClassActivations,
      luckClassActivations,
      evidence: relevant.map(edgeEvidenceText),
    };
  });
}

function relationshipChainLabel({ chainLevel, chainDirection }) {
  if (chainLevel === "complete" && chainDirection === "tension") {
    return "主线与夫妻宫同年受作用，大运同时承接";
  }
  if (chainLevel === "complete" && chainDirection === "mixed") {
    return "主线与夫妻宫同年同时有推进与压力，大运同时承接";
  }
  if (chainLevel === "star_palace" && chainDirection === "tension") {
    return "主线与夫妻宫同年受作用，关系压力较重";
  }
  if (chainLevel === "star_palace" && chainDirection === "mixed") {
    return "主线与夫妻宫同年同时有推进与压力";
  }
  return CHAIN_LABELS[chainLevel] ?? CHAIN_LABELS.inactive;
}

function classActivations({ method, candidate, fact, layer }) {
  const targetTenGods = new Set(
    filterTenGodsForCandidate(
      method?.targetTenGods ?? [],
      candidate?.tenGod,
    ),
  );
  const activations = [];
  if (targetTenGods.has(fact.stemGod)) {
    activations.push(createEdge({
      source: `${layer}.stem`,
      target: `${method.id}.spouse_class`,
      sourceLayer: layer,
      targetLayer: "method",
      type: "ten_god_class_arrival",
      nature: "connection",
      sourceValue: fact.stem,
      targetValue: fact.stemGod,
      targetTenGod: fact.stemGod,
    }));
  }
  if (targetTenGods.has(fact.branchGod)) {
    activations.push(createEdge({
      source: `${layer}.branch`,
      target: `${method.id}.spouse_class`,
      sourceLayer: layer,
      targetLayer: "method",
      type: "ten_god_class_arrival",
      nature: "connection",
      sourceValue: fact.branch,
      targetValue: fact.branchGod,
      targetTenGod: fact.branchGod,
    }));
  }
  return activations;
}

function filterTenGodsForCandidate(targetTenGods, candidateTenGod) {
  const groups = [
    new Set(["正财", "偏财"]),
    new Set(["正官", "七杀"]),
    new Set(["食神", "伤官"]),
    new Set(["正印", "偏印"]),
    new Set(["比肩", "劫财"]),
  ];
  const family = groups.find((group) => group.has(candidateTenGod));
  if (!family) return targetTenGods;
  return targetTenGods.some((tenGod) => family.has(tenGod))
    ? [...family]
    : targetTenGods;
}

function edgeAffectsCandidate(edge, candidate) {
  if (!candidate) return false;
  if (candidate.position === "abstract") return false;
  if (candidate.visibility === "hidden" || String(candidate.position).startsWith("branch.hidden")) {
    return edge.type === "hidden_stem_revealed" &&
      edge.targetPillar === candidate.pillarKey &&
      Boolean(candidate.stem) &&
      edge.targetValue === candidate.stem;
  }
  if (candidate.position === "stem") {
    return (
      edge.target === `natal.${candidate.pillarKey}.stem` &&
      DIRECT_STEM_TARGET_RELATIONS.has(edge.type)
    ) ||
      (
        edge.type === "hidden_stem_revealed" &&
        edge.targetPillar === candidate.pillarKey &&
        edge.targetValue === candidate.stem
      );
  }
  return (
    edge.target === `natal.${candidate.pillarKey}.branch` &&
    edge.targetValue === candidate.branch
  ) || (
    edge.type === "hidden_stem_revealed" &&
    edge.targetPillar === candidate.pillarKey &&
    edge.targetValue === candidate.stem
  );
}

function collectRelevantEdges({ actionGraph, methodTracks, palaceBranch }) {
  const candidateNodeKeys = new Set();
  const candidateHiddenKeys = new Set();
  for (const track of methodTracks) {
    if (!track.candidatePillarKey) continue;
    candidateNodeKeys.add(`natal.${track.candidatePillarKey}.${track.candidatePosition === "stem" ? "stem" : "branch"}`);
    if (track.candidateStem) {
      candidateHiddenKeys.add(`${track.candidatePillarKey}:${track.candidateStem}`);
    }
  }
  return actionGraph.edges.filter((edge) =>
    candidateNodeKeys.has(edge.target) ||
    edge.target === "natal.day.branch" ||
    (
      edge.target === "natal.day.stem" &&
      ["stem_combine", "stem_clash", "same_stem", "pillar_repetition"].includes(edge.type)
    ) ||
    (
      edge.targetLayer === "natal" &&
      /\.branch$/.test(edge.target) &&
      edge.targetValue === palaceBranch
    ) ||
    (
      edge.targetPillar === "day" &&
      edge.targetValue === palaceBranch &&
      /branch/.test(edge.target)
    ) ||
    (
      edge.type === "hidden_stem_revealed" &&
      candidateHiddenKeys.has(`${edge.targetPillar}:${edge.targetValue}`)
    ),
  );
}

function buildRelationshipSignals({
  fact,
  methodTracks,
  bestTrack,
  relevantEdges,
  summary,
  relationshipRoleProfile,
}) {
  const signals = [];
  const annualEdges = relevantEdges.filter((edge) => edge.sourceLayer === "year");
  const luckEdges = relevantEdges.filter((edge) => edge.sourceLayer === "luck");

  for (const edgeGroup of groupEdgesForNarrative(annualEdges)) {
    const edge = edgeGroup[0];
    const isPalace = edge.target === "natal.day.branch" || edge.targetPillar === "day";
    signals.push({
      group: `relationship-edge:${edge.source}:${edge.target}`,
      layer: "year-relationship",
      weight: Math.max(...edgeGroup.map((item) => relationWeight(item.type, isPalace))),
      text: edgeGroupEvidenceText(edgeGroup),
    });
  }

  const classActivations = methodTracks
    .flatMap((track) => track.annualClassActivations)
    .filter((edge) => edge.sourceLayer === "year");
  for (const edge of dedupe(classActivations, edgeKey)) {
    signals.push({
      group: `relationship-class:${edge.sourceValue}:${edge.targetTenGod}`,
      layer: "year-relationship",
      weight: 2,
      text: `流年${edge.sourceValue}为${edge.targetTenGod}，命中相应定星口径的关系星范围`,
    });
  }

  if (luckEdges.length || methodTracks.some((track) => track.luckClassActivations.length)) {
    const labels = unique(
      methodTracks
        .filter((track) => track.luckBackgroundActivated)
        .map((track) => track.methodLabel),
    );
    const luckLabels = (fact.luckSegments ?? []).map((segment) => {
      const cycle = segment?.cycle ?? {};
      const label = cycle.label || `${cycle.stem ?? ""}${cycle.branch ?? ""}大运`;
      return `${label}${Number.isFinite(Number(segment?.months)) ? `约${segment.months}个月` : ""}`;
    });
    signals.push({
      group: "relationship-luck-background",
      layer: "luck",
      weight: 2,
      text: `${fact.isLuckTransitionYear ? "交运年分段：" : "大运背景："}${luckLabels.join("、") || "当前大运"}已对${labels.join("、") || "婚恋角色或夫妻宫"}形成承接`,
    });
  }

  if (bestTrack && bestTrack.chainLevel !== "inactive") {
    signals.push({
      group: "relationship-best-chain",
      layer: "year-luck",
      weight: chainWeight(bestTrack.chainLevel),
      text: `${bestTrack.methodLabel}：${bestTrack.chainLabel}`,
    });
  }

  if (summary.mixed) {
    signals.push({
      group: "relationship-mixed-direction",
      layer: "year-relationship",
      weight: 1,
      text: "本年同时存在连接与冲突作用，需区分关系推进、调整和压力的现实方向",
    });
  }

  return dedupe(signals, (signal) => signal.group);
}

function buildConditions({ summary, relationshipRoleProfile }) {
  const conditions = [
    "先核对当年现实中是否存在具体对象、持续互动或既有关系",
    "星被引动说明人物或关系资源出现，宫被引动说明关系落点或相处模式变化",
  ];
  if (relationshipRoleProfile?.workingLine?.status === "needs_reality_calibration") {
    conditions.push("原局主线接近，需用既往关系年份复核这条线是否连续应事");
  }
  if ((summary.chainLevel === "complete" || summary.chainLevel === "star_palace") && summary.chainDirection === "connection") {
    conditions.push("星与宫同年接通时仍需结合双方投入、关系定义和现实安排判断落地程度");
  }
  if ((summary.chainLevel === "complete" || summary.chainLevel === "star_palace") && summary.chainDirection === "tension") {
    conditions.push("主线与夫妻宫同年都受冲、破、刑等作用时，先核对关系是否已有基础，再区分接触、反复或关系压力");
  }
  return unique([
    ...conditions,
    ...(relationshipRoleProfile?.realityChecks ?? []),
  ]);
}

function buildCounterEvidence({ summary }) {
  const counter = [
    "若现实中没有具体对象、暧昧或合作绑定，则先降级为人际与关系主题被引动",
    "只有夫妻宫受作用、人物星没有承接时，不直接落到具体感情事件",
  ];
  if (summary.chainLevel === "star_only") {
    counter.push("关系星单独出现但夫妻宫未承接时，可能只表现为接触、选择或情感需求");
  }
  if (summary.mixed) {
    counter.push("同年既有连接又有冲突时，不能只取推进或只取分离，需要核对当时关系基础");
  }
  return unique(counter);
}

function resolveChainLevel({
  annualStarActivated,
  annualPalaceActivated,
  luckBackgroundActivated,
  bridge,
  stageBridge,
}) {
  if (bridge && luckBackgroundActivated) return "complete";
  if (bridge) return "star_palace";
  if (stageBridge) return "stage_linked";
  if (annualStarActivated) return "star_only";
  if (annualPalaceActivated) return "palace_only";
  if (luckBackgroundActivated) return "luck_background";
  return "inactive";
}

function stemRelationEdges(source, target, sourceLayer = "year", targetLayer = "natal") {
  const left = source.value;
  const right = target.value;
  if (!left || !right) return [];
  const edges = [];
  if (left === right) edges.push(relationEdge(source, target, "same_stem", "repetition", sourceLayer, targetLayer));
  if (hasPair(STEM_COMBINES, left, right)) edges.push(relationEdge(source, target, "stem_combine", "connection", sourceLayer, targetLayer));
  if (hasPair(STEM_CLASHES, left, right)) edges.push(relationEdge(source, target, "stem_clash", "tension", sourceLayer, targetLayer));
  const leftElement = stemElements[left];
  const rightElement = stemElements[right];
  if (leftElement && rightElement && CONTROLS[leftElement] === rightElement) {
    edges.push(relationEdge(source, target, "stem_control", "tension", sourceLayer, targetLayer, "source_controls_target"));
  } else if (leftElement && rightElement && CONTROLS[rightElement] === leftElement) {
    edges.push(relationEdge(source, target, "stem_control", "tension", sourceLayer, targetLayer, "target_controls_source"));
  }
  if (leftElement && rightElement && GENERATES[leftElement] === rightElement) {
    edges.push(relationEdge(source, target, "stem_generate", "connection", sourceLayer, targetLayer, "source_generates_target"));
  } else if (leftElement && rightElement && GENERATES[rightElement] === leftElement) {
    edges.push(relationEdge(source, target, "stem_generate", "connection", sourceLayer, targetLayer, "target_generates_source"));
  }
  return edges;
}

function branchRelationEdges(source, target, sourceLayer = "year", targetLayer = "natal") {
  const left = source.value;
  const right = target.value;
  if (!left || !right) return [];
  const edges = [];
  if (left === right) {
    edges.push(relationEdge(source, target, "same_branch", "repetition", sourceLayer, targetLayer));
    if (SELF_PUNISH_BRANCHES.has(left)) {
      edges.push(relationEdge(source, target, "branch_self_punish", "tension", sourceLayer, targetLayer));
    }
  }
  if (hasPair(BRANCH_COMBINES, left, right)) edges.push(relationEdge(source, target, "branch_combine", "connection", sourceLayer, targetLayer));
  if (hasPair(BRANCH_CLASHES, left, right)) edges.push(relationEdge(source, target, "branch_clash", "tension", sourceLayer, targetLayer));
  if (hasPair(BRANCH_HARMS, left, right)) edges.push(relationEdge(source, target, "branch_harm", "tension", sourceLayer, targetLayer));
  if (hasPair(BRANCH_BREAKS, left, right)) edges.push(relationEdge(source, target, "branch_break", "tension", sourceLayer, targetLayer));
  if (hasPair(BRANCH_PUNISHMENTS, left, right)) edges.push(relationEdge(source, target, "branch_punish", "tension", sourceLayer, targetLayer));
  if (hasPair(BRANCH_HIDDEN_COMBINES, left, right)) edges.push(relationEdge(source, target, "hidden_combine", "connection", sourceLayer, targetLayer));
  const harmonyGroup = halfHarmonyGroup(left, right);
  if (harmonyGroup) {
    edges.push(relationEdge(
      source,
      target,
      "half_harmony",
      "connection",
      sourceLayer,
      targetLayer,
      "",
      { formationGroup: harmonyGroup },
    ));
  }
  return edges;
}

function relationEdge(source, target, type, nature, sourceLayer, targetLayer, direction = "", meta = {}) {
  return createEdge({
    source: source.id,
    target: target.id,
    sourceLayer,
    targetLayer,
    type,
    nature,
    direction,
    sourceValue: source.value,
    targetValue: target.value,
    sourceTenGod: source.tenGod,
    targetTenGod: target.tenGod,
    targetPillar: target.pillarKey,
    ...meta,
  });
}

function createEdge(value) {
  return {
    id: `${value.source}->${value.target}:${value.type}:${value.sourceValue}-${value.targetValue}`,
    source: value.source,
    target: value.target,
    sourceLayer: value.sourceLayer,
    targetLayer: value.targetLayer,
    type: value.type,
    label: RELATION_LABELS[value.type] ?? value.type,
    nature: value.nature,
    direction: value.direction ?? "",
    sourceValue: value.sourceValue ?? "",
    targetValue: value.targetValue ?? "",
    sourceTenGod: value.sourceTenGod ?? "",
    targetTenGod: value.targetTenGod ?? "",
    targetPillar: value.targetPillar ?? "",
    formationGroup: value.formationGroup ?? "",
    formationMembers: value.formationMembers ?? [],
    participantNodeIds: value.participantNodeIds ?? [],
  };
}

function transitNode(prefix, position, value, tenGod, layer = "year") {
  return {
    id: `${prefix}.${position}`,
    layer,
    position,
    value: String(value ?? ""),
    tenGod: String(tenGod ?? ""),
    pillarKey: "",
  };
}

function natalNode(pillarKey, position, value, tenGod) {
  return {
    id: `natal.${pillarKey}.${position}`,
    layer: "natal",
    position,
    value: String(value ?? ""),
    tenGod: String(tenGod ?? ""),
    pillarKey,
  };
}

function edgeEvidenceText(edge) {
  const sourceLabel = edge.sourceLayer === "year" ? "流年" : edge.sourceLayer === "luck" ? "大运" : "岁运";
  const targetLabel = edge.targetPillar ? PILLAR_LABELS[edge.targetPillar] : "关系星范围";
  const targetPosition = /\.stem$/.test(edge.target) ? "干" : /branch/.test(edge.target) ? "支" : "";
  if (edge.type === "hidden_stem_revealed") {
    return `${sourceLabel}${edge.sourceValue}透出原局${targetLabel}所藏${edge.targetValue}${edge.targetTenGod ? `（${edge.targetTenGod}）` : ""}`;
  }
  if (edge.type === "pillar_repetition") {
    return `${sourceLabel}${edge.sourceValue}与原局${targetLabel}${edge.targetValue}整柱伏吟`;
  }
  if (edge.type === "ten_god_class_arrival") {
    return `${sourceLabel}${edge.sourceValue}为${edge.targetTenGod}，关系星同类到位`;
  }
  if (["three_harmony", "three_meeting", "three_punishment"].includes(edge.type)) {
    return `${sourceLabel}${edge.sourceValue}参与补齐${edge.formationGroup}${edge.label}，作用到原局${targetLabel}${targetPosition}${edge.targetValue}`;
  }
  if (edge.type === "arch_harmony") {
    const middle = [...String(edge.formationGroup ?? "")]
      .find((branch) => !(edge.formationMembers ?? []).includes(branch));
    return `${sourceLabel}${edge.sourceValue}与原局${targetLabel}${targetPosition}${edge.targetValue}拱${middle || "中神"}（拱合条件）`;
  }
  if (edge.type === "hidden_combine") {
    const isRemote = [edge.sourceValue, edge.targetValue].sort().join("") === ["子", "巳"].sort().join("");
    return `${sourceLabel}${edge.sourceValue}与原局${targetLabel}${targetPosition}${edge.targetValue}${isRemote ? "遥合" : "暗合"}`;
  }
  return `${sourceLabel}${edge.sourceValue}与原局${targetLabel}${targetPosition}${edge.targetValue}${edge.label}`;
}

function relationWeight(type, isPalace) {
  if (type === "pillar_repetition") return 3;
  if (["branch_clash", "branch_punish", "branch_break", "branch_harm", "branch_self_punish", "three_punishment"].includes(type)) {
    return isPalace ? 3 : 2;
  }
  if (["branch_combine", "half_harmony", "hidden_combine", "arch_harmony", "three_harmony", "three_meeting", "stem_combine", "hidden_stem_revealed"].includes(type)) {
    return isPalace ? 2 : 2;
  }
  if (["same_branch", "same_stem"].includes(type)) return 2;
  return 1;
}

function chainWeight(level) {
  return {
    complete: 4,
    star_palace: 3,
    stage_linked: 2,
    star_only: 1,
    palace_only: 1,
    luck_background: 1,
    inactive: 0,
  }[level] ?? 0;
}

function compareTracks(left, right) {
  return (CHAIN_RANK[right.chainLevel] ?? 0) - (CHAIN_RANK[left.chainLevel] ?? 0) ||
    Number(right.bridge) - Number(left.bridge) ||
    Number(right.annualStarActivated) - Number(left.annualStarActivated) ||
    Number(right.annualPalaceActivated) - Number(left.annualPalaceActivated) ||
    left.methodId.localeCompare(right.methodId);
}

function pairs(values) {
  return new Set(values.map((value) => [...value].sort().join("")));
}

function hasPair(set, left, right) {
  return set.has([left, right].sort().join(""));
}

function halfHarmonyGroup(left, right) {
  if (left === right) return false;
  return HARMONY_GROUPS.find((group) => {
    const values = [...group];
    return (
      (values[0] === left && values[1] === right) ||
      (values[1] === left && values[0] === right) ||
      (values[1] === left && values[2] === right) ||
      (values[2] === left && values[1] === right)
    );
  }) ?? "";
}

function multiBranchFormationEdges({ fact, pillars }) {
  const entries = [
    { id: "year.branch", layer: "year", value: fact.branch, pillarKey: "" },
    ...(fact.luckSegments ?? []).map((segment) => ({
      id: `luck.${segment?.cycle?.stem ?? ""}${segment?.cycle?.branch ?? ""}.branch`,
      layer: "luck",
      value: segment?.cycle?.branch,
      pillarKey: "",
    })),
    ...PILLAR_KEYS.map((pillarKey) => ({
      id: `natal.${pillarKey}.branch`,
      layer: "natal",
      value: pillars?.[pillarKey]?.branch,
      pillarKey,
    })),
  ].filter((entry) => entry.value);
  const values = new Set(entries.map((entry) => entry.value));
  const yearBranch = String(fact.branch ?? "");
  const formations = [];

  for (const [type, groups, nature] of [
    ["three_harmony", HARMONY_GROUPS, "connection"],
    ["three_meeting", MEETING_GROUPS, "connection"],
    ["three_punishment", PUNISHMENT_GROUPS, "tension"],
  ]) {
    for (const group of groups) {
      const members = [...group];
      if (!members.includes(yearBranch) || !members.every((member) => values.has(member))) continue;
      formations.push(...formationEdgesForNatalTargets({
        entries,
        yearBranch,
        type,
        nature,
        group,
        members,
      }));
    }
  }

  for (const { pair, middle, group } of ARCH_HARMONY_GROUPS) {
    const members = [...pair];
    if (!members.includes(yearBranch) || !members.every((member) => values.has(member))) continue;
    if (values.has(middle)) continue;
    formations.push(...formationEdgesForNatalTargets({
      entries,
      yearBranch,
      type: "arch_harmony",
      nature: "connection",
      group,
      members,
    }));
  }

  return formations;
}

function formationEdgesForNatalTargets({ entries, yearBranch, type, nature, group, members }) {
  const participants = entries
    .filter((entry) => members.includes(entry.value))
    .map((entry) => entry.id);
  return entries
    .filter((entry) => entry.layer === "natal" && members.includes(entry.value))
    .map((target) => createEdge({
      source: `year.branch.${type}.${group}`,
      target: target.id,
      sourceLayer: "year",
      targetLayer: "natal",
      type,
      nature,
      sourceValue: yearBranch,
      targetValue: target.value,
      targetPillar: target.pillarKey,
      formationGroup: group,
      formationMembers: members,
      participantNodeIds: participants,
    }));
}

function groupEdgesForNarrative(edges) {
  const groups = new Map();
  for (const edge of edges) {
    const key = `${edge.source}|${edge.target}|${edge.sourceValue}|${edge.targetValue}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(edge);
  }
  return [...groups.values()];
}

function edgeGroupEvidenceText(edges) {
  if (edges.length <= 1) return edgeEvidenceText(edges[0]);
  const first = edges[0];
  const sourceLabel = first.sourceLayer === "year" ? "流年" : first.sourceLayer === "luck" ? "大运" : "岁运";
  const targetLabel = first.targetPillar ? PILLAR_LABELS[first.targetPillar] : "关系星范围";
  const targetPosition = /\.stem$/.test(first.target) ? "干" : /branch/.test(first.target) ? "支" : "";
  const labels = unique(edges.map((edge) => edge.label));
  return `${sourceLabel}${first.sourceValue}与原局${targetLabel}${targetPosition}${first.targetValue}同时形成${labels.join("、")}`;
}

function edgeKey(edge) {
  return `${edge.source}|${edge.target}|${edge.type}|${edge.sourceValue}|${edge.targetValue}|${edge.formationGroup ?? ""}`;
}

function dedupe(items, keyOf) {
  const seen = new Set();
  const result = [];
  for (const item of items) {
    const key = keyOf(item);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

function unique(items) {
  return [...new Set(items.filter((item) => item !== undefined && item !== null && item !== ""))];
}

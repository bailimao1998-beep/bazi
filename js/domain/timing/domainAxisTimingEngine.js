import { buildTransitActionGraph } from "./relationshipTimingEngine.js";

export const DOMAIN_AXIS_TIMING_ENGINE_VERSION = "domain-axis-timing-engine-v1";

const PILLAR_LABELS = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" };
const CONNECTION_TYPES = new Set([
  "branch_combine", "half_harmony", "hidden_combine", "arch_harmony",
  "three_harmony", "three_meeting", "stem_combine", "stem_generate",
  "hidden_stem_revealed", "ten_god_class_arrival",
]);
const TENSION_TYPES = new Set([
  "branch_clash", "branch_harm", "branch_break", "branch_punish",
  "branch_self_punish", "stem_clash", "stem_control", "three_punishment",
]);
const DIRECT_STEM_TARGET_TYPES = new Set([
  "same_stem",
  "stem_combine",
  "stem_clash",
  "pillar_repetition",
  "hidden_stem_revealed",
]);
const CHAIN_LABELS = {
  complete: "主节点、领域宫位与大运同时承接",
  node_palace: "主节点与领域宫位在同年共同受作用",
  stage_linked: "大运先承接，流年再触发主节点或领域宫位",
  node_only: "领域主节点单独受流年作用",
  palace_only: "领域宫位单独受流年作用",
  luck_background: "只有大运背景承接",
  inactive: "本年没有形成独立领域做功链",
};

/**
 * 统一领域应期检查：不重新找取用，只拿已选出的领域做功轴去看岁运。
 */
export function buildDomainAxisYearAnalysis({
  fact = {},
  pillars = {},
  dayStem = "",
  axis = {},
} = {}) {
  if (!axis?.primary || axis.status === "unresolved") return null;

  const actionGraph = buildTransitActionGraph({ fact, pillars, dayStem });
  const primaryNode = axis.primary;
  const activeWorkChain = Array.isArray(axis?.workMode?.chainIds) && axis.workMode.chainIds.length > 0;
  const supportNodes = activeWorkChain
    ? (axis.supports ?? []).filter((node) => node?.pillarKey).slice(0, 3)
    : [];
  const palaceRefs = normalizePalaceRefs(axis.palaceRefs);
  const primaryEdges = actionGraph.edges.filter((edge) =>
    edgeMatchesNode(edge, primaryNode),
  );
  const supportEdges = actionGraph.edges.filter((edge) =>
    supportNodes.some((node) => edgeMatchesNode(edge, node)),
  );
  const palaceEdges = actionGraph.edges.filter((edge) =>
    palaceRefs.some((ref) => edgeMatchesPalace(edge, ref, pillars)) &&
    !primaryEdges.includes(edge),
  );
  const primaryClassEdges = classArrivalEdges({
    fact,
    axis,
    tenGods: [primaryNode?.tenGod],
    role: "primary",
  });
  const supportClassEdges = activeWorkChain
    ? classArrivalEdges({
        fact,
        axis,
        tenGods: supportNodes.map((node) => node.tenGod),
        role: "support",
      })
    : [];
  const luckPrimaryClassEdges = (fact.luckSegments ?? []).flatMap((segment) =>
    classArrivalEdges({
      fact: {
        stem: segment?.cycle?.stem,
        branch: segment?.cycle?.branch,
        stemGod: segment?.stemGod,
        branchGod: segment?.branchGod,
      },
      axis,
      tenGods: [primaryNode?.tenGod],
      layer: "luck",
      role: "primary",
    }),
  );
  const luckSupportClassEdges = activeWorkChain
    ? (fact.luckSegments ?? []).flatMap((segment) =>
        classArrivalEdges({
          fact: {
            stem: segment?.cycle?.stem,
            branch: segment?.cycle?.branch,
            stemGod: segment?.stemGod,
            branchGod: segment?.branchGod,
          },
          axis,
          tenGods: supportNodes.map((node) => node.tenGod),
          layer: "luck",
          role: "support",
        }),
      )
    : [];

  const annualNodeEdges = primaryEdges.filter((edge) => edge.sourceLayer === "year");
  const luckNodeEdges = primaryEdges.filter((edge) => edge.sourceLayer === "luck");
  const annualPalaceEdges = palaceEdges.filter((edge) => edge.sourceLayer === "year");
  const luckPalaceEdges = palaceEdges.filter((edge) => edge.sourceLayer === "luck");
  const annualNodeActivated = annualNodeEdges.length > 0 || primaryClassEdges.length > 0;
  const annualPalaceActivated = annualPalaceEdges.length > 0;
  const luckNodeActivated = luckNodeEdges.length > 0 || luckPrimaryClassEdges.length > 0;
  const luckPalaceActivated = luckPalaceEdges.length > 0;
  const luckBackgroundActivated = luckNodeActivated || luckPalaceActivated;
  const bridge = annualNodeActivated && annualPalaceActivated;
  const stageBridge = luckBackgroundActivated && (annualNodeActivated || annualPalaceActivated);
  const chainLevel = resolveChainLevel({
    annualNodeActivated,
    annualPalaceActivated,
    luckBackgroundActivated,
    bridge,
    stageBridge,
  });
  const relevantEdges = dedupeEdges([
    ...primaryEdges,
    ...palaceEdges,
    ...primaryClassEdges,
    ...luckPrimaryClassEdges,
  ]);
  const supportingEdges = dedupeEdges([
    ...supportEdges,
    ...supportClassEdges,
    ...luckSupportClassEdges,
  ]);
  const annualRelevant = relevantEdges.filter((edge) => edge.sourceLayer === "year");
  const hasConnection = annualRelevant.some((edge) => CONNECTION_TYPES.has(edge.type));
  const hasTension = annualRelevant.some((edge) => TENSION_TYPES.has(edge.type));
  const chainDirection = hasConnection && hasTension
    ? "mixed"
    : hasTension
      ? "tension"
      : hasConnection
        ? "connection"
        : "neutral";
  const summary = {
    chainLevel,
    chainDirection,
    chainLabel: chainLabel({ chainLevel, chainDirection }),
    annualNodeActivated,
    annualSupportActivated: supportEdges.some((edge) => edge.sourceLayer === "year") || supportClassEdges.length > 0,
    annualPalaceActivated,
    luckNodeActivated,
    luckPalaceActivated,
    luckBackgroundActivated,
    bridge,
    stageBridge,
    hasConnection,
    hasTension,
    mixed: chainDirection === "mixed",
  };

  return {
    version: DOMAIN_AXIS_TIMING_ENGINE_VERSION,
    domain: axis.key,
    domainLabel: axis.label,
    axisStatus: axis.status,
    axisPrimary: primaryNode,
    actionGraph,
    relevantEdges,
    supportingEdges,
    summary,
    signals: buildSignals({ fact, axis, relevantEdges, summary }),
    conditions: buildConditions({ axis, summary }),
    counterEvidence: buildCounterEvidence({ axis, summary }),
  };
}

function edgeMatchesNode(edge, node) {
  if (node.visibility === "hidden" || String(node.position).startsWith("branch.hidden")) {
    return edge.type === "hidden_stem_revealed" &&
      edge.targetPillar === node.pillarKey &&
      Boolean(node.stem) &&
      edge.targetValue === node.stem;
  }
  const target = `natal.${node.pillarKey}.${node.position === "stem" ? "stem" : "branch"}`;
  if (edge.target === target) {
    if (node.position === "stem") {
      return DIRECT_STEM_TARGET_TYPES.has(edge.type) &&
        (!node.stem || edge.targetValue === node.stem);
    }
    return !node.branch || edge.targetValue === node.branch;
  }
  return edge.type === "hidden_stem_revealed" &&
    edge.targetPillar === node.pillarKey &&
    Boolean(node.stem) &&
    edge.targetValue === node.stem;
}

function edgeMatchesPalace(edge, ref, pillars) {
  const pillar = ref === "spousePalace" ? "day" : ref;
  if (!PILLAR_LABELS[pillar]) return false;
  const branch = String(pillars?.[pillar]?.branch ?? "");
  return edge.target === `natal.${pillar}.branch` ||
    (edge.targetPillar === pillar && /branch/.test(edge.target) && (!branch || edge.targetValue === branch));
}

function classArrivalEdges({ fact, axis, tenGods = [], role = "primary", layer = "year" }) {
  const targets = new Set(tenGods.filter(Boolean));
  const result = [];
  if (fact?.stemGod && targets.has(fact.stemGod)) {
    result.push(classEdge({ layer, position: "stem", value: fact.stem, tenGod: fact.stemGod, axis, role }));
  }
  if (fact?.branchGod && targets.has(fact.branchGod)) {
    result.push(classEdge({ layer, position: "branch", value: fact.branch, tenGod: fact.branchGod, axis, role }));
  }
  return result;
}

function classEdge({ layer, position, value, tenGod, axis, role }) {
  return {
    source: `${layer}.${position}`,
    target: `${axis?.key ?? "domain"}.ten_god_class`,
    sourceLayer: layer,
    targetLayer: "domain_axis",
    type: "ten_god_class_arrival",
    nature: "connection",
    sourceValue: value,
    targetValue: tenGod,
    targetTenGod: tenGod,
    domainLabel: axis?.label ?? "该领域",
    axisRole: role,
    label: "同类十神到",
  };
}

function buildSignals({ fact, axis, relevantEdges, summary }) {
  const signals = [];
  const annualEdges = relevantEdges.filter((edge) => edge.sourceLayer === "year");
  for (const edge of groupEdges(annualEdges)) {
    signals.push({
      group: `domain-axis-edge:${edge[0].source}:${edge[0].target}`,
      layer: "year-domain-axis",
      weight: edgeWeight(edge),
      text: edgeNarrative(edge),
    });
  }
  const luckEdges = relevantEdges.filter((edge) => edge.sourceLayer === "luck");
  if (luckEdges.length) {
    signals.push({
      group: "domain-axis-luck-background",
      layer: "luck",
      weight: 2,
      text: `${fact.isLuckTransitionYear ? "交运年分段" : "大运背景"}已对${axis.label}的主节点或领域宫位形成承接`,
    });
  }
  if (summary.chainLevel !== "inactive") {
    signals.push({
      group: "domain-axis-best-chain",
      layer: "year-luck",
      weight: chainWeight(summary.chainLevel),
      text: `${axis.label}做功轴：${summary.chainLabel}`,
    });
  }
  return dedupeSignals(signals);
}

function buildConditions({ axis, summary }) {
  const conditions = [
    "先核对该年是否存在对应领域的真实事项、角色或现实安排",
    axis?.verification,
  ].filter(Boolean);
  if (["complete", "node_palace"].includes(summary.chainLevel) && summary.chainDirection === "connection") {
    conditions.push("主节点与领域宫位同时承接，仍需看现实资源、选择与行动能否落地");
  }
  if (["complete", "node_palace"].includes(summary.chainLevel) && summary.chainDirection === "tension") {
    conditions.push("主节点与领域宫位同年受冲、破、刑等作用时，优先区分压力、调整与事件推进的方向");
  }
  return unique(conditions);
}

function buildCounterEvidence({ axis, summary }) {
  const evidence = [
    ...(axis?.counterEvidence ?? []),
    "只有流年同类十神出现、主节点和领域宫位没有承接时，只作为主题被引动，不直接落为具体事件。",
  ];
  if (summary.chainLevel === "node_only") {
    evidence.push("主节点单独受作用时，先核对为机会、压力还是角色变化，不能跳到最终结果。");
  }
  if (summary.mixed) {
    evidence.push("同年同时有连接与冲突时，需要结合现实基础判断是推进中的调整，还是单纯的压力。 ");
  }
  return unique(evidence);
}

function resolveChainLevel({ annualNodeActivated, annualPalaceActivated, luckBackgroundActivated, bridge, stageBridge }) {
  if (bridge && luckBackgroundActivated) return "complete";
  if (bridge) return "node_palace";
  if (stageBridge) return "stage_linked";
  if (annualNodeActivated) return "node_only";
  if (annualPalaceActivated) return "palace_only";
  if (luckBackgroundActivated) return "luck_background";
  return "inactive";
}

function chainLabel({ chainLevel, chainDirection }) {
  if (["complete", "node_palace"].includes(chainLevel) && chainDirection === "tension") {
    return "主节点与领域宫位同年受作用，现实压力与调整较重";
  }
  if (["complete", "node_palace"].includes(chainLevel) && chainDirection === "mixed") {
    return "主节点与领域宫位同年同时有承接与压力";
  }
  return CHAIN_LABELS[chainLevel] ?? CHAIN_LABELS.inactive;
}

function edgeNarrative(edges) {
  const first = edges[0];
  if (first.type === "ten_god_class_arrival") {
    return `流年${first.sourceValue}为${first.targetValue}，命中${first.domainLabel ?? "该领域"}主轴的十神范围`;
  }
  const labels = unique(edges.map((edge) => edge.label || edge.type));
  const target = first.targetPillar ? `${PILLAR_LABELS[first.targetPillar] ?? first.targetPillar}${/\.stem$/.test(first.target) ? "干" : "支"}` : "领域主节点";
  return `流年${first.sourceValue}作用原局${target}${first.targetValue}，形成${labels.join("、")}`;
}

function edgeWeight(edges) {
  if (edges.some((edge) => TENSION_TYPES.has(edge.type))) return 3;
  if (edges.some((edge) => CONNECTION_TYPES.has(edge.type))) return 3;
  return 2;
}

function chainWeight(level) {
  return { complete: 4, node_palace: 3, stage_linked: 2, node_only: 1, palace_only: 1, luck_background: 1, inactive: 0 }[level] ?? 0;
}

function groupEdges(edges) {
  const groups = new Map();
  for (const edge of edges) {
    const key = `${edge.source}|${edge.target}|${edge.sourceValue}|${edge.targetValue}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(edge);
  }
  return [...groups.values()];
}

function dedupeEdges(edges) {
  const seen = new Set();
  return edges.filter((edge) => {
    const key = `${edge.source}|${edge.target}|${edge.type}|${edge.sourceValue}|${edge.targetValue}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function dedupeSignals(signals) {
  const seen = new Set();
  return signals.filter((signal) => {
    if (seen.has(signal.group)) return false;
    seen.add(signal.group);
    return true;
  });
}

function normalizePalaceRefs(refs) {
  return [...new Set((Array.isArray(refs) ? refs : []).filter(Boolean))];
}

function unique(values = []) {
  return [...new Set(values.filter(Boolean))];
}

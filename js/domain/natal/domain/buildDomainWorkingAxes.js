const DOMAIN_WORKING_AXES_VERSION = "domain-working-axes-v1";

const PILLAR_LABELS = {
  year: "年柱",
  month: "月柱",
  day: "日柱",
  hour: "时柱",
  spousePalace: "夫妻宫",
};

const TEN_GOD_GROUPS = {
  peer: new Set(["比肩", "劫财"]),
  resource: new Set(["正印", "偏印"]),
  output: new Set(["食神", "伤官"]),
  wealth: new Set(["正财", "偏财"]),
  officer: new Set(["正官", "七杀"]),
};

const AXIS_CONFIG = {
  study: {
    label: "学业与资格",
    primaryGroups: ["resource"],
    supportGroups: ["officer", "output"],
    palaceRefs: ["month"],
    anchorRefs: ["day"],
    sourceRuleIds: ["domain_axis_study_resource", "domain_axis_study_month"],
    timingTargets: ["qualification", "study"],
    verification: "核对求学、考试、证书、学习投入与实际成绩是否在同一阶段发生。",
  },
  wealth: {
    label: "财富与现金流",
    primaryGroups: ["wealth"],
    supportGroups: ["output"],
    palaceRefs: ["hour"],
    anchorRefs: ["day"],
    sourceRuleIds: ["domain_axis_wealth_core", "domain_axis_wealth_output_realization"],
    timingTargets: ["income", "cashflow", "asset"],
    verification: "核对收入、回款、投入、分配与现金沉淀是否由同一条做功链带动。",
  },
  career: {
    label: "事业与官职",
    primaryGroups: ["officer"],
    supportGroups: ["resource", "output"],
    palaceRefs: ["month"],
    anchorRefs: ["day"],
    sourceRuleIds: ["domain_axis_career_officer", "domain_axis_career_month"],
    timingTargets: ["position", "project", "career"],
    verification: "核对职位、项目责任、规则压力与实际交付是否同时出现。",
  },
};

/**
 * 领域做功轴不是断语模板，而是给岁运判断提供统一的“原局靶点”。
 *
 * 每条轴必须同时保留：
 * - 原局里选中的主节点；
 * - 能与主节点实际连上的支持节点；
 * - 该领域需要同时复核的宫位；
 * - 后续大运/流年可以直接击中的节点与十神范围。
 */
export function buildDomainWorkingAxes({
  gender = "unknown",
  workChains = {},
  kinshipFeatures = {},
  relationshipRoleProfile = {},
  relationMatrix = {},
} = {}) {
  const nodes = Array.isArray(workChains?.nodes) ? workChains.nodes : [];
  const chains = Array.isArray(workChains?.chains) ? workChains.chains : [];
  const relations = Array.isArray(relationMatrix?.items) ? relationMatrix.items : [];

  return {
    version: DOMAIN_WORKING_AXES_VERSION,
    gender: normalizeGender(gender),
    axes: {
      relationship: buildRelationshipAxis(relationshipRoleProfile),
      study: buildConfiguredAxis({
        key: "study", config: AXIS_CONFIG.study, nodes, chains, relations,
      }),
      wealth: buildConfiguredAxis({
        key: "wealth", config: AXIS_CONFIG.wealth, nodes, chains, relations,
      }),
      career: buildConfiguredAxis({
        key: "career", config: AXIS_CONFIG.career, nodes, chains, relations,
      }),
      children: buildKinshipAxis({
        key: "children", profile: kinshipFeatures?.children, nodes, chains, relations,
        label: "子女与后辈", sourceRuleIds: ["domain_axis_children_kinship", "domain_axis_children_hour"],
        timingTargets: ["children", "descendants"],
        verification: "核对子女、后辈、带人或项目产出，避免把单一岁运信号直接落成具体生育事件。",
      }),
      family: buildFamilyAxis({
        kinshipFeatures, nodes, chains, relations,
      }),
    },
    evidence: [{
      type: "domain_working_axes",
      text: "各领域先以原局主节点、实际做功链和领域宫位收敛主轴；岁运只评价是否承接或触发这条轴。",
    }],
    warnings: nodes.length ? [] : ["work-chain nodes are required to resolve domain working axes"],
  };
}

function buildRelationshipAxis(profile = {}) {
  const people = (profile?.personSignals ?? []).map(normalizeExternalCandidate).filter(Boolean);
  const interaction = (profile?.interactionSignals ?? []).map(normalizeExternalCandidate).filter(Boolean);
  const palaceBranch = String(profile?.spousePalace?.branch ?? "");
  const unresolved = !people.length || !palaceBranch;

  return {
    key: "relationship",
    label: "婚恋与配偶",
    status: unresolved ? "unresolved" : interaction.length ? "resolved" : "needs_reality_calibration",
    confidence: unresolved ? "low" : interaction.length ? "medium" : "low",
    primary: people[0] ?? null,
    supports: interaction.slice(0, 3),
    palaceRefs: ["spousePalace"],
    palaceTargets: palaceBranch ? [palaceTarget("spousePalace", palaceBranch)] : [],
    timingTargetNodeIds: unique([
      ...people.map((item) => item.nodeId),
      ...interaction.map((item) => item.nodeId),
    ]),
    targetTenGods: unique([
      ...people.map((item) => item.tenGod),
      ...interaction.map((item) => item.tenGod),
    ]),
    workMode: people.length
      ? {
          id: "relationship_evidence_axes",
          label: "人物线—夫妻宫—互动线",
          chainIds: [],
          reasons: [
            "人物线定位关系对象信息。",
            "夫妻宫定位关系落点。",
            "互动线定位相处、启动和承接。",
          ],
        }
      : null,
    selectionReasons: [
      "人物线、夫妻宫与互动线分开定位。",
      "岁运判断须看各层是否同年承接，不能拿任一单线代替全案。",
    ],
    sourceRuleIds: ["relationship_four_layer_case_map"],
    timingTargets: ["relationship", "spouse"],
    verification: "先用既往对象出现、关系确认与改变年份复核人物线、夫妻宫与互动线是否连续承接。",
    counterEvidence: ["只有人物星或桃花信息，没有夫妻宫与岁运承接时，不升级为稳定关系结论。"],
    alternatives: people.slice(1, 4),
    evidence: profile?.evidence ?? [],
  };
}

function buildConfiguredAxis({ key, config, nodes, chains, relations }) {
  const primaryGods = groupsToTenGods(config.primaryGroups);
  const supportGods = groupsToTenGods(config.supportGroups);
  const candidates = nodes
    .filter((node) => primaryGods.has(node?.tenGod) || supportGods.has(node?.tenGod))
    .map((node) => scoreCandidate({
      node, primaryGods, supportGods, palaceRefs: config.palaceRefs, anchorRefs: config.anchorRefs, relations, chains,
    }))
    .sort(compareCandidates);
  const primary = candidates.find((candidate) => primaryGods.has(candidate.tenGod)) ?? null;
  const supportCandidates = candidates
    .filter((candidate) => candidate.nodeId !== primary?.nodeId)
    .filter((candidate) => supportGods.has(candidate.tenGod))
    .slice(0, 3);
  const linkedChains = primary
    ? chainsForAxis({ chains, primary, supports: supportCandidates })
    : [];
  const status = resolveAxisStatus({ primary, linkedChains });

  return {
    key,
    label: config.label,
    status,
    confidence: confidenceForAxis({ primary, linkedChains }),
    primary,
    supports: supportCandidates,
    palaceRefs: config.palaceRefs,
    anchorRefs: config.anchorRefs ?? [],
    palaceTargets: config.palaceRefs.map((ref) => palaceTarget(ref)).filter(Boolean),
    timingTargetNodeIds: unique([
      primary?.nodeId,
      ...supportCandidates.map((candidate) => candidate.nodeId),
    ]),
    targetTenGods: unique([
      primary?.tenGod,
      ...supportCandidates.map((candidate) => candidate.tenGod),
    ]),
    workMode: primary ? buildWorkMode({ key, primary, supportCandidates, linkedChains }) : null,
    selectionReasons: primary ? selectionReasons({ primary, linkedChains, palaceRefs: config.palaceRefs, anchorRefs: config.anchorRefs }) : [],
    sourceRuleIds: unique([
      ...config.sourceRuleIds,
      ...(primary?.sourceRuleIds ?? []),
    ]),
    timingTargets: config.timingTargets,
    verification: config.verification,
    counterEvidence: ["原局只见同类十神、没有宫位或做功链承接时，只保留为领域线索，不直接推成具体事件。"],
    alternatives: candidates.filter((candidate) => candidate.nodeId !== primary?.nodeId).slice(0, 3),
    evidence: evidenceForAxis({ primary, linkedChains }),
  };
}

function buildKinshipAxis({
  key, profile = {}, nodes, chains, relations, label, sourceRuleIds, timingTargets, verification,
}) {
  const primaryGods = new Set(profile?.primaryTenGods ?? []);
  const supportGods = new Set(profile?.secondaryTenGods ?? []);
  const palaceRefs = normalizePalaceRefs(profile?.palaceRefs);
  const candidates = nodes
    .filter((node) => primaryGods.has(node?.tenGod) || supportGods.has(node?.tenGod))
    .map((node) => scoreCandidate({ node, primaryGods, supportGods, palaceRefs, relations, chains }))
    .sort(compareCandidates);
  const primary = candidates.find((candidate) => primaryGods.has(candidate.tenGod)) ?? null;
  const supports = candidates
    .filter((candidate) => candidate.nodeId !== primary?.nodeId)
    .filter((candidate) => supportGods.has(candidate.tenGod))
    .slice(0, 3);
  const linkedChains = primary ? chainsForAxis({ chains, primary, supports }) : [];
  const baseStatus = String(profile?.mappingStatus ?? "unknown");

  return {
    key,
    label,
    status: baseStatus === "resolved" ? resolveAxisStatus({ primary, linkedChains }) : "unresolved",
    confidence: baseStatus === "resolved" ? confidenceForAxis({ primary, linkedChains }) : "low",
    primary,
    supports,
    palaceRefs,
    palaceTargets: palaceRefs.map((ref) => palaceTarget(ref)).filter(Boolean),
    timingTargetNodeIds: unique([primary?.nodeId, ...supports.map((candidate) => candidate.nodeId)]),
    targetTenGods: unique([primary?.tenGod, ...supports.map((candidate) => candidate.tenGod)]),
    workMode: primary ? buildWorkMode({ key, primary, supportCandidates: supports, linkedChains }) : null,
    selectionReasons: primary ? selectionReasons({ primary, linkedChains, palaceRefs }) : [],
    sourceRuleIds: unique([...sourceRuleIds, ...(primary?.sourceRuleIds ?? [])]),
    timingTargets,
    verification,
    counterEvidence: ["未结合现实婚育、子女年龄或实际带人关系时，不把领域触发直接等同于具体亲属事件。"],
    alternatives: candidates.filter((candidate) => candidate.nodeId !== primary?.nodeId).slice(0, 3),
    evidence: unique([...(profile?.evidence ?? []), ...evidenceForAxis({ primary, linkedChains })]),
    warnings: profile?.warnings ?? [],
  };
}

function buildFamilyAxis({ kinshipFeatures = {}, nodes, chains, relations }) {
  const subjects = [
    ["father", "父亲"],
    ["mother", "母亲"],
    ["siblings", "兄弟姐妹"],
  ].map(([key, label]) => ({
    key,
    label,
    axis: buildKinshipAxis({
      key, profile: kinshipFeatures?.[key], nodes, chains, relations, label,
      sourceRuleIds: [`domain_axis_family_${key}`],
      timingTargets: ["family", key],
      verification: "先核对具体家庭成员与当年实际事项，再判断是否构成家庭事件。",
    }),
  }));
  const resolved = subjects.map((item) => item.axis).filter((axis) => axis.primary);

  return {
    key: "family",
    label: "家庭与原生关系",
    status: resolved.length ? "needs_reality_calibration" : "unresolved",
    confidence: resolved.some((axis) => axis.confidence === "high") ? "medium" : "low",
    primary: null,
    supports: [],
    palaceRefs: unique(subjects.flatMap((item) => item.axis.palaceRefs ?? [])),
    palaceTargets: uniqueByKey(subjects.flatMap((item) => item.axis.palaceTargets ?? []), (target) => target.id),
    timingTargetNodeIds: unique(subjects.flatMap((item) => item.axis.timingTargetNodeIds ?? [])),
    targetTenGods: unique(subjects.flatMap((item) => item.axis.targetTenGods ?? [])),
    workMode: null,
    selectionReasons: ["家庭按父亲、母亲、兄弟姐妹分别取用，不合并成单一主节点。"],
    sourceRuleIds: unique(subjects.flatMap((item) => item.axis.sourceRuleIds ?? [])),
    timingTargets: ["family", "parents", "siblings"],
    verification: "家庭不能压成单一父母断语；先按父亲、母亲、同辈分别复核，再看是否在同一阶段共同被引动。",
    counterEvidence: ["父母与同辈对应并非同一靶点，单点触发时不直接归因成整个家庭事件。"],
    alternatives: [],
    subjects: subjects.map((item) => ({
      key: item.key,
      label: item.label,
      status: item.axis.status,
      confidence: item.axis.confidence,
      primary: item.axis.primary,
      supports: item.axis.supports,
      palaceRefs: item.axis.palaceRefs,
      palaceTargets: item.axis.palaceTargets,
      workMode: item.axis.workMode,
      selectionReasons: item.axis.selectionReasons,
      sourceRuleIds: item.axis.sourceRuleIds,
      verification: item.axis.verification,
      counterEvidence: item.axis.counterEvidence,
      timingTargetNodeIds: item.axis.timingTargetNodeIds,
    })),
    evidence: resolved.flatMap((axis) => axis.evidence ?? []).slice(0, 12),
  };
}

function scoreCandidate({ node, primaryGods, supportGods, palaceRefs, anchorRefs = [], relations, chains }) {
  const directPalaceRelation = hasPalaceRelation({ node, palaceRefs, relations });
  const inPalace = nodeInPalaceRefs(node, palaceRefs);
  const hiddenInPalace = nodeHiddenInPalaceRefs(node, palaceRefs);
  const linkedChainCount = chains.filter((chain) => (chain?.nodeIds ?? []).includes(node.id)).length;
  const activatedChainCount = chains.filter((chain) =>
    (chain?.nodeIds ?? []).includes(node.id) && chain.activationLevel === "activated",
  ).length;
  const scoreComponents = [
    primaryGods.has(node.tenGod)
      ? component("domain_primary", 32, "候选属于该领域的主取用范围")
      : component("domain_support", 15, "候选属于该领域的辅助做功范围"),
    locationComponent(node, [...palaceRefs, ...anchorRefs]),
    inPalace ? component("domain_palace_location", 24, "候选直接落在该领域重点宫位") : null,
    hiddenInPalace ? component("domain_hidden_palace_location", 6, "候选藏于该领域重点宫位") : null,
    directPalaceRelation ? component("domain_palace_relation", 20, "候选与领域重点宫位已有原局关系") : null,
    activatedChainCount ? component("activated_work_chain", 16, "候选已经进入原局激活做功链") : null,
    !activatedChainCount && linkedChainCount ? component("work_chain", 7, "候选进入原局候选做功链") : null,
    visibilityComponent(node),
  ].filter(Boolean);
  const selectionScore = scoreComponents.reduce((sum, item) => sum + item.value, 0);

  return {
    nodeId: node.id,
    pillarKey: node.pillar,
    pillarLabel: PILLAR_LABELS[node.pillar] ?? node.pillar,
    position: node.position,
    visibility: node.visibility,
    stem: node.stem,
    branch: node.branch,
    element: node.element,
    elementLabel: node.elementLabel,
    tenGod: node.tenGod,
    tenGodGroup: node.tenGodGroup,
    selectionScore,
    scoreComponents,
    relationIds: node.relationIds ?? [],
    directPalaceRelation,
    inPalace,
    hiddenInPalace,
    linkedChainCount,
    activatedChainCount,
    sourceRuleIds: [
      "domain_axis_node_selection",
      ...(directPalaceRelation ? ["domain_axis_palace_relation"] : []),
      ...(activatedChainCount ? ["domain_axis_activated_work_chain"] : []),
    ],
  };
}

function buildWorkMode({ key, primary, supportCandidates, linkedChains }) {
  const linked = linkedChains.find((chain) => chain.activationLevel === "activated") ?? null;
  const potential = linkedChains.find((chain) => chain.activationLevel !== "activated") ?? null;
  const support = supportCandidates.find((candidate) => (linked ?? potential)?.nodeIds?.includes(candidate.nodeId)) ?? supportCandidates[0] ?? null;
  const parts = [primary.tenGod, support?.tenGod].filter(Boolean);
  return {
    id: linked ? `${key}:${linked.id}` : `${key}:single_node:${primary.nodeId}`,
    label: linked
      ? `${parts.join("—")}做功线`
      : support
        ? `${primary.tenGod}主节点（${support.tenGod}潜在辅助）`
        : `${primary.tenGod}主节点`,
    chainIds: linked ? [linked.id] : [],
    candidateChainIds: linkedChains.map((chain) => chain.id),
    activationLevel: linked?.activationLevel ?? potential?.activationLevel ?? "single_node",
    reasons: linked
      ? ["主取用与辅助节点进入同一原局做功链"]
      : potential
        ? ["原局只存在潜在五行路径，尚未形成可直接作为岁运主线的做功链"]
        : ["原局暂未找到可直接连接的辅助节点，先以主节点为岁运靶点"],
  };
}

function chainsForAxis({ chains, primary, supports }) {
  const supportIds = new Set((supports ?? []).map((candidate) => candidate.nodeId));
  return (chains ?? [])
    .filter((chain) => (chain?.nodeIds ?? []).includes(primary.nodeId))
    .filter((chain) => !supportIds.size || (chain.nodeIds ?? []).some((nodeId) => supportIds.has(nodeId)))
    .sort((left, right) => chainRank(right) - chainRank(left))
    .slice(0, 3);
}

function selectionReasons({ primary, linkedChains, palaceRefs, anchorRefs = [] }) {
  const reasons = [];
  if (primary.inPalace) reasons.push("主节点直接落在领域重点宫位");
  if (primary.hiddenInPalace) reasons.push("主节点藏于领域重点宫位，力度需低于主气与透干");
  if (primary.directPalaceRelation) reasons.push("主节点与领域重点宫位存在原局关系");
  if (primary.pillarKey === "day" || primary.pillarKey === "hour") reasons.push("主节点落在日时主位，贴近本人实际生活与落点");
  if (linkedChains.some((chain) => chain.activationLevel === "activated")) reasons.push("主节点已进入原局激活做功链");
  if (!reasons.length) reasons.push(`主节点在${formatPalaceRefs([...palaceRefs, ...anchorRefs])}相关范围内得分最高，仍需用现实经历校准`);
  return reasons;
}

function evidenceForAxis({ primary, linkedChains }) {
  if (!primary) return [];
  return [{
    type: "domain_axis_primary",
    text: `${primary.pillarLabel}${primary.position === "stem" ? "干" : "支"}的${primary.stem || primary.branch}（${primary.tenGod}）被选为领域主节点。`,
  }, ...linkedChains.map((chain) => ({
    type: "domain_axis_work_chain",
    text: `主节点进入原局${chain.activationLevel === "activated" ? "激活" : "候选"}做功链${chain.id}。`,
  }))];
}

function resolveAxisStatus({ primary, linkedChains }) {
  if (!primary) return "unresolved";
  if (primary.directPalaceRelation || primary.inPalace || linkedChains.some((chain) => chain.activationLevel === "activated")) {
    return "resolved";
  }
  return "needs_reality_calibration";
}

function confidenceForAxis({ primary, linkedChains }) {
  if (!primary) return "low";
  if (primary.selectionScore >= 70 || linkedChains.some((chain) => chain.activationLevel === "activated")) return "high";
  if (primary.selectionScore >= 42) return "medium";
  return "low";
}

function hasPalaceRelation({ node, palaceRefs, relations }) {
  if (!node || !Array.isArray(relations)) return false;
  const normalizedRefs = new Set(normalizePalaceRefs(palaceRefs).map((ref) => ref === "spousePalace" ? "day" : ref));
  return relations.some((relation) => {
    const participants = relation?.participants ?? [];
    const matchesNode = participants.some((participant) => participantMatchesNode(participant, node));
    const matchesPalace = participants.some((participant) =>
      normalizedRefs.has(participant?.pillar) && ["branch", "pillar"].includes(participant?.position),
    );
    return matchesNode && matchesPalace;
  });
}

function participantMatchesNode(participant, node) {
  if (participant?.pillar !== node?.pillar) return false;
  if (participant.position === "stem") return node.position === "stem" && participant.value === node.stem;
  if (participant.position === "branch") return node.position !== "stem" && participant.value === node.branch;
  return participant.position === "pillar";
}

function nodeInPalaceRefs(node, refs) {
  return normalizePalaceRefs(refs).some((ref) => {
    if (ref === "spousePalace") return node.pillar === "day" && node.position === "branch.mainQi";
    return node.pillar === ref && node.position === "branch.mainQi";
  });
}

function nodeHiddenInPalaceRefs(node, refs) {
  if (node.visibility !== "hidden") return false;
  return normalizePalaceRefs(refs).some((ref) =>
    node.pillar === (ref === "spousePalace" ? "day" : ref),
  );
}

function locationComponent(node, palaceRefs) {
  const locationScore = { day: 18, hour: 16, month: 12, year: 5 }[node.pillar] ?? 0;
  const context = normalizePalaceRefs(palaceRefs).includes(node.pillar)
    ? "候选位于领域优先宫位"
    : `候选位于${PILLAR_LABELS[node.pillar] ?? node.pillar}`;
  return component(`location_${node.pillar}`, locationScore, context);
}

function visibilityComponent(node) {
  if (node.visibility === "visible") return component("visible", 8, "候选天干明透");
  if (node.visibility === "main_qi") return component("main_qi", 5, "候选为地支主气");
  return component("hidden", 1, "候选藏于地支");
}

function normalizeExternalCandidate(candidate) {
  if (!candidate || typeof candidate !== "object") return null;
  return {
    nodeId: candidate.nodeId,
    pillarKey: candidate.pillarKey,
    pillarLabel: candidate.pillarLabel ?? PILLAR_LABELS[candidate.pillarKey] ?? "",
    position: candidate.position,
    visibility: candidate.visibility,
    stem: candidate.stem,
    branch: candidate.branch,
    element: candidate.element,
    elementLabel: candidate.elementLabel,
    tenGod: candidate.tenGod,
    selectionScore: Number(candidate.score ?? candidate.selectionScore ?? 0),
    scoreComponents: candidate.scoreComponents ?? [],
    relationIds: candidate.relationIds ?? [],
    sourceRuleIds: candidate.sourceRuleIds ?? [],
  };
}

function palaceTarget(ref, branch = "") {
  const pillar = ref === "spousePalace" ? "day" : ref;
  if (!PILLAR_LABELS[pillar]) return null;
  return { id: `${pillar}.branch`, ref, pillar, position: "branch", branch };
}

function normalizePalaceRefs(refs) {
  return unique(Array.isArray(refs) ? refs : []);
}

function groupsToTenGods(groups = []) {
  return new Set(groups.flatMap((group) => [...(TEN_GOD_GROUPS[group] ?? [])]));
}

function compareCandidates(left, right) {
  return Number(right.selectionScore ?? 0) - Number(left.selectionScore ?? 0) ||
    pillarRank(left.pillarKey) - pillarRank(right.pillarKey) ||
    String(left.nodeId).localeCompare(String(right.nodeId));
}

function pillarRank(key) {
  return { day: 0, hour: 1, month: 2, year: 3 }[key] ?? 9;
}

function chainRank(chain) {
  return Number(chain?.priorityScore ?? 0) + (chain?.activationLevel === "activated" ? 100 : chain?.activationLevel === "mixed" ? 50 : 0);
}

function component(key, value, evidence) {
  return { key, value, evidence };
}

function formatPalaceRefs(refs) {
  return normalizePalaceRefs(refs).map((ref) => PILLAR_LABELS[ref] ?? ref).join("、") || "领域宫位";
}

function normalizeGender(value) {
  return value === "male" || value === "female" ? value : "unknown";
}

function unique(values = []) {
  return [...new Set(values.filter((value) => value !== undefined && value !== null && value !== ""))];
}

function uniqueByKey(values = [], keyOf) {
  const seen = new Set();
  return values.filter((value) => {
    const key = keyOf(value);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

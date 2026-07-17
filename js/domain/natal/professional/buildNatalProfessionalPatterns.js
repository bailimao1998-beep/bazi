import {
  natalProfessionalPatternRules,
} from "./professionalPatternRuleDatabase.js";

import {
  arbitrateProfessionalControlImages,
} from "./professionalControlArbitration.js";

import {
  compareNatalProfessionalImages,
  selectNatalPrimaryImage,
} from "./professionalImageRanking.js";

export const NATAL_PROFESSIONAL_PATTERN_VERSION =
  "natal-professional-pattern-v1";

const tenGodGroupMembers = {
  resource: [
    "正印",
    "偏印",
  ],

  peer: [
    "比肩",
    "劫财",
  ],

  output: [
    "食神",
    "伤官",
  ],

  wealth: [
    "正财",
    "偏财",
  ],

  officer: [
    "正官",
    "七杀",
  ],
};

const confidenceRank = {
  unknown: 0,
  low: 1,
  medium: 2,
  high: 3,
};

export function buildNatalProfessionalPatterns({
  structureSynopsis = {},
  professionalContext = {},
  workChains = {},
  rules = natalProfessionalPatternRules,
} = {}) {
  const context =
    buildPatternContext({
      structureSynopsis,
      professionalContext,
      workChains,
    });

  const images = [];
  const suppressedPatterns = [];
  const warnings = [];

  for (
    const rule of
    Array.isArray(rules)
      ? rules
      : []
  ) {
    try {
      const evaluation =
        evaluateProfessionalRule(
          rule,
          context,
        );

      if (!evaluation) {
        continue;
      }

      if (
        evaluation.blockingEvidence
          ?.length
      ) {
        suppressedPatterns.push(
          createPatternImage(
            rule,
            evaluation,
          ),
        );

        continue;
      }

      images.push(
        createPatternImage(
          rule,
          evaluation,
        ),
      );
    } catch (error) {
      warnings.push(
        `${rule?.id || "unknown_rule"}: ${
          error?.message ||
          "unknown error"
        }`,
      );
    }
  }

  const controlArbitration =
    arbitrateProfessionalControlImages({
      images,
    });

  const sortedImages =
    controlArbitration
      .images
      .slice()
      .sort(
        compareNatalProfessionalImages,
      );

  const primaryImage =
    controlArbitration
      .primaryImage ??
    selectNatalPrimaryImage(
      sortedImages,
    );

  const allSuppressedPatterns = [
    ...suppressedPatterns,

    ...controlArbitration
      .suppressedImages,
  ];

  return {
    version:
      NATAL_PROFESSIONAL_PATTERN_VERSION,

    mode:
      "professional",

    images:
      sortedImages,

    primaryImage,

    secondaryImages:
      sortedImages
        .filter(
          (image) =>
            image !==
            primaryImage,
        )
        .slice(0, 5),

    byRole:
      buildByRole(
        sortedImages,
      ),

    suppressedPatterns:
      allSuppressedPatterns
        .sort(
          compareNatalProfessionalImages,
        ),

    controlArbitration:
      controlArbitration
        .decisions,

    summary: {
      totalRules:
        Array.isArray(rules)
          ? rules.length
          : 0,

      hitRules:
        sortedImages.length,

      suppressedRules:
        allSuppressedPatterns
          .length,

      primaryRuleId:
        primaryImage?.ruleId ||
        "",
    },

    warnings:
      uniqueText(warnings),
  };
}

function buildPatternContext({
  structureSynopsis,
  professionalContext,
  workChains,
}) {
  const groups =
    Object.fromEntries(
      Object.entries(
        tenGodGroupMembers,
      ).map(
        ([key, names]) => [
          key,
          buildTenGodGroup({
            key,
            names,
            professionalContext,
          }),
        ],
      ),
    );

  return {
    structureSynopsis,
    professionalContext,
    tenGods:
      professionalContext
        .tenGods ??
      {},
    strengthState:
      normalizeText(
        structureSynopsis
          .dayMaster
          ?.strengthState,
      ) || "unknown",

    groups,

    spousePalace:
      professionalContext
        .palaces
        ?.spousePalace ??
      {},

    spouse:
      professionalContext
        .kinships
        ?.spouse ??
      {},

    relations:
      Array.isArray(
        professionalContext
          .relations,
      )
        ? professionalContext
            .relations
        : [],

    workChains:
      normalizeWorkChainContext(
        workChains,
      ),
  };
}

function buildTenGodGroup({
  key,
  names,
  professionalContext,
}) {
  const states =
    names
      .map(
        (name) =>
          professionalContext
            .tenGods
            ?.[name],
      )
      .filter(Boolean);

  const positions =
    states.flatMap(
      (state) =>
        state.positions ?? [],
    );

  const hostPositions =
    states.flatMap(
      (state) =>
        state.hostPositions ??
        [],
    );

  const guestPositions =
    states.flatMap(
      (state) =>
        state.guestPositions ??
        [],
    );

  const total =
    round(
      states.reduce(
        (sum, state) =>
          sum +
          finite(
            state.weightedCount,
          ),
        0,
      ),
    );

  const visibleCount =
    states.reduce(
      (sum, state) =>
        sum +
        finite(
          state.visibleCount,
        ),
      0,
    );

  const isRelationAffected =
    states.some(
      (state) =>
        Boolean(
          state
            .isRelationAffected ??
          state.isBlocked,
        ),
    );

  return {
    key,
    names,
    states,
    total,
    visibleCount,
    positions,
    hostPositions,
    guestPositions,

    hasRoot:
      states.some(
        (state) =>
          state.hasRoot,
      ),

    isVisible:
      states.some(
        (state) =>
          state.isVisible,
      ),

    isHiddenOnly:
      states.length > 0 &&
      states.every(
        (state) =>
          state.isHiddenOnly ||
          !state.isVisible,
      ),

    isRelationAffected,

    placementScope:
      resolvePlacementScope({
        hostPositions,
        guestPositions,
      }),

    strong:
      total >= 2 ||
      states.some(
        (state) =>
          state.strengthLevel ===
          "strong",
      ),

    evidence:
      uniqueText(
        states.map(
          (state) =>
            state.statusText,
        ),
      ),
  };
}

function normalizeWorkChainContext(
  workChains = {},
) {
  const nodes =
    Array.isArray(
      workChains.nodes,
    )
      ? workChains.nodes
      : [];

  const edges =
    Array.isArray(
      workChains.edges,
    )
      ? workChains.edges
      : [];

  const chains =
    Array.isArray(
      workChains.chains,
    )
      ? workChains.chains
      : [];

  const interruptionSignals =
    Array.isArray(
      workChains
        .interruptionSignals,
    )
      ? workChains
          .interruptionSignals
      : [];

  return {
    version:
      workChains.version ?? "",

    nodes,
    edges,
    chains,
    interruptionSignals,

    nodeById:
      Object.fromEntries(
        nodes.map(
          (node) => [
            node.id,
            node,
          ],
        ),
      ),

    edgeById:
      Object.fromEntries(
        edges.map(
          (edge) => [
            edge.id,
            edge,
          ],
        ),
      ),
  };
}

function findBestWorkPath(
  workChains,
  {
    fromGroups = [],
    toGroups = [],

    fromTenGods = [],
    toTenGods = [],

    semanticTypes = [],
  } = {},
) {
  const candidates =
    workChains.chains
      .map((chain) => {
        const nodes =
          chain.nodeIds
            .map(
              (nodeId) =>
                workChains
                  .nodeById[
                  nodeId
                ],
            )
            .filter(Boolean);

        const edges =
          chain.edgeIds
            .map(
              (edgeId) =>
                workChains
                  .edgeById[
                  edgeId
                ],
            )
            .filter(Boolean);

        const start =
          nodes[0];

        const end =
          nodes.at(-1);

        const matchesFromGroup =
          !fromGroups.length ||
          fromGroups.includes(
            start?.tenGodGroup,
          );

        const matchesToGroup =
          !toGroups.length ||
          toGroups.includes(
            end?.tenGodGroup,
          );

        const matchesFromTenGod =
          !fromTenGods.length ||
          fromTenGods.includes(
            start?.tenGod,
          );

        const matchesToTenGod =
          !toTenGods.length ||
          toTenGods.includes(
            end?.tenGod,
          );

        if (
          !start ||
          !end ||
          !matchesFromGroup ||
          !matchesToGroup ||
          !matchesFromTenGod ||
          !matchesToTenGod
        ) {
          return null;
        }

        if (
          !edges.length ||
          !edges.every(
            (edge) =>
              semanticTypes.includes(
                edge.semanticType,
              ),
          )
        ) {
          return null;
        }

        return {
          chain,
          nodes,
          edges,

          activationLevel:
            chain.activationLevel ??
            "potential",

          confidence:
            chain.confidence ??
            "unknown",

          hiddenNodeCount:
            Number(
              chain.hiddenNodeCount ??
              0,
            ),

          priorityScore:
            Number(
              chain.priorityScore ??
              0,
            ),

          evidenceText:
            nodes
              .map(
                describeWorkNode,
              )
              .join(" → "),
        };
      })
      .filter(Boolean)
      .sort(
        compareWorkPaths,
      );

  return (
    candidates[0] ??
    null
  );
}

function compareWorkPaths(
  left,
  right,
) {
  return (
    workActivationRank(
      right.activationLevel,
    ) -
      workActivationRank(
        left.activationLevel,
      ) ||
    workConfidenceRank(
      right.confidence,
    ) -
      workConfidenceRank(
        left.confidence,
      ) ||
    left.hiddenNodeCount -
      right.hiddenNodeCount ||
    right.priorityScore -
      left.priorityScore
  );
}

function workActivationRank(
  value,
) {
  return {
    potential: 1,
    mixed: 2,
    activated: 3,
  }[value] ?? 0;
}

function workConfidenceRank(
  value,
) {
  return {
    unknown: 0,
    low: 1,
    medium: 2,
    high: 3,
  }[value] ?? 0;
}

function describeWorkNode(
  node = {},
) {
  const position = {
    year: "年柱",
    month: "月柱",
    day: "日柱",
    hour: "时柱",
  }[
    node.pillar
  ] || node.pillar || "未知柱位";

  return `${position}${node.tenGod || "未知十神"}`;
}

function resolvePathInterruptions(
  workChains,
  path,
) {
  if (!path) {
    return [];
  }

  const nodeIds =
    new Set(
      path.chain.nodeIds,
    );

  return workChains
    .interruptionSignals
    .filter(
      (edge) =>
        nodeIds.has(
          edge.source,
        ) ||
        nodeIds.has(
          edge.target,
        ),
    );
}

function serializeWorkPath(
  path,
) {
  if (!path) {
    return null;
  }

  const nodeTenGods =
    Array.isArray(
      path.nodes,
    )
      ? path.nodes
          .map(
            (node) =>
              normalizeText(
                node.tenGod,
              ),
          )
          .filter(Boolean)
      : [];

  return {
    chainId:
      path.chain.id,

    nodeIds:
      [...path.chain.nodeIds],

    edgeIds:
      [...path.chain.edgeIds],

    activationLevel:
      path.activationLevel,

    confidence:
      path.confidence,

    hiddenNodeCount:
      path.hiddenNodeCount,

    priorityScore:
      path.priorityScore,

    evidenceText:
      path.evidenceText,

    startTenGod:
      nodeTenGods[0] ??
      "",

    endTenGod:
      nodeTenGods.at(-1) ??
      "",

    nodeTenGods:
      [...nodeTenGods],
  };
}

function resolveWorkStatus({
  workPath,
  interruptions = [],
  thresholdSatisfied = false,
} = {}) {
  if (!workPath) {
    return "presence_only";
  }

  const pathIsClean =
    Number(
      workPath.hiddenNodeCount ??
      0,
    ) === 0 &&
    interruptions.length === 0;

  if (
    pathIsClean &&
    thresholdSatisfied
  ) {
    return (
      workPath.activationLevel ===
        "activated"
        ? "activated"
        : "structurally_supported"
    );
  }

  return "connected";
}

function resolveWorkConfidence(
  workStatus,
  workPath,
) {
  if (
    workStatus ===
    "presence_only"
  ) {
    return "low";
  }

  if (
    workStatus === "activated"
  ) {
    return (
      workPath?.confidence ??
      "unknown"
    );
  }

  if (
    workPath?.confidence ===
    "low"
  ) {
    return "low";
  }

  if (
    workPath?.confidence ===
      "medium" ||
    workPath?.confidence ===
      "high"
  ) {
    return "medium";
  }

  return "low";
}

function resolveSpecificWorkRoute(
  context,
  {
    fromGroups = [],
    toGroups = [],

    fromTenGods = [],
    toTenGods = [],

    semanticTypes = [],

    thresholdSatisfied = false,
  } = {},
) {
  const workPath =
    findBestWorkPath(
      context.workChains,
      {
        fromGroups,
        toGroups,

        fromTenGods,
        toTenGods,

        semanticTypes,
      },
    );

  const interruptions =
    resolvePathInterruptions(
      context.workChains,
      workPath,
    );

  const workStatus =
    resolveWorkStatus({
      workPath,
      interruptions,
      thresholdSatisfied,
    });

  return {
    workPath,
    interruptions,
    workStatus,

    confirmed:
      workStatus ===
      "activated",

    structurallySupported:
      workStatus ===
      "structurally_supported",

    supported:
      workStatus ===
        "activated" ||
      workStatus ===
        "structurally_supported",
  };
}

function getSpecificTenGodState(
  context,
  tenGod,
) {
  const state =
    context.tenGods
      ?.[tenGod];

  if (
    state &&
    typeof state ===
      "object" &&
    !Array.isArray(state)
  ) {
    return state;
  }

  return {
    name:
      tenGod,

    weightedCount:
      0,

    strengthLevel:
      "unknown",

    visibleCount:
      0,

    hiddenCount:
      0,

    mainQiCount:
      0,

    positions:
      [],

    hostPositions:
      [],

    guestPositions:
      [],

    hasRoot:
      false,

    isVisible:
      false,

    isHiddenOnly:
      false,

    isRelationAffected:
      false,

    combinedBy:
      [],

    statusText:
      "",
  };
}

function isSupportedWorkStatus(
  value,
) {
  return (
    value ===
      "structurally_supported" ||
    value ===
      "activated"
  );
}

function technicalWorkStatusRank(
  value,
) {
  return {
    presence_only:
      1,

    connected:
      2,

    structurally_supported:
      3,

    activated:
      4,
  }[value] ?? 0;
}

function workRouteScore(
  path,
  status,
) {
  if (!path) {
    return 0;
  }

  return (
    technicalWorkStatusRank(
      status,
    ) *
      100 +
    workConfidenceRank(
      path.confidence,
    ) *
      20 -
    finite(
      path.hiddenNodeCount,
    ) *
      12 +
    Math.min(
      finite(
        path.priorityScore,
      ),
      100,
    ) /
      10
  );
}

function resolveSevenKillRouteDecision({
  controlPath,
  controlStatus,

  transformPath,
  transformStatus,
} = {}) {
  const controlSupported =
    isSupportedWorkStatus(
      controlStatus,
    );

  const transformSupported =
    isSupportedWorkStatus(
      transformStatus,
    );

  if (
    !controlSupported &&
    !transformSupported
  ) {
    return {
      mode:
        "none",

      dominant:
        "none",
    };
  }

  if (
    controlSupported &&
    !transformSupported
  ) {
    return {
      mode:
        "single",

      dominant:
        "control",
    };
  }

  if (
    !controlSupported &&
    transformSupported
  ) {
    return {
      mode:
        "single",

      dominant:
        "transform",
    };
  }

  const controlScore =
    workRouteScore(
      controlPath,
      controlStatus,
    );

  const transformScore =
    workRouteScore(
      transformPath,
      transformStatus,
    );

  const difference =
    controlScore -
    transformScore;

  if (difference >= 20) {
    return {
      mode:
        "mixed",

      dominant:
        "control",

      controlScore,
      transformScore,
    };
  }

  if (difference <= -20) {
    return {
      mode:
        "mixed",

      dominant:
        "transform",

      controlScore,
      transformScore,
    };
  }

  return {
    mode:
      "mixed",

    dominant:
      "balanced",

    controlScore,
    transformScore,
  };
}

function downgradeMixedWorkStatus(
  status,
) {
  if (
    status ===
      "activated" ||
    status ===
      "structurally_supported"
  ) {
    return "connected";
  }

  return status;
}

function evaluateProfessionalRule(
  rule,
  context,
) {
  switch (rule.id) {
    case "professional_resource_peer_dominance":
      return evaluateResourcePeerDominance(
        rule,
        context,
      );

    case "professional_resource_output_imbalance":
      return evaluateResourceOutputImbalance(
        rule,
        context,
      );

    case "professional_peer_wealth_pressure":
      return evaluatePeerWealthPressure(
        rule,
        context,
      );

    case "professional_output_wealth_work_chain":
      return evaluateOutputWealthWorkChain(
        rule,
        context,
      );
    case "professional_food_controls_kill":
      return evaluateFoodControlsKill(
        rule,
        context,
      );

    case "professional_kill_resource_transform":
      return evaluateKillResourceTransform(
        rule,
        context,
      );
    case "professional_official_resource_work_chain":
      return evaluateOfficialResourceWorkChain(
        rule,
        context,
      );
    case "professional_hurt_officer_with_resource":
      return evaluateHurtOfficerWithResource(
        rule,
        context,
      );

    case "professional_hurt_officer_meets_official":
      return evaluateHurtOfficerMeetsOfficial(
        rule,
        context,
      );

    case "professional_wealth_breaks_resource":
      return evaluateWealthBreaksResource(
        rule,
        context,
      );

    case "professional_owl_seizes_food":
      return evaluateOwlSeizesFood(
        rule,
        context,
      );

    case "professional_official_kill_mixture":
      return evaluateOfficialKillMixture(
        rule,
        context,
      );
    case "professional_spouse_palace_tension_stack":
      return evaluateSpousePalaceTensionStack(
        rule,
        context,
      );

    case "professional_spouse_star_guest_position":
      return evaluateSpouseStarGuestPosition(
        rule,
        context,
      );

    case "professional_output_anchor_in_host":
      return evaluateOutputAnchorInHost(
        rule,
        context,
      );

    case "professional_wealth_officer_double_beauty":
      return evaluateWealthOfficerDoubleBeauty(
        rule,
        context,
      );

    case "professional_kill_blade_authority":
      return evaluateKillBladeAuthority(
        rule,
        context,
      );

    case "professional_follow_pattern_candidate":
      return evaluateFollowPatternCandidate(
        rule,
        context,
      );

    default:
      return null;
  }
}

// 回测修正（2026-07）：补充高频格局，填补总批主线覆盖缺口。
// 财官双美——财官两旺有根、日主担得起，富贵双全路数。
function evaluateWealthOfficerDoubleBeauty(rule, context) {
  const wealth = context.groups.wealth;
  const officer = context.groups.officer;
  const peer = context.groups.peer;
  const resource = context.groups.resource;
  const thresholds = rule.thresholds ?? {};

  if (
    officer.total < finite(thresholds.officerMin) ||
    wealth.total < finite(thresholds.wealthMin)
  ) {
    return null;
  }

  // 财官须有根，否则虚花不作双美。
  if (!officer.hasRoot || !wealth.hasRoot) {
    return null;
  }

  const blockingEvidence = uniqueText([
    context.strengthState === "weak"
      ? "日主偏弱、担不起财官，双美之象不成立"
      : "",
  ]);

  const supportingEvidence = uniqueText([
    `财星加权约${wealth.total}`,
    `官杀加权约${officer.total}`,
    officer.hasRoot ? "官星有根" : "",
    wealth.hasRoot ? "财星有根" : "",
    context.strengthState === "strong" ? "日主有力、担得起财官" : "",
    peer.total >= 1 || resource.total >= 1 ? "身有帮扶、承载有底" : "",
  ]);

  const weakeningEvidence = uniqueText([
    context.groups.output.total >= 1.5
      ? "食伤偏重，或分薄财官纯度"
      : "",
    officer.total >= 1 &&
    context.tenGods?.["正官"]?.weightedCount >= 0.8 &&
    context.tenGods?.["七杀"]?.weightedCount >= 0.8
      ? "正官七杀并见，须防官杀混杂"
      : "",
  ]);

  const confirmed =
    (context.strengthState === "strong" ||
      context.strengthState === "balanced") &&
    officer.total >= finite(thresholds.confirmedOfficerMin) &&
    wealth.total >= finite(thresholds.confirmedWealthMin);

  return {
    status: confirmed ? "confirmed" : "conditional",
    confidence: confirmed ? "high" : "medium",
    evidence: [...wealth.evidence, ...officer.evidence],
    supportingEvidence,
    weakeningEvidence,
    blockingEvidence,
  };
}

// 杀刃驾权——阳日主见刃有根、七杀有力，以刚制刚、掌权担纲的潜质。
const YANG_DAY_STEMS = ["甲", "丙", "戊", "庚", "壬"];

function evaluateKillBladeAuthority(rule, context) {
  const thresholds = rule.thresholds ?? {};
  const dayStem = normalizeText(
    context.structureSynopsis?.dayMaster?.stem,
  );

  if (!YANG_DAY_STEMS.includes(dayStem)) {
    return null;
  }

  const kill = context.tenGods?.["七杀"] ?? {};
  const rob = context.tenGods?.["劫财"] ?? {};
  const peer = context.groups.peer;

  const killCount = finite(kill.weightedCount);
  // 羊刃象：阳日主之劫财坐旺有根即为阳刃本体（癸/乙类劫财通根其帝旺地）。
  // 仅「比劫成势有根」不等于羊刃，须劫财自身通根，避免身强见杀即误判。
  const bladePresent =
    Boolean(rob.hasRoot) && finite(rob.weightedCount) >= 0.5;

  if (killCount < finite(thresholds.killMin) || !bladePresent) {
    return null;
  }

  if (!kill.hasRoot) {
    return null;
  }

  const blockingEvidence = uniqueText([
    context.groups.officer.total >= 2 &&
    context.tenGods?.["正官"]?.weightedCount >= 1
      ? "正官透出混杂、清纯度不足，杀刃格降格"
      : "",
  ]);

  const supportingEvidence = uniqueText([
    `${dayStem}日主为阳干、见刃`,
    `七杀加权约${round(killCount)}`,
    kill.hasRoot ? "七杀有根、攻身有力" : "",
    "劫财通根、阳刃本体有根",
    context.groups.resource.total >= 1 ? "印星在旁、可通关化杀" : "",
    context.groups.output.total >= 1 ? "食伤在旁、可制杀存刃" : "",
  ]);

  const weakeningEvidence = uniqueText([
    context.strengthState === "weak" && killCount >= 1.6
      ? "身弱杀重、驾驭吃力，宜印比扶助"
      : "",
    context.groups.resource.total < 0.5 &&
    context.groups.output.total < 0.5
      ? "杀刃两刚无制化，锋芒易反噬"
      : "",
  ]);

  const confirmed =
    killCount >= finite(thresholds.confirmedKillMin) &&
    kill.hasRoot &&
    bladePresent &&
    (context.groups.resource.total >= 0.8 ||
      context.groups.output.total >= 0.8);

  return {
    status: confirmed ? "confirmed" : "conditional",
    confidence: confirmed ? "high" : "medium",
    evidence: uniqueText([...(kill.statusText ? [kill.statusText] : []), ...peer.evidence]),
    supportingEvidence,
    weakeningEvidence,
    blockingEvidence,
  };
}

// 从格候选——日主极弱无根、印比不接，全局倒向一方之势（从财/从杀/从儿）。
function evaluateFollowPatternCandidate(rule, context) {
  const thresholds = rule.thresholds ?? {};

  if (context.strengthState !== "weak") {
    return null;
  }

  const peer = context.groups.peer;
  const resource = context.groups.resource;
  const selfSupport = round(finite(peer.total) + finite(resource.total));

  if (selfSupport > finite(thresholds.selfSupportMax)) {
    return null;
  }

  // 印比若仍有根接应，则非真从（有根不从）。
  if (peer.hasRoot || resource.hasRoot) {
    return null;
  }

  const candidates = [
    { key: "wealth", label: "从财", group: context.groups.wealth },
    { key: "officer", label: "从杀（官）", group: context.groups.officer },
    { key: "output", label: "从儿（食伤）", group: context.groups.output },
  ]
    .map((item) => ({ ...item, total: finite(item.group.total) }))
    .sort((left, right) => right.total - left.total);

  const dominant = candidates[0];

  if (!dominant || dominant.total < finite(thresholds.dominantMin)) {
    return null;
  }

  const supportingEvidence = uniqueText([
    "日主极弱、印比不接（无根不生扶）",
    `印比合计仅约${selfSupport}`,
    `${dominant.label}一方独旺，加权约${round(dominant.total)}`,
    dominant.group.hasRoot ? "旺势有根、成党" : "",
  ]);

  const weakeningEvidence = uniqueText([
    candidates[1] && candidates[1].total >= dominant.total * 0.7
      ? "另有一党分势，旺势不纯、从象存疑"
      : "",
    "真从假从须逐项核实：印比是否确无接应、旺势是否纯粹",
  ]);

  return {
    status: "conditional",
    confidence: "low",
    evidence: uniqueText([...dominant.group.evidence]),
    supportingEvidence,
    weakeningEvidence,
    blockingEvidence: [],
  };
}


function evaluateResourcePeerDominance(
  rule,
  context,
) {
  const resource =
    context.groups.resource;

  const peer =
    context.groups.peer;

  const output =
    context.groups.output;

  const officer =
    context.groups.officer;

  const thresholds =
    rule.thresholds ?? {};

  if (
    context.strengthState !==
      "strong" ||
    resource.total <
      finite(
        thresholds.resourceMin,
      ) ||
    peer.total <
      finite(
        thresholds.peerMin,
      )
  ) {
    return null;
  }

  const supportingEvidence =
    uniqueText([
      `日主状态为${context.strengthState}`,
      `印星加权约${resource.total}`,
      `比劫加权约${peer.total}`,
      resource.isVisible
        ? "印星有透出"
        : "",

      peer.hasRoot
        ? "比劫有根"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      output.total >= 1.2
        ? `食伤加权约${output.total}，已有较明显泄化`
        : "",

      officer.total >= 1
        ? `官杀加权约${officer.total}，存在约束比劫的力量`
        : "",
    ]);

  const confirmed =
    resource.total >=
      finite(
        thresholds.confirmedResourceMin,
      ) &&
    peer.total >=
      finite(
        thresholds.confirmedPeerMin,
      );

  return {
    status:
      confirmed
        ? "confirmed"
        : "conditional",

    confidence:
      confirmed
        ? "high"
        : "medium",

    evidence:
      [
        ...resource.evidence,
        ...peer.evidence,
      ],

    supportingEvidence,
    weakeningEvidence,
    blockingEvidence: [],
  };
}

function evaluateResourceOutputImbalance(
  rule,
  context,
) {
  const resource =
    context.groups.resource;

  const output =
    context.groups.output;

  const thresholds =
    rule.thresholds ?? {};

  if (
    resource.total <
      finite(
        thresholds.resourceMin,
      ) ||
    output.total >
      finite(
        thresholds.outputMax,
      )
  ) {
    return null;
  }

  const supportingEvidence =
    uniqueText([
      `印星加权约${resource.total}`,
      `食伤加权约${output.total}`,
      resource.isVisible
        ? "印星有明显透出"
        : "",

      output.total <= 0.7
        ? "食伤整体偏弱"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      output.hostPositions.length
        ? "食伤在日时主位仍有出口"
        : "",

      output.hasRoot
        ? "食伤有根，并非完全无力"
        : "",
    ]);

  const confirmed =
    context.strengthState ===
      "strong" &&
    resource.total >=
      finite(
        thresholds.confirmedResourceMin,
      ) &&
    output.total <=
      finite(
        thresholds.confirmedOutputMax,
      );

  return {
    status:
      confirmed
        ? "confirmed"
        : "conditional",

    confidence:
      confirmed
        ? "high"
        : "medium",

    evidence:
      [
        ...resource.evidence,
        ...output.evidence,
      ],

    supportingEvidence,
    weakeningEvidence,
    blockingEvidence: [],
  };
}

function evaluatePeerWealthPressure(
  rule,
  context,
) {
  const peer =
    context.groups.peer;

  const wealth =
    context.groups.wealth;

  const officer =
    context.groups.officer;

  const thresholds =
    rule.thresholds ?? {};

  if (
    peer.total <
      finite(
        thresholds.peerMin,
      ) ||
    wealth.total <
      finite(
        thresholds.wealthMin,
      )
  ) {
    return null;
  }

  const blockingEvidence =
    uniqueText([
      wealth.strong &&
      wealth.total >
        peer.total * 1.2
        ? "财星自身强于比劫，本规则不应作为主要结构"
        : "",
    ]);

  const supportingEvidence =
    uniqueText([
      `比劫加权约${peer.total}`,
      `财星加权约${wealth.total}`,
      peer.strong
        ? "比劫力量集中"
        : "",

      wealth.placementScope ===
        "guest"
        ? "财星主要落宾位"
        : "",

      wealth.total <= 0.8
        ? "财星力量相对有限"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      officer.total >= 1
        ? "官杀有相对力量，可约束比劫"
        : "",

      wealth.strong
        ? "财星自身有力，承载能力较好"
        : "",

      wealth.hostPositions.length
        ? "财星在主位有直接承接"
        : "",
    ]);

  const confirmed =
    context.strengthState ===
      "strong" &&
    peer.total >=
      finite(
        thresholds.confirmedPeerMin,
      ) &&
    wealth.total <=
      finite(
        thresholds.weakWealthMax,
      );

  return {
    status:
      confirmed
        ? "confirmed"
        : "conditional",

    confidence:
      confirmed
        ? "high"
        : "medium",

    evidence:
      [
        ...peer.evidence,
        ...wealth.evidence,
      ],

    supportingEvidence,
    weakeningEvidence,
    blockingEvidence,
  };
}

function evaluateOutputWealthWorkChain(
  rule,
  context,
) {
  const output =
    context.groups.output;

  const wealth =
    context.groups.wealth;

  const thresholds =
    rule.thresholds ?? {};

  if (
    output.total <
      finite(
        thresholds.outputMin,
      ) ||
    wealth.total <
      finite(
        thresholds.wealthMin,
      )
  ) {
    return null;
  }

  const workPath =
    findBestWorkPath(
      context.workChains,
      {
        fromGroups: [
          "output",
        ],

        toGroups: [
          "wealth",
        ],

        semanticTypes: [
          "generate",
        ],
      },
    );

  const interruptions =
    resolvePathInterruptions(
      context.workChains,
      workPath,
    );

  const thresholdSatisfied =
    output.total >=
      finite(
        thresholds
          .confirmedOutputMin,
      ) &&
    wealth.total >=
      finite(
        thresholds
          .confirmedWealthMin,
      );

  const workStatus =
    resolveWorkStatus({
      workPath,
      interruptions,
      thresholdSatisfied,
    });

  const confirmed =
    workStatus ===
    "activated";

  const structurallySupported =
    workStatus ===
    "structurally_supported";

  const supportingEvidence =
    uniqueText([
      `食伤加权约${output.total}`,
      `财星加权约${wealth.total}`,

      output.hostPositions.length
        ? "食伤在主位有成果出口"
        : "",

      wealth.hasRoot
        ? "财星有根"
        : "",

      workPath
        ? `做功链：${workPath.evidenceText}`
        : "",

      structurallySupported
        ? "生成方向、力量和路径完整度达到原局结构支持标准"
        : "",

      confirmed
        ? "workChains识别为原局显式激活连接"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      !workPath
        ? "现有workChains未识别食伤到财星的方向连接，不能仅凭二者同时存在认定食伤生财做功"
        : "",

      workStatus === "connected"
        ? "已有生成方向，但路径力量、藏干或中断条件尚不足以支持结构成立"
        : "",

      structurallySupported
        ? "结构链较完整，但尚无显式激活证据，因此不能等同于已经充分做功"
        : "",

      workPath?.hiddenNodeCount > 0
        ? "路径包含藏干节点，置信度需要降低"
        : "",

      interruptions.length
        ? "路径节点受到刑冲害破类中断信号牵动"
        : "",

      output.isRelationAffected
        ? "食伤受到刑冲害破类关系牵动"
        : "",

      wealth.isRelationAffected
        ? "财星受到刑冲害破类关系牵动"
        : "",

      output.total <= 0.7
        ? "食伤出口偏弱，需要后天训练"
        : "",
    ]);

  return {
    title:
      workStatus ===
        "presence_only"
        ? "食伤财星并见，做功链待确认"
        : confirmed
          ? "食伤生财做功链"
          : structurallySupported
            ? "食伤生财结构链较完整"
            : "食伤生财结构链候选",

    role:
      confirmed
        ? "core"
        : structurallySupported
          ? "support"
          : "conditional",

    status:
      confirmed
        ? "confirmed"
        : structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      resolveWorkConfidence(
        workStatus,
        workPath,
      ),

    workStatus,

    workPath:
      serializeWorkPath(
        workPath,
      ),

    evidence: [
      ...output.evidence,
      ...wealth.evidence,
    ],

    supportingEvidence,
    weakeningEvidence,
    blockingEvidence: [],
  };
}

function evaluateHurtOfficerWithResource(
  rule,
  context,
) {
  const hurt =
    getSpecificTenGodState(
      context,
      "伤官",
    );

  const properResource =
    getSpecificTenGodState(
      context,
      "正印",
    );

  const wealth =
    context.groups.wealth;

  const thresholds =
    rule.thresholds ?? {};

  const hurtCount =
    finite(
      hurt.weightedCount,
    );

  const resourceCount =
    finite(
      properResource
        .weightedCount,
    );

  if (
    hurtCount <
      finite(
        thresholds.hurtMin,
      ) ||
    resourceCount <
      finite(
        thresholds.resourceMin,
      )
  ) {
    return null;
  }

  const route =
    resolveSpecificWorkRoute(
      context,
      {
        fromTenGods: [
          "正印",
        ],

        toTenGods: [
          "伤官",
        ],

        semanticTypes: [
          "control",
        ],

        thresholdSatisfied:
          hurtCount >=
            finite(
              thresholds
                .supportedHurtMin,
            ) &&
          resourceCount >=
            finite(
              thresholds
                .supportedResourceMin,
            ) &&
          hurt.hasRoot &&
          properResource.hasRoot,
      },
    );

  const wealthPressure =
    resolveSpecificWorkRoute(
      context,
      {
        fromGroups: [
          "wealth",
        ],

        toTenGods: [
          "正印",
        ],

        semanticTypes: [
          "control",
        ],

        thresholdSatisfied:
          wealth.total >=
            finite(
              thresholds
                .wealthBreakMin,
            ) &&
          resourceCount >=
            finite(
              thresholds
                .resourceMin,
            ),
      },
    );

  const supportingEvidence =
    uniqueText([
      `伤官加权约${hurtCount}`,
      `正印加权约${resourceCount}`,

      hurt.hasRoot
        ? "伤官有根"
        : "",

      properResource.hasRoot
        ? "正印有根"
        : "",

      route.workPath
        ? `配印路径：${route.workPath.evidenceText}`
        : "",

      route.structurallySupported
        ? "正印制伤官的力量和路径达到原局结构支持标准"
        : "",

      route.confirmed
        ? "正印制伤官具有显式激活证据"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      !route.workPath
        ? "伤官与正印虽同时存在，但未识别正印制伤官的方向路径"
        : "",

      route.workStatus ===
        "connected"
        ? "已有配印方向，但力量、根气或路径完整度不足"
        : "",

      wealthPressure.supported
        ? "财星对正印形成有效制约，伤官配印的承接能力受到破坏"
        : "",

      properResource.isRelationAffected
        ? "正印承接位置受到其他关系牵动"
        : "",
    ]);

  return {
    title:
      route.workStatus ===
        "presence_only"
        ? "伤官正印并见，配印链待确认"
        : route.confirmed
          ? "伤官配印做功链"
          : route.structurallySupported
            ? "伤官配印结构较完整"
            : "伤官配印结构链候选",

    role:
      route.confirmed ||
      route.structurallySupported
        ? "core"
        : "conditional",

    status:
      route.confirmed
        ? "confirmed"
        : route.structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      resolveWorkConfidence(
        route.workStatus,
        route.workPath,
      ),

    workStatus:
      route.workStatus,

    routeMode:
      "resource_controls_hurt_officer",

    workPath:
      serializeWorkPath(
        route.workPath,
      ),

    evidence:
      uniqueText([
        hurt.statusText,
        properResource.statusText,
      ]),

    supportingEvidence,
    weakeningEvidence,
    blockingEvidence: [],
  };
}

function evaluateHurtOfficerMeetsOfficial(
  rule,
  context,
) {
  const hurt =
    getSpecificTenGodState(
      context,
      "伤官",
    );

  const officer =
    getSpecificTenGodState(
      context,
      "正官",
    );

  const properResource =
    getSpecificTenGodState(
      context,
      "正印",
    );

  const wealth =
    context.groups.wealth;

  const thresholds =
    rule.thresholds ?? {};

  const hurtCount =
    finite(
      hurt.weightedCount,
    );

  const officerCount =
    finite(
      officer.weightedCount,
    );

  if (
    hurtCount <
      finite(
        thresholds.hurtMin,
      ) ||
    officerCount <
      finite(
        thresholds.officerMin,
      )
  ) {
    return null;
  }

  const conflict =
    resolveSpecificWorkRoute(
      context,
      {
        fromTenGods: [
          "伤官",
        ],

        toTenGods: [
          "正官",
        ],

        semanticTypes: [
          "control",
        ],

        thresholdSatisfied:
          hurtCount >=
            finite(
              thresholds
                .supportedHurtMin,
            ) &&
          officerCount >=
            finite(
              thresholds
                .supportedOfficerMin,
            ),
      },
    );

  const resourceResolution =
    resolveSpecificWorkRoute(
      context,
      {
        fromTenGods: [
          "正印",
        ],

        toTenGods: [
          "伤官",
        ],

        semanticTypes: [
          "control",
        ],

        thresholdSatisfied:
          finite(
            properResource
              .weightedCount,
          ) >=
            finite(
              thresholds
                .resourceResolveMin,
            ) &&
          hurtCount >=
            finite(
              thresholds.hurtMin,
            ) &&
          properResource.hasRoot &&
          hurt.hasRoot,
      },
    );

  const wealthMediation =
    resolveSpecificWorkRoute(
      context,
      {
        fromTenGods: [
          "伤官",
        ],

        toTenGods: [
          "正官",
        ],

        semanticTypes: [
          "generate",
        ],

        thresholdSatisfied:
          hurtCount >=
            finite(
              thresholds.hurtMin,
            ) &&
          wealth.total >=
            finite(
              thresholds
                .wealthMediateMin,
            ) &&
          officerCount >=
            finite(
              thresholds.officerMin,
            ),
      },
    );

  let effectiveWorkStatus =
    conflict.workStatus;

  /*
   * 伤官生财转官形成有效缓解时，
   * 冲突仍存在，但不能继续维持最高成立等级。
   *
   * 正印制伤官不在这里直接压制；
   * 是否完全压制交给统一裁决层，
   * 且必须由正式“伤官配印”规则达到支持级。
   */
  if (
    wealthMediation.supported
  ) {
    effectiveWorkStatus =
      downgradeMixedWorkStatus(
        effectiveWorkStatus,
      );
  }

  const confirmed =
    effectiveWorkStatus ===
    "activated";

  const structurallySupported =
    effectiveWorkStatus ===
    "structurally_supported";

  const supportingEvidence =
    uniqueText([
      `伤官加权约${hurtCount}`,
      `正官加权约${officerCount}`,

      conflict.workPath
        ? `伤官见官路径：${conflict.workPath.evidenceText}`
        : "",

      structurallySupported
        ? "伤官制正官的力量和路径达到原局结构支持标准"
        : "",

      confirmed
        ? "伤官见官冲突具有显式激活证据"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      !conflict.workPath
        ? "伤官与正官虽同时存在，但未识别伤官制正官的真实路径"
        : "",

      effectiveWorkStatus ===
        "connected"
        ? "已有伤官见官方向，但路径、力量或缓解条件使其不足以维持完整冲突结构"
        : "",

      resourceResolution.workPath
        ? "原局存在正印制伤官的缓解候选，是否成立由伤官配印专项规则裁决"
        : "",

      wealthMediation.workPath
        ? "原局存在伤官生财转官的缓解路线"
        : "",

      wealthMediation.supported
        ? "伤官生财转官达到结构支持级，直接冲突已经降级"
        : "",

      officer.isRelationAffected
        ? "正官另受其他关系牵动"
        : "",
    ]);

  return {
    title:
      effectiveWorkStatus ===
        "presence_only"
        ? "伤官正官并见，冲突链待确认"
        : confirmed
          ? "伤官见官冲突链"
          : structurallySupported
            ? "伤官见官结构张力明显"
            : wealthMediation.supported
              ? "伤官见官受生财转官缓解"
              : "伤官见官结构候选",

    role:
      "tension",

    status:
      confirmed
        ? "confirmed"
        : structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      resolveWorkConfidence(
        effectiveWorkStatus,
        conflict.workPath,
      ),

    workStatus:
      effectiveWorkStatus,

    resolutionMode:
      resourceResolution.supported
        ? "resource_resolution_candidate"
        : wealthMediation.supported
          ? "wealth_mediation"
          : "unresolved",

    workPath:
      serializeWorkPath(
        conflict.workPath,
      ),

    evidence:
      uniqueText([
        hurt.statusText,
        officer.statusText,
      ]),

    supportingEvidence,
    weakeningEvidence,

    /*
     * 不再提前压制。
     * 完整压制统一交给
     * professionalControlArbitration。
     */
    blockingEvidence: [],
  };
}

function evaluateWealthBreaksResource(
  rule,
  context,
) {
  const wealth =
    context.groups.wealth;

  const resource =
    context.groups.resource;

  const thresholds =
    rule.thresholds ?? {};

  if (
    wealth.total <
      finite(
        thresholds.wealthMin,
      ) ||
    resource.total <
      finite(
        thresholds.resourceMin,
      )
  ) {
    return null;
  }

  const route =
    resolveSpecificWorkRoute(
      context,
      {
        fromGroups: [
          "wealth",
        ],

        toGroups: [
          "resource",
        ],

        semanticTypes: [
          "control",
        ],

        thresholdSatisfied:
          wealth.total >=
            finite(
              thresholds
                .supportedWealthMin,
            ) &&
          resource.total >=
            finite(
              thresholds
                .supportedResourceMin,
            ),
      },
    );

const semantic = { ...( rule.semantic ?? {} ), formation: route.confirmed ? "财星通过已激活的制克路径作用于印星，现实收益与资源追求会对学习、资格、保护和稳定承接形成直接牵制。" : route.structurallySupported ? "财星与印星之间存在方向明确、力量达到原局结构支持标准的制克路径，财印冲突具有较强结构基础。" : route.workPath ? "财星与印星之间已识别制克方向，但路径力量、显隐位置或承接条件尚不足，暂只能视为财印牵动候选。" : "财星与印星同时有落点，但暂未识别到足以成立财坏印的真实制克路径，只能说明现实收益与长期学习、资格和稳定体系之间可能存在取舍。", };

  return {
    title:
      route.workStatus ===
        "presence_only"
        ? "财印并见，坏印链待确认"
        : route.confirmed
          ? "财坏印冲突链"
          : route.structurallySupported
            ? "财坏印结构张力明显"
            : "财坏印结构候选",

    role:
      "tension",

    status:
      route.confirmed
        ? "confirmed"
        : route.structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      resolveWorkConfidence(
        route.workStatus,
        route.workPath,
      ),
    importance: route.confirmed || route.structurallySupported ? "high" : "medium", 
    semantic,
    workStatus:
      route.workStatus,

    workPath:
      serializeWorkPath(
        route.workPath,
      ),

    evidence:
      uniqueText([
        ...wealth.evidence,
        ...resource.evidence,
      ]),

    supportingEvidence:
      uniqueText([
        `财星加权约${wealth.total}`,
        `印星加权约${resource.total}`,

        route.workPath
          ? `财坏印路径：${route.workPath.evidenceText}`
          : "",

        route.structurallySupported
          ? "财星制印的力量和路径达到原局结构支持标准"
          : "",

        route.confirmed
          ? "财坏印具有显式激活证据"
          : "",
      ]),

    weakeningEvidence:
      uniqueText([
        !route.workPath
          ? "财星与印星虽同时存在，但未识别财星克印的真实路径"
          : "",

        route.workStatus ===
          "connected"
          ? "已有财印制克方向，但力量或路径完整度不足"
          : "",

        resource.hasRoot
          ? "印星自身有根，仍保留一定承接能力"
          : "",
      ]),

    blockingEvidence: [],
  };
}

function evaluateOwlSeizesFood(
  rule,
  context,
) {
  const owl =
    getSpecificTenGodState(
      context,
      "偏印",
    );

  const food =
    getSpecificTenGodState(
      context,
      "食神",
    );

  const thresholds =
    rule.thresholds ?? {};

  const owlCount =
    finite(
      owl.weightedCount,
    );

  const foodCount =
    finite(
      food.weightedCount,
    );

  if (
    owlCount <
      finite(
        thresholds.owlMin,
      ) ||
    foodCount <
      finite(
        thresholds.foodMin,
      )
  ) {
    return null;
  }

  const powerRatio =
    owlCount /
    Math.max(
      foodCount,
      0.1,
    );

  const route =
    resolveSpecificWorkRoute(
      context,
      {
        fromTenGods: [
          "偏印",
        ],

        toTenGods: [
          "食神",
        ],

        semanticTypes: [
          "control",
        ],

        thresholdSatisfied:
          owlCount >=
            finite(
              thresholds
                .supportedOwlMin,
            ) &&
          foodCount >=
            finite(
              thresholds
                .supportedFoodMin,
            ) &&
          powerRatio >=
            finite(
              thresholds
                .minimumPowerRatio,
            ),
      },
    );

  return {
    title:
      route.workStatus ===
        "presence_only"
        ? "偏印食神并见，夺食链待确认"
        : route.confirmed
          ? "枭神夺食冲突链"
          : route.structurallySupported
            ? "枭神夺食结构张力明显"
            : "枭神夺食结构候选",

    role:
      "tension",

    status:
      route.confirmed
        ? "confirmed"
        : route.structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      resolveWorkConfidence(
        route.workStatus,
        route.workPath,
      ),

    workStatus:
      route.workStatus,

    workPath:
      serializeWorkPath(
        route.workPath,
      ),

    evidence:
      uniqueText([
        owl.statusText,
        food.statusText,
      ]),

    supportingEvidence:
      uniqueText([
        `偏印加权约${owlCount}`,
        `食神加权约${foodCount}`,

        route.workPath
          ? `枭夺食路径：${route.workPath.evidenceText}`
          : "",

        route.structurallySupported
          ? "偏印制食神的力量和路径达到原局结构支持标准"
          : "",

        route.confirmed
          ? "枭神夺食具有显式激活证据"
          : "",
      ]),

    weakeningEvidence:
      uniqueText([
        !route.workPath
          ? "偏印与食神虽同时存在，但未识别偏印制食神的真实路径"
          : "",

        route.workStatus ===
          "connected"
          ? "已有枭夺食方向，但力量比例或路径完整度不足"
          : "",

        powerRatio <
          finite(
            thresholds
              .minimumPowerRatio,
          )
          ? "食神力量明显高于偏印，偏印不足以形成有效夺食"
          : "",

        food.hasRoot
          ? "食神自身有根，仍保留一定输出能力"
          : "",
      ]),

    blockingEvidence: [],
  };
}

function evaluateOfficialKillMixture(
  rule,
  context,
) {
  const officer =
    getSpecificTenGodState(
      context,
      "正官",
    );

  const kill =
    getSpecificTenGodState(
      context,
      "七杀",
    );

  const thresholds =
    rule.thresholds ?? {};

  const officerCount =
    finite(
      officer.weightedCount,
    );

  const killCount =
    finite(
      kill.weightedCount,
    );

  if (
    officerCount <
      finite(
        thresholds.officerMin,
      ) ||
    killCount <
      finite(
        thresholds.killMin,
      )
  ) {
    return null;
  }

  const ratio =
    officerCount /
    Math.max(
      killCount,
      0.1,
    );

  const dominanceRatio =
    finite(
      thresholds
        .dominanceRatio,
    );

  const purityLevel =
    ratio >=
      dominanceRatio
      ? "officer_dominant"
      : ratio <=
          1 /
          dominanceRatio
        ? "kill_dominant"
        : "mixed";

  const confirmed =
    officer.isVisible &&
    kill.isVisible &&
    officerCount >=
      finite(
        thresholds
          .supportedOfficerMin,
      ) &&
    killCount >=
      finite(
        thresholds
          .supportedKillMin,
      );

  const structurallySupported =
    !confirmed &&
    officerCount >=
      finite(
        thresholds
          .supportedOfficerMin,
      ) &&
    killCount >=
      finite(
        thresholds
          .supportedKillMin,
      );

  return {
    title:
      purityLevel ===
        "officer_dominant"
        ? "官杀并见，正官为主"
        : purityLevel ===
            "kill_dominant"
          ? "官杀并见，七杀为主"
          : confirmed
            ? "官杀混杂明显"
            : structurallySupported
              ? "官杀并见，主次待分"
              : "官杀同现，混杂程度待确认",

    role:
      "tension",

    status:
      confirmed
        ? "confirmed"
        : structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      confirmed
        ? "high"
        : structurallySupported
          ? "medium"
          : "low",

    workStatus:
      "not_applicable",

    purityLevel,

    evidence:
      uniqueText([
        officer.statusText,
        kill.statusText,
      ]),

    supportingEvidence:
      uniqueText([
        `正官加权约${officerCount}`,
        `七杀加权约${killCount}`,

        officer.isVisible
          ? "正官有透出"
          : "",

        kill.isVisible
          ? "七杀有透出"
          : "",

        purityLevel ===
          "officer_dominant"
          ? "正官力量明显高于七杀"
          : "",

        purityLevel ===
          "kill_dominant"
          ? "七杀力量明显高于正官"
          : "",

        purityLevel ===
          "mixed"
          ? "正官与七杀力量接近，主次不够清楚"
          : "",
      ]),

    weakeningEvidence:
      uniqueText([
        officer.isHiddenOnly
          ? "正官藏而不透，实际混杂程度需要降低"
          : "",

        kill.isHiddenOnly
          ? "七杀藏而不透，实际混杂程度需要降低"
          : "",

        officer.isRelationAffected
          ? "正官另受关系牵动"
          : "",

        kill.isRelationAffected
          ? "七杀另受关系牵动"
          : "",
      ]),

    blockingEvidence: [],
  };
}

function evaluateFoodControlsKill(
  rule,
  context,
) {
  const food =
    getSpecificTenGodState(
      context,
      "食神",
    );

  const kill =
    getSpecificTenGodState(
      context,
      "七杀",
    );

  const properOfficer =
    getSpecificTenGodState(
      context,
      "正官",
    );

  const resource =
    context.groups.resource;

  const peer =
    context.groups.peer;

  const wealth =
    context.groups.wealth;

  const thresholds =
    rule.thresholds ?? {};

  const foodCount =
    finite(
      food.weightedCount,
    );

  const killCount =
    finite(
      kill.weightedCount,
    );

  if (
    foodCount <
      finite(
        thresholds.foodMin,
      ) ||
    killCount <
      finite(
        thresholds.killMin,
      )
  ) {
    return null;
  }

  const controlPath =
    findBestWorkPath(
      context.workChains,
      {
        fromTenGods: [
          "食神",
        ],

        toTenGods: [
          "七杀",
        ],

        semanticTypes: [
          "control",
        ],
      },
    );

  const controlInterruptions =
    resolvePathInterruptions(
      context.workChains,
      controlPath,
    );

  const ratio =
    foodCount > 0
      ? killCount /
        foodCount
      : Number.POSITIVE_INFINITY;

  const killHeavy =
    ratio >=
    finite(
      thresholds
        .killHeavyRatio,
    );

  const foodHeavy =
    ratio <=
    finite(
      thresholds
        .foodHeavyRatio,
    );

  const hasBalanceSupport =
    (
      !killHeavy &&
      !foodHeavy
    ) ||
    (
      killHeavy &&
      peer.total >=
        finite(
          thresholds
            .peerSupportMin,
        )
    ) ||
    (
      foodHeavy &&
      wealth.total >=
        finite(
          thresholds
            .wealthSupportMin,
        )
    );

  const controlThresholdSatisfied =
    foodCount >=
      finite(
        thresholds
          .supportedFoodMin,
      ) &&
    killCount >=
      finite(
        thresholds
          .supportedKillMin,
      ) &&
    hasBalanceSupport;

  const originalControlStatus =
    resolveWorkStatus({
      workPath:
        controlPath,

      interruptions:
        controlInterruptions,

      thresholdSatisfied:
        controlThresholdSatisfied,
    });

  const transformPath =
    findBestWorkPath(
      context.workChains,
      {
        fromTenGods: [
          "七杀",
        ],

        toGroups: [
          "resource",
        ],

        semanticTypes: [
          "generate",
        ],
      },
    );

  const transformInterruptions =
    resolvePathInterruptions(
      context.workChains,
      transformPath,
    );

  const transformStatus =
    resolveWorkStatus({
      workPath:
        transformPath,

      interruptions:
        transformInterruptions,

      thresholdSatisfied:
        killCount >=
          finite(
            thresholds
              .supportedKillMin,
          ) &&
        resource.total >=
          finite(
            thresholds
              .transformResourceMin,
          ) &&
        kill.hasRoot &&
        resource.hasRoot,
    });
  const owlPressure =
    resolveSpecificWorkRoute(
      context,
      {
        fromTenGods: [
          "偏印",
        ],

        toTenGods: [
          "食神",
        ],

        semanticTypes: [
          "control",
        ],

        thresholdSatisfied:
          finite(
            getSpecificTenGodState(
              context,
              "偏印",
            ).weightedCount,
          ) >= 0.8 &&
          foodCount >= 0.5,
      },
    );
  const routeDecision =
    resolveSevenKillRouteDecision({
      controlPath,
      controlStatus:
        originalControlStatus,

      transformPath,
      transformStatus,
    });

  const blockingEvidence = [];

  let workStatus =
    originalControlStatus;

  if (
    routeDecision.mode ===
      "mixed" &&
    routeDecision.dominant ===
      "transform"
  ) {
    blockingEvidence.push(
      "七杀主要通过印星承接转化，印化路线强于食神制杀，不宜再将食神制杀列为主要结构",
    );
  }

  if (
    routeDecision.mode ===
      "mixed" &&
    routeDecision.dominant ===
      "balanced"
  ) {
    workStatus =
      downgradeMixedWorkStatus(
        workStatus,
      );
  }

  const confirmed =
    workStatus ===
    "activated";

  const structurallySupported =
    workStatus ===
    "structurally_supported";

  const supportingEvidence =
    uniqueText([
      `食神加权约${foodCount}`,
      `七杀加权约${killCount}`,

      food.hasRoot
        ? "食神有根"
        : "",

      kill.hasRoot
        ? "七杀有根"
        : "",

      controlPath
        ? `制杀路径：${controlPath.evidenceText}`
        : "",

      killHeavy &&
      peer.total >=
        finite(
          thresholds
            .peerSupportMin,
        )
        ? "杀重食轻，但比劫能够扶助食神"
        : "",

      foodHeavy &&
      wealth.total >=
        finite(
          thresholds
            .wealthSupportMin,
        )
        ? "食重杀轻，财星可对七杀形成一定补充"
        : "",

      structurallySupported
        ? "食神、七杀的力量和平衡条件达到原局结构支持标准"
        : "",

      confirmed
        ? "制杀路径具有显式激活证据"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      !controlPath
        ? "食神与七杀虽同时存在，但现有workChains未识别食神制七杀的方向路径"
        : "",
      owlPressure.supported
        ? "偏印对食神形成有效制约，食神制杀能力需要降级"
        : "",
      workStatus ===
        "connected"
        ? "已有制杀方向，但路径完整度、力量平衡或辅助条件尚不足"
        : "",

      structurallySupported
        ? "原局制杀结构较完整，但尚不能等同于现实中已经充分做功"
        : "",

      killHeavy &&
      peer.total <
        finite(
          thresholds
            .peerSupportMin,
        )
        ? "杀重食轻，且缺少足够比劫扶食，承压可能超过处理能力"
        : "",

      foodHeavy &&
      wealth.total <
        finite(
          thresholds
            .wealthSupportMin,
        )
        ? "食重杀轻，七杀被制过度而缺少财星补充，结构着力点不足"
        : "",

      finite(
        properOfficer
          .weightedCount,
      ) >= 0.4
        ? "正官同时出现，食神制杀的结构纯度下降，需另看官杀混杂"
        : "",

      Array.isArray(
        food.combinedBy,
      ) &&
      food.combinedBy.length
        ? "食神另受合绊，制杀效率需要降低"
        : "",

      food.isRelationAffected
        ? "食神落点受到其他刑冲害破关系牵动"
        : "",

      routeDecision.mode ===
        "mixed"
        ? "七杀同时存在食神制与印星化两条路线，需要区分主要功用"
        : "",
    ]);

  return {
    title:
      workStatus ===
        "presence_only"
        ? "食神七杀并见，制杀链待确认"
        : confirmed
          ? "食神制杀做功链"
          : structurallySupported
            ? "食神制杀结构较完整"
            : routeDecision.mode ===
                  "mixed"
              ? "食神制杀与印化并见，路线待分主次"
              : "食神制杀结构链候选",

    role:
      confirmed ||
      structurallySupported
        ? "core"
        : "conditional",

    status:
      confirmed
        ? "confirmed"
        : structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      resolveWorkConfidence(
        workStatus,
        controlPath,
      ),

    workStatus,

    routeMode:
      routeDecision.dominant,

    workPath:
      serializeWorkPath(
        controlPath,
      ),

    evidence:
      uniqueText([
        food.statusText,
        kill.statusText,
      ]),

    supportingEvidence,
    weakeningEvidence,
    blockingEvidence,
  };
}

function evaluateKillResourceTransform(
  rule,
  context,
) {
  const kill =
    getSpecificTenGodState(
      context,
      "七杀",
    );

  const food =
    getSpecificTenGodState(
      context,
      "食神",
    );

  const properOfficer =
    getSpecificTenGodState(
      context,
      "正官",
    );

  const resource =
    context.groups.resource;

  const thresholds =
    rule.thresholds ?? {};

  const killCount =
    finite(
      kill.weightedCount,
    );

  if (
    killCount <
      finite(
        thresholds.killMin,
      ) ||
    resource.total <
      finite(
        thresholds.resourceMin,
      )
  ) {
    return null;
  }

  const transformPath =
    findBestWorkPath(
      context.workChains,
      {
        fromTenGods: [
          "七杀",
        ],

        toGroups: [
          "resource",
        ],

        semanticTypes: [
          "generate",
        ],
      },
    );

  const transformInterruptions =
    resolvePathInterruptions(
      context.workChains,
      transformPath,
    );

  const transformThresholdSatisfied =
    killCount >=
      finite(
        thresholds
          .supportedKillMin,
      ) &&
    resource.total >=
      finite(
        thresholds
          .supportedResourceMin,
      ) &&
    kill.hasRoot &&
    resource.hasRoot;

  const originalTransformStatus =
    resolveWorkStatus({
      workPath:
        transformPath,

      interruptions:
        transformInterruptions,

      thresholdSatisfied:
        transformThresholdSatisfied,
    });

  const controlPath =
    findBestWorkPath(
      context.workChains,
      {
        fromTenGods: [
          "食神",
        ],

        toTenGods: [
          "七杀",
        ],

        semanticTypes: [
          "control",
        ],
      },
    );

  const controlInterruptions =
    resolvePathInterruptions(
      context.workChains,
      controlPath,
    );

  const controlStatus =
    resolveWorkStatus({
      workPath:
        controlPath,

      interruptions:
        controlInterruptions,

      thresholdSatisfied:
        finite(
          food.weightedCount,
        ) >=
          finite(
            thresholds
              .controlFoodMin,
          ) &&
        killCount >=
          finite(
            thresholds
              .supportedKillMin,
          ),
    });

  const routeDecision =
    resolveSevenKillRouteDecision({
      controlPath,
      controlStatus,

      transformPath,
      transformStatus:
        originalTransformStatus,
    });

  const blockingEvidence = [];

  let workStatus =
    originalTransformStatus;

  if (
    routeDecision.mode ===
      "mixed" &&
    routeDecision.dominant ===
      "control"
  ) {
    blockingEvidence.push(
      "七杀主要受到食神制约，制杀路线强于印化路线，不宜再将杀印相生列为主要结构",
    );
  }

  if (
    routeDecision.mode ===
      "mixed" &&
    routeDecision.dominant ===
      "balanced"
  ) {
    workStatus =
      downgradeMixedWorkStatus(
        workStatus,
      );
  }

  const confirmed =
    workStatus ===
    "activated";

  const structurallySupported =
    workStatus ===
    "structurally_supported";

  const supportingEvidence =
    uniqueText([
      `七杀加权约${killCount}`,
      `印星加权约${resource.total}`,

      kill.hasRoot
        ? "七杀有根"
        : "",

      resource.hasRoot
        ? "印星有根"
        : "",

      resource.hostPositions.length
        ? "印星在主位有承接"
        : "",

      transformPath
        ? `印化路径：${transformPath.evidenceText}`
        : "",

      structurallySupported
        ? "七杀、印星的根气、力量和路径完整度达到原局结构支持标准"
        : "",

      confirmed
        ? "印化路径具有显式激活证据"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      !transformPath
        ? "七杀与印星虽同时存在，但现有workChains未识别七杀生印的方向路径"
        : "",

      workStatus ===
        "connected"
        ? "已有杀印生成方向，但路径完整度、根气或力量条件尚不足"
        : "",

      structurallySupported
        ? "原局杀印结构较完整，但尚不能等同于现实中已经充分做功"
        : "",

      kill.isHiddenOnly
        ? "七杀藏而不透，外部责任和社会位置的显化程度有限"
        : "",

      resource.isRelationAffected
        ? "印星承接位置受到其他关系牵动"
        : "",

      finite(
        properOfficer
          .weightedCount,
      ) >= 0.4
        ? "正官同时出现，官杀并见会降低杀印结构纯度"
        : "",

      routeDecision.mode ===
        "mixed"
        ? "七杀同时存在食神制与印星化两条路线，需要区分主要功用"
        : "",
    ]);

  return {
    title:
      workStatus ===
        "presence_only"
        ? "七杀印星并见，印化链待确认"
        : confirmed
          ? "杀印相生做功链"
          : structurallySupported
            ? "杀印相生结构较完整"
            : routeDecision.mode ===
                  "mixed"
              ? "杀印相生与食神制杀并见，路线待分主次"
              : "杀印相生结构链候选",

    role:
      confirmed ||
      structurallySupported
        ? "core"
        : "conditional",

    status:
      confirmed
        ? "confirmed"
        : structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      resolveWorkConfidence(
        workStatus,
        transformPath,
      ),

    workStatus,

    routeMode:
      routeDecision.dominant,

    workPath:
      serializeWorkPath(
        transformPath,
      ),

    evidence:
      uniqueText([
        kill.statusText,
        ...resource.evidence,
      ]),

    supportingEvidence,
    weakeningEvidence,
    blockingEvidence,
  };
}

function evaluateOfficialResourceWorkChain(
  rule,
  context,
) {
  const properOfficer =
    getSpecificTenGodState(
      context,
      "正官",
    );

  const resource =
    context.groups.resource;

  const thresholds =
    rule.thresholds ?? {};

  const officerCount =
    finite(
      properOfficer.weightedCount,
    );

  // 泛化官印规则只处理正官。
  // 只有七杀时，交给杀印相生专项规则。
  if (
    officerCount <
      finite(
        thresholds.officerMin,
      ) ||
    resource.total <
      finite(
        thresholds.resourceMin,
      )
  ) {
    return null;
  }

  const workPath =
    findBestWorkPath(
      context.workChains,
      {
        fromTenGods: [
          "正官",
        ],

        toGroups: [
          "resource",
        ],

        semanticTypes: [
          "generate",
        ],
      },
    );

  const interruptions =
    resolvePathInterruptions(
      context.workChains,
      workPath,
    );

  const thresholdSatisfied =
    officerCount >=
      finite(
        thresholds
          .confirmedOfficerMin,
      ) &&
    resource.total >=
      finite(
        thresholds
          .confirmedResourceMin,
      ) &&
    properOfficer.hasRoot &&
    resource.hasRoot;

  const workStatus =
    resolveWorkStatus({
      workPath,
      interruptions,
      thresholdSatisfied,
    });

  const confirmed =
    workStatus ===
    "activated";

  const structurallySupported =
    workStatus ===
    "structurally_supported";

  const supportingEvidence =
    uniqueText([
      `正官加权约${officerCount}`,
      `印星加权约${resource.total}`,

      properOfficer.hasRoot
        ? "正官有根"
        : "",

      resource.hasRoot
        ? "印星有根"
        : "",

      resource.hostPositions.length
        ? "印星在主位有承接"
        : "",

      workPath
        ? `官印路径：${workPath.evidenceText}`
        : "",

      structurallySupported
        ? "正官生印的方向、根气和路径完整度达到原局结构支持标准"
        : "",

      confirmed
        ? "workChains识别为原局显式激活连接"
        : "",
    ]);

  const weakeningEvidence =
    uniqueText([
      !workPath
        ? "正官与印星虽同时存在，但现有workChains未识别正官生印的方向连接"
        : "",

      workStatus ===
        "connected"
        ? "已有官印生成方向，但路径力量、藏干或中断条件尚不足以支持结构成立"
        : "",

      structurallySupported
        ? "官印结构链较完整，但尚无显式激活证据，因此不能等同于已经充分做功"
        : "",

      workPath?.hiddenNodeCount > 0
        ? "路径包含藏干节点，置信度需要降低"
        : "",

      interruptions.length
        ? "路径节点受到刑冲害破类中断信号牵动"
        : "",

      properOfficer.isHiddenOnly
        ? "正官藏而不透，社会位置需要后天推动"
        : "",

      properOfficer.isRelationAffected
        ? "正官受到关系牵动"
        : "",

      resource.isRelationAffected
        ? "印星受到关系牵动"
        : "",
    ]);

  return {
    title:
      workStatus ===
        "presence_only"
        ? "正官印星并见，承接链待确认"
        : confirmed
          ? "官印承接做功链"
          : structurallySupported
            ? "官印承接结构链较完整"
            : "官印承接结构链候选",

    role:
      confirmed ||
      structurallySupported
        ? "support"
        : "conditional",

    status:
      confirmed
        ? "confirmed"
        : structurallySupported
          ? "structurally_supported"
          : "conditional",

    confidence:
      resolveWorkConfidence(
        workStatus,
        workPath,
      ),

    workStatus,

    workPath:
      serializeWorkPath(
        workPath,
      ),

    evidence:
      uniqueText([
        properOfficer.statusText,
        ...resource.evidence,
      ]),

    supportingEvidence,
    weakeningEvidence,
    blockingEvidence: [],
  };
}

function evaluateSpousePalaceTensionStack(
  rule,
  context,
) {
  const relations =
    context.relations.filter(
      (relation) =>
        relation.nature ===
          "tension" &&
        relation.affects
          ?.spousePalace,
    );

  if (
    relations.length <
    finite(
      rule.thresholds
        ?.minimumTensionCount,
    )
  ) {
    return null;
  }

  const conciseTitles =
    uniqueText(
      relations.map(
        shortRelationTitle,
      ),
    );

  return {
    title:
      conciseTitles.length
        ? `夫妻宫见${conciseTitles.join(
            "、",
          )}`
        : rule.title,

    priority:
      rule.priority +
      Math.min(
        relations.length - 1,
        3,
      ) * 3,

    status:
      "confirmed",

    confidence:
      relations.every(
        (relation) =>
          relation.confidence ===
          "high",
      )
        ? "high"
        : "medium",

    evidence:
      relations.map(
        (relation) =>
          relation.title,
      ),

    supportingEvidence:
      relations.map(
        (relation) =>
          `${relation.relationLabel}直接参与夫妻宫`,
      ),

    weakeningEvidence: [],
    blockingEvidence: [],
  };
}

function evaluateSpouseStarGuestPosition(
  rule,
  context,
) {
  const spouse =
    context.spouse;

  if (
    spouse.mappingStatus !==
      "resolved" ||
    spouse.placementScope !==
      "guest" ||
    spouse.weightedCount <= 0
  ) {
    return null;
  }

  const nearest =
    spouse.nearestPosition;

  return {
    status:
      "conditional",

    confidence:
      nearest
        ? "medium"
        : "low",

    evidence:
      uniqueText([
        `配偶星加权约${spouse.weightedCount}`,
        nearest
          ? `配偶星落在${nearest.pillarLabel}${nearest.positionLabel}`
          : "",

        "配偶星主要位于年月宾位",
      ]),

    supportingEvidence: [
      "配偶星结构位置与外部环境联系较多",
    ],

    weakeningEvidence:
      context.spousePalace
        .connectionRelationTitles
        ?.length
        ? [
            "夫妻宫另有合会关系，现实表现可能出现不同承接方式",
          ]
        : [],

    blockingEvidence: [],
  };
}

function evaluateOutputAnchorInHost(
  rule,
  context,
) {
  const output =
    context.groups.output;

  if (
    output.total <
      finite(
        rule.thresholds
          ?.outputMin,
      ) ||
    output.hostPositions.length ===
      0
  ) {
    return null;
  }

  const confirmed =
    output.total >= 0.7;

  return {
    status:
      confirmed
        ? "confirmed"
        : "conditional",

    confidence:
      confirmed
        ? "high"
        : "medium",

    evidence:
      uniqueText([
        ...output.evidence,

        ...output
          .hostPositions
          .map(
            (position) =>
              `食伤落在${position.pillarLabel}${position.positionLabel}`,
          ),
      ]),

    supportingEvidence: [
      "食伤在日时主位有实际出口",
    ],

    weakeningEvidence:
      output
        .isRelationAffected
        ? [
            "食伤落点受到关系牵动，出口稳定性需要复核",
          ]
        : [],

    blockingEvidence: [],
  };
}

function createPatternImage(
  rule,
  evaluation,
) {
  const supportingEvidence =
    uniqueText(
      evaluation
        .supportingEvidence,
    );

  const weakeningEvidence =
    uniqueText(
      evaluation
        .weakeningEvidence,
    );

  const blockingEvidence =
    uniqueText(
      evaluation
        .blockingEvidence,
    );

  const priority =
    finite(
      evaluation.priority ??
      rule.priority,
    ) +
    supportingEvidence.length *
      2 -
    weakeningEvidence.length *
      2;

  return {
    id:
      `professional_image:${rule.id}`,

    ruleId:
      rule.id,

    semanticGroup:
      rule.semanticGroup ||
      rule.id,

    title:
      normalizeText(
        evaluation.title ??
        rule.title,
      ),

    brief:
      normalizeText(
        rule.semantic
          ?.meaning,
      ),

    role:
      normalizeText(
        evaluation.role ??
        rule.role,
      ) || "conditional",

    status:
      normalizeText(
        evaluation.status ??
        rule.baseStatus,
      ) || "conditional",

    importance: 
      normalizeText(
         evaluation.importance ??
        rule.importance,
        ) || "medium",

    confidence:
      normalizeConfidence(
        evaluation.confidence ??
        rule.baseConfidence,
      ),

    priority:
      round(priority),

    matchedFactIds: [],

    counterFactIds: [],

    evidence:
      uniqueText(
        evaluation.evidence,
      ),

    supportingEvidence,

    weakeningEvidence,

    blockingEvidence,

    counterEvidence: [
      ...weakeningEvidence,
      ...blockingEvidence,
    ],

    reasoning: [
      ...supportingEvidence,
      ...weakeningEvidence.map(
        (item) =>
          `减弱条件：${item}`,
      ),
    ],

    tags:
      uniqueText([
        rule.title,
        rule.semanticGroup,
        "V2专业组合",
      ]),

    domains:
      uniqueText(
        rule.domains,
      ),

    workStatus:
      evaluation.workStatus ??
      "not_applicable",
    routeMode:
      evaluation.routeMode ??
      "not_applicable",

    resolutionMode:
      evaluation.resolutionMode ??
      "not_applicable",

    purityLevel:
      evaluation.purityLevel ??
      "not_applicable",

    arbitrationNotes: [],  
    workPath:
      evaluation.workPath ??
      null,

    school:
      Array.isArray(
        rule.school,
      )
        ? [...rule.school]
        : [],

    sourceRefs:
      Array.isArray(
        rule.sourceRefs,
      )
        ? rule.sourceRefs.map(
            (item) => ({
              ...item,
            }),
          )
        : [],

    masterNarrative:
      rule.masterNarrative ??
      null,

    replacementPolicy:
      rule.replacementPolicy ??
      "ranked",

    replacesRuleIds:
      uniqueText(
        rule.replacesRuleIds,
      ),

    semantic: evaluation.semantic ?? rule.semantic ?? null,

    domainNarratives:
      rule.domainNarratives ??
      {},

    source:
      "professional_context",
  };
}

function shortRelationTitle(
  relation,
) {
  const participants =
    relation.participants ??
    [];

  const left =
    participants[0];

  const right =
    participants[1];

  const leftText =
    left
      ? `${shortPillarLabel(
          left.pillar,
        )}${left.position ===
          "branch"
          ? "支"
          : left.position ===
              "stem"
            ? "干"
            : "柱"}${left.value}`
      : "";

  const rightText =
    right
      ? `${shortPillarLabel(
          right.pillar,
        )}${right.position ===
          "branch"
          ? "支"
          : right.position ===
              "stem"
            ? "干"
            : "柱"}${right.value}`
      : "";

  const relationText = {
    branch_self_punish:
      "自刑",

    branch_punish:
      "相刑",

    branch_break:
      "相破",

    branch_clash:
      "相冲",

    branch_harm:
      "相害",

    stem_control:
      "相克",

    stem_clash:
      "相冲",
  }[
    relation.relationType
  ] ||
  relation.relationLabel ||
  "";

  return `${leftText}与${rightText}${relationText}`;
}

function shortPillarLabel(
  pillar,
) {
  return {
    year: "年",
    month: "月",
    day: "日",
    hour: "时",
  }[pillar] || "";
}

function resolvePlacementScope({
  hostPositions,
  guestPositions,
}) {
  if (
    hostPositions.length &&
    guestPositions.length
  ) {
    return "mixed";
  }

  if (hostPositions.length) {
    return "host";
  }

  if (guestPositions.length) {
    return "guest";
  }

  return "none";
}

function buildByRole(
  images,
) {
  const result = {
    core: [],
    support: [],
    tension: [],
    conditional: [],
  };

  for (const image of images) {
    const role =
      Object.hasOwn(
        result,
        image.role,
      )
        ? image.role
        : "conditional";

    result[role].push(
      image,
    );
  }

  return result;
}

function normalizeConfidence(
  value,
) {
  const normalized =
    normalizeText(value);

  return Object.hasOwn(
    confidenceRank,
    normalized,
  )
    ? normalized
    : "unknown";
}

function uniqueText(
  values,
) {
  return [
    ...new Set(
      (
        Array.isArray(values)
          ? values
          : []
      )
        .map(normalizeText)
        .filter(Boolean),
    ),
  ];
}

function round(
  value,
) {
  return (
    Math.round(
      (
        finite(value) +
        Number.EPSILON
      ) * 100,
    ) / 100
  );
}

function finite(
  value,
) {
  const number =
    Number(value);

  return Number.isFinite(
    number,
  )
    ? number
    : 0;
}

function normalizeText(
  value,
) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

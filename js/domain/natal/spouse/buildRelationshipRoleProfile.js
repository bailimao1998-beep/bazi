import { stemElements } from "../../bazi/fiveElements.js";
import { branchMainStem, getTenGod } from "../../bazi/tenGods.js";

export const RELATIONSHIP_ROLE_PROFILE_VERSION =
  "relationship-role-axes-v3";

const PILLAR_KEYS = ["year", "month", "day", "hour"];
const HOST_PILLARS = new Set(["day", "hour"]);
const WEALTH_GODS = new Set(["正财", "偏财"]);
const OFFICER_GODS = new Set(["正官", "七杀"]);
const OUTPUT_GODS = new Set(["食神", "伤官"]);
const PILLAR_LABELS = {
  year: "年柱",
  month: "月柱",
  day: "日柱",
  hour: "时柱",
};
const ELEMENT_LABELS = {
  wood: "木",
  fire: "火",
  earth: "土",
  metal: "金",
  water: "水",
};
const STEM_YIN_YANG = {
  甲: "yang", 乙: "yin", 丙: "yang", 丁: "yin", 戊: "yang",
  己: "yin", 庚: "yang", 辛: "yin", 壬: "yang", 癸: "yin",
};
const STEM_COMBINE_PARTNERS = {
  甲: "己", 己: "甲", 乙: "庚", 庚: "乙", 丙: "辛",
  辛: "丙", 丁: "壬", 壬: "丁", 戊: "癸", 癸: "戊",
};

/*
 * 婚恋领域的“取用大脑”。
 *
 * 夫妻宫是关系落点，性别对应的财/官是关系人物线索，男命食伤、女命财
 * 是关系启动与互动线索。三者必须并列保留，岁运判断由案件层逐年取证。
 *
 * workingLine 仅为旧页面和历史数据的兼容字段；新案件、聊天和页面均不得
 * 用它替代人物线、夫妻宫或互动线，也不得以它单独判断婚期。
 */
export function buildRelationshipRoleProfile({
  gender = "unknown",
  dayMaster = {},
  pillars = {},
  relationMatrix = {},
} = {}) {
  const normalizedGender = normalizeGender(gender);
  const dayStem = String(dayMaster?.stem ?? pillars?.day?.stem ?? "");
  const relations = Array.isArray(relationMatrix?.items)
    ? relationMatrix.items
    : [];
  const spousePalace = buildSpousePalace({ pillars, relations });
  const nodes = buildNatalRoleNodes({ pillars, dayStem, relations });
  const roleMap = relationshipGodMap(normalizedGender);
  const standardCandidates = nodes
    .filter((node) => roleMap.all.has(node.tenGod))
    .map((node) => createWorkingCandidate({ node, spousePalace, roleMap, relations }))
    .sort(compareCandidates);
  const standardPersonCandidates = standardCandidates
    .filter((candidate) => roleMap.core.has(candidate.tenGod));
  /*
   * 杨氏“先宫、再家、再看我体与谁合”不能被简化成“盘里没财官就无对象”。
   * 只有常规财/官人物线完全缺席时，才把日主五合对象作为备用人物候选；
   * 它仍须走夫妻宫、互动线和岁运事实，不会单独升级为婚期。
   */
  const bodyCombineCandidates = standardPersonCandidates.length
    ? []
    : buildBodyCombineCandidates({ nodes, dayStem, spousePalace, roleMap, relations });
  const personCandidates = standardPersonCandidates.length
    ? standardPersonCandidates
    : bodyCombineCandidates;
  const interactionCandidates = standardCandidates
    .filter((candidate) => roleMap.support.has(candidate.tenGod))
    .filter((candidate) => !personCandidates.some((person) => person.nodeId === candidate.nodeId));
  const candidates = dedupe([
    ...personCandidates,
    ...interactionCandidates,
  ], (candidate) => candidate.nodeId).sort(compareCandidates);
  const workingLine = buildWorkingLine({
    candidates,
    spousePalace,
    gender: normalizedGender,
  });

  return {
    version: RELATIONSHIP_ROLE_PROFILE_VERSION,
    gender: normalizedGender,
    dayStem,
    spousePalace,
    workingLine,
    candidateNodeIds: candidates.map((candidate) => candidate.nodeId),
    locatorRoutes: buildLocatorRoutes({
      spousePalace,
      standardPersonCandidates,
      bodyCombineCandidates,
      personCandidates,
    }),
    /*
     * “人物线”和“互动/做功线”都保留。后者可以用来找岁运的实际启动路径，
     * 但不能把它误写成配偶人物本身。
     */
    personSignals: personCandidates.slice(0, 4),
    interactionSignals: interactionCandidates.slice(0, 4),
    evidence: [{
      type: "relationship_evidence_axes",
      text: "婚恋同时保留人物线、夫妻宫与互动线；岁运按四层证据逐年裁决，不收敛为单一婚期主线。",
    }, {
      type: "relationship_locator_protocol",
      ruleIds: ["qjmr_spouse_star_locating", "cuim_spouse_star_order"],
      text: "配偶人物线先保留常规财官口径；常规人物星缺席时，再启用日主五合对象的备用定位，不以空盘或单一星象替代现实核对。",
    }],
    realityChecks: [
      "核对既往具体对象出现、关系确认与关系改变的年份",
      "人物线、夫妻宫与互动线是否在同一批真实年份分别被引动",
      "只有单年单点触发时，不升级为稳定关系结论",
    ],
    warnings: normalizedGender === "unknown"
      ? ["gender_required_for_relationship_role_resolution"]
      : [],
  };
}

function buildBodyCombineCandidates({ nodes, dayStem, spousePalace, roleMap, relations }) {
  const partnerStem = STEM_COMBINE_PARTNERS[String(dayStem ?? "")];
  if (!partnerStem) return [];
  return nodes
    .filter((node) => node.stem === partnerStem)
    .map((node) => {
      const candidate = createWorkingCandidate({ node, spousePalace, roleMap, relations });
      const component = scoreComponent(
        "day_master_combine_fallback",
        21,
        "常规人物星缺席，日主五合对象作为备用配偶人物候选",
      );
      return {
        ...candidate,
        role: "relationship_role_signal",
        relationshipRole: "person_signal",
        score: candidate.score + component.value,
        scoreComponents: [...candidate.scoreComponents, component],
        sourceRuleIds: unique([
          ...candidate.sourceRuleIds,
          "qjmr_spouse_star_locating",
          "cuim_spouse_star_order",
          "cuim_wuhe_marriage",
        ]),
        locator: "day_master_combine_fallback",
      };
    })
    .sort(compareCandidates);
}

function buildLocatorRoutes({ spousePalace, standardPersonCandidates, bodyCombineCandidates, personCandidates }) {
  const hasPalace = Boolean(spousePalace?.branch);
  const standardReady = standardPersonCandidates.length > 0;
  const fallbackReady = bodyCombineCandidates.length > 0;
  return [
    {
      id: "spouse_palace_first",
      label: "先定夫妻宫",
      ruleIds: ["qjmr_spouse_star_locating", "spouse_star_and_palace"],
      status: hasPalace ? "resolved" : "missing",
      candidates: hasPalace ? [spousePalace.nodeId] : [],
    },
    {
      id: "standard_gender_star",
      label: "常规财官人物线",
      ruleIds: ["spouse_gender_primary_star", "cuim_spouse_star_order"],
      status: standardReady ? "resolved" : "not_found",
      candidates: standardPersonCandidates.map((candidate) => candidate.nodeId),
    },
    {
      id: "day_master_combine_fallback",
      label: "日主五合备用人物线",
      ruleIds: ["qjmr_spouse_star_locating", "cuim_wuhe_marriage"],
      status: standardReady ? "not_needed" : fallbackReady ? "resolved" : "not_found",
      candidates: bodyCombineCandidates.map((candidate) => candidate.nodeId),
    },
    {
      id: "reality_calibration_fallback",
      label: "现实校准备用定位",
      ruleIds: ["qjmr_spouse_star_locating"],
      status: personCandidates.length ? "not_needed" : "needs_reality_calibration",
      candidates: [],
    },
  ];
}

function relationshipGodMap(gender) {
  if (gender === "male") {
    return {
      core: WEALTH_GODS,
      support: OUTPUT_GODS,
      all: new Set([...WEALTH_GODS, ...OUTPUT_GODS]),
    };
  }
  if (gender === "female") {
    return {
      core: OFFICER_GODS,
      support: WEALTH_GODS,
      all: new Set([...OFFICER_GODS, ...WEALTH_GODS]),
    };
  }
  return {
    core: new Set([...WEALTH_GODS, ...OFFICER_GODS]),
    support: new Set([...WEALTH_GODS, ...OFFICER_GODS, ...OUTPUT_GODS]),
    all: new Set([...WEALTH_GODS, ...OFFICER_GODS, ...OUTPUT_GODS]),
  };
}

function createWorkingCandidate({ node, spousePalace, roleMap, relations }) {
  const relationEvidence = candidateRelationEvidence(node, relations);
  const directPalaceRelation = relationEvidence.some((item) => item.affectsSpousePalace);
  const inPalace = node.pillarKey === "day" && node.position.startsWith("branch");
  const components = [
    directPalaceRelation
      ? scoreComponent("spouse_palace_relation", 42, "候选与夫妻宫已有原局关系")
      : null,
    inPalace
      ? scoreComponent("spouse_palace_location", 38, "候选直接落在夫妻宫")
      : null,
    locationComponent(node),
    roleMap.core.has(node.tenGod)
      ? scoreComponent("relationship_person_signal", 25, "候选属于关系人物主线")
      : scoreComponent("relationship_interaction_signal", 13, "候选属于关系互动与启动线索"),
    relationEvidence.length && !directPalaceRelation
      ? scoreComponent("host_relation", 12, "候选与日时主位发生原局关系")
      : null,
    visibilityComponent(node),
  ].filter(Boolean);
  const score = sumScores(components);
  return {
    id: `relationship_axis:${node.id}`,
    nodeId: node.id,
    role: directPalaceRelation || inPalace
      ? "relationship_working_node"
      : "relationship_role_signal",
    relationshipRole: roleMap.core.has(node.tenGod)
      ? "person_signal"
      : "interaction_signal",
    status: "candidate",
    confidence: confidenceForScore(score),
    score,
    scoreComponents: components,
    sourceRuleIds: [
      "relationship_domain_working_axis",
      ...(directPalaceRelation || inPalace ? ["relationship_spouse_palace_axis"] : []),
      ...(roleMap.core.has(node.tenGod) ? ["relationship_gender_role"] : []),
    ],
    pillarKey: node.pillarKey,
    pillarLabel: node.pillarLabel,
    ownership: node.ownership,
    ownershipLabel: node.ownershipLabel,
    position: node.position,
    visibility: node.visibility,
    stem: node.stem,
    branch: node.branch,
    element: node.element,
    elementLabel: node.elementLabel,
    yinYang: node.yinYang,
    tenGod: node.tenGod,
    relationIds: node.relationIds,
    relationEvidence,
  };
}

function buildWorkingLine({ candidates, spousePalace, gender }) {
  const primary = candidates[0] ?? null;
  const runnerUp = candidates[1] ?? null;
  const gap = primary ? primary.score - Number(runnerUp?.score ?? 0) : 0;
  const directPalaceRelation = (primary?.relationEvidence ?? [])
    .some((item) => item.affectsSpousePalace);
  const inHost = HOST_PILLARS.has(primary?.pillarKey);
  const status = !primary || gender === "unknown"
    ? "unresolved"
    : directPalaceRelation || primary?.pillarKey === "day" || gap >= 12
      ? "resolved"
      : "needs_reality_calibration";

  return {
    status,
    confidence: !primary ? "low" : directPalaceRelation || gap >= 24 ? "high" : "medium",
    candidate: primary,
    sourceRuleIds: primary?.sourceRuleIds ?? [],
    selectionScore: primary?.score ?? 0,
    selectionGap: gap,
    selectionReasons: primary ? workingLineReasons(primary, spousePalace) : [],
    verification: primary
      ? "后续只看这条主线是否被流年、大运和夫妻宫连续同时引动。"
      : "性别或原局候选不足，暂不生成单一感情做功主线。",
    alternatives: candidates.slice(1, 4).map((candidate) => ({
      candidate,
      sourceRuleIds: candidate.sourceRuleIds,
      selectionScore: candidate.score,
    })),
    scope: {
      palaceBranch: spousePalace.branch,
      primaryInHost: inHost,
    },
  };
}

function workingLineReasons(candidate = {}, spousePalace = {}) {
  const reasons = [];
  if ((candidate.relationEvidence ?? []).some((item) => item.affectsSpousePalace)) {
    reasons.push("候选与夫妻宫已有原局关系");
  }
  if (candidate.pillarKey === "day" || candidate.pillarKey === "hour") {
    reasons.push("候选落在日时主位，贴近本人实际关系与生活落点");
  }
  if (candidate.branch && candidate.branch === spousePalace.branch) {
    reasons.push("候选直接落在夫妻宫");
  }
  return unique([
    ...reasons,
    ...(candidate.scoreComponents ?? [])
      .map((item) => item.evidence)
      .filter(Boolean)
      .filter((text) => !reasons.includes(text))
      .slice(0, 2),
  ]);
}

function buildNatalRoleNodes({ pillars, dayStem, relations }) {
  const nodes = [];
  for (const pillarKey of PILLAR_KEYS) {
    const pillar = pillars?.[pillarKey] ?? {};
    if (pillar.stem) {
      nodes.push(createNode({
        id: `natal.${pillarKey}.stem`,
        pillarKey,
        position: "stem",
        visibility: "visible",
        stem: pillar.stem,
        branch: "",
        tenGod: pillarKey === "day" ? "日主" : pillar.stemTenGod || getTenGod(dayStem, pillar.stem),
        relations,
      }));
    }
    const hiddenStems = Array.isArray(pillar.hiddenStems)
      ? pillar.hiddenStems.filter((item) => item?.stem)
      : [];
    const mainHidden = hiddenStems.find((item) => /主气|本气/.test(String(item?.role ?? item?.qiLevel ?? "")))
      ?? hiddenStems[0];
    const mainStem = mainHidden?.stem || branchMainStem(pillar.branch);
    if (pillar.branch || mainStem) {
      nodes.push(createNode({
        id: `natal.${pillarKey}.branch.mainQi`,
        pillarKey,
        position: "branch.mainQi",
        visibility: "main_qi",
        stem: mainStem,
        branch: pillar.branch,
        tenGod: pillar.branchMainTenGod || mainHidden?.tenGod || getTenGod(dayStem, mainStem),
        relations,
      }));
    }
    hiddenStems.forEach((hidden, index) => {
      if (hidden === mainHidden) return;
      nodes.push(createNode({
        id: `natal.${pillarKey}.branch.hidden.${index}`,
        pillarKey,
        position: `branch.hidden.${index}`,
        visibility: "hidden",
        stem: hidden.stem,
        branch: pillar.branch,
        tenGod: hidden.tenGod || getTenGod(dayStem, hidden.stem),
        relations,
      }));
    });
  }
  return dedupe(nodes, (node) => node.id);
}

function createNode({ id, pillarKey, position, visibility, stem, branch, tenGod, relations }) {
  const layer = position === "stem" ? "stem" : "branch";
  const relationIds = relations
    .filter((relation) => (relation.participants ?? []).some((participant) =>
      participant.pillar === pillarKey && participant.position === layer,
    ))
    .map((relation) => relation.id)
    .filter(Boolean);
  return {
    id,
    pillarKey,
    pillarLabel: PILLAR_LABELS[pillarKey] ?? pillarKey,
    ownership: HOST_PILLARS.has(pillarKey) ? "host" : "guest",
    ownershipLabel: HOST_PILLARS.has(pillarKey) ? "主位" : "宾位",
    position,
    visibility,
    stem: String(stem ?? ""),
    branch: String(branch ?? ""),
    element: stemElements[stem] ?? "",
    elementLabel: ELEMENT_LABELS[stemElements[stem]] ?? "",
    yinYang: STEM_YIN_YANG[stem] ?? "unknown",
    tenGod: String(tenGod ?? ""),
    relationIds: unique(relationIds),
  };
}

function buildSpousePalace({ pillars, relations }) {
  const branch = String(pillars?.day?.branch ?? "");
  const relevant = relations.filter((relation) =>
    relation.affects?.spousePalace ||
    (relation.participants ?? []).some((participant) =>
      participant.pillar === "day" && participant.position === "branch",
    ),
  );
  return {
    nodeId: "natal.day.branch",
    pillarKey: "day",
    branch,
    tenGod: String(pillars?.day?.branchMainTenGod ?? ""),
    relationIds: relevant.map((relation) => relation.id).filter(Boolean),
    relations: relevant.map((relation) => ({
      id: relation.id,
      type: relation.relationType,
      participants: (relation.participants ?? []).map((participant) => ({
        pillar: participant.pillar,
        position: participant.position,
        value: participant.value,
      })),
      confidence: relation.confidence,
    })),
  };
}

function candidateRelationEvidence(node, relations) {
  return relations
    .filter((relation) => {
      const participants = relation.participants ?? [];
      if (!participants.some((participant) => nodeMatchesParticipant(node, participant))) return false;
      return participants.some((participant) => participant.pillar === "day" || participant.pillar === "hour");
    })
    .map((relation) => ({
      relationId: relation.id,
      relationType: relation.relationType,
      affectsSpousePalace: Boolean(relation.affects?.spousePalace),
      participants: (relation.participants ?? []).map((participant) => ({
        pillar: participant.pillar,
        position: participant.position,
        value: participant.value,
      })),
    }));
}

function nodeMatchesParticipant(node, participant) {
  if (node.pillarKey !== participant?.pillar) return false;
  if (participant.position === "stem") return node.position === "stem" && node.stem === participant.value;
  if (participant.position === "branch") return node.position.startsWith("branch") && node.branch === participant.value;
  return participant.position === "pillar" && node.pillarKey === participant.pillar;
}

function locationComponent(node) {
  if (node.pillarKey === "day") return scoreComponent("day_location", 28, "候选落在日柱主位");
  if (node.pillarKey === "hour") return scoreComponent("hour_location", 22, "候选落在时柱主位");
  if (node.pillarKey === "month") return scoreComponent("month_location", 8, "候选落在月柱现实环境");
  return scoreComponent("year_location", 2, "候选落在年柱外部环境");
}

function visibilityComponent(node) {
  if (node.visibility === "visible") return scoreComponent("visible", 8, "候选天干明透");
  if (node.visibility === "main_qi") return scoreComponent("main_qi", 5, "候选为地支主气");
  return scoreComponent("hidden", 1, "候选藏于地支");
}

function scoreComponent(key, value, evidence) {
  return { key, value, evidence };
}

function sumScores(components) {
  return components.reduce((sum, component) => sum + Number(component?.value ?? 0), 0);
}

function confidenceForScore(score) {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}

function compareCandidates(left, right) {
  return right.score - left.score ||
    pillarRank(left.pillarKey) - pillarRank(right.pillarKey) ||
    left.nodeId.localeCompare(right.nodeId);
}

function pillarRank(key) {
  return { day: 0, hour: 1, month: 2, year: 3 }[key] ?? 9;
}

function normalizeGender(value) {
  const normalized = String(value ?? "").toLowerCase();
  if (normalized === "male" || value === "男") return "male";
  if (normalized === "female" || value === "女") return "female";
  return "unknown";
}

function unique(items) {
  return [...new Set(items.filter((item) => item !== undefined && item !== null && item !== ""))];
}

function dedupe(items, keyOf) {
  const seen = new Set();
  return items.filter((item) => {
    const key = keyOf(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

import { buildTimingFactMatrix, buildTimingWindows } from "../timing/buildTimingWindows.js";
import { buildDomainAxisYearAnalysis } from "../timing/domainAxisTimingEngine.js";
import { buildRelationshipYearAnalysis } from "../timing/relationshipTimingEngine.js";
import { eventLabelForDomain, resolveCaseDomain } from "./domainCaseDefinitions.js";
import {
  buildRelationshipCaseDecision,
  relationshipRealityState,
  resolveRelationshipCaseIntent,
} from "./relationship/buildRelationshipCaseDecision.js";

export const BAZI_CASE_ENGINE_VERSION = "bazi-case-engine-v2";

const CONNECTION_LEVELS = new Set(["complete", "star_palace", "node_palace", "stage_linked"]);
const HIGH_CONNECTION_LEVELS = new Set(["complete", "star_palace", "node_palace"]);
const PROGRESS_CATEGORIES = new Set(["progress", "settlement_candidate", "adjustment"]);
const EVENT_RANKS = {
  settlement_candidate: 4,
  progress: 3,
  adjustment: 3,
  pressure: 3,
  activation: 2,
  background: 1,
  none: 0,
};
const CHAIN_RANKS = {
  complete: 6,
  star_palace: 5,
  node_palace: 5,
  stage_linked: 4,
  star_only: 3,
  node_only: 3,
  palace_only: 2,
  luck_background: 1,
  inactive: 0,
};

/*
 * 八字断事总入口。
 *
 * 原局取用由 domainWorkingAxes / relationshipRoleProfile 先收敛；本引擎只做：
 * 原局案件地图 → 逐年事实 → 事件分类 → 当前状态 → 未来窗口。
 * 旧的通用/书本规则只以 auditRules 保留为复核依据，不能参与事件分类和窗口排序。
 */
export function buildBaziDomainCase({
  domain,
  pillars = {},
  dayStem = "",
  gender = "unknown",
  birthYear,
  luckCycles = [],
  relationshipRoleProfile = {},
  domainWorkingAxes = {},
  relationshipIntent,
  currentYear = new Date().getFullYear(),
  realityContext = {},
  fromYear: requestedFromYear,
  toYear: requestedToYear,
  horizon = 20,
  fullTimeline = false,
} = {}) {
  const definition = resolveCaseDomain(domain);
  if (!definition || !dayStem || !Number.isFinite(Number(birthYear))) return null;
  const minAge = fullTimeline ? 0 : 16;
  const maxAge = fullTimeline ? 120 : 66;

  const { fromYear, toYear } = resolveRange({
    birthYear,
    currentYear,
    requestedFromYear,
    requestedToYear,
    horizon,
    minAge,
    maxAge,
  });
  const facts = buildTimingFactMatrix({
    pillars,
    dayStem,
    birthYear,
    luckCycles,
    fromYear,
    toYear,
    minAge,
    maxAge,
  });
  const axes = domainWorkingAxes?.axes ?? {};

  if (definition.key === "family") {
    return buildFamilyCase({
      definition,
      facts,
      pillars,
      dayStem,
      currentYear,
      realityContext,
      familyAxis: axes.family,
    });
  }

  const axis = definition.key === "relationship"
    ? axes.relationship
    : axes[definition.axisKey];
  if (definition.key === "relationship") {
    return buildRelationshipCase({
      definition,
      facts,
      pillars,
      dayStem,
      relationshipRoleProfile,
      currentYear,
      realityContext,
      relationshipIntent: relationshipIntent ?? domain,
      axis,
    });
  }
  return buildAxisCase({
    definition,
    axis,
    facts,
    pillars,
    dayStem,
    relationshipRoleProfile,
    currentYear,
    realityContext,
  });
}

/*
 * 聊天与页面的统一目录。windows 保留原有调用形状；cases 才是唯一的断事结果。
 * auditWindows 只带书本规则和来源，用于师傅复核，严禁其旧分数干预最终排序。
 */
export function buildBaziCaseCatalog({ domains = [], includeAllYears = false, ...options } = {}) {
  const requestedDomains = [...new Set((Array.isArray(domains) ? domains : []).filter(Boolean))];
  const canonicalDomains = [...new Set(requestedDomains
    .map((domain) => resolveCaseDomain(domain)?.key)
    .filter(Boolean))];
  const cases = Object.fromEntries(canonicalDomains
    .filter((domain) => domain !== "relationship")
    .map((domain) => [
    domain,
    buildBaziDomainCase({ domain, ...options }),
  ])
    .filter(([, result]) => result));
  const requestedCases = Object.fromEntries(requestedDomains.map((requestedDomain) => {
    const definition = resolveCaseDomain(requestedDomain);
    if (!definition) return [requestedDomain, null];
    if (definition.key !== "relationship") return [requestedDomain, cases[definition.key] ?? null];
    return [requestedDomain, buildBaziDomainCase({
      domain: "relationship",
      ...options,
      relationshipIntent: relationshipIntentForRequested({
        requestedDomain,
        explicitIntent: options.relationshipIntent,
        relationshipRequestCount: requestedDomains.filter((item) => resolveCaseDomain(item)?.key === "relationship").length,
      }),
    })];
  }).filter(([, result]) => result));
  const relationshipPrimary = requestedDomains
    .map((requestedDomain) => requestedCases[requestedDomain])
    .find((result) => result?.domain === "relationship");
  if (relationshipPrimary) cases.relationship = relationshipPrimary;
  const auditWindows = buildAuditWindows({
    ...options,
    domains: requestedDomains.filter((domain) => domain !== "family"),
  });
  const windows = {};

  for (const requestedDomain of requestedDomains) {
    const definition = resolveCaseDomain(requestedDomain);
    const domainCase = requestedCases[requestedDomain] ?? (definition ? cases[definition.key] : null);
    if (!domainCase) continue;
    const rows = selectCaseWindows({
      domainCase,
      requestedDomain,
      auditEntries: auditWindows?.[requestedDomain] ?? [],
      includeAllYears,
    });
    if (rows.length) windows[requestedDomain] = rows;
  }

  return {
    version: BAZI_CASE_ENGINE_VERSION,
    cases,
    requestedCases,
    windows,
  };
}

function relationshipIntentForRequested({ requestedDomain, explicitIntent, relationshipRequestCount }) {
  if (relationshipRequestCount === 1 && explicitIntent) return explicitIntent;
  if (requestedDomain === "relationshipChange") return "relationship_change";
  if (requestedDomain === "marriage") return "marriage_timing";
  return explicitIntent ?? "relationship_overview";
}

function buildRelationshipCase({
  definition,
  axis,
  facts,
  pillars,
  dayStem,
  relationshipRoleProfile,
  currentYear,
  realityContext,
  relationshipIntent,
}) {
  /*
   * 婚恋不再依赖旧的单一 workingLine 是否收敛。人物线、夫妻宫、互动线
   * 是三张独立证据表；旧 axis 只保留给其它领域的兼容结构，不能作为本案开关。
   */
  const hasPersonLine = (relationshipRoleProfile?.personSignals ?? []).length > 0;
  const hasPalace = Boolean(relationshipRoleProfile?.spousePalace?.branch ?? pillars?.day?.branch);
  const hasInteractionLine = (relationshipRoleProfile?.interactionSignals ?? []).length > 0;
  const unresolved = !hasPersonLine || !hasPalace;
  const status = unresolved ? "unresolved" : hasInteractionLine ? "resolved" : "needs_reality_calibration";
  const intent = resolveRelationshipCaseIntent(relationshipIntent);
  const timeline = unresolved
    ? []
    : facts.map((fact) => buildRelationshipTimelineEntry({
        fact,
        pillars,
        dayStem,
        relationshipRoleProfile,
        intent,
      }));
  const asOfYear = Math.trunc(Number(currentYear));
  const historical = timeline.filter((entry) => entry.year <= asOfYear);
  const future = timeline.filter((entry) => entry.year > asOfYear);
  const currentEntry = historical.find((entry) => entry.year === asOfYear) ?? historical.at(-1) ?? null;
  const currentState = unresolved
    ? unresolvedState({ label: definition.label, recent: historical.slice(-3) })
    : relationshipRealityState({
        intent,
        relationshipStatus: realityContext?.relationshipStatus,
        currentEntry,
      });

  return {
    version: BAZI_CASE_ENGINE_VERSION,
    domain: definition.key,
    domainLabel: definition.label,
    intent,
    status,
    confidence: unresolved ? "low" : hasInteractionLine ? "medium" : "low",
    natalMap: relationshipNatalMap({ definition, relationshipRoleProfile, intent }),
    historyTimeline: historical,
    currentState,
    futureWindows: groupFutureWindows(future),
    timeline,
    realityGaps: unresolved
      ? ["原局尚未收敛出婚恋案件的基础取用，需先由师傅复核。"]
      : realityContext?.relationshipStatus
        ? []
      : ["未提供当前关系阶段；婚期、再婚期与关系变化不能由盘面自动确认。", ...(hasInteractionLine ? [] : ["互动线不足，婚期只能保留为人物线与夫妻宫的待复核候选。"])],
    verification: definition.verification,
    counterEvidence: definition.counterEvidence,
    outputBoundary: definition.outputBoundary,
    warnings: unresolved ? ["relationship_axis_unresolved"] : [],
  };
}

function buildRelationshipTimelineEntry({ fact, pillars, dayStem, relationshipRoleProfile, intent }) {
  const analysis = buildRelationshipCaseDecision({
    fact,
    pillars,
    dayStem,
    relationshipRoleProfile,
    intent,
  });
  const classification = {
    category: analysis.verdict.category,
    label: analysis.verdict.label,
    direction: analysis.verdict.direction,
    chainLevel: analysis.verdict.chainLevel,
    structuralRank: (EVENT_RANKS[analysis.verdict.category] ?? 0) * 10 + (CHAIN_RANKS[analysis.verdict.chainLevel] ?? 0),
  };
  return {
    year: fact.year,
    ganZhi: fact.ganZhi,
    age: fact.age,
    window: fact.isLuckTransitionYear ? `${fact.year}年交运前后分段` : `${fact.year}年`,
    luckSegments: (fact.luckSegments ?? []).map((segment) => ({
      label: segment?.cycle?.label ?? `${segment?.cycle?.stem ?? ""}${segment?.cycle?.branch ?? ""}大运`,
      months: segment?.months,
    })),
    chain: compactChain(analysis.summary),
    classification,
    evidence: compactEvidence(analysis.signals),
    conditions: unique(analysis.conditions ?? []),
    counterEvidence: unique(analysis.counterEvidence ?? []),
    audit: {
      subject: "",
      analysisType: "relationship_case",
      intent,
    },
    relationshipAnalysis: analysis,
    domainAxisAnalysis: undefined,
  };
}

function relationshipEventRule(intent) {
  return {
    marriage_timing: "婚期须由人物线、大运承接、夫妻宫与互动线共同满足；缺少现实关系基础时只作结构候选。",
    remarriage_timing: "再婚期须先确认既往婚史或离异阶段，再判断人物线、大运、夫妻宫与互动线是否共同满足。",
    relationship_change: "关系变化只在已有关系或婚姻基础上判断；冲、破、刑、害不能自动等同分手或离异。",
    relationship_start: "对象出现或开始交往优先看人物线被流年引动，再看夫妻宫或互动线承接。",
  }[intent] ?? "婚恋概览同时保留人物线、夫妻宫、互动线与大运承接，不压缩成一条年度主线。";
}

function buildAxisCase({
  definition,
  axis,
  facts,
  pillars,
  dayStem,
  relationshipRoleProfile,
  currentYear,
  realityContext,
  subject = null,
}) {
  const unresolved = !axis?.primary || axis.status === "unresolved";
  const timeline = unresolved
    ? []
    : facts.map((fact) => buildCaseTimelineEntry({
        definition,
        axis,
        fact,
        pillars,
        dayStem,
        relationshipRoleProfile,
        subject,
      }));
  const asOfYear = Math.trunc(Number(currentYear));
  const historical = timeline.filter((entry) => entry.year <= asOfYear);
  const future = timeline.filter((entry) => entry.year > asOfYear);
  const currentState = inferCaseState({
    definition,
    historical,
    asOfYear,
    realityValue: realityContext?.[definition.realityKey],
    unresolved,
    subject,
  });

  return {
    version: BAZI_CASE_ENGINE_VERSION,
    domain: definition.key,
    domainLabel: definition.label,
    subject,
    status: unresolved ? "unresolved" : axis.status,
    confidence: unresolved ? "low" : axis.confidence ?? "low",
    natalMap: compactNatalMap({ definition, axis, relationshipRoleProfile, subject }),
    historyTimeline: historical,
    currentState,
    futureWindows: groupFutureWindows(future),
    timeline,
    realityGaps: unresolved
      ? ["原局尚未收敛出该领域的主取用，需先由师傅复核取用。"]
      : realityContext?.[definition.realityKey]
        ? []
        : [realityGapFor(definition, subject)],
    verification: definition.verification,
    counterEvidence: definition.counterEvidence,
    outputBoundary: definition.outputBoundary,
    warnings: unresolved ? ["domain_axis_unresolved"] : [],
  };
}

function buildFamilyCase({
  definition,
  facts,
  pillars,
  dayStem,
  currentYear,
  realityContext,
  familyAxis,
}) {
  const subjects = (familyAxis?.subjects ?? []).map((item) => {
    const axis = {
      key: `family:${item.key}`,
      label: item.label,
      status: item.status,
      confidence: item.confidence ?? "low",
      primary: item.primary,
      supports: item.supports ?? [],
      palaceRefs: item.palaceRefs ?? [],
      palaceTargets: item.palaceTargets ?? [],
      workMode: item.workMode ?? null,
      selectionReasons: item.selectionReasons ?? ["家庭成员按独立靶点处理。"],
      sourceRuleIds: item.sourceRuleIds ?? [],
      verification: item.verification ?? definition.verification,
      counterEvidence: item.counterEvidence ?? ["单一成员轴触发时，不归因成整个家庭事件。"],
    };
    return buildAxisCase({
      definition,
      axis,
      facts,
      pillars,
      dayStem,
      currentYear,
      realityContext,
      subject: { key: item.key, label: item.label },
    });
  });
  const resolvedSubjects = subjects.filter((item) => item.status !== "unresolved");

  return {
    version: BAZI_CASE_ENGINE_VERSION,
    domain: definition.key,
    domainLabel: definition.label,
    status: resolvedSubjects.length ? "needs_reality_calibration" : "unresolved",
    confidence: resolvedSubjects.some((item) => item.confidence === "high") ? "medium" : "low",
    natalMap: {
      rule: "父亲、母亲、兄弟姐妹分别取用，家庭不收敛成单一主节点。",
      subjects: subjects.map((item) => ({
        key: item.subject?.key,
        label: item.subject?.label,
        status: item.status,
        primary: item.natalMap.primary,
      })),
    },
    subjects,
    historyTimeline: [],
    currentState: {
      source: "family_subject_split",
      status: "subject_split_required",
      label: "家庭需按成员分别复核",
      confidence: "low",
      summary: "家庭不使用单一时间线结论，先分别看父亲、母亲与兄弟姐妹的年度作用。",
      alternative: "只有两个以上家庭成员轴在同一阶段出现独立承接时，才考虑整体家庭阶段。",
      verification: definition.verification,
      evidence: [],
      timeline: [],
    },
    futureWindows: {},
    timeline: [],
    realityGaps: [realityGapFor(definition)],
    verification: definition.verification,
    counterEvidence: definition.counterEvidence,
    outputBoundary: definition.outputBoundary,
    warnings: resolvedSubjects.length ? [] : ["family_subject_axes_unresolved"],
  };
}

function buildCaseTimelineEntry({
  definition,
  axis,
  fact,
  pillars,
  dayStem,
  relationshipRoleProfile,
  subject,
}) {
  const relationship = definition.key === "relationship";
  const analysis = relationship
    ? buildRelationshipYearAnalysis({ fact, pillars, dayStem, relationshipRoleProfile })
    : buildDomainAxisYearAnalysis({ fact, pillars, dayStem, axis });
  const summary = analysis?.summary ?? {};
  const classification = classifyCaseEvent({
    domain: definition.key,
    summary,
  });
  return {
    year: fact.year,
    ganZhi: fact.ganZhi,
    age: fact.age,
    window: fact.isLuckTransitionYear ? `${fact.year}年交运前后分段` : `${fact.year}年`,
    luckSegments: (fact.luckSegments ?? []).map((segment) => ({
      label: segment?.cycle?.label ?? `${segment?.cycle?.stem ?? ""}${segment?.cycle?.branch ?? ""}大运`,
      months: segment?.months,
    })),
    chain: compactChain(summary),
    classification,
    evidence: compactEvidence(analysis?.signals),
    conditions: unique([...(analysis?.conditions ?? [])]),
    counterEvidence: unique([...(analysis?.counterEvidence ?? [])]),
    audit: {
      subject: subject?.key ?? "",
      analysisType: relationship ? "relationship" : "domain_axis",
    },
    relationshipAnalysis: relationship ? analysis : undefined,
    domainAxisAnalysis: relationship ? undefined : analysis,
  };
}

export function classifyCaseEvent({ domain, summary = {} } = {}) {
  const level = String(summary.chainLevel ?? "inactive");
  const direction = String(summary.chainDirection ?? "neutral");
  const hasAnnualAction = Boolean(
    summary.hasAnnualStarActivation ||
    summary.hasAnnualPalaceActivation ||
    summary.annualNodeActivated ||
    summary.annualPalaceActivated,
  );
  let category = "none";
  if (level === "luck_background") {
    category = "background";
  } else if (hasAnnualAction && direction === "tension") {
    category = "pressure";
  } else if (hasAnnualAction && direction === "mixed") {
    category = "adjustment";
  } else if (hasAnnualAction && direction === "connection" && HIGH_CONNECTION_LEVELS.has(level)) {
    category = "settlement_candidate";
  } else if (hasAnnualAction && direction === "connection" && CONNECTION_LEVELS.has(level)) {
    category = "progress";
  } else if (hasAnnualAction) {
    category = "activation";
  }
  return {
    category,
    label: eventLabelForDomain(domain, category),
    direction,
    chainLevel: level,
    structuralRank: (EVENT_RANKS[category] ?? 0) * 10 + (CHAIN_RANKS[level] ?? 0),
  };
}

export function inferCaseState({
  definition,
  historical = [],
  asOfYear,
  realityValue,
  unresolved = false,
  subject = null,
} = {}) {
  const label = subject?.label ? `${subject.label}${definition?.label ?? "事项"}` : definition?.label ?? "该事项";
  const confirmed = normalizeRealityValue(realityValue);
  const recent = [...historical].slice(-3);
  if (confirmed) {
    return {
      source: "user_confirmed",
      status: "user_confirmed",
      label: "现实阶段已确认",
      confidence: "confirmed",
      summary: `现实信息已确认：${confirmed}。时间线只用于判断${label}当前是推进、调整还是承压，不覆盖现实事实。`,
      alternative: "",
      verification: "后续应期按已确认的现实阶段复核。",
      evidence: [],
      timeline: recent,
    };
  }
  if (unresolved) {
    return unresolvedState({ label, recent });
  }
  const current = recent.find((entry) => entry.year === asOfYear) ?? recent.at(-1) ?? null;
  const previous = current ? recent.filter((entry) => entry.year < current.year) : [];
  const priorProgresses = previous.filter((entry) => PROGRESS_CATEGORIES.has(entry.classification?.category));
  const recentProgresses = recent.filter((entry) => PROGRESS_CATEGORIES.has(entry.classification?.category));
  const currentCategory = current?.classification?.category;

  if (["pressure", "adjustment"].includes(currentCategory) && priorProgresses.length >= 2) {
    return inferredState({
      label,
      status: "continuing_under_adjustment",
      confidence: "medium",
      recent,
      evidence: [...priorProgresses.slice(-2), current],
      summary: `近年${label}主线连续承接，${current.year}年转为压力或调整。若前两年已有对应现实事项，目前更像事情仍在，但正进入规则、资源、沟通或现实安排的调整期。`,
      alternative: `若前两年没有对应现实事项，这条线只说明${label}主题连续活跃，不能替代既成事实。`,
      verification: `先核对${yearRange(priorProgresses.slice(-2))}是否已有连续的${label}现实事项，再核对${current.year}年是否出现方向、资源或关系调整。`,
    });
  }
  if (["progress", "settlement_candidate"].includes(currentCategory) && priorProgresses.length >= 1) {
    return inferredState({
      label,
      status: "continuing_progress",
      confidence: "medium",
      recent,
      evidence: [...priorProgresses.slice(-1), current],
      summary: `近年${label}已有承接，${current.year}年仍有推进或落实信号；若现实中已有对应事项，更接近持续推进和进入现实安排的阶段。`,
      alternative: `若此前没有具体${label}事项，只作为主题启动或机会被引动，不替代现实结果。`,
      verification: `核对${yearRange(priorProgresses.slice(-1))}至${current.year}年是否为同一件${label}事项的连续推进。`,
    });
  }
  if (["pressure", "adjustment"].includes(currentCategory)) {
    return inferredState({
      label,
      status: "pressure_without_confirmed_base",
      confidence: "low",
      recent,
      evidence: [...priorProgresses.slice(-1), current].filter(Boolean),
      summary: `${current.year}年${label}主线受压力或调整作用，但前期缺少足够的连续推进证据，不能直接把它写成某项既成变化。`,
      alternative: `若此前已有未被系统捕捉到的${label}现实基础，这一年可作为调整或方向改变的复核点。`,
      verification: `核对${current.year}年前是否已有稳定的${label}现实基础；没有基础时不按具体事件解释。`,
    });
  }
  if (recentProgresses.length || currentCategory === "activation") {
    return inferredState({
      label,
      status: "recently_activated",
      confidence: "low",
      recent,
      evidence: [...recentProgresses.slice(-2), ...(currentCategory === "activation" ? [current] : [])]
        .filter(Boolean),
      summary: `近年${label}主线有被引动的记录，但时间线不足以判断现实事项是否已经形成、持续或落实。`,
      alternative: `不能仅凭一次主线或宫位触发认定具体${label}结果。`,
      verification: `核对近年是否有具体${label}事项、持续投入或实际安排；没有这些现实承接时，只保留为主题活跃。`,
    });
  }
  return unresolvedState({ label, recent });
}

function unresolvedState({ label, recent }) {
  return {
    source: "timeline_inference",
    status: "unresolved",
    label: "当前阶段暂不能从时间线收敛",
    confidence: "low",
    summary: `近年时间线没有形成连续的${label}主线证据，不能据此推定现实状态。`,
    alternative: "需要现实状态或既往关键年份，才能把未来窗口放进正确阶段。",
    verification: `优先补充目前${label}的现实阶段，或既往确认、改变的大致年份。`,
    evidence: [],
    timeline: recent,
  };
}

function inferredState({ label, status, confidence, summary, alternative, verification, evidence, recent }) {
  return {
    source: "timeline_inference",
    status,
    label: stateLabel(status),
    confidence,
    summary,
    alternative,
    verification,
    evidence: evidence.map(compactStateEvidence),
    timeline: recent,
  };
}

function groupFutureWindows(future = []) {
  const groups = {
    activation: [],
    progress: [],
    settlement: [],
    adjustment: [],
    pressure: [],
  };
  for (const entry of future) {
    const category = entry.classification?.category;
    const key = category === "settlement_candidate" ? "settlement" : category;
    if (!groups[key]) continue;
    groups[key].push(entry);
  }
  return Object.fromEntries(Object.entries(groups).map(([key, entries]) => [
    key,
    entries
      .sort(compareWindowStrength)
      .slice(0, 4)
      .sort((left, right) => left.year - right.year),
  ]));
}

function selectCaseWindows({ domainCase, requestedDomain, auditEntries = [], includeAllYears = false }) {
  if (domainCase.domain === "family") {
    return (domainCase.subjects ?? []).flatMap((subjectCase) =>
      selectCaseWindows({ domainCase: subjectCase, requestedDomain, auditEntries, includeAllYears })
        .map((entry) => ({ ...entry, eventTitle: `${subjectCase.subject?.label ?? "家庭成员"}：${entry.eventTitle}` })),
    ).slice(0, 16);
  }
  const categories = requestedDomain === "relationshipChange"
    ? new Set(["pressure", "adjustment"])
    : new Set(["activation", "progress", "settlement_candidate", "adjustment", "pressure"]);
  const auditsByYear = new Map(auditEntries.map((entry) => [entry.year, entry]));
  return (domainCase.timeline ?? [])
    .filter((entry) => includeAllYears || categories.has(entry.classification?.category))
    .map((entry) => caseEntryToWindow({
      entry,
      domainCase,
      requestedDomain,
      audit: auditsByYear.get(entry.year),
    }))
    .sort((left, right) => left.year - right.year)
    .slice(0, 20);
}

function caseEntryToWindow({ entry, domainCase, requestedDomain, audit = {} }) {
  const classification = entry.classification ?? {};
  const auditRules = Array.isArray(audit?.matchedRules) ? audit.matchedRules : [];
  return {
    year: entry.year,
    ganZhi: entry.ganZhi,
    age: entry.age,
    eventType: requestedDomain,
    eventTitle: classification.label,
    window: entry.window,
    tier: classification.label,
    score: classification.structuralRank,
    mechanisms: entry.evidence.map((item) => item.text),
    evidence: entry.evidence,
    primaryEvidence: entry.evidence.filter((item) => Number(item.weight) >= 3).map((item) => item.text),
    supportingEvidence: entry.evidence.filter((item) => Number(item.weight) < 3).map((item) => item.text),
    conditions: unique([...(entry.conditions ?? []), domainCase.verification]),
    counterEvidence: unique([...(entry.counterEvidence ?? []), domainCase.counterEvidence]),
    missingRealityFacts: domainCase.realityGaps?.length ? [domainCase.domain] : [],
    matchedRules: auditRules,
    matchedRuleIds: auditRules.map((rule) => rule.id).filter(Boolean),
    matchedRuleCount: auditRules.length,
    relationshipAnalysis: entry.relationshipAnalysis,
    domainAxisAnalysis: entry.domainAxisAnalysis,
    caseClassification: classification,
    caseDomain: domainCase.domain,
    currentState: domainCase.currentState,
    ruleAudit: audit?.ruleAudit ?? { scored: [], background: [], system: [] },
  };
}

function buildAuditWindows({ domains = [], ...options }) {
  if (!domains.length) return null;
  return buildTimingWindows({
    ...options,
    domains,
    includeAllYears: true,
  });
}

function compactNatalMap({ definition, axis = {}, relationshipRoleProfile = {}, subject }) {
  const map = {
    primary: compactNode(axis.primary),
    supports: (axis.supports ?? []).map(compactNode).filter(Boolean),
    palaceRefs: axis.palaceRefs ?? [],
    palaceTargets: axis.palaceTargets ?? [],
    workMode: axis.workMode ?? null,
    selectionReasons: axis.selectionReasons ?? [],
    sourceRuleIds: axis.sourceRuleIds ?? [],
    verification: axis.verification ?? definition.verification,
    counterEvidence: axis.counterEvidence ?? [definition.counterEvidence],
  };
  if (definition.key === "relationship") {
    map.relationshipSignals = compactRelationshipSignals(relationshipRoleProfile);
    map.spousePalace = relationshipRoleProfile?.spousePalace?.branch ?? "";
  }
  if (subject) map.subject = subject;
  return map;
}

function relationshipNatalMap({ definition, relationshipRoleProfile = {}, intent }) {
  const signals = compactRelationshipSignals(relationshipRoleProfile);
  const selectionReasons = relationshipSelectionReasons({
    profile: relationshipRoleProfile,
    signals,
  });
  return {
    rule: "婚恋按人物线、夫妻宫、互动线与岁运背景四层取证，不以单一做功线替代全案。",
    relationshipSignals: signals,
    spousePalace: relationshipRoleProfile?.spousePalace?.branch ?? "",
    selectionReasons,
    sourceRuleIds: ["relationship_four_layer_case_map"],
    verification: definition.verification,
    counterEvidence: [
      definition.counterEvidence,
      "任一单层被引动时，只保留该层线索，不升级为婚期或关系事实。",
    ],
    relationshipIntent: intent,
    eventRule: relationshipEventRule(intent),
  };
}

function relationshipSelectionReasons({ profile = {}, signals = {} } = {}) {
  const person = signals?.personSignals?.[0];
  const interaction = signals?.interactionSignals?.[0];
  const spousePalace = String(profile?.spousePalace?.branch ?? "");
  const gender = String(profile?.gender ?? "unknown");
  const personRule = gender === "male"
    ? "男命先以财星定位关系人物"
    : gender === "female"
      ? "女命先以官杀定位关系人物"
      : "性别口径未定，财星与官杀人物线并列保留";
  const interactionHasPalaceRelation = (profile?.interactionSignals ?? [])[0]?.relationEvidence
    ?.some((item) => item?.affectsSpousePalace);
  return [
    person
      ? `${personRule}；本盘取${formatCaseNodeLocation(person)}${person.tenGod ? `（${person.tenGod}）` : ""}为人物线。`
      : `${personRule}；本盘尚未找到可直接落位的人物线。`,
    spousePalace
      ? `日支${spousePalace}是夫妻宫，用来判断关系最终落在哪个现实位置。`
      : "夫妻宫尚未确定，不能直接判断关系落实。",
    interaction
      ? `本盘取${formatCaseNodeLocation(interaction)}${interaction.tenGod ? `（${interaction.tenGod}）` : ""}为互动线${interactionHasPalaceRelation ? "，因为它落在日时主位并与夫妻宫已有原局关系" : "，用于复核接触、相处和推进"}。`
      : "互动线尚未收敛，关系启动与推进需要现实年份校准。",
    "大运只提供阶段背景；流年必须新增人物、夫妻宫、互动或专用启动/落实路径，才能划分当年事件。",
  ];
}

function formatCaseNodeLocation(node = {}) {
  const pillar = node.pillarLabel || ({ year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }[node.pillarKey] ?? "原局");
  if (node.branch && node.stem) return `${pillar}${node.branch}中${node.stem}`;
  if (node.branch) return `${pillar}${node.branch}`;
  if (node.stem) return `${pillar}${node.stem}`;
  return pillar;
}

function compactRelationshipSignals(profile = {}) {
  return {
    personSignals: (profile?.personSignals ?? [])
      .map(compactNode)
      .filter(Boolean)
      .slice(0, 4),
    interactionSignals: (profile?.interactionSignals ?? [])
      .map(compactNode)
      .filter(Boolean)
      .slice(0, 4),
  };
}

function compactNode(node) {
  if (!node) return null;
  return {
    nodeId: node.nodeId ?? node.id ?? "",
    pillarKey: node.pillarKey ?? node.pillar ?? "",
    pillarLabel: node.pillarLabel ?? "",
    position: node.position ?? "",
    visibility: node.visibility ?? "",
    stem: node.stem ?? "",
    branch: node.branch ?? "",
    tenGod: node.tenGod ?? "",
    element: node.element ?? "",
  };
}

function compactChain(summary = {}) {
  return {
    level: String(summary.chainLevel ?? "inactive"),
    direction: String(summary.chainDirection ?? "neutral"),
    label: String(summary.chainLabel ?? ""),
    annualNodeActivated: Boolean(summary.annualNodeActivated ?? summary.hasAnnualStarActivation),
    annualPalaceActivated: Boolean(summary.annualPalaceActivated ?? summary.hasAnnualPalaceActivation),
    luckBackgroundActivated: Boolean(summary.luckBackgroundActivated ?? summary.hasLuckBackground),
  };
}

function compactEvidence(signals = []) {
  return (Array.isArray(signals) ? signals : [])
    .filter((signal) => Number(signal?.weight ?? 0) > 0)
    .map((signal) => ({
      group: signal.group,
      layer: signal.layer,
      weight: Number(signal.weight ?? 0),
      text: signal.text,
    }))
    .slice(0, 12);
}

function resolveRange({ birthYear, currentYear, requestedFromYear, requestedToYear, horizon, minAge, maxAge }) {
  const earliestYear = Number(birthYear) + minAge;
  const current = Math.trunc(Number(currentYear));
  const fromYear = Number.isFinite(Number(requestedFromYear))
    ? Math.max(earliestYear, Math.trunc(Number(requestedFromYear)))
    : Math.max(earliestYear, current - 6);
  const defaultTo = fromYear + Math.max(1, Math.min(44, Number(horizon) || 20)) - 1;
  const toYear = Math.min(
    Number(birthYear) + maxAge,
    Number.isFinite(Number(requestedToYear)) ? Math.trunc(Number(requestedToYear)) : defaultTo,
  );
  return { fromYear, toYear: Math.max(fromYear, toYear) };
}

function realityGapFor(definition, subject) {
  const prefix = subject?.label ? `${subject.label}相关` : "";
  return `待核对${prefix}${definition.label}当前现实阶段。`;
}

function normalizeRealityValue(value) {
  if (value === true) return "已提供相关现实安排";
  if (value === false || value == null || value === "") return "";
  const labels = {
    married: "已婚",
    separated: "分居/协商中",
    divorced: "离异",
    dating: "有稳定对象",
    unmarried: "未婚/单身",
    employed: "在职/有明确职业场景",
  };
  return labels[String(value)] ?? String(value);
}

function stateLabel(status) {
  return {
    continuing_under_adjustment: "持续推进后进入调整",
    continuing_progress: "事项持续推进中",
    pressure_without_confirmed_base: "压力被引动，但现实基础待核",
    recently_activated: "主题近期被引动",
  }[status] ?? "当前阶段暂不能从时间线收敛";
}

function compactStateEvidence(entry) {
  return {
    year: entry.year,
    ganZhi: entry.ganZhi,
    category: entry.classification?.category,
    label: entry.classification?.label,
    chainLevel: entry.chain?.level,
    direction: entry.chain?.direction,
  };
}

function compareWindowStrength(left, right) {
  return Number(right.classification?.structuralRank ?? 0) - Number(left.classification?.structuralRank ?? 0) ||
    Number(left.year) - Number(right.year);
}

function unique(values = []) {
  return [...new Set(values.filter(Boolean))];
}

function yearRange(entries = []) {
  const years = entries.map((entry) => Number(entry?.year)).filter(Number.isFinite);
  if (!years.length) return "近年";
  if (years.length === 1) return `${years[0]}年`;
  return `${years[0]}—${years[years.length - 1]}年`;
}

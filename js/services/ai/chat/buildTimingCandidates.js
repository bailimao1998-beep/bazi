/*
 * 聊天应期入口：只负责识别问题与兼容旧调用；逐年事实、证据去重和窗口排序
 * 统一由 domain/timing 引擎完成，避免聊天层再维护另一套断年逻辑。
 */
import { buildBaziCaseCatalog } from "../../../domain/case/buildBaziCaseEngine.js";

const TIMING_DOMAIN_RULES = [
  { key: "marriage", topic: /结婚|婚期|正缘|对象|嫁|娶|脱单|复合|恋爱|交往|谈过|感情.{0,6}(来|开始|出现)|遇到.{0,4}(人|缘)/ },
  { key: "relationshipChange", topic: /离婚|分居|分手|感情.{0,6}(破裂|结束|危机)|婚姻.{0,6}(危机|破裂|结束)/ },
  { key: "children", topic: /孩子|子女|怀孕|生育|生娃|添丁|要娃|备孕/ },
  { key: "family", topic: /父亲|母亲|爸妈|父母|兄弟|姐妹|家庭.{0,6}(关系|情况|事务|变动)/ },
  { key: "study", topic: /学业|学习|考试|考研|考公|读书|证书|资格证|录取|升学/ },
  { key: "career", topic: /升职|提拔|转正|编制|考公|事业.{0,6}(起|顺|突破)|工作.{0,6}(转机|突破)|名分|跳槽|换岗|入职|项目/ },
  { key: "wealth", topic: /发财|赚大钱|财运.{0,6}(来|好转|爆发)|买房|置业|翻身|暴富|回款|收入|投资/ },
  { key: "movement", topic: /搬家|迁移|异地|出国|换城市|换地方|出差|搬迁/ },
  { key: "fortune", topic: /好运|转运|顺起来|时来运转|翻盘|运气.{0,4}(好|来)|低谷.{0,4}(结束|过去)/ },
];
/* 非“哪一年”提问用更宽的领域识别，仍只决定调用哪一条案件链，不生成事件结论。 */
const CASE_DOMAIN_RULES = [
  { key: "marriage", topic: /感情|婚恋|婚姻|恋爱|对象|配偶|另一半|桃花|脱单|复合|结婚|离婚|分居|分手/ },
  { key: "relationshipChange", topic: /离婚|分居|分手|感情.{0,6}(破裂|结束|危机)|婚姻.{0,6}(危机|破裂|结束)/ },
  { key: "children", topic: /孩子|子女|怀孕|生育|生娃|添丁|要娃|备孕|后辈|下属|带人/ },
  { key: "family", topic: /父亲|母亲|爸妈|父母|兄弟|姐妹|家庭|家里/ },
  { key: "study", topic: /学业|学习|考试|考研|考公|读书|证书|资格证|录取|升学/ },
  { key: "career", topic: /升职|提拔|转正|编制|考公|事业|工作|职业|名分|跳槽|换岗|入职|项目/ },
  { key: "wealth", topic: /发财|赚钱|收入|财富|财运|回款|投资|资金|买房|置业|贷款|资产/ },
  { key: "movement", topic: /搬家|迁移|异地|出国|换城市|换地方|出差|搬迁/ },
  { key: "fortune", topic: /好运|转运|顺起来|时来运转|翻盘|运气|低谷/ },
];
const TIME_WORDS = /什么时候|何时|哪一?年|几岁|多大|多久|应期|哪几年|未来.{0,4}年/;

export function detectTimingDomains(question = "") {
  const text = String(question);
  if (!TIME_WORDS.test(text)) return [];
  return TIMING_DOMAIN_RULES.filter((rule) => rule.topic.test(text)).map((rule) => rule.key);
}

/*
 * “感情”不是单一事项。这里只做提问语义分流，实际取用和年度裁决仍在
 * relationship case engine 完成，避免聊天层再算一套婚期。
 */
export function resolveRelationshipIntentFromQuestion(question = "") {
  const text = String(question ?? "");
  if (/再婚|二婚|复婚/.test(text)) return "remarriage_timing";
  if (/离婚|分居|分手|感情.{0,6}(破裂|结束|危机)|婚姻.{0,6}(危机|破裂|结束)/.test(text)) {
    return "relationship_change";
  }
  if (/结婚|婚期|嫁|娶|成婚|谈婚/.test(text)) return "marriage_timing";
  if (/恋爱|对象|脱单|桃花|遇到.{0,4}(人|缘)|感情.{0,6}(来|开始|出现)/.test(text)) {
    return "relationship_start";
  }
  return "relationship_overview";
}

/*
 * 领域案件并不只服务于“哪一年”。
 * 用户问“我的事业怎样”“父亲这一块怎么看”时，同样先交给原局案件地图；
 * 区别只在于非应期问题不额外铺开逐年候选表。
 */
export function detectCaseDomains(question = "") {
  const text = String(question);
  return CASE_DOMAIN_RULES.filter((rule) => rule.topic.test(text)).map((rule) => rule.key);
}

export function buildTimingCandidates(options = {}) {
  const catalog = buildBaziCaseCatalog(options);
  const windows = catalog?.windows ?? {};
  if (!Object.keys(windows).length) return null;
  Object.defineProperty(windows, "caseResults", {
    value: catalog.cases ?? {},
    enumerable: false,
    configurable: false,
    writable: false,
  });
  Object.defineProperty(windows, "caseEngineVersion", {
    value: catalog.version,
    enumerable: false,
    configurable: false,
    writable: false,
  });
  return windows;
}

/*
 * 只采纳用户在本轮明确说出的现实状态，或表单已有的结构化状态。
 * 未提及的信息保持待核，不把“询问某事”误判成“现实中已经具备该事”。
 */
export function buildTimingRealityContext(question = "", currentInput = {}) {
  const text = String(question);
  const supplied = currentInput?.realityContext ?? currentInput?.timingRealityContext ?? {};
  const suppliedRelationshipStatus = String(supplied.relationshipStatus ?? "");
  const relationshipStatus = suppliedRelationshipStatus ||
    (/已离婚|离异|离过婚|刚离婚/.test(text) ? "divorced" :
      /分居|正在协商离婚/.test(text) ? "separated" :
        /已婚|结婚了|婚后|已领证/.test(text) ? "married" :
        /恋爱中|交往中|我(?:现在|目前)?有对象|目前有对象|已经有对象|正在交往/.test(text) ? "dating" :
            /未婚|单身/.test(text) ? "unmarried" : "");
  return {
    relationshipStatus,
    familyPlanningStatus: supplied.familyPlanningStatus || /备孕|怀孕中|已有孩子|二胎|生育计划/.test(text),
    studyContext: supplied.studyContext || /学业|学习|考试|考研|考公|读书|证书|资格证|录取|升学/.test(text),
    careerStatus: supplied.careerStatus || /在职|工作中|上班|有项目|求职中|考公|考试中/.test(text),
    financialContext: supplied.financialContext || /经营|投资|回款|签合同|买房|贷款|收入项目/.test(text),
    movementContext: supplied.movementContext || /准备搬家|正在搬家|出差安排|异地工作|出国安排|换城市/.test(text),
  };
}

const DOMAIN_LABELS = {
  marriage: "婚恋",
  relationshipChange: "关系重大考验",
  children: "子女推进",
  study: "学业与资格",
  career: "事业名分与交付",
  wealth: "财务资源与执行",
  movement: "迁移与环境调整",
  fortune: "阶段性资源承接",
};
const RELATIONSHIP_STATUS_LABELS = {
  married: "已婚", separated: "分居/协商中", divorced: "离异", dating: "有稳定对象", unmarried: "未婚", unknown: "婚史待核",
};

export function formatTimingCandidates(candidates, { limit = 8 } = {}) {
  if (!candidates) return "";
  return Object.entries(candidates)
    .map(([domain, years]) => {
      const rows = selectPromptYears(years, limit)
        .map((entry) => {
          const relationshipEvidence = entry.relationshipAnalysis?.signals
            ?.filter((signal) => signal.weight > 0 && signal.group !== "relationship-best-chain")
            .map((signal) => signal.text) ?? [];
          const primary = relationshipEvidence.length
            ? relationshipEvidence.slice(0, 8).join("、")
            : entry.primaryEvidence?.slice(0, 5).join("、") || entry.mechanisms.slice(0, 5).join("、");
          const conditions = entry.conditions?.slice(0, 2).join("；") || "";
          const counter = entry.counterEvidence?.[0] || "";
          const missing = entry.missingRealityFacts?.length ? `待核：${entry.missingRealityFacts.join("、")}` : "现实条件已提供";
          const relationshipStatus = entry.relationshipStatus ? `；关系状态：${RELATIONSHIP_STATUS_LABELS[entry.relationshipStatus] ?? entry.relationshipStatus}` : "";
          return `${entry.year}${entry.ganZhi}（${entry.age}虚岁，${entry.tier}）：主证${primary}；成立条件${conditions}；反证${counter}；${missing}${relationshipStatus}`;
        })
        .join("；");
      return `【${DOMAIN_LABELS[domain] ?? domain}候选年】${rows}`;
    })
    .join("\n");
}

export function compactTimingCandidatesForPrompt(candidates, { limit = 8 } = {}) {
  if (!candidates) return undefined;
  const table = Object.fromEntries(
    Object.entries(candidates).map(([domain, years]) => [
      domain,
      selectPromptYears(years, limit).map((entry) => ({
        year: entry.year,
        ganZhi: entry.ganZhi,
        age: entry.age,
        eventType: entry.eventType,
        eventTitle: entry.eventTitle,
        relationshipStatus: entry.relationshipStatus,
        window: entry.window,
        tier: entry.tier,
        score: entry.score,
        mechanisms: (entry.relationshipAnalysis?.signals ?? entry.evidence ?? [])
          .filter((item) => Number(item?.weight ?? 0) > 0)
          .map((item) => item.text)
          .slice(0, 8),
        relationshipChain: entry.relationshipAnalysis
          ? {
              ...entry.relationshipAnalysis.summary,
              intent: entry.relationshipAnalysis.intent,
              evidenceMatrix: compactRelationshipEvidenceMatrix(entry.relationshipAnalysis.evidenceMatrix),
            }
          : undefined,
        domainAxisChain: entry.domainAxisAnalysis
          ? {
              ...entry.domainAxisAnalysis.summary,
              domain: entry.domainAxisAnalysis.domain,
              domainLabel: entry.domainAxisAnalysis.domainLabel,
              axisPrimary: entry.domainAxisAnalysis.axisPrimary,
            }
          : undefined,
        conditions: entry.conditions?.slice(0, 4) ?? [],
        counterEvidence: entry.counterEvidence?.slice(0, 3) ?? [],
        missingRealityFacts: entry.missingRealityFacts ?? [],
        matchedRuleIds: (
          entry.matchedRuleIds ?? entry.matchedRules?.map((rule) => rule.id) ?? []
        ).slice(0, 12),
      })),
    ]),
  );
  return {
    table,
    caseResults: compactCaseResults(candidates.caseResults),
  };
}

function compactCaseResults(cases = {}) {
  return Object.fromEntries(
    Object.entries(cases ?? {}).map(([domain, result]) => [domain, {
      version: result.version,
      domain: result.domain,
      domainLabel: result.domainLabel,
      intent: result.intent,
      status: result.status,
      confidence: result.confidence,
      natalMap: result.natalMap,
      currentState: compactCurrentState(result.currentState),
      futureWindows: compactFutureWindows(result.futureWindows),
      realityGaps: result.realityGaps ?? [],
      verification: result.verification,
      counterEvidence: result.counterEvidence,
      outputBoundary: result.outputBoundary,
      subjects: (result.subjects ?? []).map((subject) => ({
        subject: subject.subject,
        status: subject.status,
        confidence: subject.confidence,
        natalMap: subject.natalMap,
        currentState: compactCurrentState(subject.currentState),
        futureWindows: compactFutureWindows(subject.futureWindows),
      })),
    }]),
  );
}

function compactCurrentState(state = {}) {
  if (!state) return undefined;
  return {
    source: state.source,
    status: state.status,
    label: state.label,
    confidence: state.confidence,
    summary: state.summary,
    alternative: state.alternative,
    verification: state.verification,
    evidence: (state.evidence ?? []).slice(0, 3),
    timeline: (state.timeline ?? []).slice(-3).map((entry) => ({
      year: entry.year,
      ganZhi: entry.ganZhi,
      age: entry.age,
      classification: entry.classification,
      chain: entry.chain,
    })),
  };
}

function compactFutureWindows(windows = {}) {
  return Object.fromEntries(Object.entries(windows ?? {}).map(([key, entries]) => [
    key,
    (entries ?? []).slice(0, 3).map((entry) => ({
      year: entry.year,
      ganZhi: entry.ganZhi,
      age: entry.age,
      classification: entry.classification,
      chain: entry.chain,
      evidence: (entry.evidence ?? []).slice(0, 4),
      conditions: (entry.conditions ?? []).slice(0, 3),
      counterEvidence: (entry.counterEvidence ?? []).slice(0, 2),
    })),
  ]));
}

function compactRelationshipEvidenceMatrix(matrix = {}) {
  return Object.fromEntries(["person", "palace", "interaction", "start", "settlement"].map((key) => {
    const axis = matrix?.[key] ?? {};
    return [key, {
      annual: compactEvidencePeriod(axis.annual),
      luck: compactEvidencePeriod(axis.luck),
      routes: ["start", "settlement"].includes(key)
        ? (axis.routes ?? []).map((route) => ({
            id: route.id,
            label: route.label,
            status: route.status,
            missing: route.missing ?? [],
          }))
        : undefined,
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

function selectPromptYears(years, limit = 8) {
  const source = Array.isArray(years) ? years : [];
  if (source.length <= limit) return source;
  /*
   * 不把“落实、推进、调整、压力”混为一条总分榜。每类先在自己的证据强度内
   * 取代表年份，再按年份呈现；表格只是兼容旧调用，不能反过来影响案件结论。
   */
  const categoryOrder = [
    "settlement_candidate",
    "progress",
    "activation",
    "adjustment",
    "pressure",
  ];
  const selected = [];
  const selectedKeys = new Set();
  const take = (entries, count) => {
    for (const entry of entries) {
      if (selected.length >= limit || selectedKeys.has(entry.year)) continue;
      selected.push(entry);
      selectedKeys.add(entry.year);
      if (selected.filter((item) => item.caseClassification?.category === entries[0]?.caseClassification?.category).length >= count) break;
    }
  };

  for (const category of categoryOrder) {
    const entries = source
      .filter((entry) => entry.caseClassification?.category === category)
      .sort((left, right) =>
        Number(right.caseClassification?.structuralRank ?? 0) - Number(left.caseClassification?.structuralRank ?? 0) ||
        Number(left.year ?? 0) - Number(right.year ?? 0),
      );
    take(entries, category === "settlement_candidate" ? 2 : 1);
  }
  for (const entry of [...source].sort((left, right) => Number(left.year ?? 0) - Number(right.year ?? 0))) {
    if (selected.length >= limit) break;
    if (!selectedKeys.has(entry.year)) {
      selected.push(entry);
      selectedKeys.add(entry.year);
    }
  }
  return selected.sort((left, right) => Number(left.year ?? 0) - Number(right.year ?? 0));
}

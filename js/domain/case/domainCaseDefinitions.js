const BASE_EVENT_LABELS = {
  activation: "主题启动",
  progress: "事项推进",
  settlement_candidate: "落实候选",
  adjustment: "推进中的调整",
  pressure: "压力与改变",
  background: "大运背景",
  none: "未形成独立事件链",
};

const CASE_OUTPUT_BOUNDARY = {
  priority: "案件地图、当前状态与分类窗口优先于任何泛化取象。",
  allowed: [
    "只把原局取用、宫位、互动结构和年度证据翻译为现实主题。",
    "落实候选只能写为关系、事项或现实安排较易进入确认阶段的候选。",
    "调整与压力候选只能写为需要复核的变化、磨合或压力，不等同于具体结果。",
  ],
  forbidden: [
    "不得由夫妻宫、比劫、印星或单个冲合直接编造对象性格、冷暴力、双方谁更强势或谁说了算。",
    "不得由印星、合象或关系窗口直接编造双方家庭介入、房产、出资、生育、领证、婚礼或法律事实。",
    "不得把未确认的过去年份写成已经发生，也不得把候选年写成终局、最佳、必然或高概率的具体事件。",
  ],
};

export const DOMAIN_CASE_DEFINITIONS = {
  relationship: {
    key: "relationship",
    label: "感情与婚姻",
    axisKey: "relationship",
    aliases: ["relationship", "marriage", "relationshipChange"],
    realityKey: "relationshipStatus",
    eventLabels: {
      activation: "对象与关系接触线被引动",
      progress: "关系推进候选",
      settlement_candidate: "关系落实候选",
      adjustment: "关系推进中的调整",
      pressure: "关系压力与改变候选",
    },
    verification: "核对具体对象、关系确认、公开、现实安排与关系改变的年份是否连续对应。",
    counterEvidence: "没有具体对象、持续互动或既有关系时，不把关系线被引动直接写成恋爱、结婚、分手或离异事实。",
    outputBoundary: CASE_OUTPUT_BOUNDARY,
  },
  wealth: {
    key: "wealth",
    label: "财富与现金流",
    axisKey: "wealth",
    aliases: ["wealth"],
    realityKey: "financialContext",
    eventLabels: {
      activation: "收入与资源机会被引动",
      progress: "收入、项目或回款推进候选",
      settlement_candidate: "资源兑现与沉淀候选",
      adjustment: "资金推进中的调整",
      pressure: "现金流、分配或投入压力候选",
    },
    verification: "核对收入来源、项目、合同、回款、投入、支出与现金沉淀是否由同一条做功链带动。",
    counterEvidence: "没有合同、项目、收入或资金安排时，不把财务轴触发直接写成赚到钱、破财或资产落地。",
    outputBoundary: CASE_OUTPUT_BOUNDARY,
  },
  career: {
    key: "career",
    label: "事业与官职",
    axisKey: "career",
    aliases: ["career"],
    realityKey: "careerStatus",
    eventLabels: {
      activation: "职责与职业机会被引动",
      progress: "岗位、项目或交付推进候选",
      settlement_candidate: "职责、名分或成果落实候选",
      adjustment: "工作推进中的调整",
      pressure: "规则、责任或职业环境压力候选",
    },
    verification: "核对岗位、项目、责任、规则压力、考试名分和实际交付是否在同一阶段出现。",
    counterEvidence: "没有岗位、项目、求职或职业调整场景时，不把事业轴触发直接写成升职、失业或换工作。",
    outputBoundary: CASE_OUTPUT_BOUNDARY,
  },
  study: {
    key: "study",
    label: "学业与资格",
    axisKey: "study",
    aliases: ["study"],
    realityKey: "studyContext",
    eventLabels: {
      activation: "学习与资格主题被引动",
      progress: "学习、考试或申请推进候选",
      settlement_candidate: "资格、录取或成果落实候选",
      adjustment: "学习节奏与要求调整候选",
      pressure: "考试、纪律或资格压力候选",
    },
    verification: "核对学习计划、考试、申请、证书、师长资源和实际成绩是否在同一阶段对应。",
    counterEvidence: "没有学习、考试、申请或资格场景时，不把学业轴触发直接写成录取、通过或学历变化。",
    outputBoundary: CASE_OUTPUT_BOUNDARY,
  },
  children: {
    key: "children",
    label: "子女与后辈",
    axisKey: "children",
    aliases: ["children"],
    realityKey: "familyPlanningStatus",
    eventLabels: {
      activation: "子女、后辈或带人事务被引动",
      progress: "家庭规划、后辈事务或项目产出推进候选",
      settlement_candidate: "子女与家庭规划落实候选",
      adjustment: "子女、后辈或带人事务调整候选",
      pressure: "养育、后辈事务或项目产出压力候选",
    },
    verification: "核对子女年龄、备孕计划、后辈、下属或项目产出，避免把同一信号只解释成生育。",
    counterEvidence: "没有备孕、子女、后辈或带人事项时，不把子女轴触发直接写成怀孕、出生或具体子女事件。",
    outputBoundary: CASE_OUTPUT_BOUNDARY,
  },
  family: {
    key: "family",
    label: "家庭与原生关系",
    axisKey: "family",
    aliases: ["family"],
    realityKey: "familyContext",
    eventLabels: {
      activation: "家庭成员相关事项被引动",
      progress: "家庭事务推进候选",
      settlement_candidate: "家庭安排落实候选",
      adjustment: "家庭关系与安排调整候选",
      pressure: "家庭责任或关系压力候选",
    },
    verification: "先核对父亲、母亲、兄弟姐妹分别对应的现实事项；只有多条独立线同向时，才上升为整体家庭阶段。",
    counterEvidence: "父亲、母亲与同辈不是同一靶点；单一成员轴触发时，不归因成整个家庭事件。",
    outputBoundary: CASE_OUTPUT_BOUNDARY,
  },
};

export function resolveCaseDomain(domain = "") {
  const value = String(domain ?? "");
  return Object.values(DOMAIN_CASE_DEFINITIONS).find((definition) =>
    definition.aliases.includes(value),
  ) ?? null;
}

export function eventLabelForDomain(domain, category) {
  const definition = resolveCaseDomain(domain);
  return definition?.eventLabels?.[category]
    ?? BASE_EVENT_LABELS[category]
    ?? BASE_EVENT_LABELS.none;
}

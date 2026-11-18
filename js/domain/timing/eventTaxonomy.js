export const TIMING_EVENT_TAXONOMY = {
  marriage: {
    title: "婚恋推进",
    summary: "关系接触、确定、公开或婚嫁安排的候选窗口",
    requiredRealityFacts: ["relationshipStatus"],
    conditions: ["现实中已有对象、稳定接触或明确婚嫁安排"],
    counterEvidence: ["若现实中没有关系对象或婚嫁安排，只作婚恋主题推进观察，不升级为婚期。"],
  },
  relationshipChange: {
    title: "关系重大考验",
    summary: "沟通重谈、边界调整、分居协商或关系转折的候选窗口",
    requiredRealityFacts: ["relationshipStatus"],
    conditions: ["现实中已有稳定关系、婚姻关系或持续的边界冲突"],
    counterEvidence: ["若没有现实关系承接，只作亲密关系或合作边界变化观察，不直接落为离婚。"],
  },
  children: {
    title: "子女与家庭规划推进",
    summary: "备孕、家庭规划、孕育安排或子女事务推进的候选窗口",
    requiredRealityFacts: ["familyPlanningStatus"],
    conditions: ["现实中存在备孕、家庭规划或已有关联子女事务"],
    counterEvidence: ["若没有相关安排，只作家庭规划或子女事务观察，不直接断言怀孕或出生。"],
  },
  study: {
    title: "学业与资格推进",
    summary: "学习投入、考试、证书、升学或资格评定的候选窗口",
    requiredRealityFacts: ["studyContext"],
    conditions: ["现实中有学习、考试、申请、证书或资格评定安排"],
    counterEvidence: ["若没有学习或资格场景，只作资源吸收、规则压力或能力积累主题观察。"],
  },
  career: {
    title: "事业名分与交付",
    summary: "岗位责任、考试名分、项目交付或职业调整的候选窗口",
    requiredRealityFacts: ["careerStatus"],
    conditions: ["现实中有岗位、项目、求职、考试或职业调整场景"],
    counterEvidence: ["若没有现实职业场景，只作责任、学习或输出主题观察，不直接落为升职或换工作。"],
  },
  wealth: {
    title: "财务资源与执行",
    summary: "收入、回款、资源配置或大额收支的候选窗口",
    requiredRealityFacts: ["financialContext"],
    conditions: ["现实中有收入项目、合同、经营、资产配置或大额收支计划"],
    counterEvidence: ["若没有真实财务场景，只作资源和现实事务主题观察，不直接落为具体收益。"],
  },
  movement: {
    title: "迁移与环境调整",
    summary: "居住、工作环境、出行或异地安排变化的候选窗口",
    requiredRealityFacts: ["movementContext"],
    conditions: ["现实中有搬迁、出行、换城市、换办公地或居住调整计划"],
    counterEvidence: ["若没有环境调整的现实事项，只作人际和生活节奏变化观察。"],
  },
  fortune: {
    title: "阶段性资源承接",
    summary: "能力、资源与执行节奏较易承接的候选窗口",
    requiredRealityFacts: [],
    conditions: ["以现实目标、行动投入和资源条件共同判断方向"],
    counterEvidence: ["单一五行或十神信号不足以替代现实结果。"],
  },
};

export function getTimingEventProfile(domain, realityContext = {}) {
  const profile = TIMING_EVENT_TAXONOMY[domain];
  if (!profile) return null;
  const relationshipStatus = String(realityContext?.relationshipStatus ?? "");
  if (domain !== "marriage") return profile;
  if (relationshipStatus === "married" || relationshipStatus === "separated") {
    return {
      ...profile,
      title: "既有婚姻的阶段复核",
      summary: "已婚或分居状态下，观察关系协商、家庭安排与婚姻阶段变化",
      conditions: ["已明确为既有婚姻；先核对本次是问婚史、关系走向还是婚姻安排"],
      counterEvidence: ["已婚状态不应再直接输出初婚年份；若问婚史需提供或核对已发生年份。"],
    };
  }
  if (relationshipStatus === "divorced") {
    return {
      ...profile,
      title: "再婚或关系重建",
      summary: "离异状态下，观察新的稳定关系、再婚安排或关系重建的候选窗口",
      conditions: ["已明确为离异；需结合是否已有新对象、再婚意愿与现实安排"],
      counterEvidence: ["离异后的候选窗口只作再婚或关系重建观察，不应回写为第一次结婚年份。"],
    };
  }
  return profile;
}

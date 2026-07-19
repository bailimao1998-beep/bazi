/*
 * 聊天应期入口：只负责识别问题与兼容旧调用；逐年事实、证据去重和窗口排序
 * 统一由 domain/timing 引擎完成，避免聊天层再维护另一套断年逻辑。
 */
import { buildTimingWindows } from "../../../domain/timing/buildTimingWindows.js";

const TIMING_DOMAIN_RULES = [
  { key: "marriage", topic: /结婚|婚期|正缘|对象|嫁|娶|脱单|复合|感情.{0,6}(来|开始|出现)|遇到.{0,4}(人|缘)/ },
  { key: "relationshipChange", topic: /离婚|分居|分手|感情.{0,6}(破裂|结束|危机)|婚姻.{0,6}(危机|破裂|结束)/ },
  { key: "children", topic: /孩子|子女|怀孕|生育|生娃|添丁|要娃|备孕/ },
  { key: "career", topic: /升职|提拔|转正|编制|考公|事业.{0,6}(起|顺|突破)|工作.{0,6}(转机|突破)|名分|跳槽|换岗|入职|项目/ },
  { key: "wealth", topic: /发财|赚大钱|财运.{0,6}(来|好转|爆发)|买房|置业|翻身|暴富|回款|收入|投资/ },
  { key: "movement", topic: /搬家|迁移|异地|出国|换城市|换地方|出差|搬迁/ },
  { key: "fortune", topic: /好运|转运|顺起来|时来运转|翻盘|运气.{0,4}(好|来)|低谷.{0,4}(结束|过去)/ },
];
const TIME_WORDS = /什么时候|何时|哪一?年|几岁|多大|多久|应期|哪几年|未来.{0,4}年/;

export function detectTimingDomains(question = "") {
  const text = String(question);
  if (!TIME_WORDS.test(text)) return [];
  return TIMING_DOMAIN_RULES.filter((rule) => rule.topic.test(text)).map((rule) => rule.key);
}

export function buildTimingCandidates(options = {}) {
  return buildTimingWindows(options);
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
          /恋爱中|交往中|有对象/.test(text) ? "dating" :
            /未婚|单身/.test(text) ? "unmarried" : "");
  return {
    relationshipStatus,
    familyPlanningStatus: supplied.familyPlanningStatus || /备孕|怀孕中|已有孩子|二胎|生育计划/.test(text),
    careerStatus: supplied.careerStatus || /在职|工作中|上班|有项目|求职中|考公|考试中/.test(text),
    financialContext: supplied.financialContext || /经营|投资|回款|签合同|买房|贷款|收入项目/.test(text),
    movementContext: supplied.movementContext || /准备搬家|正在搬家|出差安排|异地工作|出国安排|换城市/.test(text),
  };
}

const DOMAIN_LABELS = {
  marriage: "婚恋",
  relationshipChange: "关系重大考验",
  children: "子女推进",
  career: "事业名分与交付",
  wealth: "财务资源与执行",
  movement: "迁移与环境调整",
  fortune: "阶段性资源承接",
};
const RELATIONSHIP_STATUS_LABELS = {
  married: "已婚", separated: "分居/协商中", divorced: "离异", dating: "有稳定对象", unmarried: "未婚", unknown: "婚史待核",
};

export function formatTimingCandidates(candidates) {
  if (!candidates) return "";
  return Object.entries(candidates)
    .map(([domain, years]) => {
      const rows = years
        .map((entry) => {
          const primary = entry.primaryEvidence?.slice(0, 3).join("、") || entry.mechanisms.slice(0, 3).join("、");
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

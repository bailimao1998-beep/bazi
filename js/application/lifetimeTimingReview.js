import { buildBaziDomainCase } from "../domain/case/buildBaziCaseEngine.js";
import { resolveCaseDomain } from "../domain/case/domainCaseDefinitions.js";
import {
  detectCaseDomains,
  detectTimingDomains,
  resolveRelationshipIntentFromQuestion,
} from "../services/ai/chat/buildTimingCandidates.js";

const EVENT_DOMAINS = ["marriage", "children", "career", "wealth", "study", "family"];
const EVENT_TIME = /什么时候|何时|何年|哪(?:一)?年|哪几年|几岁|多大|多久|应期|当年|那年|这一年|今年|明年|后年|未来|一生|这辈子|\d{4}\s*年/;
const MAJOR_EVENTS = /大事|大变动|人生转折|大变故|重大变故|大坎/;

export function resolveLifetimeTimingRequest(question) {
  if (MAJOR_EVENTS.test(question)) return EVENT_DOMAINS;
  if (!EVENT_TIME.test(question)) return [];
  const timing = detectTimingDomains(question);
  const domains = timing.length ? timing : detectCaseDomains(question);
  return /再婚|二婚|复婚/.test(question) && !domains.includes("marriage")
    ? [...domains, "marriage"]
    : domains;
}

export function readTimingBirthYear(workspace) {
  const chart = workspace?.chart;
  return Number((chart?.calendar?.originalSolarDate ?? chart?.input?.birthDate)?.slice(0, 4));
}

export function collectLifetimeTimingCases({ workspace, domains, currentYear, question = "", marriageOnly = false }) {
  const chart = workspace?.chart;
  const features = workspace?.natalImageReport?.featureVector;
  const birthYear = readTimingBirthYear(workspace);
  if (!birthYear || !features?.dayMaster?.stem) return null;
  const luckCycles = chart?.luckCycles?.cycles ?? [];
  const endYears = luckCycles.map((cycle) => Number.isFinite(cycle.endMonthIndexExclusive)
    ? Math.floor((cycle.endMonthIndexExclusive - 1) / 12)
    : Number(cycle.endYear)).filter(Number.isFinite);
  const lastYear = Math.min(birthYear + 120, Math.max(birthYear, ...endYears));
  const cases = domains.filter((domain) => resolveCaseDomain(domain)).flatMap((domain) => {
    const result = buildBaziDomainCase({
      domain,
      birthYear,
      currentYear,
      fromYear: birthYear,
      toYear: lastYear,
      fullTimeline: true,
      pillars: features.pillars,
      dayStem: features.dayMaster.stem,
      relationshipRoleProfile: features.relationshipRoleProfile,
      domainWorkingAxes: features.domainWorkingAxes,
      relationshipIntent: marriageOnly ? "marriage_timing" : domain === "relationshipChange"
        ? "relationship_change" : resolveRelationshipIntentFromQuestion(question),
      luckCycles,
    });
    return (result?.subjects ?? (result ? [result] : [])).map((entry) => ({
      ...entry,
      // 婚育、职业、财务按年龄筛候选，逐年结构仍覆盖完整排盘。
      timeline: ["marriage", "relationshipChange", "children", "career", "wealth"].includes(domain)
        ? entry.timeline.filter((year) => year.year >= birthYear + 16)
        : entry.timeline,
    }));
  });
  return { birthYear, lastYear, cases };
}

export function resolveLifetimeTimingScope(question) {
  if (/过去|以前|曾经|当年|那年|哪(?:一)?年.{0,8}(?:的|过)[？?。！!，,\s]*$|生的孩子|升的职|出的事|发生的大事/.test(question)) return "past";
  if (/未来|以后|将来|今后/.test(question)) return "future";
  return "both";
}

export function buildLifetimeTimingReview({ workspace, domains, currentYear, question, scope, years = [] }) {
  const review = collectLifetimeTimingCases({ workspace, domains, currentYear, question });
  if (!review) return "## 全程应期复核\n请先完成排盘，再核对事件年份。";
  const { birthYear, lastYear, cases } = review;
  if (!cases.length) return "## 全程应期复核\n当前规则尚未覆盖所问事项，需单独复核。";
  const selected = new Set(years);
  const parts = [
    "## 全程应期复核",
    `按现有命盘从 ${birthYear} 年逐年比较至 ${lastYear} 年。结果分主题与时间方向呈现。超出已排大运的年份另行复核。`,
  ];
  if (years.length) parts.push(`本次按提问核对 ${years.length === 1 ? `${years[0]} 年` : `${years[0]}–${years.at(-1)} 年内所问年份`}。`);
  const relevantCases = cases.filter(({ subject }) => matchesFamilySubject(question, subject));
  const periods = [
    { title: "既往应期复核", visible: scope !== "future", includes: (year) => year < currentYear },
    { title: "当前流年复核", visible: true, includes: (year) => year === currentYear },
    { title: "未来应期候选", visible: scope !== "past", includes: (year) => year > currentYear },
  ];
  for (const period of periods) {
    if (!period.visible || (years.length && !years.some(period.includes))) continue;
    const lines = relevantCases.flatMap((item) => {
      const timeline = item.timeline.filter(({ year }) => period.includes(year) && (!selected.size || selected.has(year)));
      return formatDomainCandidates(item, timeline, years.length === 1);
    });
    parts.push(`## ${period.title}\n${lines.join("\n") || "本段暂无证据充分的候选。"}`);
  }
  if (domains.some((domain) => !resolveCaseDomain(domain))) {
    parts.push("所问事项中有当前规则尚未覆盖的类型，需要单独复核，无法从其他主题借用年份。");
  }
  const boundary = domains.includes("children")
    ? "子女、家庭规划和后辈事务需分别核实，怀孕或出生年份需以实际记录确认。"
    : "已发生的事件以当事人确认的事实为准。";
  parts.push(`## 现实核对\n以上年份用于核对是否发生相应事项。${boundary}`);
  return parts.join("\n\n");
}

function matchesFamilySubject(question, subject) {
  if (!subject) return true;
  if (/爸妈|父母|家人/.test(question)) return true;
  if (/父亲|爸爸/.test(question)) return subject.label.includes("父");
  if (/母亲|妈妈/.test(question)) return subject.label.includes("母");
  return true;
}

function formatDomainCandidates(item, timeline, singleYear) {
  const rank = { settlement_candidate: 2, progress: 1, pressure: 2, adjustment: 1 };
  const strongest = (categories) => timeline.filter((year) => categories.includes(year.classification.category))
    .sort((a, b) => rank[b.classification.category] - rank[a.classification.category] ||
      b.classification.structuralRank - a.classification.structuralRank || a.year - b.year)[0];
  const rows = singleYear ? timeline : [
    strongest(["settlement_candidate", "progress"]),
    strongest(["pressure", "adjustment"]),
  ].filter(Boolean);
  return rows.map((year) => {
    const evidence = year.evidence.slice(0, 2).map(({ text }) => text).join("、");
    const condition = year.conditions[0] || item.verification;
    const counter = year.counterEvidence[0] || item.counterEvidence;
    const transition = year.luckSegments.length > 1
      ? `交运分段：${year.luckSegments.map(({ label, months }) => `${label}运约 ${months} 个月`).join("，")}。`
      : "";
    return `- **${year.year} 年 ${year.ganZhi}｜${item.subject?.label || item.domainLabel}·${year.classification.label}**。${transition}依据：${evidence || "当年缺少独立作用链"}。核对：${condition} 反证：${counter}`;
  });
}

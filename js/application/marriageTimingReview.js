import { collectLifetimeTimingCases } from "./lifetimeTimingReview.js";

const REVIEW_RANK = { settlement_candidate: 3, progress: 2, adjustment: 1 };

export function resolveMarriageReviewScope(question = "") {
  const request = question.replace(/(?:已经|已|刚)离婚|离婚了|离过婚|离婚前/g, "");
  if (/再婚|二婚|复婚|离婚|分手|什么时候.{0,3}(有孩子|怀孕|生育)/.test(request)) return null;
  if (!/结(?:的)?婚|成婚|婚期|婚嫁|领(?:的)?证|办婚礼/.test(question)) return null;
  if (!/什么时候|何时|何年|哪.{0,1}年|几岁|多大|婚期|当年|那年|这一年|那时候|今年|明年|后年|一生|这辈子|\d{4}|\d+\s*(?:虚岁|周岁|岁)/.test(question)) return null;
  if (/过去|以前|曾经|结的婚|领的证|(?:结婚|领证)的(?:[？?。！!，,\s]|$)|哪.{0,1}年.{0,6}(?:结过婚|领过证)|当年|那年|那时候/.test(question)) return "past";
  if (/未来|以后|将来|还没结婚|尚未结婚|未婚|没结过婚/.test(question)) return "future";
  if (/已婚|已领证|结过婚|已经结婚|结婚了|婚后|离异/.test(question) || request !== question) return "past";
  return "both";
}

export function buildMarriageTimingReview({ workspace, scope, currentYear, years = [] }) {
  const review = collectLifetimeTimingCases({ workspace, domains: ["marriage"], currentYear, marriageOnly: true });
  if (!review) {
    return "## 婚期复核\n当前命盘缺少有效的出生年份或原局资料，请先完成排盘。";
  }

  const { birthYear, lastYear: lastLuckYear, cases } = review;
  const firstReviewYear = birthYear + 16;
  const fromYear = Math.max(firstReviewYear, scope === "future" ? currentYear : firstReviewYear,
    years.length ? Math.min(...years) : firstReviewYear);
  const toYear = Math.min(lastLuckYear, scope === "past" ? currentYear : lastLuckYear,
    years.length ? Math.max(...years) : Infinity);
  if (fromYear > toYear) {
    return "## 婚期复核\n所问年份超出本次可复核范围，请核对问题指向的是既往婚史还是未来婚期。";
  }

  const selectedYears = new Set(years);
  const timeline = (cases[0]?.timeline ?? []).filter(({ year }) =>
    year >= fromYear && year <= toYear && (!selectedYears.size || selectedYears.has(year)));
  const past = timeline.filter((entry) => entry.year <= currentYear);
  const future = timeline.filter((entry) => entry.year > currentYear);
  const parts = [
    "## 婚期复核",
    years.length === 1
      ? `本次核对 ${years[0]} 年的婚恋结构与现实条件。`
      : `从 ${fromYear} 年逐年复核至 ${toYear} 年，按证据强弱分开呈现既往和未来。`,
  ];
  parts.push(`已比较全盘 ${birthYear}–${lastLuckYear} 年的年度结构；婚期候选从 ${firstReviewYear} 年起筛选。`);
  if (scope !== "future") {
    parts.push(formatReviewPeriod("既往婚史复核（截至当前流年）", past, years.length === 1));
  } else if (past.length) {
    parts.push(formatReviewPeriod("当前流年复核", past, true));
  }
  if (scope !== "past" && (future.length || scope === "future")) {
    parts.push(formatReviewPeriod("未来婚恋窗口", future, years.length === 1));
  }
  return parts.join("\n\n");
}

function formatReviewPeriod(title, timeline, singleYear) {
  const rows = singleYear ? timeline : timeline
    .filter(({ classification }) => REVIEW_RANK[classification.category])
    .sort((a, b) => REVIEW_RANK[b.classification.category] - REVIEW_RANK[a.classification.category] ||
      b.classification.structuralRank - a.classification.structuralRank || a.year - b.year)
    .slice(0, 3);
  if (!rows.length) return `## ${title}\n本段暂无足够证据列出婚期候选。`;

  const lines = rows.map(({ year, ganZhi, classification, evidence }) => {
    const settlement = classification.category === "settlement_candidate";
    const interpretation = settlement
      ? "可优先核对是否已有稳定对象，并有领证、婚礼或共同生活安排"
      : "复核当年是否只有交往推进、关系调整，或没有相关事件，婚期证据仍不足";
    const facts = evidence.slice(0, 4).map((item) => item.text).join("。");
    return `- **${year} 年 ${ganZhi}｜${classification.label}**。\n  依据：${facts || "当年未形成可复核的婚恋作用链"}。\n  复核：${interpretation}。若没有实际婚嫁安排，保留为关系线索。`;
  });
  return [`## ${title}`, ...lines].join("\n");
}

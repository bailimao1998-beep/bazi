import { calculateBazi } from "../domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../domain/natal/reports/buildNatalImageReport.js";
import { buildLuckImageReport } from "../domain/transit/reports/buildLuckImageReport.js";
import { buildYearImageReport } from "../domain/transit/reports/buildYearImageReport.js";
import { buildMonthImageReport } from "../domain/transit/reports/buildMonthImageReport.js";
import { resolveTransitSelection } from "../domain/transit/currentTransitSelection.js";

export const BAZI_WORKSPACE_VERSION = "bazi-workspace-v1";

export const BAZI_CORE_CAPABILITIES = Object.freeze([
  { id: "chart", label: "排盘", description: "出生信息、四柱与基础关系" },
  { id: "natal", label: "原局", description: "一句话总览、证据链与专业复核" },
  { id: "transit", label: "岁运", description: "大运、流年与流月联动" },
  { id: "chat", label: "问答", description: "基于当前命盘继续追问" },
]);

/*
 * 页面唯一的命盘工作区构建入口。
 *
 * domain 只计算自己的事实和报告；app 只负责状态与交互。所有跨域编排都
 * 收在 application 层，避免页面控制器继续复制排盘、原局和岁运计算链。
 */
export function buildBaziWorkspace({ input = {}, locations } = {}) {
  const normalizedInput = normalizeWorkspaceInput(input);
  const chart = calculateBazi(normalizedInput, { locations });
  const baseBaziViewModel = buildBaseBaziViewModel(chart);
  const natalImageReport = buildNatalImageReport({ chart, baseBaziViewModel });

  return rebuildBaziWorkspaceTransit({
    workspace: {
      version: BAZI_WORKSPACE_VERSION,
      input: normalizedInput,
      chart,
      baseBaziViewModel,
      natalImageReport,
    },
    input: normalizedInput,
  });
}

/*
 * 切换大运、流年或流月时只重建岁运分支，原局事实保持不动。
 */
export function rebuildBaziWorkspaceTransit({ workspace = {}, input = {} } = {}) {
  const { chart, baseBaziViewModel, natalImageReport } = workspace;
  if (!chart || !baseBaziViewModel || !natalImageReport) {
    throw new Error("命盘工作区缺少排盘或原局结果，不能计算岁运。");
  }

  const normalizedInput = normalizeWorkspaceInput({ ...workspace.input, ...input });
  const targetYear = normalizedInput.targetYear;
  const selectedMonth = normalizedInput.selectedMonth;
  const luckImageReport = buildLuckImageReport({
    chart,
    baseBaziViewModel,
    natalImageReport,
    targetYear,
    selectedMonth,
  });
  const yearImageReport = buildYearImageReport({
    chart,
    baseBaziViewModel,
    natalImageReport,
    luckImageReport,
    targetYear,
  });
  const yearImageReports = buildYearImageReportsForCurrentLuck({
    chart,
    baseBaziViewModel,
    natalImageReport,
    luckImageReport,
    targetYear,
  });
  const buildMonthReport = (month) => dedupeMonthImageReportRelations(buildMonthImageReport({
    chart,
    baseBaziViewModel,
    natalImageReport,
    luckImageReport,
    yearImageReport,
    targetYear,
    selectedMonth: month,
  }));
  const monthImageReports = Array.from({ length: 12 }, (_, index) => buildMonthReport(index + 1));

  return {
    ...workspace,
    version: BAZI_WORKSPACE_VERSION,
    input: normalizedInput,
    luckImageReport,
    yearImageReport,
    yearImageReports,
    monthImageReport: monthImageReports[selectedMonth - 1],
    monthImageReports,
  };
}

export function normalizeSelectedMonth(value, fallback = 1) {
  const month = Number(value);
  if (!Number.isFinite(month)) return fallback;
  return Math.min(12, Math.max(1, Math.trunc(month)));
}

export function findLuckItemForYear(luckItems = [], targetYear) {
  const year = Number(targetYear);
  if (!Number.isFinite(year)) return null;
  return (Array.isArray(luckItems) ? luckItems : []).find((item) => {
    const [startYear, endYear] = parseYearRange(item?.yearRange);
    return Number.isFinite(startYear) && Number.isFinite(endYear) && year >= startYear && year <= endYear;
  }) ?? null;
}

export function firstYearOfRange(range = "") {
  const [start] = parseYearRange(range);
  return Number.isFinite(start) ? start : "";
}

function normalizeWorkspaceInput(input = {}) {
  return {
    ...input,
    ...resolveTransitSelection(input),
  };
}

function buildYearImageReportsForCurrentLuck({
  chart,
  baseBaziViewModel,
  natalImageReport,
  luckImageReport,
  targetYear,
} = {}) {
  const luckItems = Array.isArray(luckImageReport?.luckItems) ? luckImageReport.luckItems : [];
  const currentLuck = luckItems.find((item) => item?.isCurrent)
    ?? findLuckItemForYear(luckItems, targetYear)
    ?? luckItems[0];
  const [startYear, endYear] = parseYearRange(currentLuck?.yearRange);
  if (!Number.isFinite(startYear) || !Number.isFinite(endYear)) return [];

  return Array.from({ length: Math.max(1, endYear - startYear + 1) }, (_, index) =>
    buildYearImageReport({
      chart,
      baseBaziViewModel,
      natalImageReport,
      luckImageReport,
      targetYear: startYear + index,
    }));
}

function dedupeMonthImageReportRelations(report = {}) {
  const item = report.monthItem;
  if (!item) return report;
  return {
    ...report,
    monthItem: {
      ...item,
      relationToNatal: uniqueRelations(item.relationToNatal),
      relationToLuck: uniqueRelations(item.relationToLuck),
      relationToYear: uniqueRelations(item.relationToYear),
    },
  };
}

function uniqueRelations(relations = []) {
  const seen = new Set();
  return (Array.isArray(relations) ? relations : []).filter((relation) => {
    const key = [
      relation.type,
      relation.natalPillar ?? relation.luckGanZhi ?? relation.yearGanZhi ?? "",
      relation.natalBranch ?? relation.luckBranch ?? relation.yearBranch ?? "",
      relation.monthBranch ?? relation.sourceBranch ?? "",
    ].join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function parseYearRange(range = "") {
  const [start, end] = String(range).match(/\d{3,4}/g)?.map(Number) ?? [];
  return [start, end];
}

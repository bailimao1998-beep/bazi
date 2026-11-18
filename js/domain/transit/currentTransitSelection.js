import { getSolarMonthContext } from "../bazi/pillarMath.js";

// 岁运沿用排盘的北京时间与节气口径，第 1 流月为立春起的寅月。
export function getCurrentTransitSelection(now = new Date()) {
  const local = new Date(now.getTime() + 480 * 60000);
  const { current, next } = getSolarMonthContext({
    year: local.getUTCFullYear(),
    month: local.getUTCMonth() + 1,
    day: local.getUTCDate(),
    hour: local.getUTCHours(),
    minute: local.getUTCMinutes(),
  });
  const boundary = local.getTime() >= next.localMs ? next : current;
  return {
    targetYear: boundary.year - (boundary.name === "小寒" ? 1 : 0),
    selectedMonth: "寅卯辰巳午未申酉戌亥子丑".indexOf(boundary.branch) + 1,
  };
}

export function resolveTransitSelection(input = {}, now = new Date()) {
  const defaults = getCurrentTransitSelection(now);
  const year = parseSelection(input.targetYear);
  const month = parseSelection(input.selectedMonth);
  return {
    targetYear: Number.isFinite(year) ? Math.trunc(year) : defaults.targetYear,
    selectedMonth: Number.isFinite(month)
      ? Math.min(12, Math.max(1, Math.trunc(month)))
      : defaults.selectedMonth,
  };
}

function parseSelection(value) {
  if (value == null || String(value).trim() === "") return NaN;
  return Number(value);
}

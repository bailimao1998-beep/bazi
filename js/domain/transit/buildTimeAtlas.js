/*
 * 确定性时间图谱：治理"断命时间偏差"的地基。
 * AI 心算年份↔干支、心推某年所在大运是时间错位的主要来源——
 * 本模块把这两件事算死：未来N年干支对照表 + 大运起止年表 + 交运信息。
 * 注入提示词后配合硬规则：凡提及年份一律查表，禁止心算。
 */
import { createMonthPillar } from "../bazi/pillarMath.js";
import { getTenGod, branchMainStem } from "../bazi/tenGods.js";

const STEMS = [..."甲乙丙丁戊己庚辛壬癸"];
const BRANCHES = [..."子丑寅卯辰巳午未申酉戌亥"];

export function yearGanZhiOf(year) {
  const y = Math.trunc(Number(year));
  if (!Number.isFinite(y)) return "";
  return `${STEMS[((y - 4) % 10 + 10) % 10]}${BRANCHES[((y - 4) % 12 + 12) % 12]}`;
}

/*
 * 某年的12个流月表：干支、公历日期区间（真节气边界）、对日主的十神。
 * 月级断语的唯一时间词源——AI严禁自行心算流月干支或按公历月对位。
 */
export function buildMonthTable(year, dayStem = "") {
  const months = [];
  for (let index = 1; index <= 12; index += 1) {
    try {
      const pillar = createMonthPillar(year, index, "流月");
      months.push({
        month: index,
        ganZhi: pillar.label ?? `${pillar.stem}${pillar.branch}`,
        dateRange: pillar.meta?.flowMonthRange?.dateRangeLabel ?? "",
        ...(dayStem
          ? {
              stemTenGod: getTenGod(dayStem, pillar.stem),
              branchTenGod: getTenGod(dayStem, branchMainStem(pillar.branch)),
            }
          : {}),
      });
    } catch {
      // 单月失败不阻断整表
    }
  }
  return months;
}

export function buildTimeAtlas({ chart, fromYear, span = 16, monthYears = [] } = {}) {
  const start = Number.isFinite(Number(fromYear))
    ? Math.trunc(Number(fromYear)) - 1
    : new Date().getFullYear() - 1;

  const cycles = Array.isArray(chart?.luckCycles?.cycles) ? chart.luckCycles.cycles : [];

  const years = [];
  for (let year = start; year < start + span; year += 1) {
    const cycle = cycles.find((entry) => year >= entry.startYear && year <= entry.endYear);
    years.push({
      year,
      ganZhi: yearGanZhiOf(year),
      luck: cycle ? cycle.label : "",
    });
  }

  // 月级图谱：默认覆盖 fromYear 与次年，外加调用方指定的年份（如用户问到的年）
  const dayMaster = chart?.dayMaster;
  const dayStem = (typeof dayMaster === "string" ? dayMaster : dayMaster?.stem)
    ?? chart?.pillars?.day?.stem ?? "";
  const monthYearSet = [...new Set([
    start + 1,
    start + 2,
    ...monthYears.map((y) => Math.trunc(Number(y))).filter(Number.isFinite),
  ])].sort();
  const months = {};
  for (const year of monthYearSet.slice(0, 5)) {
    months[year] = buildMonthTable(year, dayStem);
  }

  return {
    note: "流年以立春为分界（立春前属上一流年）；流月以节气为分界，月表中的公历日期区间为准，不得按公历自然月对位；本表全部为系统精确计算，禁止另行心算。",
    years,
    months,
    luckCycles: cycles.map((entry) => ({
      label: entry.label,
      startAge: entry.startAge,
      endAge: entry.endAge,
      startYear: entry.startYear,
      endYear: entry.endYear,
    })),
    luckStartNote: chart?.luckCycles?.startNote ?? "",
  };
}

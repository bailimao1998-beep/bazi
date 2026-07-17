/*
 * 确定性配偶证据（杨氏口径）：
 * 感情问题断不准的根源之一是AI要自己从四柱推配偶星与应期，易错。
 * 本模块把这三件事算死给AI：
 *   1. 配偶星定位（四步顺序：夫妻宫→家里→体所合→相反五行）与虚实
 *   2. 夫妻宫全部关系（冲穿刑破合，被合=暗桃花候选）
 *   3. 应期候选年份（流年为配偶星或印星五行的年份，含大运背景）
 */
import { getTenGod, branchMainStem } from "../../bazi/tenGods.js";
import { buildMonthTable } from "../../transit/buildTimeAtlas.js";

// 地支六合与六冲对照（用于流月引动夫妻宫）
const BRANCH_COMBINE = { 子: "丑", 丑: "子", 寅: "亥", 亥: "寅", 卯: "戌", 戌: "卯", 辰: "酉", 酉: "辰", 巳: "申", 申: "巳", 午: "未", 未: "午" };
const BRANCH_CLASH = { 子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅", 卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳" };

const STEMS = [..."甲乙丙丁戊己庚辛壬癸"];
const BRANCHES = [..."子丑寅卯辰巳午未申酉戌亥"];
const STEM_ELEMENT = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};
const SEAL_GODS = ["正印", "偏印"];
const PILLAR_LABEL = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" };

function yearGanZhi(year) {
  const stem = STEMS[(year - 4) % 10];
  const branch = BRANCHES[(year - 4) % 12];
  return { stem, branch, label: `${stem}${branch}` };
}

function spouseStarsFor(gender) {
  return String(gender).toLowerCase() === "female" || gender === "女"
    ? ["正官", "七杀"]
    : ["正财", "偏财"];
}

export function buildSpouseEvidence({
  chart,
  natalImageReport,
  fromYear,
  horizon = 10,
} = {}) {
  const summary = natalImageReport?.natalAiEvidencePack?.chartSummary
    ?? natalImageReport?.natalDebug?.natalAiEvidencePack?.chartSummary;
  if (!summary?.pillars || !chart) return null;

  const pillars = summary.pillars;
  const gender = summary.gender ?? chart.input?.gender ?? "male";
  const dayStem = pillars.day?.stem ?? "";
  if (!dayStem) return null;

  const stars = spouseStarsFor(gender);

  // 1) 配偶星定位（宫→家→全盘），区分明透/主气/藏干
  const positions = [];
  for (const key of ["year", "month", "day", "hour"]) {
    const pillar = pillars[key];
    if (!pillar) continue;
    if (stars.includes(pillar.stemTenGod)) {
      positions.push({ pillar: PILLAR_LABEL[key], via: "天干明透", star: pillar.stemTenGod, char: pillar.stem });
    }
    if (stars.includes(pillar.branchMainTenGod)) {
      positions.push({ pillar: PILLAR_LABEL[key], via: "地支主气", star: pillar.branchMainTenGod, char: pillar.branch });
    }
    for (const hidden of Array.isArray(pillar.hiddenStems) ? pillar.hiddenStems : []) {
      if (hidden.role !== "主气" && stars.includes(hidden.tenGod)) {
        positions.push({ pillar: PILLAR_LABEL[key], via: `藏干${hidden.role}`, star: hidden.tenGod, char: hidden.stem });
      }
    }
  }

  const inPalace = positions.filter((item) => item.pillar === "日柱");
  const inHome = positions.filter((item) => ["日柱", "时柱"].includes(item.pillar));
  const transparent = positions.filter((item) => item.via === "天干明透");
  // 虚透：明透但全盘无同五行地支根（主气口径）
  const branchElements = new Set(
    ["year", "month", "day", "hour"]
      .map((key) => STEM_ELEMENT[branchMainStem(pillars[key]?.branch ?? "")] ?? null)
      .filter(Boolean),
  );
  const floating = transparent.filter((item) => !branchElements.has(STEM_ELEMENT[item.char]));

  const locateStep = inPalace.length
    ? "第一步命中：配偶星在夫妻宫（日支）"
    : inHome.length
      ? "第二步命中：配偶星在家里（日时）"
      : positions.length
        ? "配偶星在外层（年月），须结合宫位联动看"
        : "全盘不见配偶星，按体所合或相反五行定（星弱缘隐）";

  // 2) 夫妻宫关系
  const palaceBranch = pillars.day?.branch ?? "";
  const palaceRelations = (Array.isArray(chart.relations) ? chart.relations : [])
    .filter((relation) => (relation?.pillars ?? []).includes("日柱"))
    .map((relation) => ({
      type: relation.type,
      with: (relation.pillars ?? []).filter((name) => name !== "日柱").join("、"),
      members: (relation.members ?? []).join(""),
    }));
  const palaceCombined = palaceRelations.some((relation) => /六合|暗合|半合|三合/.test(relation.type));
  const palaceDamaged = palaceRelations.some((relation) => /六冲|六害|刑|六破/.test(relation.type));

  // 3) 应期候选：流年为配偶星五行或印星五行（印是家，家到人到）
  const startYear = Number.isFinite(Number(fromYear)) ? Math.trunc(Number(fromYear)) : new Date().getFullYear();
  const cycles = chart.luckCycles?.cycles ?? [];
  const dayElement = STEM_ELEMENT[dayStem];
  const palaceBranchForTiming = pillars.day?.branch ?? "";
  const timing = [];
  for (let offset = 0; offset < horizon; offset += 1) {
    const year = startYear + offset;
    const { stem, branch, label } = yearGanZhi(year);
    const stemGod = getTenGod(dayStem, stem);
    const branchGod = getTenGod(dayStem, branchMainStem(branch));
    const hits = [];
    let starTransparent = false;
    let palaceMoved = false;
    if (stars.includes(stemGod)) { hits.push(`流年天干${stem}为${stemGod}（配偶星明透）`); starTransparent = true; }
    if (stars.includes(branchGod)) hits.push(`流年地支${branch}主气为${branchGod}（配偶星支到）`);
    if (SEAL_GODS.includes(stemGod)) hits.push(`流年天干${stem}为${stemGod}（印到=家到）`);
    if (SEAL_GODS.includes(branchGod)) hits.push(`流年地支${branch}主气为${branchGod}（印到=家到）`);
    // 根承：流年支主气与日主同五行=日主得根，身弱者此年方有底气承接感情落地（禄刃到同理）
    if (STEM_ELEMENT[branchMainStem(branch)] === dayElement) {
      hits.push(`流年地支${branch}为日主之根（根承：自身能承接，身弱者感情多在此类年落地）`);
    }
    // 宫动：流年支合/冲夫妻宫（合=缘聚且可暗至，冲=关系变动）
    if (palaceBranchForTiming && BRANCH_COMBINE[branch] === palaceBranchForTiming) {
      hits.push(`流年支${branch}合夫妻宫${palaceBranchForTiming}（宫动缘聚；若星不透干则偏暗至——对方或已出现而未必公开、命主未必察觉）`);
      palaceMoved = true;
    }
    if (palaceBranchForTiming && BRANCH_CLASH[branch] === palaceBranchForTiming) {
      hits.push(`流年支${branch}冲夫妻宫${palaceBranchForTiming}（宫动变动方向）`);
      palaceMoved = true;
    }
    if (!hits.length) continue;

    const cycle = cycles.find((entry) => year >= entry.startYear && year <= entry.endYear);
    const luckContext = cycle
      ? `大运${cycle.label}（天干${getTenGod(dayStem, cycle.stem)}/支主气${getTenGod(dayStem, branchMainStem(cycle.branch))}）`
      : "";
    const grade = starTransparent
      ? "明透（关系可公开可见）"
      : palaceMoved
        ? "暗至（宫动星藏：可能有人已至而命主未察觉或未公开）"
        : "候选（支藏/根承/家到）";
    timing.push({ year, ganZhi: label, hits, luckContext, grade });
  }

  return {
    gender: String(gender).toLowerCase() === "female" || gender === "女" ? "女" : "男",
    spouseStars: stars,
    locateStep,
    positions: positions.slice(0, 8),
    floatingStars: floating.map((item) => `${item.char}（${item.star}，明透无根=虚透）`),
    palace: {
      branch: palaceBranch,
      relations: palaceRelations,
      combined: palaceCombined,
      combinedNote: palaceCombined ? "夫妻宫被合（含暗合半合）：暗中桃花/外力牵动候选" : "",
      damaged: palaceDamaged,
    },
    timingCandidates: timing,

    /*
     * 月级应期候选：对最近的应期候选年逐月算死——
     * 流月为配偶星（星到）、流月为印（家到）、流月支合/冲夫妻宫（宫动）。
     * 月份带节气边界的公历日期区间，杜绝"按公历月对位"的错乱。
     */
    monthlyCandidates: timing.slice(0, 3).map((candidate) => {
      const table = buildMonthTable(candidate.year, dayStem);
      const hits = [];
      for (const entry of table) {
        const reasons = [];
        if (stars.includes(entry.stemTenGod) || stars.includes(entry.branchTenGod)) {
          reasons.push("配偶星到（月）");
        }
        if (SEAL_GODS.includes(entry.stemTenGod) || SEAL_GODS.includes(entry.branchTenGod)) {
          reasons.push("印到=家到（月）");
        }
        const monthBranch = (entry.ganZhi ?? "").slice(1);
        if (palaceBranch && BRANCH_COMBINE[monthBranch] === palaceBranch) {
          reasons.push("流月合夫妻宫（缘聚方向）");
        }
        if (palaceBranch && BRANCH_CLASH[monthBranch] === palaceBranch) {
          reasons.push("流月冲夫妻宫（关系变动方向）");
        }
        if (reasons.length) {
          hits.push({ month: entry.month, ganZhi: entry.ganZhi, dateRange: entry.dateRange, reasons });
        }
      }
      return { year: candidate.year, months: hits };
    }),
    method: [
      "找配偶星顺序：1夫妻宫里找 2家里（日时）找 3都没有找体所合之字 4以与日主相反五行定",
      "应期口诀：配偶星或印星到的前后一年，两年内其一为婚恋应期候选；流年印星与配偶星同来为最强候选",
      "候选分级：明透=关系公开可见；暗至（宫动星藏）=对方或已出现而命主未必察觉/未公开；根承=身弱者自身能承接、感情多在此类年落地——身弱之命尤其重视根承年（日主得根之年常胜过官星虚透之年）",
      "以上为确定性计算结果，AI必须以此为准，不得自行另推配偶星或应期年份",
    ],
  };
}

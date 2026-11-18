import { branchMainStem, getTenGod } from "../bazi/tenGods.js";
import { IMAGERY_RULES } from "../../generated/imageryRuleBundle.js";
import { TIMING_DECLARATIVE_RULES } from "../../generated/timingRuleBundle.js";
import { getTimingEventProfile } from "./eventTaxonomy.js";
import { buildRelationshipYearAnalysis } from "./relationshipTimingEngine.js";
import { buildDomainAxisYearAnalysis } from "./domainAxisTimingEngine.js";

const STEMS = [..."甲乙丙丁戊己庚辛壬癸"];
const BRANCHES = [..."子丑寅卯辰巳午未申酉戌亥"];
const STEM_ELEMENT = { 甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土", 己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水" };
const BRANCH_ELEMENT = { 寅: "木", 卯: "木", 巳: "火", 午: "火", 申: "金", 酉: "金", 亥: "水", 子: "水", 辰: "土", 戌: "土", 丑: "土", 未: "土" };
const GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const WEALTH = new Set(["正财", "偏财"]);
const OFFICER = new Set(["正官", "七杀"]);
const OUTPUT = new Set(["食神", "伤官"]);
const RESOURCE = new Set(["正印", "偏印"]);
const PEER = new Set(["比肩", "劫财"]);
const COMBINES = [["子", "丑"], ["寅", "亥"], ["卯", "戌"], ["辰", "酉"], ["巳", "申"], ["午", "未"]];
const CLASHES = [["子", "午"], ["丑", "未"], ["寅", "申"], ["卯", "酉"], ["辰", "戌"], ["巳", "亥"]];
const HARMS = [["子", "未"], ["丑", "午"], ["寅", "巳"], ["卯", "辰"], ["申", "亥"], ["酉", "戌"]];
const PUNISHMENTS = [["寅", "巳"], ["巳", "申"], ["丑", "戌"], ["戌", "未"], ["子", "卯"]];
const BREAKS = [["子", "酉"], ["卯", "午"], ["辰", "丑"], ["未", "戌"], ["寅", "亥"], ["巳", "申"]];
const LU_BRANCH_BY_STEM = { 甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳", 己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子" };
const PILLAR_LABELS = { year: "年支", month: "月支", day: "日支", hour: "时支" };
const STORAGE_CONTENT = { 辰: "癸", 戌: "丁", 丑: "辛", 未: "乙" };
const FLOWER_BY_GROUP = { 申子辰: "酉", 寅午戌: "卯", 巳酉丑: "午", 亥卯未: "子" };
const RULE_DOMAINS = {
  marriage: ["spouse", "relationship", "timing"],
  relationshipChange: ["spouse", "relationship", "timing"],
  children: ["children", "family", "timing"],
  career: ["career", "learning", "timing"],
  wealth: ["wealth", "career", "timing"],
  movement: ["movement", "property", "timing"],
  fortune: ["fortune", "general", "timing"],
};

function yearPillar(year) {
  return {
    stem: STEMS[((year - 4) % 10 + 10) % 10],
    branch: BRANCHES[((year - 4) % 12 + 12) % 12],
  };
}

function isPair(pairs, left, right) {
  return pairs.some(([a, b]) => (a === left && b === right) || (a === right && b === left));
}

function branchRelations(left, right) {
  if (!left || !right) return [];
  const relations = [];
  if (left === right) relations.push("同支");
  if (isPair(COMBINES, left, right)) relations.push("合", "六合");
  if (isPair(CLASHES, left, right)) relations.push("冲");
  if (isPair(HARMS, left, right)) relations.push("害", "穿");
  if (isPair(PUNISHMENTS, left, right)) relations.push("刑");
  if (isPair(BREAKS, left, right)) relations.push("破");
  return relations;
}

function yearMonthRange(year) {
  return { start: year * 12, end: (year + 1) * 12 };
}

function resolveLuckSegments(year, luckCycles) {
  const range = yearMonthRange(year);
  return (Array.isArray(luckCycles) ? luckCycles : [])
    .map((cycle) => {
      const start = Number(cycle?.startMonthIndex);
      const end = Number(cycle?.endMonthIndexExclusive);
      if (Number.isFinite(start) && Number.isFinite(end)) {
        const months = Math.max(0, Math.min(range.end, end) - Math.max(range.start, start));
        return months > 0 ? { cycle, months } : null;
      }
      const inYearRange = year >= Number(cycle?.startYear) && year <= Number(cycle?.endYear);
      return inYearRange ? { cycle, months: 12 } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.months - a.months);
}

function pushSignal(signals, signal) {
  const priorIndex = signals.findIndex((item) => item.group === signal.group);
  if (priorIndex < 0) {
    signals.push(signal);
  } else if (signal.weight > signals[priorIndex].weight) {
    signals.splice(priorIndex, 1, signal);
  }
}

function primaryLuckGods(dayStem, segments) {
  return segments.map(({ cycle, months }) => ({
    cycle,
    months,
    stemGod: cycle?.stem ? getTenGod(dayStem, cycle.stem) : "",
    branchGod: cycle?.branch ? getTenGod(dayStem, branchMainStem(cycle.branch)) : "",
  }));
}

export function buildTimingFactMatrix({ pillars = {}, dayStem = "", luckCycles = [], birthYear, fromYear, toYear, minAge = 16, maxAge = 66 } = {}) {
  if (!dayStem || !Number.isFinite(Number(birthYear))) return [];
  const natalBranches = ["year", "month", "day", "hour"].map((key) => String(pillars[key]?.branch ?? "")).filter(Boolean);
  const natalBranchEntries = ["year", "month", "day", "hour"]
    .map((key) => ({ key, branch: String(pillars[key]?.branch ?? "") }))
    .filter((entry) => entry.branch)
    .map((entry) => ({ ...entry, mainGod: getTenGod(dayStem, branchMainStem(entry.branch)) }));
  const hiddenStems = ["year", "month", "day", "hour"].flatMap((key) => Array.isArray(pillars[key]?.hiddenStems) ? pillars[key].hiddenStems : []);
  const visibleStems = new Set(["year", "month", "day", "hour"].map((key) => pillars[key]?.stem).filter(Boolean));
  const start = Math.max(Number(birthYear) + minAge, Number(fromYear));
  const end = Math.min(Number(birthYear) + maxAge, Number(toYear));
  const rows = [];

  for (let year = start; year <= end; year += 1) {
    const { stem, branch } = yearPillar(year);
    const luckSegments = primaryLuckGods(dayStem, resolveLuckSegments(year, luckCycles));
    rows.push({
      year,
      ganZhi: `${stem}${branch}`,
      age: year - Number(birthYear) + 1,
      stem,
      branch,
      stemGod: getTenGod(dayStem, stem),
      branchGod: getTenGod(dayStem, branchMainStem(branch)),
      luckSegments,
      isLuckTransitionYear: luckSegments.length > 1,
      natalBranches,
      natalBranchEntries,
      hiddenStems,
      visibleStems,
    });
  }
  return rows;
}

function addStarSignals(signals, fact, gods, label) {
  if (gods.has(fact.stemGod)) {
    pushSignal(signals, { group: "year-star", layer: "year", weight: 3, text: `流年天干为${fact.stemGod}（${label}明透）` });
  }
  if (gods.has(fact.branchGod)) {
    pushSignal(signals, { group: "year-star-branch", layer: "year", weight: 1, text: `流年地支主气为${fact.branchGod}（${label}支到）` });
  }
  if (gods.has(fact.stemGod) && LU_BRANCH_BY_STEM[fact.stem] === fact.branch) {
    pushSignal(signals, { group: "year-star-root", layer: "year-root", weight: 3, text: `流年${fact.stem}${fact.branch}为${label}明透且临禄根（星透根实）` });
  }
  const repeatedLocations = (fact.natalBranchEntries ?? [])
    .filter((entry) => entry.branch === fact.branch && gods.has(entry.mainGod))
    .map((entry) => PILLAR_LABELS[entry.key] ?? `${entry.key}支`);
  if (repeatedLocations.length) {
    pushSignal(signals, { group: "natal-star-branch-repeat", layer: "natal-year", weight: 3, text: `流年${fact.branch}与原局${repeatedLocations.join("、")}同支重复，该处${label}被再次引动` });
  }
  const hiddenHit = fact.hiddenStems.find((entry) => gods.has(entry?.tenGod) && entry?.stem === fact.stem && !fact.visibleStems.has(entry.stem));
  if (hiddenHit) {
    pushSignal(signals, { group: "natal-hidden-activation", layer: "natal-year", weight: 3, text: `流年透出原局所藏${label}（透干引动）` });
  }
}

function addLuckStarSignals(signals, fact, gods, label) {
  const supported = fact.luckSegments.find(({ stemGod, branchGod }) => gods.has(stemGod) || gods.has(branchGod));
  if (supported) {
    pushSignal(signals, { group: "luck-star", layer: "luck", weight: 2, text: `大运${supported.cycle.label ?? `${supported.cycle.stem}${supported.cycle.branch}`}承接${label}` });
  }
  if (gods.has(fact.stemGod) && fact.luckSegments.some(({ stemGod, branchGod }) => gods.has(stemGod) || gods.has(branchGod))) {
    pushSignal(signals, { group: "year-luck-star-stack", layer: "year-luck", weight: 3, text: `流年与大运同见${label}，形成岁运同类承接` });
  }
}

function addPalaceSignals(signals, fact, palaceBranch, label, { allowClash = false } = {}) {
  if (!palaceBranch) return;
  const annualRelations = normalizeBranchRelationAliases(
    branchRelations(fact.branch, palaceBranch),
  ).filter((relation) => allowClash || ["六合", "同支"].includes(relation));
  for (const relation of annualRelations) {
    const tension = ["冲", "害/穿", "刑", "破"].includes(relation);
    pushSignal(signals, {
      group: `year-palace:${relation}`,
      layer: "year",
      weight: tension ? 3 : 2,
      text: `流年${relation === "同支" ? "与" : ""}${relation === "同支" ? label : `${relation}动${label}`}${relation === "同支" ? "同支重复" : tension ? "（关系模式变动信号）" : ""}`,
    });
  }
  const luckHit = fact.luckSegments.find(({ cycle }) =>
    normalizeBranchRelationAliases(branchRelations(cycle?.branch, palaceBranch)).some((relation) =>
      allowClash || ["六合", "同支"].includes(relation),
    ),
  );
  if (luckHit) {
    const relation = normalizeBranchRelationAliases(branchRelations(luckHit.cycle.branch, palaceBranch))[0] ?? "作用";
    pushSignal(signals, { group: "luck-palace", layer: "luck", weight: 2, text: `大运${relation}动${label}（背景承接）` });
  }
}

function normalizeBranchRelationAliases(relations) {
  const values = new Set(relations);
  const normalized = [];
  if (values.has("同支")) normalized.push("同支");
  if (values.has("六合") || values.has("合")) normalized.push("六合");
  if (values.has("冲")) normalized.push("冲");
  if (values.has("害") || values.has("穿")) normalized.push("害/穿");
  if (values.has("刑")) normalized.push("刑");
  if (values.has("破")) normalized.push("破");
  return normalized;
}

function addStorageSignal(signals, fact, dayStem, gods, label) {
  const hit = fact.natalBranches.find((natalBranch) => {
    const content = STORAGE_CONTENT[natalBranch];
    return content && isPair(CLASHES, fact.branch, natalBranch) && gods.has(getTenGod(dayStem, content));
  });
  if (hit) pushSignal(signals, { group: "storage-activation", layer: "natal-year", weight: 3, text: `流年冲开${hit}库，引动${label}` });
}

function addRelationshipSignals(signals, fact, context) {
  const spouseGods = context.spouseGods;
  addStarSignals(signals, fact, spouseGods, "配偶星");
  addLuckStarSignals(signals, fact, spouseGods, "配偶星");
  addPalaceSignals(signals, fact, context.dayBranch, "夫妻宫", { allowClash: true });
  addStorageSignal(signals, fact, context.dayStem, spouseGods, "配偶星");
  const flowers = context.flowers;
  if (flowers.has(fact.branch)) pushSignal(signals, { group: "flower", layer: "year", weight: 1, text: "流年桃花被引动" });
}

function addRelationshipPressureSignals(signals, fact, context) {
  if (context.relationshipPressureGods.has(fact.stemGod)) {
    pushSignal(signals, { group: "year-pressure", layer: "year", weight: 2, text: "流年出现关系受压十神" });
  }
  if (context.relationshipPressureGods.has(fact.branchGod)) {
    pushSignal(signals, { group: "year-pressure-branch", layer: "year", weight: 1, text: "流年地支主气带来关系压力" });
  }
  addPalaceSignals(signals, fact, context.dayBranch, "夫妻宫", { allowClash: true });
  addLuckStarSignals(signals, fact, context.relationshipPressureGods, "关系受压十神");
}

function addChildrenSignals(signals, fact, context) {
  addStarSignals(signals, fact, context.childGods, "子女星");
  addLuckStarSignals(signals, fact, context.childGods, "子女星");
  addPalaceSignals(signals, fact, context.hourBranch, "子女宫", { allowClash: true });
}

function addCareerSignals(signals, fact, context) {
  addStarSignals(signals, fact, OFFICER, "官杀（岗位名分）");
  addLuckStarSignals(signals, fact, OFFICER, "官杀（岗位名分）");
  if (RESOURCE.has(fact.stemGod)) pushSignal(signals, { group: "year-resource", layer: "year", weight: 2, text: "流年印星透出（学习、资质或文书承接）" });
  if (OUTPUT.has(fact.stemGod)) pushSignal(signals, { group: "year-output", layer: "year", weight: 2, text: "流年食伤透出（项目、表达或交付承接）" });
  addPalaceSignals(signals, fact, context.monthBranch, "事业环境位", { allowClash: true });
}

function addWealthSignals(signals, fact, context) {
  addStarSignals(signals, fact, WEALTH, "财星");
  addLuckStarSignals(signals, fact, WEALTH, "财星");
  addStorageSignal(signals, fact, context.dayStem, WEALTH, "财星");
  if (OUTPUT.has(fact.stemGod)) pushSignal(signals, { group: "year-output", layer: "year", weight: 1, text: "流年食伤透出（通过输出承接资源）" });
  addPalaceSignals(signals, fact, context.monthBranch, "事业与资源环境位", { allowClash: true });
}

function addMovementSignals(signals, fact, context) {
  const affected = [context.yearBranch, context.monthBranch].filter(Boolean);
  for (const palace of affected) addPalaceSignals(signals, fact, palace, "环境位", { allowClash: true });
  if (fact.isLuckTransitionYear) pushSignal(signals, { group: "luck-transition", layer: "luck", weight: 2, text: "交运年，环境与节奏需要分段观察" });
}

function addFortuneSignals(signals, fact, context) {
  const supportGods = context.strengthState === "weak" ? new Set([...RESOURCE, ...PEER]) : new Set([...WEALTH, ...OFFICER, ...OUTPUT]);
  addStarSignals(signals, fact, supportGods, "阶段承接星");
  addLuckStarSignals(signals, fact, supportGods, "阶段承接星");
  if (context.strengthState === "weak" && BRANCH_ELEMENT[fact.branch] === STEM_ELEMENT[context.dayStem]) {
    pushSignal(signals, { group: "year-root", layer: "year", weight: 2, text: "流年地支为日主得根，承接能力上升" });
  }
  if (context.strengthState === "weak" && GENERATES[STEM_ELEMENT[fact.stem]] === STEM_ELEMENT[context.dayStem]) {
    pushSignal(signals, { group: "year-resource-flow", layer: "year", weight: 1, text: "流年五行形成生扶链条" });
  }
}

function array(value) {
  return Array.isArray(value) ? value : [];
}

function expandAlternatives(values) {
  return array(values).flatMap((value) => String(value).split("|"));
}

function genderMatches(ruleGender, gender) {
  const value = String(ruleGender ?? "all").toLowerCase();
  if (!value || value === "all") return true;
  const normalized = String(gender ?? "").toLowerCase();
  return (value === "male" && (normalized === "male" || gender === "男")) ||
    (value === "female" && (normalized === "female" || gender === "女"));
}

function ruleRelationsForFact(fact) {
  const relations = new Set();
  for (const branch of fact.natalBranches) {
    branchRelations(fact.branch, branch).forEach((item) => relations.add(item));
  }
  for (const { cycle } of fact.luckSegments) {
    branchRelations(fact.branch, cycle?.branch).forEach((item) => relations.add(item));
  }
  if (fact.luckSegments.some(({ cycle }) => cycle?.stem === fact.stem && cycle?.branch === fact.branch)) relations.add("岁运并临");
  return relations;
}

function ruleFeaturesForFact(domain, fact, context) {
  const features = new Set();
  const timingGods = new Set([fact.stemGod, fact.branchGod, ...fact.luckSegments.flatMap(({ stemGod, branchGod }) => [stemGod, branchGod])]);
  if (domain === "marriage" || domain === "relationshipChange") {
    if ([...timingGods].some((god) => context.spouseGods.has(god))) features.add("配偶星");
    if (branchRelations(fact.branch, context.dayBranch).length) features.add("夫妻宫");
  }
  if (domain === "children" && [...timingGods].some((god) => context.childGods.has(god))) features.add("子女星");
  if (domain === "career") {
    if ([...timingGods].some((god) => OFFICER.has(god))) features.add("官杀");
    if ([...timingGods].some((god) => OUTPUT.has(god))) features.add("食伤做工");
  }
  if (domain === "wealth" && [...timingGods].some((god) => WEALTH.has(god))) features.add("财星");
  return features;
}

/*
 * 完整盲派规则库的年度执行入口：只采纳当年或当步大运出现的硬触发，
 * 不以提问关键词或泛领域标签给规则加分，防止“规则被召回”误当“该年应事”。
 */
function matchBlindRulesForFact(domain, fact, context, gender) {
  const supportedDomains = new Set(RULE_DOMAINS[domain] ?? []);
  const timingGods = new Set([fact.stemGod, fact.branchGod, ...fact.luckSegments.flatMap(({ stemGod, branchGod }) => [stemGod, branchGod])]);
  const timingStems = new Set([fact.stem, ...fact.luckSegments.map(({ cycle }) => cycle?.stem).filter(Boolean)]);
  const timingBranches = new Set([fact.branch, ...fact.luckSegments.map(({ cycle }) => cycle?.branch).filter(Boolean)]);
  const relations = ruleRelationsForFact(fact);
  const features = ruleFeaturesForFact(domain, fact, context);

  return IMAGERY_RULES
    .filter((rule) => !rule.researchOnly && rule.allowInUserAnswer !== false)
    .filter((rule) => genderMatches(rule.gender, gender))
    .filter((rule) => array(rule.domains).some((item) => supportedDomains.has(item)))
    .filter((rule) => {
      const scopes = array(rule.scopes);
      return scopes.includes("year") || scopes.includes("multiYear") || scopes.includes("luck");
    })
    .map((rule) => {
      const trigger = rule.trigger ?? {};
      const tenGodHits = expandAlternatives(trigger.tenGodsAny).filter((item) => timingGods.has(item));
      const relationHits = expandAlternatives(trigger.relationsAny).filter((item) => relations.has(item));
      const stemHits = expandAlternatives(trigger.stemsAny).filter((item) => timingStems.has(item));
      const branchHits = expandAlternatives(trigger.branchesAny).filter((item) => timingBranches.has(item));
      const featureHits = expandAlternatives(trigger.featuresAny).filter((item) => features.has(item));
      const tenGodAll = array(trigger.tenGodsAll);
      const allGroupsHit = tenGodAll.length > 0 && tenGodAll.every((group) => String(group).split("|").some((item) => timingGods.has(item)));
      const hardTriggerHits = tenGodHits.length + relationHits.length + stemHits.length + branchHits.length + (allGroupsHit ? tenGodAll.length : 0);
      // 完整规则库中的 featuresAny 属于原局软召回线索，不能单独把某一年抬成应期。
      // tenGodsAll 是硬条件：任一组未齐，即使同时命中其他软线索也不入年度窗口。
      if ((tenGodAll.length && !allGroupsHit) || !hardTriggerHits) return null;
      const matchedBy = [
        ...tenGodHits.map((item) => `十神:${item}`),
        ...relationHits.map((item) => `关系:${item}`),
        ...stemHits.map((item) => `天干:${item}`),
        ...branchHits.map((item) => `地支:${item}`),
        ...featureHits.map((item) => `结构:${item}`),
        ...(allGroupsHit ? tenGodAll.map((item) => `组合十神:${item}`) : []),
      ];
      if (!matchedBy.length) return null;
      return {
        id: rule.id,
        title: rule.title,
        priority: Number(rule.priority ?? 0),
        score: Number(rule.priority ?? 0) / 25 + hardTriggerHits * 2 + featureHits.length * 0.25,
        matchedBy,
        triggerAudit: {
          hardTriggerHits,
          requiredTenGodGroups: tenGodAll,
          allRequiredTenGodGroupsHit: !tenGodAll.length || allGroupsHit,
        },
        requires: array(rule.requires),
        weakeningConditions: array(rule.weakeningConditions),
        sourceRefs: array(rule.sourceRefs),
      };
    })
    .filter(Boolean)
    .sort((left, right) => right.score - left.score || right.priority - left.priority);
}

function relationMatches(expected, actualRelations) {
  const normalizedExpected = String(expected ?? "");
  if (actualRelations.has(normalizedExpected)) return true;
  if (normalizedExpected === "合") return actualRelations.has("六合");
  return false;
}

function conditionMatches(condition, fact, context) {
  if (!condition || typeof condition !== "object") return false;
  if (condition.type === "tenGod") {
    const gods = condition.source === "luck"
      ? fact.luckSegments.flatMap(({ stemGod, branchGod }) => [stemGod, branchGod])
      : condition.source === "year"
        ? [fact.stemGod, fact.branchGod]
        : [];
    return array(condition.value).some((item) => gods.includes(item));
  }
  if (condition.type === "relation" && condition.source === "year") {
    const targetBranch = condition.target === "dayBranch"
      ? context.dayBranch
      : condition.target === "monthBranch"
        ? context.monthBranch
        : condition.target === "hourBranch"
          ? context.hourBranch
          : "";
    if (!targetBranch) return false;
    const relations = new Set(branchRelations(fact.branch, targetBranch));
    return array(condition.relation).some((item) => relationMatches(item, relations));
  }
  if (condition.type === "relation" && condition.source === "luck") {
    const targetBranch = condition.target === "dayBranch" ? context.dayBranch : "";
    if (!targetBranch) return false;
    return fact.luckSegments.some(({ cycle }) => {
      const relations = new Set(branchRelations(cycle?.branch, targetBranch));
      return array(condition.relation).some((item) => relationMatches(item, relations));
    });
  }
  return false;
}

function countElements(pillars) {
  const counts = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const key of ["year", "month", "day", "hour"]) {
    const pillar = pillars?.[key] ?? {};
    const stemElement = STEM_ELEMENT[pillar.stem];
    const branchElement = BRANCH_ELEMENT[pillar.branch];
    if (stemElement) counts[stemElement] += 1;
    if (branchElement) counts[branchElement] += 1;
  }
  return counts;
}

function dominantElements(elementCounts) {
  const max = Math.max(...Object.values(elementCounts));
  return new Set(Object.entries(elementCounts).filter(([, count]) => count === max && count > 0).map(([element]) => element));
}

function timingGodsForFact(fact) {
  return [fact.stemGod, fact.branchGod, ...fact.luckSegments.flatMap(({ stemGod, branchGod }) => [stemGod, branchGod])].filter(Boolean);
}

function scoreMetrics(fact, context, condition) {
  const gods = new Set(timingGodsForFact(fact));
  const conditionItems = [...array(condition?.all), ...array(condition?.any)];
  const relationToDay = conditionItems.some((item) => item?.type === "relation" && item?.target === "dayBranch");
  return {
    targetIsDayBranch: relationToDay,
    spouseStarTriggered: [...gods].some((god) => context.spouseGods.has(god)),
    careerStarTriggered: [...gods].some((god) => OFFICER.has(god)),
    outputStarTriggered: [...gods].some((god) => OUTPUT.has(god)),
    luckAlsoTriggered: fact.luckSegments.some(({ stemGod, branchGod }) => {
      const active = [stemGod, branchGod];
      return active.some((god) => context.spouseGods.has(god) || OFFICER.has(god) || OUTPUT.has(god));
    }),
  };
}

function scoreDeclarativeRule(rule, fact, context, conditionMatched) {
  const base = Number(rule?.score?.base ?? 0);
  if (!base || !conditionMatched) return { score: 0, weight: 0, details: [] };
  const metrics = scoreMetrics(fact, context, rule.condition);
  const details = [];
  let raw = base;
  for (const item of array(rule?.score?.boost)) {
    if (metrics[item?.when]) {
      raw += Number(item?.value ?? 0);
      details.push(`加分条件：${item.when}`);
    }
  }
  const onlyWeakEvidence = !metrics.luckAlsoTriggered && !metrics.targetIsDayBranch;
  for (const item of array(rule?.score?.reduce)) {
    if (item?.when === "onlyWeakEvidence" && onlyWeakEvidence) {
      raw += Number(item?.value ?? 0);
      details.push("削弱条件：单层证据");
    }
  }
  return { score: raw, weight: Math.max(1, Math.min(4, Math.round(raw / 20))), details };
}

const DOMAIN_TAGS = {
  marriage: ["relationship"], relationshipChange: ["relationship", "pressure"], children: ["family"],
  career: ["career"], wealth: ["wealth", "resource"], movement: ["movement"], fortune: [],
};
const DOMAIN_SYSTEM_TAGS = {
  marriage: ["relationship"], relationshipChange: ["relationship", "pressure"], children: ["family"],
  career: ["career", "pressure"], wealth: ["wealth", "resource"], movement: ["movement"], fortune: [],
};

function factTags(domain, fact) {
  const tags = new Set(DOMAIN_TAGS[domain] ?? []);
  const gods = new Set(timingGodsForFact(fact));
  if ([...gods].some((god) => OFFICER.has(god))) ["career", "pressure", "relationship"].forEach((tag) => tags.add(tag));
  if ([...gods].some((god) => WEALTH.has(god))) ["wealth", "resource", "relationship"].forEach((tag) => tags.add(tag));
  if ([...gods].some((god) => RESOURCE.has(god))) ["study", "support", "health"].forEach((tag) => tags.add(tag));
  if ([...gods].some((god) => OUTPUT.has(god))) ["career", "study", "social"].forEach((tag) => tags.add(tag));
  if ([...gods].some((god) => PEER.has(god))) ["social", "relationship", "wealth"].forEach((tag) => tags.add(tag));
  const relations = ruleRelationsForFact(fact);
  if (relations.has("冲")) ["movement", "pressure", "relationship"].forEach((tag) => tags.add(tag));
  if (relations.has("合") || relations.has("六合")) ["relationship", "wealth", "social"].forEach((tag) => tags.add(tag));
  if (["害", "刑", "穿"].some((item) => relations.has(item))) ["pressure", "health", "social"].forEach((tag) => tags.add(tag));
  return tags;
}

function systemRuleMatch(rule, domain, fact) {
  if (!String(rule?.sourceFile ?? "").includes("fortune-engine")) return null;
  const supportedTags = DOMAIN_SYSTEM_TAGS[domain] ?? [];
  if (supportedTags.length && !array(rule.tags).some((tag) => supportedTags.includes(tag))) return null;
  const condition = rule.condition ?? {};
  const gods = new Set(timingGodsForFact(fact));
  const relations = ruleRelationsForFact(fact);
  const tags = factTags(domain, fact);
  let matchedBy = [];
  if (array(condition.tenGods).some((god) => gods.has(god))) {
    matchedBy = array(condition.tenGods).filter((god) => gods.has(god)).map((god) => `岁运十神:${god}`);
  } else if (array(condition.relationTypes).some((type) => relationMatches(type, relations))) {
    matchedBy = array(condition.relationTypes).filter((type) => relationMatches(type, relations)).map((type) => `干支关系:${type}`);
  } else if (array(condition.specialTypes).some((type) => relations.has(type))) {
    matchedBy = array(condition.specialTypes).filter((type) => relations.has(type)).map((type) => `特殊关系:${type}`);
  } else if (condition.type && array(condition.pairs).some(([left, right]) => {
    const targets = [...fact.natalBranches, ...fact.luckSegments.map(({ cycle }) => cycle?.branch)];
    return targets.some((target) => ((fact.branch === left && target === right) || (fact.branch === right && target === left)) && relationMatches(condition.type, new Set(branchRelations(fact.branch, target))));
  })) {
    matchedBy = [`干支关系:${condition.type}`];
  } else if (array(condition.tags).length && array(condition.tags).every((tag) => tags.has(tag))) {
    matchedBy = array(condition.tags).map((tag) => `事件标签:${tag}`);
  }
  if (!matchedBy.length) return null;
  return {
    id: rule.id,
    title: rule.explanation ?? rule.id,
    score: 0,
    weight: 0,
    role: "rule-audit",
    matchedBy,
    requires: [rule.realityMapping].filter(Boolean),
    weakeningConditions: [rule.caution].filter(Boolean),
    sourceRefs: [{ sourceFile: rule.sourceFile }],
  };
}

function declarativeRuleAppliesToDomain(rule, domain) {
  if (String(rule?.sourceFile ?? "").includes("fortune-engine")) return true;
  const topic = String(rule?.topic ?? "");
  if (domain === "marriage" || domain === "relationshipChange") return topic.includes("relationship") || topic.includes("spouse");
  if (domain === "career") return topic.includes("career");
  if (domain === "wealth") return topic.includes("wealth");
  if (domain === "fortune") return topic === "year";
  return false;
}

function matchDeclarativeRulesForFact(domain, fact, context) {
  return TIMING_DECLARATIVE_RULES
    .filter((rule) => declarativeRuleAppliesToDomain(rule, domain))
    .map((rule) => {
      const systemMatch = systemRuleMatch(rule, domain, fact);
      if (systemMatch) return systemMatch;
      const when = rule.when ?? {};
      const whenMatched = (when.yearTenGod && fact.stemGod === when.yearTenGod) ||
        (when.dominantElement && context.dominantElements.has(when.dominantElement));
      const condition = rule.condition ?? {};
      const all = array(condition.all);
      const any = array(condition.any);
      const hasCondition = all.length > 0 || any.length > 0;
      const conditionMatched = hasCondition && (all.length === 0 || all.every((item) => conditionMatches(item, fact, context))) &&
        (any.length === 0 || any.some((item) => conditionMatches(item, fact, context)));
      if (!whenMatched && !conditionMatched) return null;
      const scoring = scoreDeclarativeRule(rule, fact, context, conditionMatched);
      const matchedBy = [
        ...(when.yearTenGod && fact.stemGod === when.yearTenGod ? [`年度十神:${when.yearTenGod}`] : []),
        ...(when.dominantElement && context.dominantElements.has(when.dominantElement) ? [`原局主气:${when.dominantElement}`] : []),
        ...(conditionMatched ? ["结构化岁运条件"] : []),
        ...scoring.details,
      ];
      return {
        id: rule.id,
        title: rule.title,
        score: scoring.score,
        weight: scoring.weight,
        role: scoring.weight ? "rule-score" : "natal-background",
        matchedBy,
        requires: [...array(rule.needVerify), ...(rule.timing?.text ? [rule.timing.text] : [])],
        weakeningConditions: array(rule.counterEvidence),
        sourceRefs: [{ sourceFile: rule.sourceFile }],
      };
    })
    .filter(Boolean)
    .sort((left, right) => right.score - left.score || right.matchedBy.length - left.matchedBy.length);
}

function addSignalsForDomain(domain, signals, fact, context) {
  if (domain === "marriage") addRelationshipSignals(signals, fact, context);
  else if (domain === "relationshipChange") addRelationshipPressureSignals(signals, fact, context);
  else if (domain === "children") addChildrenSignals(signals, fact, context);
  else if (domain === "career") addCareerSignals(signals, fact, context);
  else if (domain === "wealth") addWealthSignals(signals, fact, context);
  else if (domain === "study") addStudySignals(signals, fact, context);
  else if (domain === "movement") addMovementSignals(signals, fact, context);
  else if (domain === "fortune") addFortuneSignals(signals, fact, context);
}

function addStudySignals(signals, fact, context) {
  if (RESOURCE.has(fact.stemGod) || RESOURCE.has(fact.branchGod)) {
    pushSignal(signals, { group: "study-resource", layer: "year-study", weight: 2, text: "流年印星到，学习吸收、资料与师长资源主题被引动" });
  }
  if (OFFICER.has(fact.stemGod) || OFFICER.has(fact.branchGod)) {
    pushSignal(signals, { group: "study-officer", layer: "year-study", weight: 2, text: "流年官杀到，考试规则、资格要求与纪律压力主题被引动" });
  }
  if (fact.luckSegments.some((segment) => RESOURCE.has(segment.stemGod) || RESOURCE.has(segment.branchGod))) {
    pushSignal(signals, { group: "study-luck-resource", layer: "luck", weight: 2, text: "大运印星承接，适合复核学习、资格与资源积累背景" });
  }
}

function tierFor({ score, hasLuck, hasAnnual, missingRealityFacts }) {
  const base = score >= 7 && hasLuck && hasAnnual
    ? "岁运同向窗口"
    : score >= 5 && hasAnnual
      ? "流年强触发窗口"
      : "单层观察窗口";
  return missingRealityFacts.length ? `${base}（现实条件待核）` : base;
}

function relationshipTierFor(summary = {}, missingRealityFacts = []) {
  const baseLabel = {
    complete: "星、宫与大运完整接通",
    star_palace: "夫妻星与夫妻宫同年接通",
    stage_linked: "大运承接、流年继续引动",
    star_only: "关系星单点引动",
    palace_only: "夫妻宫单点引动",
    luck_background: "大运背景观察",
    inactive: "婚恋结构弱触发",
  }[summary.chainLevel] ?? "婚恋结构观察";
  const label = summary.chainDirection === "tension" &&
    ["complete", "star_palace"].includes(summary.chainLevel)
    ? "主线与夫妻宫同时受作用"
    : summary.chainDirection === "mixed" &&
      ["complete", "star_palace"].includes(summary.chainLevel)
      ? "主线与夫妻宫同时有推进与压力"
      : baseLabel;
  return missingRealityFacts.length ? `${label}（现实条件待核）` : label;
}

function domainAxisTierFor(summary = {}, missingRealityFacts = []) {
  const baseLabel = {
    complete: "领域主线、宫位与大运完整承接",
    node_palace: "领域主线与宫位同年共同受作用",
    stage_linked: "大运承接、流年继续触发领域主线",
    node_only: "领域主线单点引动",
    palace_only: "领域宫位单点引动",
    luck_background: "领域大运背景观察",
    inactive: "领域结构弱触发",
  }[summary.chainLevel] ?? "领域结构观察";
  const label = summary.chainDirection === "tension" && ["complete", "node_palace"].includes(summary.chainLevel)
    ? "领域主线与宫位同时受作用，现实调整较重"
    : summary.chainDirection === "mixed" && ["complete", "node_palace"].includes(summary.chainLevel)
      ? "领域主线与宫位同时有承接与压力"
      : baseLabel;
  return missingRealityFacts.length ? `${label}（现实条件待核）` : label;
}

export function buildTimingWindows({
  pillars = {}, dayStem = "", gender = "unknown", strengthState = "", birthYear,
  luckCycles = [], domains = [], currentYear = new Date().getFullYear(), realityContext = {}, horizon = 20,
  relationshipRoleProfile = null, domainWorkingAxes = null, fromYear: requestedFromYear, toYear: requestedToYear,
  includeAllYears = false,
} = {}) {
  if (!dayStem || !Number.isFinite(Number(birthYear)) || !Array.isArray(domains) || !domains.length) return null;
  const defaultFromYear = Math.max(Number(birthYear) + 16, Number(currentYear) - 6);
  const fromYear = Number.isFinite(Number(requestedFromYear))
    ? Math.max(Number(birthYear) + 16, Math.trunc(Number(requestedFromYear)))
    : defaultFromYear;
  const defaultToYear = fromYear + Math.max(1, Math.min(44, Number(horizon) || 20)) - 1;
  const toYear = Math.min(
    Number(birthYear) + 66,
    Number.isFinite(Number(requestedToYear))
      ? Math.trunc(Number(requestedToYear))
      : defaultToYear,
  );
  const genderKey = String(gender).toLowerCase();
  const spouseGods = genderKey === "female" || gender === "女" ? OFFICER : genderKey === "male" || gender === "男" ? WEALTH : new Set([...WEALTH, ...OFFICER]);
  const childGods = genderKey === "female" || gender === "女" ? OUTPUT : genderKey === "male" || gender === "男" ? OFFICER : new Set([...OFFICER, ...OUTPUT]);
  const relationshipPressureGods = genderKey === "female" || gender === "女" ? OUTPUT : genderKey === "male" || gender === "男" ? PEER : new Set([...OUTPUT, ...PEER]);
  const natalBranches = ["year", "month", "day", "hour"].map((key) => String(pillars[key]?.branch ?? ""));
  const context = {
    dayStem, strengthState, spouseGods, childGods, relationshipPressureGods,
    yearBranch: natalBranches[0], monthBranch: natalBranches[1], dayBranch: natalBranches[2], hourBranch: natalBranches[3],
    flowers: new Set([natalBranches[0], natalBranches[2]].map((base) => Object.entries(FLOWER_BY_GROUP).find(([group]) => group.includes(base))?.[1]).filter(Boolean)),
    dominantElements: dominantElements(countElements(pillars)),
    relationshipRoleProfile: relationshipRoleProfile ?? {},
  };
  const factMatrix = buildTimingFactMatrix({ pillars, dayStem, luckCycles, birthYear, fromYear, toYear });
  const result = {};

  for (const domain of domains) {
    const profile = getTimingEventProfile(domain, realityContext);
    if (!profile) continue;
    const missingRealityFacts = profile.requiredRealityFacts.filter((key) => !realityContext?.[key]);
    const rows = factMatrix.map((fact) => {
      const signals = [];
      addSignalsForDomain(domain, signals, fact, context);
      const relationshipAnalysis = ["marriage", "relationshipChange"].includes(domain) && relationshipRoleProfile
        ? buildRelationshipYearAnalysis({
            fact,
            pillars,
            dayStem,
            relationshipRoleProfile,
          })
        : null;
      const domainAxis = resolveDomainAxis(domain, domainWorkingAxes);
      const domainAxisAnalysis = !relationshipAnalysis && domainAxis
        ? buildDomainAxisYearAnalysis({
            fact,
            pillars,
            dayStem,
            axis: domainAxis,
          })
        : null;
      for (const signal of relationshipAnalysis?.signals ?? []) {
        pushSignal(signals, signal);
      }
      for (const signal of domainAxisAnalysis?.signals ?? []) {
        pushSignal(signals, signal);
      }
      const blindRules = matchBlindRulesForFact(domain, fact, context, gender);
      const declarativeRules = matchDeclarativeRulesForFact(domain, fact, context);
      const allMatchedRules = [
        ...declarativeRules.filter((rule) => rule.role === "rule-score" || rule.role === "natal-background"),
        ...blindRules,
        ...declarativeRules.filter((rule) => rule.role === "rule-audit"),
      ];
      const relationshipDomain = ["marriage", "relationshipChange"].includes(domain);
      const scoringRules = allMatchedRules
        .filter((item) => item.role !== "rule-audit" && item.role !== "natal-background")
        .filter((item) => !relationshipDomain || item.role === "rule-score")
        .slice(0, relationshipDomain ? 2 : 8);
      for (const rule of scoringRules) {
        pushSignal(signals, {
          group: `blind-rule:${rule.id}`,
          layer: rule.role === "rule-score" ? "rule-score" : "blind-rule",
          weight: Number(rule.weight ?? 1),
          text: `${rule.role === "rule-score" ? "结构化规则评分" : "盲派规则命中"}：${rule.title}`,
        });
      }
      const score = signals.reduce((sum, signal) => sum + signal.weight, 0);
      const hasAnnual = signals.some((signal) => signal.layer.includes("year") && signal.weight >= 2);
      const hasLuck = signals.some((signal) => signal.layer === "luck");
      const rulesForExplanation = allMatchedRules.slice(0, 12);
      const shouldInclude = score >= 4 && hasAnnual ||
        includeAllYears;
      return shouldInclude ? {
        year: fact.year,
        ganZhi: fact.ganZhi,
        age: fact.age,
        eventType: domain,
        eventTitle: profile.title,
        relationshipStatus: domain === "marriage" ? String(realityContext?.relationshipStatus ?? "unknown") || "unknown" : undefined,
        window: fact.isLuckTransitionYear ? `${fact.year}年交运前后分段` : `${fact.year}年`,
        mechanisms: signals.map((signal) => signal.text),
        evidence: signals.map(({ group, layer, weight, text }) => ({ group, layer, weight, text })),
        primaryEvidence: signals.filter((signal) => signal.weight >= 3).map((signal) => signal.text),
        supportingEvidence: signals.filter((signal) => signal.weight < 3).map((signal) => signal.text),
        score,
        tier: relationshipAnalysis
          ? relationshipTierFor(relationshipAnalysis.summary, missingRealityFacts)
          : domainAxisAnalysis
            ? domainAxisTierFor(domainAxisAnalysis.summary, missingRealityFacts)
            : tierFor({ score, hasLuck, hasAnnual, missingRealityFacts }),
        conditions: [...new Set([
          ...profile.conditions,
          ...(relationshipAnalysis?.conditions ?? []),
          ...(domainAxisAnalysis?.conditions ?? []),
          ...rulesForExplanation.flatMap((rule) => rule.requires),
        ])],
        counterEvidence: [...new Set([
          ...profile.counterEvidence,
          ...(relationshipAnalysis?.counterEvidence ?? []),
          ...(domainAxisAnalysis?.counterEvidence ?? []),
          ...rulesForExplanation.flatMap((rule) => rule.weakeningConditions),
        ])],
        missingRealityFacts,
        matchedRules: allMatchedRules.slice(0, 20),
        matchedRuleIds: [...new Set(allMatchedRules.map((rule) => rule.id))],
        matchedRuleCount: allMatchedRules.length,
        relationshipAnalysis,
        domainAxisAnalysis,
        ruleAudit: {
          scored: allMatchedRules.filter((rule) => rule.role === "rule-score").map((rule) => rule.id),
          background: allMatchedRules.filter((rule) => rule.role === "natal-background").map((rule) => rule.id),
          system: allMatchedRules.filter((rule) => rule.role === "rule-audit").map((rule) => rule.id),
        },
      } : null;
    }).filter(Boolean);
    if (rows.length) {
      const limit = ["marriage", "relationshipChange"].includes(domain) ? 20 : 10;
      result[domain] = rows
        .sort((a, b) => b.score - a.score || a.year - b.year)
        .slice(0, limit)
        .sort((a, b) => a.year - b.year);
    }
  }
  return Object.keys(result).length ? result : null;
}

function resolveDomainAxis(domain, domainWorkingAxes) {
  const axes = domainWorkingAxes?.axes ?? {};
  const key = {
    children: "children",
    career: "career",
    wealth: "wealth",
    study: "study",
  }[domain];
  const axis = key ? axes[key] : null;
  return axis?.primary && axis.status !== "unresolved" ? axis : null;
}

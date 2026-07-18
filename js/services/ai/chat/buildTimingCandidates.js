/*
 * 应期候选年表（确定性）：针对"什么时候结婚/有孩子/走好运/发财/升职"类
 * 长时间线问题，按盘面逐年扫描引动机制，产出候选年清单注入提示词。
 * AI 断应期只许从表中选年并引用机制——这是治"应期给错年"的根。
 */
import { branchMainStem, getTenGod } from "../../../domain/bazi/tenGods.js";

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

const STEM_ELEMENT = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};
const BRANCH_ELEMENT = {
  寅: "木", 卯: "木", 巳: "火", 午: "火", 申: "金", 酉: "金",
  亥: "水", 子: "水", 辰: "土", 戌: "土", 丑: "土", 未: "土",
};
const ELEMENT_GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };

const STEM_COMBINE = [
  ["甲", "己"], ["乙", "庚"], ["丙", "辛"], ["丁", "壬"], ["戊", "癸"],
];
const BRANCH_CLASH = [
  ["子", "午"], ["丑", "未"], ["寅", "申"], ["卯", "酉"], ["辰", "戌"], ["巳", "亥"],
];
const BRANCH_COMBINE = [
  ["子", "丑"], ["寅", "亥"], ["卯", "戌"], ["辰", "酉"], ["巳", "申"], ["午", "未"],
];
const STORAGE_CONTENT = { 辰: "癸", 戌: "丁", 丑: "辛", 未: "乙" };
const FLOWER_BY_GROUP = { 申子辰: "酉", 寅午戌: "卯", 巳酉丑: "午", 亥卯未: "子" };
const LU_BY_STEM = {
  甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳",
  己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子",
};

const WEALTH = new Set(["正财", "偏财"]);
const OFFICER = new Set(["正官", "七杀"]);
const OUTPUT = new Set(["食神", "伤官"]);
const RESOURCE = new Set(["正印", "偏印"]);
const PEER = new Set(["比肩", "劫财"]);

function inPair(pairs, a, b) {
  return pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

function yearGanZhi(year) {
  const offset = year - 4;
  return {
    stem: STEMS[((offset % 10) + 10) % 10],
    branch: BRANCHES[((offset % 12) + 12) % 12],
  };
}

const TIMING_DOMAIN_RULES = [
  { key: "marriage", label: "婚恋落地窗口", topic: /结婚|婚期|正缘|对象|嫁|娶|脱单|复合|感情.{0,6}(来|开始|出现)|遇到.{0,4}(人|缘)/ },
  { key: "relationshipChange", label: "关系重大考验窗口", topic: /离婚|分居|分手|感情.{0,6}(破裂|结束|危机)|婚姻.{0,6}(危机|破裂|结束)/ },
  { key: "children", label: "子女应期", topic: /孩子|子女|怀孕|生育|生娃|添丁|要娃|备孕/ },
  { key: "career", label: "事业应期", topic: /升职|提拔|转正|编制|考公|事业.{0,6}(起|顺|突破)|工作.{0,6}(转机|突破)|名分/ },
  { key: "wealth", label: "财运应期", topic: /发财|赚大钱|财运.{0,6}(来|好转|爆发)|买房|置业|翻身|暴富/ },
  { key: "fortune", label: "大势应期", topic: /好运|转运|顺起来|时来运转|翻盘|运气.{0,4}(好|来)|低谷.{0,4}(结束|过去)/ },
];

const TIME_WORDS = /什么时候|何时|哪一?年|几岁|多大|多久|应期|哪几年|未来.{0,4}年/;

export function detectTimingDomains(question = "") {
  const text = String(question);
  if (!TIME_WORDS.test(text)) return [];
  return TIMING_DOMAIN_RULES.filter((rule) => rule.topic.test(text)).map((rule) => rule.key);
}

export function buildTimingCandidates({
  pillars = {},
  dayStem = "",
  gender = "unknown",
  strengthState = "",
  birthYear,
  luckCycles = [],
  domains = [],
  currentYear = new Date().getFullYear(),
} = {}) {
  if (!dayStem || !Number.isFinite(Number(birthYear)) || !domains.length) return null;
  const birth = Number(birthYear);
  const fromYear = Math.max(birth + 16, currentYear - 6);
  const toYear = Math.min(birth + 66, fromYear + 44);

  const pillarKeys = ["year", "month", "day", "hour"];
  const visibleStems = new Set(
    pillarKeys.map((key) => String(pillars[key]?.stem ?? "")).filter(Boolean),
  );
  const natalBranches = pillarKeys.map((key) => String(pillars[key]?.branch ?? "")).filter(Boolean);
  const dayBranch = String(pillars.day?.branch ?? "");
  const hourBranch = String(pillars.hour?.branch ?? "");
  const hiddenEntries = pillarKeys.flatMap((key) =>
    (Array.isArray(pillars[key]?.hiddenStems) ? pillars[key].hiddenStems : [])
      .map((entry) => ({ stem: String(entry?.stem ?? ""), tenGod: String(entry?.tenGod ?? "") })),
  );
  const dayElement = STEM_ELEMENT[dayStem] ?? "";
  const luBranch = LU_BY_STEM[dayStem] ?? "";
  const flowers = new Set(
    [natalBranches[0], dayBranch]
      .map((base) => Object.entries(FLOWER_BY_GROUP).find(([group]) => group.includes(base))?.[1])
      .filter(Boolean),
  );

  const spouseGods = gender === "male" ? WEALTH : gender === "female" ? OFFICER : new Set([...WEALTH, ...OFFICER]);
  const childGods = gender === "male" ? OFFICER : gender === "female" ? OUTPUT : new Set([...OFFICER, ...OUTPUT]);
  // 关系受压的十神只用于筛出“需要核对的关系转折”，不等同于离婚事实。
  const relationshipPressureGods = gender === "female" ? OUTPUT : gender === "male" ? PEER : new Set([...OUTPUT, ...PEER]);
  const normalizedLuckCycles = Array.isArray(luckCycles) ? luckCycles : [];

  const starChecks = (godSet, S, tenGodS) => {
    const hits = [];
    if (godSet.has(tenGodS)) hits.push({ text: "此星透年干", weight: 2 });
    for (const entry of hiddenEntries) {
      if (!godSet.has(entry.tenGod) || !entry.stem) continue;
      if (entry.stem === S && !visibleStems.has(entry.stem)) {
        hits.push({ text: "引出原局所藏之星（透干引动）", weight: 3 });
        break;
      }
      if (inPair(STEM_COMBINE, S, entry.stem)) {
        hits.push({ text: "暗合原局所藏之星", weight: 2 });
        break;
      }
    }
    return hits;
  };

  const storageHits = (godSet, B) => {
    const hits = [];
    for (const natalBranch of natalBranches) {
      const content = STORAGE_CONTENT[natalBranch];
      if (!content || !inPair(BRANCH_CLASH, B, natalBranch)) continue;
      const contentGod = getTenGod(dayStem, content);
      if (godSet.has(contentGod)) hits.push({ text: `冲开${natalBranch}库、库中之星出`, weight: 3 });
    }
    return hits;
  };

  const result = {};
  for (let year = fromYear; year <= toYear; year += 1) {
    const { stem: S, branch: B } = yearGanZhi(year);
    const tenGodS = getTenGod(dayStem, S);
    const age = year - birth + 1;
    const luckCycle = normalizedLuckCycles.find((entry) => year >= entry?.startYear && year <= entry?.endYear);
    const luckStemGod = luckCycle?.stem ? getTenGod(dayStem, luckCycle.stem) : "";
    const luckBranchGod = luckCycle?.branch
      ? getTenGod(dayStem, branchMainStem(luckCycle.branch))
      : "";

    const pushLuckStarSupport = (hits, godSet, label) => {
      if (!luckCycle || (!godSet.has(luckStemGod) && !godSet.has(luckBranchGod))) return;
      hits.push({
        text: `大运${luckCycle.label ?? `${luckCycle.stem}${luckCycle.branch}`}承接${label}`,
        weight: 2,
        layer: "luck",
      });
    };

    const pushLuckPalaceMotion = (hits, palaceBranch, { clashText, combineText } = {}) => {
      if (!luckCycle?.branch || !palaceBranch) return;
      if (combineText && inPair(BRANCH_COMBINE, luckCycle.branch, palaceBranch)) {
        hits.push({ text: combineText, weight: 1, layer: "luck" });
      }
      if (clashText && inPair(BRANCH_CLASH, luckCycle.branch, palaceBranch)) {
        hits.push({ text: clashText, weight: 2, layer: "luck" });
      }
    };

    for (const domain of domains) {
      const hits = [];
      if (domain === "marriage") {
        hits.push(...starChecks(spouseGods, S, tenGodS).map((hit) => ({ ...hit, layer: "year" })));
        if (spouseGods.has(tenGodS) && inPair(STEM_COMBINE, S, dayStem)) {
          hits.push({ text: "配偶星合日主（星来合我）", weight: 3, layer: "year" });
        }
        if (dayBranch && inPair(BRANCH_COMBINE, B, dayBranch)) hits.push({ text: "年支合入夫妻宫", weight: 2, layer: "year" });
        if (dayBranch && inPair(BRANCH_CLASH, B, dayBranch)) hits.push({ text: "冲动夫妻宫（动象，聚散两可）", weight: 1, layer: "year" });
        if (flowers.has(B)) hits.push({ text: "桃花年", weight: 1, layer: "year" });
        hits.push(...storageHits(spouseGods, B).map((hit) => ({ ...hit, layer: "year" })));
        pushLuckStarSupport(hits, spouseGods, "配偶星");
        pushLuckPalaceMotion(hits, dayBranch, { combineText: "大运合夫妻宫（关系承接背景）" });
      } else if (domain === "relationshipChange") {
        if (dayBranch && inPair(BRANCH_CLASH, B, dayBranch)) {
          hits.push({ text: "流年冲夫妻宫（关系转折信号）", weight: 3, layer: "year" });
        }
        if (relationshipPressureGods.has(tenGodS)) {
          hits.push({ text: "流年出现关系受压十神", weight: 2, layer: "year" });
        }
        const branchGod = getTenGod(dayStem, branchMainStem(B));
        if (relationshipPressureGods.has(branchGod)) {
          hits.push({ text: "流年地支主气带来关系压力", weight: 1, layer: "year" });
        }
        if (spouseGods.has(tenGodS)) {
          hits.push({ text: "配偶星同年被牵动（关系议题显化）", weight: 1, layer: "year" });
        }
        pushLuckStarSupport(hits, relationshipPressureGods, "关系受压十神");
        pushLuckPalaceMotion(hits, dayBranch, { clashText: "大运冲夫妻宫（关系压力背景）" });
      } else if (domain === "children") {
        hits.push(...starChecks(childGods, S, tenGodS).map((hit) => ({ ...hit, layer: "year" })));
        if (hourBranch && inPair(BRANCH_COMBINE, B, hourBranch)) hits.push({ text: "年支合动子女宫", weight: 2, layer: "year" });
        if (hourBranch && inPair(BRANCH_CLASH, B, hourBranch)) hits.push({ text: "冲动子女宫（事项变化）", weight: 1, layer: "year" });
        pushLuckStarSupport(hits, childGods, "子女星");
        pushLuckPalaceMotion(hits, hourBranch, { combineText: "大运合子女宫（事项承接背景）" });
      } else if (domain === "career") {
        hits.push(...starChecks(OFFICER, S, tenGodS));
        if (RESOURCE.has(tenGodS)) hits.push({ text: "印星透年干（文书名分之气）", weight: 1 });
        if (B === luBranch) hits.push({ text: "禄到之年（日主得禄）", weight: 2 });
        hits.push(...storageHits(OFFICER, B));
      } else if (domain === "wealth") {
        hits.push(...starChecks(WEALTH, S, tenGodS));
        hits.push(...storageHits(WEALTH, B));
        if (strengthState === "weak" && BRANCH_ELEMENT[B] === dayElement) {
          hits.push({ text: "日主得根之年（身弱担财靠根）", weight: 2 });
        }
      } else if (domain === "fortune") {
        if (BRANCH_ELEMENT[B] === dayElement) hits.push({ text: "日主得根之年", weight: 2 });
        if (strengthState === "weak") {
          if (RESOURCE.has(tenGodS) || ["比肩", "劫财"].includes(tenGodS)) {
            hits.push({ text: "帮身之年（身弱得助）", weight: 2 });
          }
        } else if (strengthState === "strong") {
          if (WEALTH.has(tenGodS) || OFFICER.has(tenGodS) || OUTPUT.has(tenGodS)) {
            hits.push({ text: "用事得时之年（身强得泄用）", weight: 2 });
          }
        }
        if (ELEMENT_GENERATES[STEM_ELEMENT[S] ?? ""] === dayElement && strengthState === "weak") {
          hits.push({ text: "印气生身之年", weight: 1 });
        }
      }

      const score = hits.reduce((sum, hit) => sum + hit.weight, 0);
      const hasYearSignal = hits.some((hit) => hit.layer === "year" && hit.weight >= 2);
      const hasLuckSupport = hits.some((hit) => hit.layer === "luck");
      // 婚育与关系变动不能由单一流年星直接定时；至少需要年度主信号与足够的合计证据。
      const requiresTwoLayers = ["marriage", "relationshipChange", "children"].includes(domain);
      const qualifies = requiresTwoLayers
        ? score >= 3 && hasYearSignal
        : score >= 2;
      if (qualifies) {
        if (!result[domain]) result[domain] = [];
        result[domain].push({
          year, ganZhi: `${S}${B}`, age,
          mechanisms: [...new Set(hits.map((hit) => hit.text))],
          score,
          tier: hasLuckSupport ? "岁运同向候选" : "流年单层候选（需现实条件复核）",
        });
      }
    }
  }

  for (const domain of Object.keys(result)) {
    result[domain] = result[domain]
      .sort((a, b) => b.score - a.score || a.year - b.year)
      .slice(0, 10)
      .sort((a, b) => a.year - b.year);
  }
  return Object.keys(result).length ? result : null;
}

const DOMAIN_LABELS = {
  marriage: "婚恋", relationshipChange: "关系重大考验", children: "子女推进", career: "事业名分", wealth: "财运", fortune: "大势起落",
};

export function formatTimingCandidates(candidates) {
  if (!candidates) return "";
  return Object.entries(candidates)
    .map(([domain, years]) => {
      const rows = years
        .map((entry) => `${entry.year}${entry.ganZhi}（${entry.age}虚岁，${entry.tier}）：${entry.mechanisms.join("、")}`)
        .join("；");
      return `【${DOMAIN_LABELS[domain] ?? domain}候选年】${rows}`;
    })
    .join("\n");
}

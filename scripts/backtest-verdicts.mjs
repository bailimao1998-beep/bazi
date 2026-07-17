/*
 * 断语引擎回测台架：书本案例（四柱＋书断＋反馈）直喂断语引擎，
 * 输出引擎断语 vs 书断对照，供人工核对错判。
 * 用法：node scripts/backtest-verdicts.mjs
 */
import { getTenGod } from "../js/domain/bazi/tenGods.js";
import { buildDomainStructureVerdicts } from "../js/domain/natal/domains/buildDomainStructureVerdicts.js";
import { buildStageStructureVerdicts } from "../js/domain/transit/buildStageStructureVerdicts.js";

const BRANCH_HIDDEN = {
  子: ["癸"], 丑: ["己", "癸", "辛"], 寅: ["甲", "丙", "戊"], 卯: ["乙"],
  辰: ["戊", "乙", "癸"], 巳: ["丙", "庚", "戊"], 午: ["丁", "己"], 未: ["己", "丁", "乙"],
  申: ["庚", "壬", "戊"], 酉: ["辛"], 戌: ["戊", "辛", "丁"], 亥: ["壬", "甲"],
};

const CLASH = [["子","午"],["丑","未"],["寅","申"],["卯","酉"],["辰","戌"],["巳","亥"]];
const HARMS = [["子","未"],["丑","午"],["寅","巳"],["卯","辰"],["申","亥"],["酉","戌"]];
const BREAKS = [["子","酉"],["午","卯"],["寅","亥"],["巳","申"],["辰","丑"],["戌","未"]];
const SIX_COMBINE = [["子","丑"],["寅","亥"],["卯","戌"],["辰","酉"],["巳","申"],["午","未"]];

const PILLAR_KEYS = ["year", "month", "day", "hour"];
const PILLAR_CN = { year: "年", month: "月", day: "日", hour: "时" };

function inPair(pairs, a, b) {
  return pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

function buildCasePillars(ganzhiList, dayStem) {
  const pillars = {};
  PILLAR_KEYS.forEach((key, index) => {
    const [stem, branch] = ganzhiList[index].split("");
    const hidden = BRANCH_HIDDEN[branch] ?? [];
    pillars[key] = {
      stem, branch,
      stemTenGod: key === "day" ? "日主" : getTenGod(dayStem, stem),
      branchMainTenGod: getTenGod(dayStem, hidden[0]),
      hiddenStems: hidden.map((hStem, hIndex) => ({
        stem: hStem, tenGod: getTenGod(dayStem, hStem),
        role: hIndex === 0 ? "主气" : "余气",
      })),
    };
  });
  return pillars;
}

function buildCaseRelations(pillars) {
  const relations = [];
  const keys = PILLAR_KEYS;
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const a = pillars[keys[i]], b = pillars[keys[j]];
      const pillarPair = [`${PILLAR_CN[keys[i]]}柱`, `${PILLAR_CN[keys[j]]}柱`];
      const push = (type) => relations.push({
        type, pillars: pillarPair, members: [a.branch, b.branch],
        evidence: `${pillarPair[0]}${a.branch}与${pillarPair[1]}${b.branch}${type}`,
      });
      if (a.branch === b.branch && a.stem === b.stem) push("伏吟");
      if (inPair(CLASH, a.branch, b.branch)) push("六冲");
      if (inPair(HARMS, a.branch, b.branch)) push("六害");
      if (inPair(BREAKS, a.branch, b.branch)) push("六破");
      if (inPair(SIX_COMBINE, a.branch, b.branch)) push("六合");
    }
  }
  return relations;
}

function stageItemFor(ganzhi, dayStem, pillars) {
  const [stem, branch] = ganzhi.split("");
  const hidden = BRANCH_HIDDEN[branch] ?? [];
  const rels = [];
  for (const key of PILLAR_KEYS) {
    const natalBranch = pillars[key].branch;
    const tag = `${PILLAR_CN[key]}支${natalBranch}`;
    if (inPair(CLASH, branch, natalBranch)) rels.push({ type: "冲", natalPillar: tag, description: `${branch}冲${tag}` });
    if (inPair(HARMS, branch, natalBranch)) rels.push({ type: "穿", natalPillar: tag, description: `${branch}穿${tag}` });
    if (inPair(BREAKS, branch, natalBranch)) rels.push({ type: "破", natalPillar: tag, description: `${branch}破${tag}` });
    if (inPair(SIX_COMBINE, branch, natalBranch)) rels.push({ type: "合", natalPillar: tag, description: `${branch}合${tag}` });
    if (branch === natalBranch) rels.push({ type: "伏吟", natalPillar: tag, description: `${branch}与${tag}伏吟` });
  }
  return {
    stem, branch,
    tenGod: getTenGod(dayStem, stem),
    branchTenGod: getTenGod(dayStem, hidden[0]),
    relationToNatal: rels,
  };
}

const CASES = [
  {
    id: "cja-p139-1972坤-劫财见财被骗",
    ganzhi: ["壬子", "庚戌", "丙子", "丁酉"], gender: "female", strength: "weak",
    book: "丁劫透时（从月出=两个人）想夺家里正财；庚财透月属个人。2016-2017两人借钱不还/骗钱（劫财见财应期）。",
    years: ["丙申", "丁酉"],
  },
  {
    id: "cja-p126-1974-食伤生财印禄相随",
    ganzhi: ["甲寅", "丙寅", "壬辰", "辛亥"], gender: "male", strength: "balanced",
    book: "食伤生财（甲食神透年生丙财）+印禄相随（辛印时透）。印是国家的→吃皇粮；先看印禄相随后看食伤生财。",
    years: [],
  },
  {
    id: "cja-p137-1990-劫财见财牢狱",
    ganzhi: ["庚午", "壬午", "癸酉", "癸丑"], gender: "male", strength: "weak",
    book: "年月午火为国家之财不能碰；劫财（壬）与我无关→牢狱命；财制印（午制酉）命中有牢狱但时间不长。",
    years: [],
  },
  {
    id: "cja-p251-丁巳丁未丁卯乙巳坤-夫妻桃花",
    ganzhi: ["丁巳", "丁未", "丁卯", "乙巳"], gender: "female", strength: "strong",
    book: "夫妻宫坐卯偏印=偏星得正位；财藏巳中庚、乙庚暗合、老公在年上（外面）。2015乙未老公犯桃花，2016丙申双双犯桃花。",
    years: ["乙未", "丙申"],
  },
  {
    id: "cja-p130-1993-食伤制官库开",
    ganzhi: ["癸酉", "辛酉", "己亥", "戊辰"], gender: "male", strength: "weak",
    book: "食伤是国家的制辰中杀=皇粮；亥从辰出=库开、己亥自合=库水流出我合到=有钱；辰酉合=制家里的官。",
    years: [],
  },
  {
    id: "cja-p223-宋庆龄-夫星入库与结婚应期",
    ganzhi: ["壬辰", "癸丑", "甲子", "甲子"], gender: "female", strength: "weak",
    book: "丑金库藏辛为夫星、子合丑=夫星入库；辛亥大运（亥=夫妻宫气到、辛=丑中夫星透出）=结婚应期。",
    years: ["辛亥"],
  },
  {
    id: "cja-p127-1987-印禄相随吃皇粮",
    ganzhi: ["丁卯", "乙巳", "戊辰", "乙卯"], gender: "male", strength: "balanced",
    book: "官来生印且官不被破坏、印不碰财=吃皇粮三条件；月令乙木官立得住、生禄生身=百分百吃皇粮。",
    years: [],
  },
];

for (const c of CASES) {
  const dayStem = c.ganzhi[2][0];
  const pillars = buildCasePillars(c.ganzhi, dayStem);
  const relations = buildCaseRelations(pillars);
  console.log(`\n======== ${c.id} ========`);
  console.log(`四柱：${c.ganzhi.join(" ")}（${c.gender === "male" ? "乾" : "坤"}，${c.strength}）`);
  console.log(`书断：${c.book}`);

  const natal = buildDomainStructureVerdicts({
    pillars, relations,
    dayMaster: { stem: dayStem }, gender: c.gender, strengthState: c.strength,
  });
  console.log("—— 原局断语 ——");
  for (const [domain, entry] of Object.entries(natal)) {
    for (const v of entry.verdicts) console.log(`  [${domain}] ${v.text}`);
  }

  for (const yearGz of c.years) {
    const item = stageItemFor(yearGz, dayStem, pillars);
    const verdicts = buildStageStructureVerdicts({
      stage: "year", item,
      dayMaster: { stem: dayStem }, strengthState: c.strength,
      natalPillars: pillars, upperLayers: [],
    });
    console.log(`—— 流年 ${yearGz} ——`);
    for (const v of verdicts) console.log(`  ◆ ${v.text}`);
  }
}
console.log("\n回测台架运行完毕：请对照书断人工核对。");

/*
 * 规则可达性审计：
 * 用真实管线（排盘 → 取象报告 → 规则召回）跑多命例 × 多领域问题，
 * 统计每条正式规则的命中次数，输出零命中规则清单及其 trigger，
 * 用于发现"入库但永远不会被召回"的沉睡规则。
 *
 * 单次召回约1秒，全量约200秒，支持分片累计：
 *   node scripts/audit-imagery-rule-reachability.mjs --from 0 --to 4 --state /tmp/audit-state.json
 *   ……（分几片跑完全部命例）
 *   node scripts/audit-imagery-rule-reachability.mjs --report --state /tmp/audit-state.json [--verbose]
 */
import fs from "node:fs";
import { calculateBazi } from "../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../js/domain/natal/reports/buildNatalImageReport.js";
import { buildImageryRulePack } from "../js/domain/shared/imagery/buildImageryRulePack.js";
import { IMAGERY_RULES } from "../js/generated/imageryRuleBundle.js";

const verbose = process.argv.includes("--verbose");
const reportOnly = process.argv.includes("--report");

function argValue(name, fallback) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : fallback;
}

const statePath = argValue("--state", "/tmp/audit-state.json");
const fromIndex = Number(argValue("--from", 0));
const toIndex = Number(argValue("--to", Infinity));

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(statePath, "utf8"));
  } catch {
    return { hitCounts: {}, contextHitCounts: {}, packRuns: 0, chartsDone: [] };
  }
}

// 覆盖不同日主、季节、性别与结构类型的样本命例。
const sampleCharts = [
  { birthDate: "1990-01-15", birthTime: "12:30", gender: "male" },
  { birthDate: "1984-02-02", birthTime: "08:00", gender: "female" },
  { birthDate: "1988-06-15", birthTime: "15:00", gender: "male" },
  { birthDate: "1992-08-18", birthTime: "23:30", gender: "female" },
  { birthDate: "1995-03-10", birthTime: "23:30", gender: "male" },
  { birthDate: "1996-03-08", birthTime: "00:30", gender: "female" },
  { birthDate: "1980-03-11", birthTime: "22:00", gender: "male" },
  { birthDate: "2000-02-04", birthTime: "21:00", gender: "female" },
  { birthDate: "2018-06-15", birthTime: "10:00", gender: "male" },
  { birthDate: "2020-09-16", birthTime: "10:00", gender: "female" },
  { birthDate: "1975-11-08", birthTime: "04:30", gender: "male" },
  { birthDate: "1983-07-21", birthTime: "18:45", gender: "female" },
  { birthDate: "1999-12-05", birthTime: "09:15", gender: "male" },
  { birthDate: "2003-04-28", birthTime: "20:10", gender: "female" },
  { birthDate: "1968-09-30", birthTime: "06:00", gender: "male" },
  { birthDate: "1971-05-17", birthTime: "13:40", gender: "female" },
];

// 覆盖全部领域的问题样本（问题词会参与关键词召回）。
const sampleQuestions = [
  { question: "我的性格和做事方式怎么样，格局层次如何", domainKeys: ["self"] },
  { question: "我的事业和职业方向怎么看，适合体制内还是企业，能不能当官", domainKeys: ["career", "self"] },
  { question: "我的财运和求财方式怎么看，有没有财库，会不会破财", domainKeys: ["wealth"] },
  { question: "我的婚姻感情怎么样，配偶星和夫妻宫怎么看，什么时候结婚", domainKeys: ["spouse", "relationship"] },
  { question: "我的父母兄弟六亲缘分怎么看", domainKeys: ["family", "parents"] },
  { question: "我的子女缘分怎么看", domainKeys: ["children", "family"] },
  { question: "我的学历学业怎么看，能考上什么学校，适合什么专业", domainKeys: ["learning", "self"] },
  { question: "我的身体健康倾向需要注意什么", domainKeys: ["health"] },
  { question: "我适合外出发展吗，驿马走动多不多", domainKeys: ["movement", "career"] },
  { question: "我家里的房产和家居摆设有什么取象", domainKeys: ["property", "self"] },
  { question: "我的贵人和人际关系怎么看，有没有小人干扰", domainKeys: ["relationship", "self"] },
  { question: "我的禄和羊刃怎么看，身旺身弱，用神是什么", domainKeys: ["self"] },
  { question: "帮我看看这个八字的整体情况", domainKeys: ["general", "self", "career", "wealth"] },
];

const state = loadState();

if (reportOnly && state.chartsDone.length === 0) {
  console.error(`审计状态为空：请先用 --from/--to 生成命例扫描结果，再执行 --report（${statePath}）`);
  process.exit(1);
}

if (!reportOnly) {
  const slice = sampleCharts.slice(fromIndex, Math.min(toIndex, sampleCharts.length));
  for (const input of slice) {
    const chartKey = `${input.birthDate} ${input.birthTime}`;
    if (state.chartsDone.includes(chartKey)) continue;
    let natalImageReport;
    process.stderr.write(`[audit] 构建 ${chartKey}...\n`);
    try {
      const chart = calculateBazi(input);
      const baseBaziViewModel = buildBaseBaziViewModel(chart);
      natalImageReport = buildNatalImageReport({ chart, baseBaziViewModel });
    } catch (error) {
      console.error(`命例 ${chartKey} 构建失败：${error.message}`);
      continue;
    }

    for (const sample of sampleQuestions) {
      const pack = buildImageryRulePack({
        question: sample.question,
        plan: {
          isBaziQuestion: true,
          timeScope: "natal",
          answerDepth: "deep",
          domainKeys: sample.domainKeys,
          // 审计测"可达性"：统计所有过打分门槛的规则，不受选取上限与类目配额影响。
          includeScoredIds: true,
          includeClaimSupportedIds: true,
        },
        natalImageReport,
      });
      state.packRuns += 1;
      for (const id of pack.claimSupportedRuleIds ?? []) {
        state.hitCounts[id] = (state.hitCounts[id] ?? 0) + 1;
      }
      state.contextHitCounts ??= {};
      for (const id of pack.scoredRuleIds ?? []) {
        state.contextHitCounts[id] = (state.contextHitCounts[id] ?? 0) + 1;
      }
    }
    state.chartsDone.push(chartKey);
    fs.writeFileSync(statePath, JSON.stringify(state));
  }
  console.log(`分片完成：累计 ${state.chartsDone.length}/${sampleCharts.length} 个命例，${state.packRuns} 次召回。`);
  if (state.chartsDone.length < sampleCharts.length) process.exit(0);
}

const hitCounts = new Map(IMAGERY_RULES.map((rule) => [rule.id, state.hitCounts[rule.id] ?? 0]));
const contextHitCounts = new Map(
  IMAGERY_RULES.map((rule) => [rule.id, state.contextHitCounts?.[rule.id] ?? 0]),
);

const zeroHit = IMAGERY_RULES.filter((rule) => (hitCounts.get(rule.id) ?? 0) === 0);
const lowHit = IMAGERY_RULES.filter((rule) => {
  const count = hitCounts.get(rule.id) ?? 0;
  return count > 0 && count <= 2;
});

// 零命中不等于规则坏了：边界规则本来就只响应相应问法，伏吟、制净、制过等
// 结构也可能恰好没有出现在本轮样本中。先将这类“样本未覆盖”与真正的召回故障分开。
function uncoveredReason(rule) {
  const trigger = rule?.trigger ?? {};
  if (rule?.category === "boundary" || (trigger.queryKeywordsAny ?? []).length) {
    return "需要对应问法或风险场景";
  }
  const rareRelations = new Set(["伏吟"]);
  if ((trigger.relationsAny ?? []).some((item) => rareRelations.has(item))) {
    return "本轮命例未出现对应关系";
  }
  const rareFeatures = new Set(["制净", "制过"]);
  if ((trigger.featuresAny ?? []).some((item) => rareFeatures.has(item))) {
    return "本轮报告尚无对应结构结果";
  }
  if (/([子丑寅卯辰巳午未申酉戌亥])([子丑寅卯辰巳午未申酉戌亥])(合|冲|穿|害|刑|破)/.test(rule?.title ?? "")) {
    return "本轮命例未出现该组地支及对应关系";
  }
  if ((trigger.featuresAny ?? []).some((item) => ["合绊", "被合", "牵制"].includes(item))) {
    return "本轮报告未形成明确合绊结果";
  }
  return "";
}

const contextOnly = zeroHit.filter((rule) => (contextHitCounts.get(rule.id) ?? 0) > 0);
const zeroContextHit = zeroHit.filter((rule) => (contextHitCounts.get(rule.id) ?? 0) === 0);
const sampleUncovered = zeroContextHit
  .map((rule) => ({ rule, reason: uncoveredReason(rule) }))
  .filter((item) => item.reason);
const unreachable = zeroContextHit.filter((rule) => !uncoveredReason(rule));

console.log(`\n审计完成：${state.chartsDone.length} 个命例 × ${sampleQuestions.length} 个问题 = ${state.packRuns} 次召回`);
console.log(`规则总数：${IMAGERY_RULES.length}`);
console.log(
  `直接证据未命中：${zeroHit.length} 条（仅作上下文框架 ${contextOnly.length}，` +
  `样本/场景未覆盖 ${sampleUncovered.length}，待排查 ${unreachable.length}）；` +
  `低命中(1-2次)：${lowHit.length} 条`,
);

if (unreachable.length) {
  console.log("\n===== 待排查的零命中规则 =====");
  for (const rule of unreachable) {
    console.log(`- [${rule.module}] ${rule.id}（${rule.title}）trigger=${JSON.stringify(rule.trigger)}`);
  }
}

if (verbose && sampleUncovered.length) {
  console.log("\n===== 样本/场景未覆盖（不判为召回故障） =====");
  for (const { rule, reason } of sampleUncovered) {
    console.log(`- [${rule.module}] ${rule.id}（${rule.title}）：${reason}`);
  }
}

if (verbose && contextOnly.length) {
  console.log("\n===== 已召回但不直接支撑断语的上下文规则 =====");
  for (const rule of contextOnly) {
    console.log(`- [${rule.module}] ${rule.id}（${rule.title}）contextHits=${contextHitCounts.get(rule.id)}`);
  }
}

if (verbose && lowHit.length) {
  console.log("\n===== 低命中规则(1-2次) =====");
  for (const rule of lowHit) {
    console.log(`- [${rule.module}] ${rule.id}（${rule.title}）hits=${hitCounts.get(rule.id)}`);
  }
}

if (verbose) {
  const byModule = new Map();
  for (const rule of IMAGERY_RULES) {
    const entry = byModule.get(rule.module) ?? { total: 0, zero: 0 };
    entry.total += 1;
    if ((hitCounts.get(rule.id) ?? 0) === 0) entry.zero += 1;
    byModule.set(rule.module, entry);
  }
  console.log("\n===== 按模块统计 =====");
  for (const [module, entry] of byModule) {
    console.log(`${module}: ${entry.total - entry.zero}/${entry.total} 可达`);
  }
}

process.exitCode = 0;

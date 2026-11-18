/**
 * 无 AI 场景下的「领域 · 取象 + 依据」齐全索引（确定性，纯数据）。
 *
 * 目的：不接 AI 时，页面靠总纲给大概判断，靠本索引给"比较齐全的取象和依据"——
 *   只列象、触发依据、命书出处、确认档，不做解释、延伸和建议。
 *
 * 输入：
 *   - report：buildNatalImageReport 的产物（用 twelveDomains 与 mergedComposition.images）。
 *   - knowledgeRules：象辞库全部有结构证据的命中（buildImageryRulePack 的 claimSupportedRules）。
 * 输出：{ version, domains: [{ key, label, rows, tierCounts }], stats }
 *   row = { name, tier, tierRank, trigger, source, kind, priority }
 */

const DOMAIN_LABELS = {
  self: "命主自身",
  parents: "父母家庭",
  siblings: "兄弟同辈",
  spouse: "夫妻感情",
  children: "子女结果",
  wealth: "财帛财富",
  health: "疾厄健康",
  movement: "迁移环境",
  friends: "交友人脉",
  career: "官禄事业",
  property: "田宅资产",
  fortune: "福德精神",
};

const DOMAIN_ORDER = [
  "self", "career", "wealth", "spouse", "children", "parents",
  "siblings", "health", "movement", "friends", "property", "fortune",
];

// 象辞库领域词 → 十二领域键
const KB_DOMAIN_TO_TWELVE = {
  self: ["self"],
  career: ["career"],
  wealth: ["wealth"],
  children: ["children"],
  parents: ["parents"],
  family: ["parents", "siblings"],
  siblings: ["siblings"],
  relationship: ["spouse"],
  spouse: ["spouse"],
  health: ["health"],
  learning: ["self"],
  friends: ["friends"],
  movement: ["movement"],
  property: ["property"],
  fortune: ["fortune"],
};

// 确认档：明确 > 条件 > 参考
const TIER_RANK = { 明确: 0, 条件: 1, 参考: 2 };

function imageTier(image) {
  const status = String(image.status || "");
  if (status === "confirmed") return "明确";
  if (["weak", "candidate", "unknown"].includes(status)) return "参考";
  return "条件";
}

function kbTier(rule) {
  if (rule.conditionStatus === "confirmed") return "明确";
  const certainty = String(rule.certainty || "");
  if (certainty === "structurally_supported") return "明确";
  if (certainty === "tendency") return "参考";
  return "条件";
}

// 原局静态取象里排除的噪声：内部治理元规则、纯岁运/大运时间层规则。
const META_SOURCE = /system_synthesis|meta|governance|synthesis/i;
const META_NAME = /硬事实|规则优先|AI\s*取象|不能假装/;
const TRANSIT_TERM = /岁运|大运|流年|流月|流日/;
// 原局叙事文案纪律：禁"先看/再看/观察入口/整体来看/资料取象/命中依据"等阅读引导词
const DISCIPLINE_TERM = /先看|再看|观察入口|整体来看|资料取象|命中依据|开盘先看/;
// 泛化位置模板（如"比肩在年柱/印星在月柱"）——只要某十神存在就四柱全命中，与实际落点无关，剔除
const POSITIONAL_TEMPLATE = /在[年月日时]柱/;

function isNoiseKbRule(rule) {
  const name = cleanText(rule.title || rule.id);
  if (META_NAME.test(name)) return true;
  if (TRANSIT_TERM.test(name)) return true;
  if (DISCIPLINE_TERM.test(name)) return true;
  if (POSITIONAL_TEMPLATE.test(name)) return true;
  const sources = Array.isArray(rule.sources) ? rule.sources : rule.source ? [rule.source] : [];
  const srcText = sources.map(sourceText).join(" ") + " " + String(rule.sourceId || "");
  if (META_SOURCE.test(srcText)) return true;
  return false;
}

function cleanText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

// 从专业象取"结构触发依据"——优先地支/十神/关系类证据，退而取加权证据，保持简短。
function triggerFromImage(image) {
  const evidence = Array.isArray(image.evidence) ? image.evidence.map(cleanText).filter(Boolean) : [];
  const structural = evidence.filter((e) => /根|透|藏|冲|合|刑|穿|破|墓|落|位|党|成势/.test(e));
  const pick = (structural.length ? structural : evidence).slice(0, 2);
  if (pick.length) return pick.join("；");
  const support = Array.isArray(image.supportingEvidence)
    ? image.supportingEvidence.map(cleanText).filter(Boolean)
    : [];
  return support.slice(0, 2).join("；");
}

function triggerFromKbRule(rule) {
  const te = Array.isArray(rule.triggerEvidence) ? rule.triggerEvidence.map(cleanText).filter(Boolean) : [];
  if (te.length) return te.map((t) => t.replace(/^结构:/, "结构·")).slice(0, 3).join("；");
  const mb = Array.isArray(rule.matchedBy) ? rule.matchedBy.map(cleanText).filter(Boolean) : [];
  return mb.filter((m) => /结构|干|支|十神/.test(m)).concat(mb).slice(0, 2).join("；");
}

function sourceText(ref) {
  if (!ref) return "";
  if (typeof ref === "string") return cleanText(ref);
  const title = cleanText(ref.title || ref.sourceTitle || ref.name || ref.sourceId);
  const locator = cleanText(ref.locator || ref.location || ref.chapter);
  return [title, locator].filter(Boolean).join("·");
}

function sourceFromImage(image) {
  const refs = Array.isArray(image.sourceRefs) ? image.sourceRefs : [];
  return sourceText(refs[0]) || (Array.isArray(image.school) ? "盲派格局" : "");
}

function sourceFromKbRule(rule) {
  const refs = Array.isArray(rule.sources) ? rule.sources : rule.source ? [rule.source] : [];
  return sourceText(refs[0]);
}

function kbRuleTwelveKeys(rule) {
  const keys = new Set();
  const domains = Array.isArray(rule?.domains) ? rule.domains : [];
  for (const d of domains) {
    for (const key of KB_DOMAIN_TO_TWELVE[d] ?? []) keys.add(key);
  }
  return keys;
}

const SPECIFIC_MATCH_TOKEN = /十神|结构|关系|组合|藏干|[年月日时][支干]|通根/;

// 规则名里嵌的书本出处（崔氏/杨高级班/崔氏精进班/崔氏细则/做功象…），显示时去掉
const BOOK_NAME_PAREN = /[（(][^）)]*(崔|杨|氏|高级班|精进班|做功象|细则|盲派|五行篇)[^）)]*[）)]/g;
function stripBookName(name) {
  return cleanText(String(name ?? "").replace(BOOK_NAME_PAREN, ""));
}

// 性别不符：女命规则不给男命、男命规则不给女命
function genderMismatch(name, gender) {
  const g = String(gender || "").toLowerCase();
  const male = g === "male" || g === "男" || g === "m";
  const female = g === "female" || g === "女" || g === "f";
  if (male && /女命/.test(name)) return true;
  if (female && /男命/.test(name)) return true;
  return false;
}

// 具体地支组合不符：规则点名某地支对（如"寅亥合/卯戌合"），但该对并不在本命盘 → 剔除
const BRANCH_PAIR_IN_NAME = /([子丑寅卯辰巳午未申酉戌亥])([子丑寅卯辰巳午未申酉戌亥])(合|冲|穿|害|刑|破)/;
function specificComboMismatch(name, branchSet) {
  if (!branchSet || !branchSet.size) return false;
  const m = String(name).match(BRANCH_PAIR_IN_NAME);
  if (!m) return false;
  const [, b1, b2] = m;
  if (b1 === b2) return !branchSet.has(b1); // 自刑/伏吟类：该支不在盘则不符
  return !(branchSet.has(b1) && branchSet.has(b2));
}

// 只按"领域/时间层"命中（无十神/结构/关系落点）= 泛化命中，与实际命盘无关，剔除。
function isGenericKbMatch(rule) {
  const by = Array.isArray(rule?.matchedBy) ? rule.matchedBy : [];
  if (!by.length) return false;
  return by.every((m) => /^\s*(领域|时间层)/.test(cleanText(m)));
}

// 具体命中度：matchedBy 中命中十神/结构/关系的条数，越高越贴合命盘，排序优先。
function kbSpecificity(rule) {
  const by = Array.isArray(rule?.matchedBy) ? rule.matchedBy : [];
  return by.filter((m) => SPECIFIC_MATCH_TOKEN.test(cleanText(m))).length;
}

export function buildNatalEvidenceIndex({ report = {}, knowledgeRules = [] } = {}) {
  const images = Array.isArray(report?.mergedComposition?.images)
    ? report.mergedComposition.images
    : [];
  const kbRules = Array.isArray(knowledgeRules) ? knowledgeRules : [];

  const fv = report?.featureVector || {};
  const gender = fv?.meta?.gender || report?.chart?.meta?.gender || "";
  const branchSet = new Set(
    ["year", "month", "day", "hour"]
      .map((k) => fv?.pillars?.[k]?.branch)
      .filter(Boolean),
  );

  const byDomain = new Map(DOMAIN_ORDER.map((key) => [key, []]));

  // 1) 专业/契约格局象
  for (const image of images) {
    const domains = Array.isArray(image.domains) ? image.domains : [];
    const tier = imageTier(image);
    const row = {
      name: stripBookName(image.title || image.ruleId),
      tier,
      tierRank: TIER_RANK[tier] ?? 2,
      trigger: triggerFromImage(image) || cleanText(image.brief),
      source: sourceFromImage(image),
      kind: "格局",
      priority: Number(image.priority ?? 0),
    };
    if (!row.name) continue;
    for (const key of domains) {
      if (byDomain.has(key)) byDomain.get(key).push(row);
    }
  }

  // 2) 象辞库命中象
  for (const rule of kbRules) {
    if (rule.claimSupportAllowed === false) continue;
    if (isNoiseKbRule(rule) || isGenericKbMatch(rule)) continue;
    const rawName = cleanText(rule.title || rule.id);
    if (genderMismatch(rawName, gender)) continue;
    if (specificComboMismatch(rawName, branchSet)) continue;
    const keys = kbRuleTwelveKeys(rule);
    if (!keys.size) continue;
    const tier = kbTier(rule);
    const row = {
      name: stripBookName(rule.title || rule.id),
      tier,
      tierRank: TIER_RANK[tier] ?? 2,
      trigger: triggerFromKbRule(rule),
      source: sourceFromKbRule(rule),
      kind: "知识库",
      // 具体命中（十神/结构/关系）优先：每条具体锚点加权，压过泛化匹配
      priority: Number(rule.priority ?? rule.matchScore ?? 0) + kbSpecificity(rule) * 20,
      // 供卡面叙事组装：象义/现实验证点/正负面/禁忌
      imagery: rule.imagery ?? null,
      advice: Array.isArray(rule.advice) ? rule.advice : [],
      prohibitions: Array.isArray(rule.prohibitions) ? rule.prohibitions : [],
    };
    if (!row.name) continue;
    for (const key of keys) {
      if (byDomain.has(key)) byDomain.get(key).push(row);
    }
  }

  // 3) 每领域去重（同名象保留档位更高者）、按档 + 优先级排序
  let total = 0;
  const tierTotals = { 明确: 0, 条件: 0, 参考: 0 };
  const domains = DOMAIN_ORDER.map((key) => {
    const seen = new Map();
    for (const row of byDomain.get(key)) {
      const prev = seen.get(row.name);
      if (!prev || row.tierRank < prev.tierRank || (row.tierRank === prev.tierRank && row.priority > prev.priority)) {
        seen.set(row.name, prev ? { ...row, trigger: row.trigger || prev.trigger, source: row.source || prev.source } : row);
      }
    }
    const rows = [...seen.values()].sort(
      (a, b) => a.tierRank - b.tierRank || b.priority - a.priority || a.name.localeCompare(b.name),
    );
    const tierCounts = { 明确: 0, 条件: 0, 参考: 0 };
    for (const r of rows) tierCounts[r.tier] = (tierCounts[r.tier] ?? 0) + 1;
    total += rows.length;
    for (const r of rows) tierTotals[r.tier] += 1;
    return { key, label: DOMAIN_LABELS[key], rows, tierCounts };
  });

  return {
    version: "natal-evidence-index-v1",
    domains,
    stats: {
      domainsWithHits: domains.filter((d) => d.rows.length).length,
      totalRows: total,
      tierTotals,
    },
  };
}

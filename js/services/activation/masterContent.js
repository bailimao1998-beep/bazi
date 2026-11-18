/*
 * 高风险受限规则加载器（仅 master 档可用）：
 * 用 master 邀请码中的密钥（payload.mk）解密 js/generated/masterRulePack.js，
 * 提供解密后的规则列表与确定性结构卡匹配。
 * 非 master 档没有密钥，任何路径都读不到明文。
 */
import { MASTER_RULE_PACK } from "../../generated/masterRulePack.js";
import { getMasterContentKey, isMaster } from "./licenseState.js";
import { requestMobileLicense } from "./mobileLicenseClient.js";

let cache = null;

function base64UrlToBytes(text) {
  const normalized = String(text).replaceAll("-", "+").replaceAll("_", "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

export async function loadMasterRules({ keyBase64Url = getMasterContentKey() } = {}) {
  if (cache) return cache;
  // pro 安装包为空壳（无密文），任何档位都读不到受限内容。
  if (!MASTER_RULE_PACK || !keyBase64Url) return [];
  try {
    if (!globalThis.crypto?.subtle) {
      const result = await requestMobileLicense("master");
      if (result.valid) cache = Array.isArray(result.rules) ? result.rules : [];
      return cache ?? [];
    }
    const key = await crypto.subtle.importKey(
      "raw",
      base64UrlToBytes(keyBase64Url),
      { name: "AES-GCM" },
      false,
      ["decrypt"],
    );
    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64UrlToBytes(MASTER_RULE_PACK.iv) },
      key,
      base64UrlToBytes(MASTER_RULE_PACK.data),
    );
    const parsed = JSON.parse(new TextDecoder().decode(plaintext));
    cache = Array.isArray(parsed.rules) ? parsed.rules : [];
    return cache;
  } catch {
    return [];
  }
}

function expandAlternatives(list) {
  return (Array.isArray(list) ? list : []).flatMap((item) => String(item).split("|"));
}

// 禄（临官）与羊刃（阳干帝旺）按日干取支
const LU_BY_DAY_STEM = { 甲: "寅", 乙: "卯", 丙: "巳", 戊: "巳", 丁: "午", 己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子" };
const BLADE_BY_DAY_STEM = { 甲: "卯", 丙: "午", 戊: "午", 庚: "酉", 壬: "子" };
const PILLAR_TOKEN = { 年柱: "年支受制", 月柱: "月支受制", 日柱: "日支受制", 时柱: "时支受制" };

/*
 * 构建结构令牌：只登记命盘里真实存在的结构事实——
 * 明面十神（天干+地支主气）、真实发生的冲穿刑破及其落宫、
 * 按日干实算的禄刃与禄被冲穿、旺衰失衡近似口径。
 * 匹配用精确令牌，杜绝"报告文案里出现过这个字"造成的全量误命中。
 */
const matchContextCache = new WeakMap();

export function buildMasterMatchContext({ chart, natalImageReport } = {}) {
  if (natalImageReport && matchContextCache.has(natalImageReport)) {
    return matchContextCache.get(natalImageReport);
  }
  const context = computeMasterMatchContext({ chart, natalImageReport });
  if (natalImageReport) matchContextCache.set(natalImageReport, context);
  return context;
}

function computeMasterMatchContext({ chart, natalImageReport } = {}) {
  const pillars = natalImageReport?.natalAiEvidencePack?.chartSummary?.pillars ?? {};
  const tenGods = new Set();
  const branchList = [];

  for (const key of ["year", "month", "day", "hour"]) {
    const pillar = pillars[key];
    if (!pillar) continue;
    if (pillar.stemTenGod) tenGods.add(pillar.stemTenGod);
    if (pillar.branchMainTenGod) tenGods.add(pillar.branchMainTenGod);
    if (pillar.branch) branchList.push(pillar.branch);
  }

  const features = new Set();
  if (tenGods.has("食神") || tenGods.has("伤官")) features.add("食伤");
  if (tenGods.has("正印") || tenGods.has("偏印")) features.add("印");
  if (tenGods.has("偏印")) features.add("枭");
  if (tenGods.has("正财") || tenGods.has("偏财")) features.add("财");
  if (tenGods.has("比肩") || tenGods.has("劫财")) features.add("比劫");
  if (tenGods.has("七杀")) features.add("七杀");

  const relations = Array.isArray(chart?.relations) ? chart.relations : [];
  const luBranch = LU_BY_DAY_STEM[pillars.day?.stem ?? ""] ?? null;
  const bladeBranch = BLADE_BY_DAY_STEM[pillars.day?.stem ?? ""] ?? null;
  if (luBranch && branchList.includes(luBranch)) features.add("禄");
  if (bladeBranch && branchList.includes(bladeBranch)) features.add("羊刃");

  /*
   * 宫位受制精细令牌：受限规则的书本口径多要求"制过/重制/穿神力大"，
   * 单一轻微受制（如一处六破）不足以点亮重症级内参。
   * 令牌分三层：X支受制（任一受制）、X支被穿/冲/刑/破（分类）、
   * X支重制（≥2处受制，近似"制过"口径）。
   */
  const pillarHarms = new Map();
  for (const relation of relations) {
    const type = String(relation?.type ?? "");
    let short = null;
    if (type.includes("六冲")) short = "冲";
    else if (type.includes("六害")) short = "穿";
    else if (type.includes("刑")) short = "刑";
    else if (type.includes("六破")) short = "破";
    if (!short) continue;

    features.add(short);
    // 具体关系对令牌（如"辰戌冲""子未穿"）：供需要精确支对的受限规则使用
    const members = Array.isArray(relation?.members) ? relation.members : [];
    if (members.length >= 2) {
      features.add(`${[...members].sort().join("")}${short}`);
    }
    for (const pillarName of relation?.pillars ?? []) {
      if (!PILLAR_TOKEN[pillarName]) continue;
      features.add(PILLAR_TOKEN[pillarName]);
      const entry = pillarHarms.get(pillarName) ?? { count: 0, kinds: new Set() };
      entry.count += 1;
      entry.kinds.add(short);
      pillarHarms.set(pillarName, entry);
    }
    if (luBranch && members.includes(luBranch)) {
      if (short === "穿") features.add("禄被穿");
      if (short === "冲") features.add("禄被冲");
    }
  }
  for (const [pillarName, entry] of pillarHarms) {
    const base = PILLAR_TOKEN[pillarName].replace("受制", "");
    for (const kind of entry.kinds) features.add(`${base}被${kind}`);
    if (entry.count >= 2) features.add(`${base}重制`);
  }
  if (features.has("日支受制")) features.add("坐下受制");

  const score = Number(chart?.structureAnalysis?.strength?.score);
  if (Number.isFinite(score) && score >= 70) features.add("生之过");
  if (Number.isFinite(score) && score <= 30) features.add("泄之过");

  return { tenGods, features, branches: new Set(branchList), luBranch, bladeBranch };
}

/*
 * 岁运引动判断：原局命中的高风险结构，只有当前选中的大运/流年
 * 与原局真实发生牵动（冲穿刑破、或岁运支踩中禄刃）时，才在岁运面板提示。
 */
export function buildStageEngagement(context, item) {
  const relations = Array.isArray(item?.relationToNatal) ? item.relationToNatal : [];
  const engagedByRelation = relations.some((relation) =>
    /冲|穿|害|刑|破/.test(String(relation?.type ?? "")),
  );
  const branch = String(item?.branch ?? "").trim();
  const hitsLu = Boolean(branch && context?.luBranch && branch === context.luBranch);
  const hitsBlade = Boolean(branch && context?.bladeBranch && branch === context.bladeBranch);
  return {
    engaged: engagedByRelation || hitsLu || hitsBlade,
    engagedByRelation,
    hitsLu,
    hitsBlade,
  };
}

export function matchMasterRulesForStage(rules, context, { stage = "luck", item } = {}) {
  const engagement = buildStageEngagement(context, item);
  if (!engagement.engaged) return [];
  const scoped = (Array.isArray(rules) ? rules : []).filter((rule) =>
    (Array.isArray(rule?.scopes) ? rule.scopes : []).includes(stage),
  );
  return matchMasterRules(scoped, context);
}

// 已解密缓存的同步读取：面板渲染路径使用（应用启动后 loadMasterRules 已预热）。
export function getCachedMasterRules() {
  return cache ?? [];
}

/*
 * 确定性结构卡匹配：tenGodsAll 每组为硬条件（组内任一即可），
 * 其余 any 池只要任一令牌精确命中即显示该卡。
 */
/* 命中令牌→人话：内参卡要能让师傅一眼看懂"本盘凭什么命中" */
const TOKEN_READABLE = {
  日支受制: "日支（夫妻宫）受制",
  日支重制: "日支（夫妻宫）两处以上受制",
  日支被穿: "日支（夫妻宫）被穿",
  日支被冲: "日支（夫妻宫）被冲",
  日支被刑: "日支（夫妻宫）被刑",
  日支被破: "日支（夫妻宫）被破",
  月支受制: "月支（门户）受制",
  月支重制: "月支（门户）两处以上受制",
  年支受制: "年支（祖辈宫）受制",
  年支重制: "年支（祖辈宫）两处以上受制",
  时支受制: "时支（子女宫）受制",
  时支重制: "时支（子女宫）两处以上受制",
  坐下受制: "日主坐下受制",
  禄被穿: "禄神被穿",
  禄被冲: "禄神被冲",
  刃被冲: "羊刃被冲",
  生之过: "旺极（生之过）",
  泄之过: "弱极（泄之过）",
};

function readableToken(token) {
  return TOKEN_READABLE[token] ?? token;
}

export function matchMasterRules(rules, context) {
  if (!isMaster() || !Array.isArray(rules) || !rules.length) return [];
  const tenGods = context?.tenGods instanceof Set ? context.tenGods : new Set();
  const features = context?.features instanceof Set ? context.features : new Set();
  const branches = context?.branches instanceof Set ? context.branches : new Set();

  const matched = [];
  for (const rule of rules) {
    const trigger = rule.trigger ?? {};
    const tenGodsAll = Array.isArray(trigger.tenGodsAll) ? trigger.tenGodsAll : [];
    const allGroupsHit = tenGodsAll.every((group) =>
      String(group).split("|").some((item) => tenGods.has(item)),
    );
    if (!allGroupsHit) continue;

    const basis = [];
    if (tenGodsAll.length) {
      const groupHits = tenGodsAll
        .map((group) => String(group).split("|").find((item) => tenGods.has(item)))
        .filter(Boolean);
      if (groupHits.length) basis.push(`${groupHits.join("＋")}同局`);
    }

    const anyPools = [
      expandAlternatives(trigger.tenGodsAny).filter((item) => tenGods.has(item)),
      expandAlternatives(trigger.relationsAny).filter((item) => features.has(item)),
      expandAlternatives(trigger.branchesAny).filter((item) => branches.has(item)),
      expandAlternatives(trigger.featuresAny).filter((item) => features.has(item)),
    ];
    const hasAnyCondition =
      expandAlternatives(trigger.tenGodsAny).length +
      expandAlternatives(trigger.relationsAny).length +
      expandAlternatives(trigger.branchesAny).length +
      expandAlternatives(trigger.featuresAny).length > 0;

    if (hasAnyCondition) {
      if (!anyPools.some((pool) => pool.length > 0)) continue;
      for (const pool of anyPools) {
        for (const token of pool) basis.push(readableToken(token));
      }
    } else if (!tenGodsAll.length) {
      continue;
    }

    matched.push({ ...rule, matchedBasis: [...new Set(basis)].slice(0, 4) });
  }
  return matched;
}

export function clearMasterRuleCache() {
  cache = null;
}

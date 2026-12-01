import { readdirSync, readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { baziShenshaRuleSet } from "../js/domain/bazi/shenshaRules.js";
import { TWELVE_GROWTH_STAGES } from "../js/domain/bazi/specialStateTables.js";
import { branches, stems } from "../js/domain/bazi/tenGods.js";
import { productChartRelationTypes } from "../js/ui/product/productChartRelationFacts.js";
import { PRODUCT_CHART_COMBINATION_ASSET, PRODUCT_CLASSICAL_BOOK_ASSET, PRODUCT_CLASSICAL_REFERENCE_ASSET } from "./android-product-config.mjs";

const required = [
  "data/rules/natal/base-personality.json",
  "data/rules/natal/relationship.json",
  "data/rules/natal/career.json",
  "data/rules/natal/wealth.json",
  "data/rules/transit/liunian.json",
  "data/rules/transit/liuyue.json",
  "data/rules/natal/shensha.json",
  "data/rules/natal/master-summary.json",
  "data/content/stories/year-themes.json",
  "data/content/stories/month-roles.json",
  "data/content/stories/relationship-stories.json",
  "data/content/stories/career-stories.json",
  "data/content/stories/wealth-stories.json",
  "config/ai-config.example.json",
];

const fixtureRequired = [
  "tests/fixtures/mock-chart.json",
  "tests/fixtures/mock-year-story-tags.json",
  "tests/fixtures/mock-ai-response.json",
];

const forbidden = /一定|必定|绝对|必然|必离婚|必发财|必有灾|必坐牢|必死亡/;

function checkReadingSummary(text, label) {
  if (!nonEmptyText(text) || text.length > 56 || forbidden.test(text) || /可对照|可观察|可回看|适合看|先核对|查法|取法/.test(text)) {
    throw new Error(`${label} 缺少简短、直接的解读重点`);
  }
}
const tenGodNames = ["比肩", "劫财", "食神", "伤官", "偏财", "正财", "七杀", "正官", "偏印", "正印"];

for (const filePath of required) {
  const absolutePath = path.resolve(process.cwd(), filePath);
  const content = readFileSync(absolutePath, "utf8");
  JSON.parse(content);
}

for (const filePath of fixtureRequired) {
  const absolutePath = path.resolve(process.cwd(), filePath);
  JSON.parse(readFileSync(absolutePath, "utf8"));
}

for (const filePath of listJsonFiles("data")) {
  JSON.parse(readFileSync(filePath, "utf8"));
}

for (const filePath of [
  ...listJsonFiles("data/rules"),
  ...listJsonFiles("data/content"),
]) {
  const content = readFileSync(filePath, "utf8");
  if (forbidden.test(content)) {
    throw new Error(`${filePath} contains forbidden deterministic wording`);
  }
}

for (const filePath of listJsonFiles("tests/fixtures")) {
  JSON.parse(readFileSync(filePath, "utf8"));
}

validateImageryKnowledgeLedger();
validateClassicalChartReference();
validateChartCombinations();
validateClassicalBookNotes();

execFileSync(process.execPath, ["scripts/build-imagery-rule-bundle.mjs", "--check"], { stdio: "pipe" });
execFileSync(process.execPath, ["scripts/build-timing-rule-bundle.mjs", "--check"], { stdio: "pipe" });

const formalDataCount = listJsonFiles("data").length + 1;
const fixtureCount = listJsonFiles("tests/fixtures").length;
console.log(`Fortune AI data validation passed (${formalDataCount} data files, ${fixtureCount} fixture files checked).`);

function listJsonFiles(directory) {
  const results = [];
  for (const name of readdirSync(directory)) {
    const filePath = path.join(directory, name);
    const stat = statSync(filePath);
    if (stat.isDirectory()) results.push(...listJsonFiles(filePath));
    if (stat.isFile() && filePath.endsWith(".json")) results.push(filePath);
  }
  return results;
}

function validateClassicalChartReference() {
  const catalog = JSON.parse(readFileSync(PRODUCT_CLASSICAL_REFERENCE_ASSET, "utf8"));
  const pillarNames = ["year", "month", "day", "hour"];
  const spiritNames = new Set(baziShenshaRuleSet.rules.map(rule => rule.name));
  const context = label => `${PRODUCT_CLASSICAL_REFERENCE_ASSET}:${label}`;

  for (const section of ["sources", "tenGods", "tenGodInterpretations", "pillars", "nayin", "spirits", "spiritInterpretations", "applications"]) {
    if (!matchesJsonType(catalog?.[section], "object") || !Object.keys(catalog[section]).length) {
      throw new Error(`${context(section)} 必须是非空对象`);
    }
  }
  for (const [id, source] of Object.entries(catalog.sources)) {
    if (!id.trim() || !nonEmptyText(source?.title) || !isPublicHttpsSource(source?.url)) {
      throw new Error(`${context(`sources.${id}`)} 缺少书名或有效的 HTTPS 出处`);
    }
  }

  const checkEntry = (entry, name) => {
    if (!nonEmptyText(entry?.text)) throw new Error(`${context(name)} 缺少释义`);
    assertUniqueStrings(entry.sourceIds, context(`${name}.sourceIds`));
    if (!entry.sourceIds.length || entry.sourceIds.some(id => !Object.hasOwn(catalog.sources, id))) {
      throw new Error(`${context(name)} 包含未登记的出处或未填出处`);
    }
  };
  const checkBookMeaning = (entry, label) => {
    if (!nonEmptyText(entry?.title) || !isPublicHttpsSource(entry?.url) || !nonEmptyText(entry?.meaning) ||
        forbidden.test(entry.meaning) || /查法|取法|所以排作|十干配完/.test(entry.meaning)) {
      throw new Error(`${label} 缺少可追溯的古籍释义或混入查法`);
    }
  };
  const checkDetailedReading = (entry, label) => {
    for (const field of ["text", "check", "support", "risks"]) {
      if (!nonEmptyText(entry?.[field]) || forbidden.test(entry[field]) || /本软件查法|所以排作/.test(entry[field])) {
        throw new Error(`${label}.${field} 缺少可对照的解读`);
      }
    }
  };
  const checkPlacedEntries = (entries, expected, label, readText = value => value) => {
    if (!matchesJsonType(entries, "object") || Object.keys(entries).length !== expected.length ||
        expected.some(key => {
          const text = readText(entries[key]);
          return !nonEmptyText(text) || forbidden.test(text);
        })) {
      throw new Error(`${label} 缺少对应柱位的完整解读`);
    }
  };
  for (const key of tenGodNames) {
    checkEntry(catalog.tenGods[key], `tenGods.${key}`);
    for (const pillar of pillarNames) {
      const entry = catalog.tenGodInterpretations[key]?.[pillar];
      const label = context(`tenGodInterpretations.${key}.${pillar}`);
      checkDetailedReading(entry, label);
      checkReadingSummary(entry.summary, `${label}.summary`);
      for (const [part, summary] of Object.entries(entry.summaries ?? {})) {
        if (!["stem", "main", "hidden"].includes(part)) throw new Error(`${label}.summaries.${part} 部位不受支持`);
        checkReadingSummary(summary, `${label}.summaries.${part}`);
      }
      for (const field of ["stem", "main", "hidden", "doubled", "clash"]) {
        if (entry[field] !== undefined && (!nonEmptyText(entry[field]) || forbidden.test(entry[field]))) {
          throw new Error(`${label}.${field} 缺少对应柱位的解读`);
        }
      }
      for (const pair of entry.spiritPairs ?? []) {
        if (!spiritNames.has(pair.spirit) || !nonEmptyText(pair.title) || !nonEmptyText(pair.text) || forbidden.test(pair.text)) {
          throw new Error(`${label}.spiritPairs 缺少有效的神煞搭配`);
        }
      }
    }
  }
  const monthlyPeer = catalog.tenGodInterpretations.比肩.month;
  if (!monthlyPeer.stem || !monthlyPeer.main || monthlyPeer.stem === monthlyPeer.main) {
    throw new Error(`${context("tenGodInterpretations.比肩.month")} 必须区分月干与月支主气`);
  }
  for (const [name, pairs] of Object.entries(catalog.tenGodPairs ?? {})) {
    const label = context(`tenGodPairs.${name}`);
    if (!tenGodNames.includes(name) || !Array.isArray(pairs) || !pairs.length) throw new Error(`${label} 缺少十神搭配`);
    for (const pair of pairs) {
      assertUniqueStrings(pair.with, `${label}.with`);
      if (!pair.with.length || pair.with.some(god => god === name || !tenGodNames.includes(god)) ||
          !nonEmptyText(pair.title) || !nonEmptyText(pair.text) || forbidden.test(pair.text)) {
        throw new Error(`${label} 缺少有效的十神搭配`);
      }
      checkReadingSummary(pair.summary, `${label}.summary`);
      for (const [pillar, summary] of Object.entries(pair.summaryContexts ?? {})) {
        if (!pillarNames.includes(pillar)) throw new Error(`${label}.summaryContexts.${pillar} 柱位不受支持`);
        checkReadingSummary(summary, `${label}.summaryContexts.${pillar}`);
      }
      for (const [pillar, text] of Object.entries(pair.contexts ?? {})) {
        if (!pillarNames.includes(pillar) || !nonEmptyText(text) || forbidden.test(text)) {
          throw new Error(`${label}.contexts.${pillar} 缺少对应柱位的解读`);
        }
      }
    }
  }
  if (Object.hasOwn(catalog.tenGods, "日主")) checkEntry(catalog.tenGods.日主, "tenGods.日主");
  for (const key of pillarNames) checkEntry(catalog.pillars[key], `pillars.${key}`);
  checkEntry(catalog.nayin, "nayin");
  checkEntry(catalog.twelveGrowth, "twelveGrowth");
  checkEntry(catalog.pillarVoid, "pillarVoid");
  for (const stage of TWELVE_GROWTH_STAGES) {
    if (!nonEmptyText(catalog.twelveGrowth.entries?.[stage])) throw new Error(`${context(`twelveGrowth.entries.${stage}`)} 缺少释义`);
  }
  const { entries, interpretations } = catalog.nayin;
  if (!matchesJsonType(entries, "object") || Object.keys(entries).length !== 30 ||
      Object.entries(entries).some(([name, text]) => !nonEmptyText(name) || !nonEmptyText(text))) {
    throw new Error(`${context("nayin.entries")} 必须提供 30 组纳音名称及简明释义`);
  }
  if (!matchesJsonType(interpretations, "object") || Object.keys(interpretations).length !== Object.keys(entries).length) {
    throw new Error(`${context("nayin.interpretations")} 必须覆盖全部纳音名称`);
  }
  for (const name of Object.keys(entries)) {
    if (!nonEmptyText(interpretations[name]?.text)) throw new Error(`${context(`nayin.interpretations.${name}`)} 缺少实盘解读`);
  }
  for (const [index, pair] of (catalog.nayinPairs ?? []).entries()) {
    const label = context(`nayinPairs[${index}]`);
    assertUniqueStrings(pair.names, `${label}.names`);
    if (pair.names.length !== 2 || pair.names.some(name => !Object.hasOwn(entries, name)) ||
        !nonEmptyText(pair.title) || !nonEmptyText(pair.text) || forbidden.test(pair.text) ||
        (pair.oppositePolarity !== undefined && typeof pair.oppositePolarity !== "boolean") ||
        (pair.bookKey && !catalog.bookInterpretations?.[pair.bookKey]?.length)) {
      throw new Error(`${label} 缺少有效的纳音组合或解读`);
    }
    checkReadingSummary(pair.summary, `${label}.summary`);
  }

  for (const [name, entry] of Object.entries(catalog.spirits)) {
    if (!spiritNames.has(name)) throw new Error(`${context(`spirits.${name}`)} 不对应排盘中的神煞名称`);
    checkEntry(entry, `spirits.${name}`);
  }

  const checkInterpretation = (entry, label) => {
    if (!nonEmptyText(entry?.text)) throw new Error(`${label} 缺少实盘解读`);
    if (entry.check !== undefined && !nonEmptyText(entry.check)) throw new Error(`${label}.check 必须是非空文字`);
  };
  if (Object.keys(catalog.spiritInterpretations).length !== spiritNames.size) {
    throw new Error(`${context("spiritInterpretations")} 必须覆盖全部排盘神煞`);
  }
  const excludedYearSpirits = new Set(["红鸾", "天喜", "孤辰", "寡宿", "元辰"]);
  for (const { name, targetType, basis } of baziShenshaRuleSet.rules) {
    const entry = catalog.spiritInterpretations[name];
    const label = context(`spiritInterpretations.${name}`);
    checkDetailedReading(entry, label);
    const positions = targetType === "pillarLabel" || basis.includes("seasonDayPillar") ? ["day"]
      : pillarNames.filter(pillar => !(pillar === "year" && excludedYearSpirits.has(name)) && !(pillar === "month" && name === "天医"));
    checkPlacedEntries(entry.pillars, positions, `${label}.pillars`, value => value?.text);
    for (const [pillar, override] of Object.entries(entry.pillars)) {
      checkInterpretation(override, `${label}.pillars.${pillar}`);
      checkReadingSummary(override.summary, `${label}.pillars.${pillar}.summary`);
    }
  }

  const applicationKeys = {
    monthTenGods: tenGodNames, tenGods: tenGodNames, dayStems: stems, pillars: pillarNames,
    spirits: [...spiritNames], nayin: Object.keys(entries), growth: TWELVE_GROWTH_STAGES,
    relations: productChartRelationTypes,
  };
  for (const [kind, names] of Object.entries(applicationKeys)) {
    const group = catalog.applications[kind];
    if (!matchesJsonType(group, "object") || Object.keys(group).length !== names.length) {
      throw new Error(`${context(`applications.${kind}`)} 必须覆盖全部可点开的内容`);
    }
    for (const name of names) {
      const label = context(`applications.${kind}.${name}`);
      const entry = group[name];
      const fields = kind === "monthTenGods" ? ["character", "career", "support", "risks"] : ["use", "review"];
      for (const field of fields) {
        if (!nonEmptyText(entry?.[field]) || forbidden.test(entry[field])) {
          throw new Error(`${label}.${field} 缺少合适的实际解读`);
        }
      }
      if (kind === "nayin" || kind === "growth") {
        checkPlacedEntries(entry.pillars, pillarNames, `${label}.pillars`);
        checkPlacedEntries(entry.summaries, pillarNames, `${label}.summaries`);
        for (const pillar of pillarNames) checkReadingSummary(entry.summaries[pillar], `${label}.summaries.${pillar}`);
      }
      if (kind === "dayStems" || kind === "pillars") checkReadingSummary(entry.summary, `${label}.summary`);
      if (kind === "monthTenGods" && entry.sources !== undefined && (!Array.isArray(entry.sources) || entry.sources.some(source =>
        !nonEmptyText(source?.title) || !isPublicHttpsSource(source?.url)))) {
        throw new Error(`${label}.sources 缺少已核对的出处`);
      }
      if (kind === "monthTenGods") {
        if (entry.classical) checkBookMeaning(entry.classical, `${label}.classical`);
        if (!Array.isArray(entry.signals) || !entry.signals.length) throw new Error(`${label}.signals 缺少实盘同见解读`);
        for (const signal of entry.signals) {
          assertUniqueStrings(signal.with, `${label}.signals.with`);
          if (!signal.with.length || signal.with.some(god => god === name || !names.includes(god)) ||
              !nonEmptyText(signal.text) || forbidden.test(signal.text)) {
            throw new Error(`${label}.signals 缺少有效的同见条件或可对照的释义`);
          }
          if (signal.classical) checkBookMeaning(signal.classical, `${label}.signals.classical`);
          checkReadingSummary(signal.summary, `${label}.signals.summary`);
        }
        if (entry.clashClassical) checkBookMeaning(entry.clashClassical, `${label}.clashClassical`);
        if (entry.clashClassical) checkReadingSummary(entry.clashSummary, `${label}.clashSummary`);
      }
    }
  }
  checkPlacedEntries(catalog.applications.void?.pillars, pillarNames, context("applications.void.pillars"));
  const voidReading = catalog.applications.void;
  checkReadingSummary(voidReading.summary, context("applications.void.summary"));
  for (const pillar of pillarNames) checkReadingSummary(voidReading.summaries?.[pillar], context(`applications.void.summaries.${pillar}`));
  const { profiles, named } = catalog.relationDetails ?? {};
  if (!matchesJsonType(profiles, "object") || Object.keys(profiles).length !== productChartRelationTypes.length) {
    throw new Error(`${context("relationDetails.profiles")} 必须覆盖全部已支持的干支关系`);
  }
  const validExplanation = text => nonEmptyText(text) && !forbidden.test(text);
  for (const type of productChartRelationTypes) {
    const item = profiles[type];
    const label = context(`relationDetails.profiles.${type}`);
    checkReadingSummary(item?.summary, `${label}.summary`);
    for (const field of ["overview", "check", "support", "risks"]) {
      if (!validExplanation(item?.[field])) throw new Error(`${label}.${field} 缺少实质解读`);
    }
    if (["y", "m", "d", "h"].some(key => !validExplanation(item.placements?.[key])) ||
        Object.values(item.placements ?? {}).some(text => !validExplanation(text))) {
      throw new Error(`${label}.placements 缺少当前关系的四柱解读`);
    }
    if (item.source && (!nonEmptyText(item.source.title) || !isPublicHttpsSource(item.source.url))) {
      throw new Error(`${label}.source 缺少可查的原文出处`);
    }
  }
  for (const [name, entry] of Object.entries(named ?? {})) {
    const label = context(`relationDetails.named.${name}`);
    if (!validExplanation(entry.overview)) throw new Error(`${label} 缺少具体关系解读`);
    checkReadingSummary(entry.summary, `${label}.summary`);
    for (const situation of entry.situations ?? []) {
      assertUniqueStrings(situation.nodes, `${label}.situations.nodes`);
      if (!situation.nodes.length || situation.nodes.some(node => !/^(?:[ymdh]|luck|year)-[sb]$/.test(node)) ||
          (situation.dayStem && !stems.includes(situation.dayStem)) || !validExplanation(situation.check)) {
        throw new Error(`${label} 缺少有效的柱位匹配条件`);
      }
      if (situation.summary !== undefined) checkReadingSummary(situation.summary, `${label}.situations.summary`);
    }
  }
  for (const [key, notes] of Object.entries(catalog.bookInterpretations ?? {})) {
    if (!Array.isArray(notes) || !notes.length) throw new Error(`${context(`bookInterpretations.${key}`)} 没有可用释义`);
    for (const note of notes) checkBookMeaning(note, context(`bookInterpretations.${key}`));
  }
}

function validateChartCombinations() {
  const catalog = JSON.parse(readFileSync(PRODUCT_CHART_COMBINATION_ASSET, "utf8"));
  const asset = PRODUCT_CHART_COMBINATION_ASSET;
  if (catalog?.version !== 1 || !Array.isArray(catalog.rules) || !catalog.rules.length) {
    throw new Error(`${asset} 必须包含版本 1 及非空组合规则`);
  }
  assertUniqueStrings(catalog.rules.map(rule => rule?.id), `${asset}:rules[].id`);
  assertUniqueStrings(catalog.rules.map(rule => rule?.title), `${asset}:rules[].title`);
  const signatures = new Set();

  for (const rule of catalog.rules) {
    const label = `${asset}:${rule.id}`;
    for (const field of ["id", "title", "interpretation", "condition", "review"]) {
      if (!nonEmptyText(rule[field])) throw new Error(`${label}.${field} 必须是非空文字`);
    }
    checkReadingSummary(rule.summary, `${label}.summary`);
    if (!nonEmptyText(rule.source?.label) || (rule.source.url !== undefined && !isPublicHttpsSource(rule.source.url))) {
      throw new Error(`${label}.source 缺少出处名称或包含无效的 HTTPS 链接`);
    }

    let matchFields;
    switch (rule.match?.type) {
      case "same-end-stem":
        matchFields = ["gods"];
        break;
      case "visible-roles":
        matchFields = ["left", "right"];
        break;
      case "month-main-and-visible":
        matchFields = ["monthMain", "visible"];
        break;
      case "adjacent-day-stem-combination":
        matchFields = [];
        break;
      default:
        throw new Error(`${label}.match.type 匹配类型不受支持`);
    }
    for (const field of matchFields) {
      const gods = rule.match[field];
      assertUniqueStrings(gods, `${label}.match.${field}`);
      if (!gods.length || gods.some(god => !tenGodNames.includes(god))) {
        throw new Error(`${label}.match.${field} 必须列出有效的十神`);
      }
    }
    const values = matchFields.map(field => [...rule.match[field]].sort().join("、"));
    if (rule.match.type === "visible-roles") {
      if (rule.match.left.some(god => rule.match.right.includes(god))) {
        throw new Error(`${label}.match 两组明透十神不能重叠`);
      }
      values.sort();
    }
    const signature = [rule.match.type, ...values].join("|");
    if (signatures.has(signature)) throw new Error(`${label}.match 重复使用同一组匹配条件`);
    signatures.add(signature);
  }
}

function validateClassicalBookNotes() {
  const file = PRODUCT_CLASSICAL_BOOK_ASSET;
  const library = JSON.parse(readFileSync(file, "utf8"));
  if (library?.version !== 1 || !Array.isArray(library.books) || !library.books.length) {
    throw new Error(`${file} 必须包含版本 1 及书目`);
  }
  const combinationIds = JSON.parse(readFileSync(PRODUCT_CHART_COMBINATION_ASSET, "utf8")).rules.map(rule => rule.id);
  const nayin = JSON.parse(readFileSync(PRODUCT_CLASSICAL_REFERENCE_ASSET, "utf8")).nayin.entries;
  const topics = {
    "pillar": ["year", "month", "day", "hour"],
    "stem": ["*", ...stems], "branch": ["*", ...branches], "hidden": ["*", ...branches],
    "ten-god": ["*", "日主", ...tenGodNames], "nayin": ["*", ...Object.keys(nayin)],
    "growth": ["*", ...TWELVE_GROWTH_STAGES], "void": ["*"],
    "spirit": ["*", ...baziShenshaRuleSet.rules.map(rule => rule.name)],
    "month-command": ["*"], "solar-term": ["*"], "combination": combinationIds,
    "relation": ["天干五合", "天干自合", "地支六合", "地支六冲", "地支六害", "地支六破", "地支相刑", "地支自刑", "地支三刑", "地支三合", "地支半合", "地支拱合", "地支三会", "午亥暗合", "卯申暗合", "子巳遥合"],
  };
  const remainingClimate = new Set(stems.flatMap(stem => branches.map(branch => `climate:${stem}:${branch}`)));
  assertUniqueStrings(library.books.map(book => book?.id), `${file}:books[].id`);
  const noteIds = [];
  for (const book of library.books) {
    if (!nonEmptyText(book.title) || !nonEmptyText(book.edition) || !nonEmptyText(book.readingGuide) || forbidden.test(book.readingGuide) ||
        !isPublicHttpsSource(book.url) || !Array.isArray(book.notes) || !book.notes.length) {
      throw new Error(`${file}:${book.id} 缺少书名、版本、读法、来源或篇目`);
    }
    for (const note of book.notes) {
      const label = `${file}:${book.id}:${note?.id}`;
      noteIds.push(note?.id);
      if (!nonEmptyText(note?.chapter) || !isPublicHttpsSource(note.url) || !nonEmptyText(note.text) || forbidden.test(note.text)) {
        throw new Error(`${label} 缺少篇章、有效链接或可复核的释义`);
      }
      assertUniqueStrings(note.keys, `${label}.keys`);
      if (!note.keys.length) throw new Error(`${label}.keys 缺少匹配的词条`);
      for (const key of note.keys) {
        const [type, value, ...extra] = key.split(":");
        const valid = type === "climate" ? remainingClimate.delete(key)
          : !extra.length && Object.hasOwn(topics, type) && topics[type].includes(value);
        if (!valid) throw new Error(`${label} 不能识别或重复使用匹配键 ${key}`);
      }
    }
  }
  assertUniqueStrings(noteIds, `${file}:notes[].id`);
  if (remainingClimate.size) throw new Error(`${file} 缺少调候位置 ${[...remainingClimate].join("、")}`);
}

function nonEmptyText(value) {
  return typeof value === "string" && Boolean(value.trim());
}

function isPublicHttpsSource(value) {
  if (!nonEmptyText(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function validateImageryKnowledgeLedger() {
  const directory = path.resolve(process.cwd(), "data/knowledge/imagery");
  const readJson = (name) => JSON.parse(readFileSync(path.join(directory, name), "utf8"));
  const moduleIndex = readJson("module-index.json");
  const methodology = readJson("methodology.json");
  const sources = readJson("sources.json");
  const pending = readJson("research-pending.json");
  const coverage = readJson("coverage-report.json");
  const schema = JSON.parse(readFileSync(
    path.resolve(process.cwd(), "data/schemas/imagery-rules.schema.json"),
    "utf8",
  ));

  assertUniqueStrings(moduleIndex.activeRuleFiles, "module-index.activeRuleFiles");
  const moduleRecords = Array.isArray(moduleIndex.modules) ? moduleIndex.modules : [];
  if (moduleRecords.length !== moduleIndex.activeRuleFiles.length) {
    throw new Error(
      `module-index 模块记录数 ${moduleRecords.length} 与规则文件数 ${moduleIndex.activeRuleFiles.length} 不一致`,
    );
  }

  const sourceIds = (sources.sources ?? []).map((item) => item.id);
  assertUniqueStrings(sourceIds, "sources.sources[].id");
  const knownSourceIds = new Set(sourceIds);

  const ids = new Set();
  for (const rule of methodology.rules ?? []) addUniqueRuleId(ids, rule, "methodology.json");

  const rules = [];
  const moduleCounts = {};
  for (const file of moduleIndex.activeRuleFiles) {
    const payload = readJson(file);
    const fileRules = Array.isArray(payload.rules) ? payload.rules : null;
    if (!fileRules) throw new Error(`${file} 的 rules 必须是数组`);
    const record = moduleRecords.find((item) => {
      if (typeof item === "string") return `rules-${item}.json` === file;
      return item?.file === file;
    });
    if (!record) throw new Error(`module-index.modules 缺少 ${file}`);
    if (typeof record === "object" && Number(record.activeRuleCount) !== fileRules.length) {
      throw new Error(
        `${file} 实际 ${fileRules.length} 条，与 module-index 的 ${record.activeRuleCount} 条不一致`,
      );
    }

    for (const rule of fileRules) {
      validateAgainstSchema(rule, schema, `${file}:${rule?.id || "<empty>"}`);
      addUniqueRuleId(ids, rule, file);
      if (rule.researchOnly === true || rule.allowInUserAnswer === false) {
        throw new Error(`${file}:${rule.id} 是研究态规则，不得进入正式规则文件`);
      }
      for (const ref of rule.sourceRefs) {
        if (!knownSourceIds.has(ref.sourceId)) {
          throw new Error(`${file}:${rule.id} 引用了未登记来源 ${ref.sourceId}`);
        }
      }
      moduleCounts[rule.module] = (moduleCounts[rule.module] ?? 0) + 1;
      rules.push(rule);
    }
  }

  const expected = {
    activeRules: rules.length,
    methodologyRules: methodology.rules?.length ?? 0,
    moduleCount: Object.keys(moduleCounts).length,
    activeRuleFileCount: moduleIndex.activeRuleFiles.length,
    sourceCount: sources.sources?.length ?? 0,
    researchPendingCount: pending.items?.length ?? 0,
  };
  for (const [key, value] of Object.entries(expected)) {
    if (Number(coverage[key]) !== value) {
      throw new Error(`coverage-report.${key}=${coverage[key]}，实际应为 ${value}`);
    }
  }
  if (Number(moduleIndex.totalActiveRules) !== rules.length) {
    throw new Error(`module-index.totalActiveRules=${moduleIndex.totalActiveRules}，实际应为 ${rules.length}`);
  }
  if (Number(moduleIndex.methodologyCount) !== expected.methodologyRules) {
    throw new Error(
      `module-index.methodologyCount=${moduleIndex.methodologyCount}，实际应为 ${expected.methodologyRules}`,
    );
  }
  for (const [module, count] of Object.entries(moduleCounts)) {
    if (Number(coverage.modules?.[module]) !== count) {
      throw new Error(`coverage-report.modules.${module}=${coverage.modules?.[module]}，实际应为 ${count}`);
    }
  }
  const extraCoverageModules = Object.keys(coverage.modules ?? {})
    .filter((module) => !(module in moduleCounts));
  if (extraCoverageModules.length) {
    throw new Error(`coverage-report 含无效模块：${extraCoverageModules.join(", ")}`);
  }
}

function addUniqueRuleId(ids, rule, file) {
  if (!rule?.id || typeof rule.id !== "string") throw new Error(`${file} 存在空规则 ID`);
  if (ids.has(rule.id)) throw new Error(`${file} 存在重复规则 ID：${rule.id}`);
  ids.add(rule.id);
}

function assertUniqueStrings(values, label) {
  if (!Array.isArray(values) || values.some((item) => typeof item !== "string" || !item)) {
    throw new Error(`${label} 必须是非空字符串数组`);
  }
  if (new Set(values).size !== values.length) throw new Error(`${label} 含重复项`);
}

function validateAgainstSchema(value, schema, label) {
  for (const key of schema.required ?? []) {
    if (value?.[key] == null) throw new Error(`${label} 缺少必填字段 ${key}`);
  }
  for (const [key, propertySchema] of Object.entries(schema.properties ?? {})) {
    if (value?.[key] == null) continue;
    assertSchemaValue(value[key], propertySchema, `${label}.${key}`);
  }
}

function assertSchemaValue(value, schema, label) {
  if (schema.enum && !schema.enum.includes(value)) {
    throw new Error(`${label}=${JSON.stringify(value)} 不在允许值中`);
  }
  const types = Array.isArray(schema.type) ? schema.type : schema.type ? [schema.type] : [];
  if (types.length && !types.some((type) => matchesJsonType(value, type))) {
    throw new Error(`${label} 类型错误，要求 ${types.join("/")}`);
  }
  if (schema.type === "array" && schema.items) {
    value.forEach((item, index) => assertSchemaValue(item, schema.items, `${label}[${index}]`));
  }
}

function matchesJsonType(value, type) {
  if (type === "array") return Array.isArray(value);
  if (type === "object") return value !== null && typeof value === "object" && !Array.isArray(value);
  if (type === "number") return typeof value === "number" && Number.isFinite(value);
  return typeof value === type;
}

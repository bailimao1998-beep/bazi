import { readdirSync, readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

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

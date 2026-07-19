import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const sourceFiles = [
  "data/rules/natal/relationship.json",
  "data/rules/natal/career.json",
  "data/rules/natal/wealth.json",
  "data/rules/transit/liunian.json",
  "data/rules/transit/liuyue.json",
  "data/rules/transit/fortune-engine/event-tags.json",
  "data/rules/transit/fortune-engine/clash-combo-penalty.json",
  "data/rules/transit/fortune-engine/stem-branch-relations.json",
  "data/rules/transit/fortune-engine/ten-gods.json",
];
const output = path.join(root, "js/generated/timingRuleBundle.js");
const checkOnly = process.argv.includes("--check");

const modules = sourceFiles.map((file) => {
  const payload = JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
  return { file, rules: Array.isArray(payload.rules) ? payload.rules : [] };
});
const rules = modules.flatMap((item) => item.rules.map((rule) => ({ ...rule, sourceFile: item.file })));
const ids = new Set();
for (const rule of rules) {
  if (!rule.id || ids.has(rule.id)) throw new Error(`应期规则ID缺失或重复：${rule.id || "<empty>"}`);
  ids.add(rule.id);
}

const payload = [
  "// 由 scripts/build-timing-rule-bundle.mjs 从 data/rules 生成，请勿手工修改。",
  `export const TIMING_DECLARATIVE_RULES = ${JSON.stringify(rules, null, 2)};`,
  "",
].join("\n");

if (checkOnly) {
  if (fs.readFileSync(output, "utf8") !== payload) {
    throw new Error("js/generated/timingRuleBundle.js 与 data/rules 不一致，请运行 node scripts/build-timing-rule-bundle.mjs");
  }
  console.log("应期规则生成数据检查通过。");
} else {
  fs.writeFileSync(output, payload, "utf8");
  console.log(`已生成 js/generated/timingRuleBundle.js：${rules.length} 条规则。`);
}

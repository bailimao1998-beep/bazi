/*
 * 头像书库打包：data/knowledge/avatar/*.json → js/generated/avatarRuleBundle.js
 * 用法：node scripts/build-avatar-rule-bundle.mjs [--check]
 * 注意：正式发行时应与 imagery 同走加密管线（见 build-imagery-bundle-cipher.mjs），
 * 交接文档已登记该事项。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const dataDir = path.join(root, "data", "knowledge", "avatar");
const output = path.join(root, "js", "generated", "avatarRuleBundle.js");
const checkOnly = process.argv.includes("--check");

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(dataDir, name), "utf8"));
}

const core = readJson("avatar-core.json");
const objects = readJson("avatar-object-rules.json");
const jiugong = readJson("avatar-jiugong.json");
const domains = readJson("avatar-domain-rules.json");
const methodology = readJson("avatar-methodology.json");

/* 规则ID全库唯一性 */
const ids = new Set();
const collect = (list, label) => {
  for (const rule of list ?? []) {
    if (!rule.id || ids.has(rule.id)) throw new Error(`${label} 规则ID缺失或重复：${rule.id || "<empty>"}`);
    ids.add(rule.id);
  }
};
collect(core.taijiPoints, "core.taijiPoints");
collect(objects.rules, "objects");
for (const [key, domain] of Object.entries(domains.domains ?? {})) collect(domain.rules, `domains.${key}`);

const pack = {
  core,
  objects: { source: objects.source, rules: objects.rules },
  jiugong,
  domains: { source: domains.source, safetyRules: domains.safetyRules, domains: domains.domains },
  methodology,
};

const banner = `/* 自动生成，勿手改：node scripts/build-avatar-rule-bundle.mjs */\n`;
const body = `${banner}export const AVATAR_RULE_PACK = ${JSON.stringify(pack, null, 2)};\n`;

if (checkOnly) {
  const existing = fs.existsSync(output) ? fs.readFileSync(output, "utf8") : "";
  if (existing !== body) {
    console.error("avatarRuleBundle.js 与源JSON不同步，请重新生成。");
    process.exit(1);
  }
  console.log("头像书库 bundle 同步。");
} else {
  fs.writeFileSync(output, body);
  const domainRuleCount = Object.values(domains.domains ?? {}).reduce((sum, d) => sum + d.rules.length, 0);
  console.log(`已生成 ${path.relative(root, output)}：物体断语 ${objects.rules.length} 条、领域断语 ${domainRuleCount} 条、九宫 ${jiugong.palaces.length} 宫。`);
}

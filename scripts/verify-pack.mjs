/**
 * 安装包安全验证（P3 打包后自查）。
 *
 * 用途：electron-builder 出包后，检查 app.asar 内：
 *   1) 六个私钥文件一个都不在包内；
 *   2) 规则库源明文（data/knowledge/imagery/*.json、rules-master-restricted.json）不在包内；
 *   3) 密文/受限内容按包型正确：
 *        - imageryRuleBundleCipher.js（象辞密文）必须在；
 *        - masterRulePack.js：pro 包应为空壳（MASTER_RULE_PACK = null）；master/admin 包应为密文非空。
 *
 * 运行（在你自己的打包机上）：
 *   node scripts/verify-pack.mjs <路径> [--pro|--master|--admin]
 *   <路径> 可以是 dist/win-unpacked 目录，或直接指向 resources/app.asar。
 *   例：node scripts/verify-pack.mjs dist/win-unpacked --pro
 *
 * 退出码非 0 = 有问题，勿分发。
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const asar = require("@electron/asar");

const PRIVATE_KEYS = [
  "activation-private-key.json",
  "master-content-key.json",
  "rule-content-key.json",
  "shared-api-key.json",
  "shared-api-key-content-key.json",
  "activation-admin-keys.json",
];

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith("--"));
const packType =
  (args.find((a) => ["--pro", "--master", "--admin"].includes(a)) || "").replace("--", "") || "unknown";

if (!target) {
  console.error("用法：node scripts/verify-pack.mjs <dist/win-unpacked 或 app.asar 路径> [--pro|--master|--admin]");
  process.exit(2);
}

function resolveAsar(p) {
  const stat = fs.existsSync(p) ? fs.statSync(p) : null;
  if (!stat) throw new Error(`路径不存在：${p}`);
  if (stat.isFile() && p.endsWith(".asar")) return p;
  const guess = path.join(p, "resources", "app.asar");
  if (fs.existsSync(guess)) return guess;
  const guess2 = path.join(p, "app.asar");
  if (fs.existsSync(guess2)) return guess2;
  throw new Error(`未找到 app.asar（试过 ${guess}）`);
}

const asarPath = resolveAsar(target);
const entries = asar.listPackage(asarPath).map((e) => e.replace(/^[/\\]/, "").replace(/\\/g, "/"));
const has = (needle) => entries.some((e) => e === needle || e.endsWith("/" + needle) || e.includes(needle));
const read = (rel) => {
  try {
    return asar.extractFile(asarPath, rel).toString("utf8");
  } catch {
    return "";
  }
};

const problems = [];
const notes = [];

// 1) 私钥
for (const key of PRIVATE_KEYS) {
  if (has("config/" + key) || has(key)) problems.push(`私钥进包：${key}`);
}

// 2) 规则库源明文
if (entries.some((e) => e.startsWith("data/knowledge/"))) {
  problems.push("data/knowledge/ 明文规则源进包（应被 !data/knowledge/** 排除）");
}
if (has("rules-master-restricted.json")) problems.push("受限规则明文 rules-master-restricted.json 进包");

// 3) 密文
if (!has("js/generated/imageryRuleBundleCipher.js")) {
  problems.push("象辞密文 imageryRuleBundleCipher.js 不在包内");
} else {
  notes.push("象辞密文 imageryRuleBundleCipher.js ✔ 在包内");
}

const masterPack = read("js/generated/masterRulePack.js");
if (masterPack) {
  const isStub = /MASTER_RULE_PACK\s*=\s*null/.test(masterPack);
  if (packType === "pro" && !isStub) problems.push("pro 包的 masterRulePack.js 不是空壳（含受限内容/密文）");
  if ((packType === "master" || packType === "admin") && isStub) {
    problems.push(`${packType} 包的 masterRulePack.js 是空壳（应为受限密文）`);
  }
  notes.push(`masterRulePack.js：${isStub ? "空壳(null)" : "非空(密文)"}`);
} else {
  notes.push("masterRulePack.js 未读到内容（确认打包脚本已生成）");
}

console.log(`\n=== 安装包安全验证：${path.basename(asarPath)}（${packType} 包）===`);
console.log(`条目总数：${entries.length}`);
for (const n of notes) console.log("  · " + n);
if (problems.length) {
  console.log("\n❌ 发现问题：");
  for (const p of problems) console.log("  ✗ " + p);
  console.log("\n请勿分发此包。");
  process.exit(1);
}
console.log("\n✅ 私钥不在包内、规则库为密文、明文源已排除。可分发。");

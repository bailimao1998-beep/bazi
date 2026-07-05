/*
 * 高风险受限规则加密打包：
 * 读取 data/knowledge/imagery/rules-master-restricted.json，
 * 用 config/master-content-key.json 的密钥（AES-256-GCM）加密，
 * 写入 js/generated/masterRulePack.js（安装包内只含密文）。
 * 解密密钥只随 master 邀请码分发（payload.mk）。
 *
 * 运行：node scripts/build-master-rule-pack.mjs [--check|--stub]
 * --stub：写入空壳（pro 安装包用，包内不含任何受限内容与密文）。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { webcrypto } from "node:crypto";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const sourcePath = path.join(root, "data", "knowledge", "imagery", "rules-master-restricted.json");
const keyPath = path.join(root, "config", "master-content-key.json");
const outputPath = path.join(root, "js", "generated", "masterRulePack.js");
const checkOnly = process.argv.includes("--check");
const stubOnly = process.argv.includes("--stub");

async function main() {
  if (stubOnly) {
    const stub = [
      "// pro 构建空壳：不含任何受限内容与密文。master 构建请运行 node scripts/build-master-rule-pack.mjs",
      "export const MASTER_RULE_PACK = null;",
      "",
    ].join("\n");
    fs.writeFileSync(outputPath, stub);
    console.log("已写入 pro 空壳 masterRulePack.js（无受限内容）。");
    return;
  }
  if (!fs.existsSync(keyPath)) {
    console.error("缺少 config/master-content-key.json，请先运行 scripts/generate-invite-code.mjs 签发一次 master 码以生成密钥。");
    process.exit(1);
  }
  const keyBase64Url = JSON.parse(fs.readFileSync(keyPath, "utf8")).key;
  const keyBytes = Buffer.from(keyBase64Url, "base64url");
  const source = JSON.parse(fs.readFileSync(sourcePath, "utf8"));

  // 基本校验：受限规则必须满足 riskTier=restricted 且带禁止事项。
  for (const rule of source.rules ?? []) {
    if (rule.riskTier !== "restricted") throw new Error(`受限规则 ${rule.id} 的 riskTier 必须为 restricted`);
    if (!Array.isArray(rule.prohibitions) || !rule.prohibitions.length) throw new Error(`受限规则 ${rule.id} 缺少 prohibitions`);
  }

  const plaintext = new TextEncoder().encode(JSON.stringify(source));
  // 固定 IV 派生自内容哈希，保证同内容产物一致（便于 --check 漂移检查）；
  // 密钥唯一且内容非机密对抗模型为"无密钥不可读"，此用法可接受。
  const digest = await webcrypto.subtle.digest("SHA-256", plaintext);
  const iv = new Uint8Array(digest).slice(0, 12);
  const cryptoKey = await webcrypto.subtle.importKey("raw", keyBytes, { name: "AES-GCM" }, false, ["encrypt"]);
  const ciphertext = await webcrypto.subtle.encrypt({ name: "AES-GCM", iv }, cryptoKey, plaintext);

  const payload = [
    "// 高风险受限规则密文（AES-256-GCM）。解密密钥仅存在于 master 邀请码，非 master 档无法读取内容。",
    "// 由 scripts/build-master-rule-pack.mjs 生成，请勿手改。",
    `export const MASTER_RULE_PACK = ${JSON.stringify({
      version: source.version,
      algo: "AES-256-GCM",
      iv: Buffer.from(iv).toString("base64url"),
      data: Buffer.from(new Uint8Array(ciphertext)).toString("base64url"),
      ruleCount: source.rules.length,
    }, null, 2)};`,
    "",
  ].join("\n");

  if (checkOnly) {
    const current = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, "utf8") : "";
    if (current !== payload) {
      throw new Error("masterRulePack.js 与源 JSON 不一致，请运行 node scripts/build-master-rule-pack.mjs");
    }
    console.log("受限规则密文漂移检查通过。");
    return;
  }
  fs.writeFileSync(outputPath, payload);
  console.log(`已加密打包 ${source.rules.length} 条受限规则 → js/generated/masterRulePack.js`);
}

main().catch((error) => {
  console.error("打包失败：", error.message);
  process.exit(1);
});

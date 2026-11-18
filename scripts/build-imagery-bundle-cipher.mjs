/*
 * 规则库整体加密（仅打包时使用，开发态保持明文）：
 *
 *   node scripts/build-imagery-bundle-cipher.mjs --pack
 *     把 js/generated/imageryRuleBundle.js 替换为"解密加载器"，
 *     数据加密写入 js/generated/imageryRuleBundleCipher.js；
 *     解密钥匙 config/rule-content-key.json（自动生成，写进所有激活码 rk 字段）。
 *
 *   node scripts/build-imagery-rule-bundle.mjs   ← 打包后恢复明文（原有命令）
 *
 * 效果：安装包内只有密文；没有有效激活码（rk）解不出任何规则。
 * 换钥匙三连：删 rule-content-key.json → 重新 --pack 并打包 → 重签所有码。
 */
import fs from "node:fs";
import path from "node:path";
import { webcrypto, randomBytes } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// 安卓打包可只改临时资源副本，避免覆盖正在开发的明文模块。
const outputArg = process.argv.indexOf("--output-root");
const outputRoot = outputArg >= 0 ? path.resolve(process.argv[outputArg + 1]) : root;
const sourceBundlePath = path.join(root, "js", "generated", "imageryRuleBundle.js");
const bundlePath = path.join(outputRoot, "js", "generated", "imageryRuleBundle.js");
const cipherPath = path.join(outputRoot, "js", "generated", "imageryRuleBundleCipher.js");
const keyPath = path.join(root, "config", "rule-content-key.json");

const EXPORT_KEYS = [
  "IMAGERY_RULE_CORPUS_VERSION",
  "IMAGERY_RULES",
  "IMAGERY_METHODOLOGY_RULES",
  "IMAGERY_RULE_MODULES",
  "IMAGERY_RESEARCH_PENDING",
  "IMAGERY_SOURCE_REGISTRY",
  "IMAGERY_SOURCE_CONFLICTS",
];

function toBase64Url(bytes) {
  return Buffer.from(bytes).toString("base64url");
}

function fromBase64Url(text) {
  return new Uint8Array(Buffer.from(String(text), "base64url"));
}

function ensureRuleContentKey() {
  if (fs.existsSync(keyPath)) return JSON.parse(fs.readFileSync(keyPath, "utf8")).key;
  const key = toBase64Url(randomBytes(32));
  fs.writeFileSync(keyPath, `${JSON.stringify({ key }, null, 2)}\n`);
  console.log("已生成规则库内容密钥 config/rule-content-key.json（勿外传，写进所有激活码）");
  return key;
}

const LOADER_STUB = `/*
 * 规则库解密加载器（打包态，自动生成，勿手改）。
 * 数据密文在 imageryRuleBundleCipher.js；激活码 rk 字段为解密钥匙。
 * 开发态请运行 node scripts/build-imagery-rule-bundle.mjs 恢复明文。
 */
${EXPORT_KEYS.map((key) => `export let ${key} = ${key === "IMAGERY_RULE_CORPUS_VERSION" ? '""' : "[]"};`).join("\n")}

function base64UrlToBytes(text) {
  const normalized = String(text).replaceAll("-", "+").replaceAll("_", "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

export async function initImageryRuleBundle(keyBase64Url) {
  if (IMAGERY_RULES.length) return true;
  if (!keyBase64Url) return false;
  try {
    const { IMAGERY_BUNDLE_CIPHER } = await import("./imageryRuleBundleCipher.js");
    if (!IMAGERY_BUNDLE_CIPHER) return false;
    const key = await crypto.subtle.importKey(
      "raw", base64UrlToBytes(keyBase64Url), { name: "AES-GCM" }, false, ["decrypt"],
    );
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64UrlToBytes(IMAGERY_BUNDLE_CIPHER.iv) },
      key,
      base64UrlToBytes(IMAGERY_BUNDLE_CIPHER.data),
    );
    const data = JSON.parse(new TextDecoder().decode(plain));
${EXPORT_KEYS.map((key) => `    ${key} = data.${key};`).join("\n")}
    return true;
  } catch {
    return false;
  }
}
`;

async function main() {
  const args = new Set(process.argv.slice(2));
  if (!args.has("--pack")) {
    console.log("用法：node scripts/build-imagery-bundle-cipher.mjs --pack");
    process.exit(1);
  }

  // 防止在已是加载器形态的文件上重复打包
  const currentSource = fs.readFileSync(sourceBundlePath, "utf8");
  if (currentSource.includes("imageryRuleBundleCipher.js")) {
    console.error("当前规则库已是加密加载器形态，请先运行 node scripts/build-imagery-rule-bundle.mjs 恢复明文。");
    process.exit(1);
  }

  const bundle = await import(pathToFileURL(sourceBundlePath).href);
  const payload = {};
  for (const key of EXPORT_KEYS) {
    if (!(key in bundle)) {
      console.error(`明文规则库缺少导出项 ${key}`);
      process.exit(1);
    }
    payload[key] = bundle[key];
  }

  const keyBase64Url = ensureRuleContentKey();
  const cryptoKey = await webcrypto.subtle.importKey(
    "raw", fromBase64Url(keyBase64Url), { name: "AES-GCM" }, false, ["encrypt", "decrypt"],
  );
  const iv = randomBytes(12);
  const plaintextBytes = new TextEncoder().encode(JSON.stringify(payload));
  const ciphertext = await webcrypto.subtle.encrypt({ name: "AES-GCM", iv }, cryptoKey, plaintextBytes);

  fs.writeFileSync(
    cipherPath,
    `/*\n * 规则库密文包（自动生成，勿手改）。\n */\nexport const IMAGERY_BUNDLE_CIPHER = ${JSON.stringify({
      iv: toBase64Url(iv),
      data: toBase64Url(new Uint8Array(ciphertext)),
    }, null, 2)};\n`,
  );
  fs.writeFileSync(bundlePath, LOADER_STUB);

  // 自校验：解回并核对规则数
  const plain = await webcrypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    cryptoKey,
    ciphertext,
  );
  const decoded = JSON.parse(new TextDecoder().decode(plain));
  if (decoded.IMAGERY_RULES.length !== payload.IMAGERY_RULES.length) {
    console.error("自校验失败：解密后规则数不一致");
    process.exit(1);
  }
  console.log(`规则库已加密：${payload.IMAGERY_RULES.length} 条正式规则 + ${payload.IMAGERY_METHODOLOGY_RULES.length} 条总纲 → 密文 ${(plaintextBytes.length / 1024).toFixed(0)}KB`);
  console.log("打包完成后运行 node scripts/build-imagery-rule-bundle.mjs 恢复明文开发态。");
}

await main();

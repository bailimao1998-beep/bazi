/*
 * 共享AI Key加密打包：
 * 明文Key存 config/shared-api-key.json（gitignore，仅签发者机器），
 * 用 config/shared-api-key-content-key.json 的 AES-256-GCM 密钥加密后
 * 写入 js/generated/sharedApiKeyPack.js 随所有安装包分发（密文）。
 * 解密钥匙只进被授权用户的激活码 sk 字段。
 *
 * 用法：
 *   node scripts/build-shared-api-key.mjs           # 加密打包
 *   node scripts/build-shared-api-key.mjs --check   # 密文漂移检查
 *   node scripts/build-shared-api-key.mjs --stub    # 写入空壳（不含密文）
 *
 * 换Key三连：改 shared-api-key.json → 重新打包 → 重签所有带授权的码。
 */
import fs from "node:fs";
import path from "node:path";
import { webcrypto, randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const plainPath = path.join(root, "config", "shared-api-key.json");
const keyPath = path.join(root, "config", "shared-api-key-content-key.json");
const outPath = path.join(root, "js", "generated", "sharedApiKeyPack.js");

const args = new Set(process.argv.slice(2));

function toBase64Url(bytes) {
  return Buffer.from(bytes).toString("base64url");
}

function fromBase64Url(text) {
  return new Uint8Array(Buffer.from(String(text), "base64url"));
}

function banner(body) {
  return `/*\n * 共享AI Key密文包（自动生成，勿手改）。\n * 生成命令：node scripts/build-shared-api-key.mjs\n */\nexport const SHARED_API_KEY_PACK = ${body};\n`;
}

if (args.has("--stub")) {
  fs.writeFileSync(outPath, banner("null"));
  console.log("已写入共享Key空壳包（无密文）。");
  process.exit(0);
}

if (!fs.existsSync(plainPath)) {
  console.error("缺少 config/shared-api-key.json，格式：{\"apiKey\":\"sk-...\"}");
  process.exit(1);
}

const apiKey = String(JSON.parse(fs.readFileSync(plainPath, "utf8"))?.apiKey ?? "").trim();
if (!apiKey) {
  console.error("config/shared-api-key.json 中 apiKey 为空。");
  process.exit(1);
}

let keyBase64Url;
if (fs.existsSync(keyPath)) {
  keyBase64Url = JSON.parse(fs.readFileSync(keyPath, "utf8")).key;
} else {
  keyBase64Url = toBase64Url(randomBytes(32));
  fs.writeFileSync(keyPath, `${JSON.stringify({ key: keyBase64Url }, null, 2)}\n`);
  console.log("已生成共享Key内容密钥 config/shared-api-key-content-key.json（勿外传）。");
}

const cryptoKey = await webcrypto.subtle.importKey(
  "raw", fromBase64Url(keyBase64Url), { name: "AES-GCM" }, false, ["encrypt", "decrypt"],
);
const iv = randomBytes(12);
const ciphertext = await webcrypto.subtle.encrypt(
  { name: "AES-GCM", iv },
  cryptoKey,
  new TextEncoder().encode(JSON.stringify({ apiKey })),
);
const pack = { iv: toBase64Url(iv), data: toBase64Url(new Uint8Array(ciphertext)) };

if (args.has("--check")) {
  const current = fs.existsSync(outPath) ? fs.readFileSync(outPath, "utf8") : "";
  if (!current.includes("\"data\"") && !current.includes("data:")) {
    console.error("共享Key密文包缺失或为空壳，请运行 node scripts/build-shared-api-key.mjs");
    process.exit(1);
  }
  // 验证现有包可用同一密钥解出同一Key
  const match = current.match(/SHARED_API_KEY_PACK = (\{[\s\S]*?\});/);
  if (!match) {
    console.error("共享Key密文包格式异常。");
    process.exit(1);
  }
  const existing = JSON.parse(match[1].replace(/(\w+):/g, "\"$1\":"));
  const plain = await webcrypto.subtle.decrypt(
    { name: "AES-GCM", iv: fromBase64Url(existing.iv) },
    cryptoKey,
    fromBase64Url(existing.data),
  );
  const decoded = JSON.parse(new TextDecoder().decode(plain));
  if (decoded.apiKey !== apiKey) {
    console.error("密文包中的Key与 shared-api-key.json 不一致，请重新打包。");
    process.exit(1);
  }
  console.log("共享Key密文漂移检查通过。");
  process.exit(0);
}

fs.writeFileSync(outPath, banner(JSON.stringify(pack, null, 2)));
console.log("已加密共享AI Key → js/generated/sharedApiKeyPack.js");

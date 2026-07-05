/*
 * 组装签发版密钥文件 config/activation-admin-keys.json：
 * 合并 ECDSA 签发私钥 + 高风险内容 AES 密钥。
 * 该文件已 gitignore，且只随 dist:win-admin 打进安装包（extraResources）。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const privateKeyPath = path.join(root, "config", "activation-private-key.json");
const masterKeyPath = path.join(root, "config", "master-content-key.json");
const outPath = path.join(root, "config", "activation-admin-keys.json");

if (!fs.existsSync(privateKeyPath)) {
  console.error("缺少 config/activation-private-key.json，先运行 generate-invite-code.mjs 生成密钥对。");
  process.exit(1);
}
if (!fs.existsSync(masterKeyPath)) {
  console.error("缺少 config/master-content-key.json，先运行 build-master-rule-pack.mjs 生成内容密钥。");
  process.exit(1);
}

const privateKey = JSON.parse(fs.readFileSync(privateKeyPath, "utf8"));
const masterKey = JSON.parse(fs.readFileSync(masterKeyPath, "utf8"));

const privateKeyJwk = privateKey.privateKeyJwk ?? privateKey;
const masterContentKey = masterKey.keyBase64Url ?? masterKey.key ?? masterKey;

if (privateKeyJwk?.kty !== "EC" || typeof masterContentKey !== "string") {
  console.error("密钥文件格式不符合预期，请检查两份密钥文件。");
  process.exit(1);
}

// 共享AI Key内容密钥（可选）：存在才能签发带共享Key授权的码
const sharedKeyPath = path.join(root, "config", "shared-api-key-content-key.json");
const sharedApiContentKey = fs.existsSync(sharedKeyPath)
  ? JSON.parse(fs.readFileSync(sharedKeyPath, "utf8")).key
  : null;
if (!sharedApiContentKey) {
  console.warn("提示：未找到共享Key内容密钥，签发面板的\"共享Key授权\"勾选将不可用。");
}

// 规则库内容密钥：打包态规则库为密文，所有码必须携带此钥匙
const ruleKeyPath = path.join(root, "config", "rule-content-key.json");
const ruleContentKey = fs.existsSync(ruleKeyPath)
  ? JSON.parse(fs.readFileSync(ruleKeyPath, "utf8")).key
  : null;
if (!ruleContentKey) {
  console.warn("提示：未找到规则库内容密钥，签出的码在加密打包版上将无法解锁规则库。");
}

fs.writeFileSync(outPath, `${JSON.stringify({
  privateKeyJwk,
  masterContentKey,
  ...(sharedApiContentKey ? { sharedApiContentKey } : {}),
  ...(ruleContentKey ? { ruleContentKey } : {}),
}, null, 2)}\n`);
console.log(`已写入 ${path.relative(root, outPath)}（含签发私钥+内容密钥，勿外传）`);

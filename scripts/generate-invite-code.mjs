/*
 * 内测邀请码生成器（主控者专用，勿分发给使用者）。
 *
 * 首次运行自动生成密钥对：
 *   - 私钥保存到 config/activation-private-key.json（已被 .gitignore 忽略，绝不能进安装包）
 *   - 公钥写入 js/generated/activationPublicKey.js（随应用分发，用于离线校验）
 *
 * 签发邀请码：
 *   node scripts/generate-invite-code.mjs --name 张三 --tier basic --machine XXXX-XXXX-XXXX-XXXX
 *   node scripts/generate-invite-code.mjs --name 李四 --tier pro --machine XXXX-... --expires 2026-12-31
 *   node scripts/generate-invite-code.mjs --name 自己 --tier master --machine XXXX-...
 *
 * 档位说明：basic=排盘+取象；pro=+AI功能；master=+高风险结构卡（码内携带内容解密密钥）。
 * --machine 为使用者激活界面显示的机器码；省略则不绑定机器（不建议对外发放）。
 * 完整格式规范见 docs/invite-code-spec.md，可据此自制签发工具。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { webcrypto } from "node:crypto";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const privateKeyPath = path.join(root, "config", "activation-private-key.json");
const publicKeyModulePath = path.join(root, "js", "generated", "activationPublicKey.js");

function argValue(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

function bytesToBase64Url(bytes) {
  return Buffer.from(bytes).toString("base64url");
}

async function ensureKeyPair() {
  if (fs.existsSync(privateKeyPath) && fs.existsSync(publicKeyModulePath)) {
    return JSON.parse(fs.readFileSync(privateKeyPath, "utf8"));
  }
  console.log("首次运行：生成激活密钥对……");
  const pair = await webcrypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    true,
    ["sign", "verify"],
  );
  const privateJwk = await webcrypto.subtle.exportKey("jwk", pair.privateKey);
  const publicJwk = await webcrypto.subtle.exportKey("jwk", pair.publicKey);
  fs.mkdirSync(path.dirname(privateKeyPath), { recursive: true });
  fs.writeFileSync(privateKeyPath, JSON.stringify(privateJwk, null, 2));
  fs.writeFileSync(
    publicKeyModulePath,
    `// 由 scripts/generate-invite-code.mjs 生成，随应用分发用于离线校验邀请码。\n` +
    `export const ACTIVATION_PUBLIC_KEY_JWK = ${JSON.stringify(publicJwk, null, 2)};\n`,
  );
  console.log(`私钥已保存：${path.relative(root, privateKeyPath)}（请妥善保管，勿提交仓库、勿打进安装包）`);
  console.log(`公钥模块已写入：${path.relative(root, publicKeyModulePath)}`);
  return privateJwk;
}

const masterKeyPath = path.join(root, "config", "master-content-key.json");

function ensureMasterContentKey() {
  if (fs.existsSync(masterKeyPath)) {
    return JSON.parse(fs.readFileSync(masterKeyPath, "utf8")).key;
  }
  const key = Buffer.from(webcrypto.getRandomValues(new Uint8Array(32))).toString("base64url");
  fs.mkdirSync(path.dirname(masterKeyPath), { recursive: true });
  fs.writeFileSync(masterKeyPath, JSON.stringify({ key }, null, 2));
  console.log(`已生成高风险内容密钥：${path.relative(root, masterKeyPath)}（勿提交仓库、勿打进安装包）`);
  return key;
}

const sharedApiKeyPath = path.join(root, "config", "shared-api-key-content-key.json");
const ruleKeyPath = path.join(root, "config", "rule-content-key.json");

// 规则库解锁钥匙：所有档位的码都必须携带（打包态规则库为密文）。
function ensureRuleContentKey() {
  if (fs.existsSync(ruleKeyPath)) {
    return JSON.parse(fs.readFileSync(ruleKeyPath, "utf8")).key;
  }
  const key = Buffer.from(webcrypto.getRandomValues(new Uint8Array(32))).toString("base64url");
  fs.writeFileSync(ruleKeyPath, `${JSON.stringify({ key }, null, 2)}\n`);
  console.log(`已生成规则库内容密钥：${path.relative(root, ruleKeyPath)}（勿提交仓库、勿打进安装包）`);
  return key;
}

function readSharedApiContentKey() {
  if (!fs.existsSync(sharedApiKeyPath)) {
    console.error("缺少共享Key内容密钥，请先运行 node scripts/build-shared-api-key.mjs");
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(sharedApiKeyPath, "utf8")).key;
}

async function main() {
  const name = argValue("--name");
  const expires = argValue("--expires");
  const tier = argValue("--tier") ?? "basic";
  const machine = argValue("--machine");
  const shareKey = process.argv.includes("--share-key");
  const privateJwk = await ensureKeyPair();
  if (!name) {
    console.log("\n用法：node scripts/generate-invite-code.mjs --name 姓名 --tier basic|pro|master [--machine 机器码] [--expires 2026-12-31] [--share-key]");
    console.log("--share-key 授权使用签发者的共享AI Key（仅 pro/master 有意义）");
    return;
  }
  if (!["basic", "pro", "master"].includes(tier)) {
    console.error(`档位无效：${tier}（可选 basic / pro / master）`);
    process.exit(1);
  }
  if (shareKey && tier === "basic") {
    console.error("basic 档没有AI权限，--share-key 无意义。");
    process.exit(1);
  }
  if (!machine) {
    console.log("提醒：未指定 --machine，该码不绑定机器，任何人拿到都能激活，请仅自用。");
  }
  const payload = {
    name,
    tier,
    issuedAt: new Date().toISOString().slice(0, 10),
    ...(machine ? { machineId: machine } : {}),
    ...(expires ? { expiresAt: expires } : {}),
    ...(tier === "master" ? { mk: ensureMasterContentKey() } : {}),
    ...(shareKey ? { sk: readSharedApiContentKey() } : {}),
    rk: ensureRuleContentKey(),
  };
  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload));
  const key = await webcrypto.subtle.importKey(
    "jwk",
    privateJwk,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const signature = await webcrypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    payloadBytes,
  );
  const code = `${bytesToBase64Url(payloadBytes)}.${bytesToBase64Url(new Uint8Array(signature))}`;
  console.log(`\n邀请码（${tier} 档，发给 ${name}）：\n${code}`);
  if (machine) console.log(`绑定机器：${machine}`);
  if (expires) console.log(`有效期至：${expires}`);
}

main().catch((error) => {
  console.error("生成失败：", error.message);
  process.exit(1);
});

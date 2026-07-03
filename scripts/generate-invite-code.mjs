/*
 * 内测邀请码生成器（主控者专用，勿分发给使用者）。
 *
 * 首次运行自动生成密钥对：
 *   - 私钥保存到 config/activation-private-key.json（已被 .gitignore 忽略，绝不能进安装包）
 *   - 公钥写入 js/generated/activationPublicKey.js（随应用分发，用于离线校验）
 *
 * 签发邀请码：
 *   node scripts/generate-invite-code.mjs --name 张三
 *   node scripts/generate-invite-code.mjs --name 李四 --expires 2026-12-31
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

async function main() {
  const name = argValue("--name");
  const expires = argValue("--expires");
  const privateJwk = await ensureKeyPair();
  if (!name) {
    console.log("\n用法：node scripts/generate-invite-code.mjs --name 使用者姓名 [--expires 2026-12-31]");
    return;
  }
  const payload = {
    name,
    issuedAt: new Date().toISOString().slice(0, 10),
    ...(expires ? { expiresAt: expires } : {}),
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
  console.log(`\n邀请码（发给 ${name}）：\n${code}`);
  if (expires) console.log(`有效期至：${expires}`);
}

main().catch((error) => {
  console.error("生成失败：", error.message);
  process.exit(1);
});

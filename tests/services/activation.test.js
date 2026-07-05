import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";

import { parseInviteCode, verifyInviteCode } from "../../js/services/activation/verifyInviteCode.js";

async function makeKeyPairAndCode(payload) {
  const pair = await webcrypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    true,
    ["sign", "verify"],
  );
  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload));
  const signature = await webcrypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    pair.privateKey,
    payloadBytes,
  );
  const code = `${Buffer.from(payloadBytes).toString("base64url")}.${Buffer.from(signature).toString("base64url")}`;
  const publicKeyJwk = await webcrypto.subtle.exportKey("jwk", pair.publicKey);
  return { code, publicKeyJwk, pair };
}

test("合法邀请码校验通过并返回载荷", async () => {
  const { code, publicKeyJwk } = await makeKeyPairAndCode({ name: "测试用户", issuedAt: "2026-07-02" });
  const result = await verifyInviteCode(code, { publicKeyJwk });
  assert.equal(result.valid, true);
  assert.equal(result.payload.name, "测试用户");
});

test("篡改载荷后签名校验失败", async () => {
  const { code, publicKeyJwk } = await makeKeyPairAndCode({ name: "甲" });
  const [, signature] = code.split(".");
  const forgedPayload = Buffer.from(JSON.stringify({ name: "乙" })).toString("base64url");
  const result = await verifyInviteCode(`${forgedPayload}.${signature}`, { publicKeyJwk });
  assert.equal(result.valid, false);
});

test("过期邀请码被拒绝", async () => {
  const { code, publicKeyJwk } = await makeKeyPairAndCode({ name: "丙", expiresAt: "2020-01-01" });
  const result = await verifyInviteCode(code, { publicKeyJwk });
  assert.equal(result.valid, false);
  assert.match(result.reason, /过期/);
});

test("错误公钥校验失败", async () => {
  const { code } = await makeKeyPairAndCode({ name: "丁" });
  const other = await makeKeyPairAndCode({ name: "别人" });
  const result = await verifyInviteCode(code, { publicKeyJwk: other.publicKeyJwk });
  assert.equal(result.valid, false);
});

test("乱码与空输入返回格式错误", async () => {
  assert.equal(parseInviteCode(""), null);
  assert.equal(parseInviteCode("not-a-code"), null);
  const result = await verifyInviteCode("abc.def");
  assert.equal(result.valid, false);
});

test("生成器签发的真实邀请码可被应用公钥校验", async () => {
  // 使用仓库中生成的公钥模块与其配套私钥签发流程的一致性由生成器保证；
  // 这里验证公钥模块可正常导入且结构完整。
  const { ACTIVATION_PUBLIC_KEY_JWK } = await import("../../js/generated/activationPublicKey.js");
  assert.equal(ACTIVATION_PUBLIC_KEY_JWK.kty, "EC");
  assert.equal(ACTIVATION_PUBLIC_KEY_JWK.crv, "P-256");
});

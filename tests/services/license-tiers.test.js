import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import fs from "node:fs";

import { verifyInviteCode, normalizeTier } from "../../js/services/activation/verifyInviteCode.js";

async function makeCode(payload) {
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
  return {
    code: `${Buffer.from(payloadBytes).toString("base64url")}.${Buffer.from(signature).toString("base64url")}`,
    publicKeyJwk: await webcrypto.subtle.exportKey("jwk", pair.publicKey),
  };
}

test("档位透传且非法档位归一为basic", async () => {
  const pro = await makeCode({ name: "甲", tier: "pro" });
  const proResult = await verifyInviteCode(pro.code, { publicKeyJwk: pro.publicKeyJwk });
  assert.equal(proResult.payload.tier, "pro");

  const weird = await makeCode({ name: "乙", tier: "vip" });
  const weirdResult = await verifyInviteCode(weird.code, { publicKeyJwk: weird.publicKeyJwk });
  assert.equal(weirdResult.payload.tier, "basic");
  assert.equal(normalizeTier(undefined), "basic");
});

test("机器绑定：匹配通过，不匹配拒绝，环境缺机器码拒绝", async () => {
  const bound = await makeCode({ name: "丙", tier: "pro", machineId: "AAAA-BBBB-CCCC-DDDD" });
  const ok = await verifyInviteCode(bound.code, {
    publicKeyJwk: bound.publicKeyJwk,
    machineCode: "AAAA-BBBB-CCCC-DDDD",
  });
  assert.equal(ok.valid, true);

  const mismatch = await verifyInviteCode(bound.code, {
    publicKeyJwk: bound.publicKeyJwk,
    machineCode: "1111-2222-3333-4444",
  });
  assert.equal(mismatch.valid, false);
  assert.match(mismatch.reason, /不匹配/);

  const missing = await verifyInviteCode(bound.code, {
    publicKeyJwk: bound.publicKeyJwk,
    machineCode: null,
  });
  assert.equal(missing.valid, false);
});

test("未绑定机器的码在任意机器可激活", async () => {
  const free = await makeCode({ name: "丁", tier: "basic" });
  const result = await verifyInviteCode(free.code, {
    publicKeyJwk: free.publicKeyJwk,
    machineCode: "ANY0-MACH-INE0-CODE",
  });
  assert.equal(result.valid, true);
});

test("受限规则密文可用密钥解密且内容合规", async () => {
  const { MASTER_RULE_PACK } = await import("../../js/generated/masterRulePack.js");
  const keyBase64Url = JSON.parse(fs.readFileSync("config/master-content-key.json", "utf8")).key;
  const key = await webcrypto.subtle.importKey(
    "raw",
    Buffer.from(keyBase64Url, "base64url"),
    { name: "AES-GCM" },
    false,
    ["decrypt"],
  );
  const plaintext = await webcrypto.subtle.decrypt(
    { name: "AES-GCM", iv: Buffer.from(MASTER_RULE_PACK.iv, "base64url") },
    key,
    Buffer.from(MASTER_RULE_PACK.data, "base64url"),
  );
  const parsed = JSON.parse(new TextDecoder().decode(plaintext));
  assert.equal(parsed.rules.length, MASTER_RULE_PACK.ruleCount);
  for (const rule of parsed.rules) {
    assert.equal(rule.riskTier, "restricted", rule.id);
    assert.ok(rule.prohibitions.length > 0, rule.id);
    // 红线词不得出现在任何可输出文案字段
    const outputText = JSON.stringify([rule.title, rule.imagery, rule.advice, rule.requires]);
    for (const banned of ["横死", "自杀", "自残", "夭折", "丧命", "必死"]) {
      assert.ok(!outputText.includes(banned), `${rule.id} 包含红线词：${banned}`);
    }
  }
});

test("错误密钥无法解密受限规则", async () => {
  const { MASTER_RULE_PACK } = await import("../../js/generated/masterRulePack.js");
  const wrongKey = await webcrypto.subtle.importKey(
    "raw",
    webcrypto.getRandomValues(new Uint8Array(32)),
    { name: "AES-GCM" },
    false,
    ["decrypt"],
  );
  await assert.rejects(() =>
    webcrypto.subtle.decrypt(
      { name: "AES-GCM", iv: Buffer.from(MASTER_RULE_PACK.iv, "base64url") },
      wrongKey,
      Buffer.from(MASTER_RULE_PACK.data, "base64url"),
    ),
  );
});

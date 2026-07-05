/*
 * 双模式AI Key测试：
 * 共享Key密文只有授权码（sk）能解；自备Key优先于共享Key；
 * 签发端红线：basic不给共享授权、缺内容密钥拒签。
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { webcrypto } from "node:crypto";
import { createRequire } from "node:module";

import { setActiveLicense } from "../../js/services/activation/licenseState.js";
import {
  loadSharedAiKey,
  getCachedSharedAiKey,
  clearSharedAiKeyCache,
} from "../../js/services/activation/sharedApiKey.js";
import { readAiSettings, saveAiSettings, clearAiSettings } from "../../js/services/ai/client/aiSettingsClient.js";
import { SHARED_API_KEY_PACK } from "../../js/generated/sharedApiKeyPack.js";

// Node 测试环境无 localStorage，用内存桩替代（自备Key存取路径依赖它）
if (!globalThis.localStorage) {
  const memory = new Map();
  globalThis.localStorage = {
    getItem: (key) => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => memory.set(key, String(value)),
    removeItem: (key) => memory.delete(key),
  };
}

const require = createRequire(import.meta.url);
const { generateInviteCode } = require("../../electron/adminCodeSigner.cjs");

const realContentKey = JSON.parse(
  fs.readFileSync("config/shared-api-key-content-key.json", "utf8"),
).key;
const realApiKey = JSON.parse(
  fs.readFileSync("config/shared-api-key.json", "utf8"),
).apiKey;

test("共享Key密文包不含明文，ai-config.json不再携带Key", () => {
  const packSource = fs.readFileSync("js/generated/sharedApiKeyPack.js", "utf8");
  assert.equal(packSource.includes(realApiKey), false, "密文包泄露明文Key");
  const aiConfig = JSON.parse(fs.readFileSync("config/ai-config.json", "utf8"));
  assert.equal(String(aiConfig?.deepseek?.apiKey ?? "").trim(), "", "ai-config.json 仍有明文Key");
});

test("持sk授权可解出共享Key，无授权解不出", async () => {
  clearSharedAiKeyCache();
  setActiveLicense({ tier: "pro", name: "测试", sk: realContentKey });
  const key = await loadSharedAiKey();
  assert.equal(key, realApiKey);

  clearSharedAiKeyCache();
  setActiveLicense({ tier: "pro", name: "测试" });
  assert.equal(await loadSharedAiKey(), null);

  clearSharedAiKeyCache();
  setActiveLicense({ tier: "pro", name: "测试", sk: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" });
  assert.equal(await loadSharedAiKey(), null, "错误钥匙不得解出Key");
});

test("Key优先级：自备Key优先于共享授权", async () => {
  clearSharedAiKeyCache();
  clearAiSettings();
  setActiveLicense({ tier: "pro", name: "测试", sk: realContentKey });
  await loadSharedAiKey();

  // 仅共享授权 → shared
  let settings = readAiSettings({ includeSecret: true });
  assert.equal(settings.keySource, "shared");
  assert.equal(settings.deepseek.apiKey, realApiKey);
  assert.equal(settings.enabled, true);

  // 填入自备Key → own 优先
  saveAiSettings({ provider: "deepseek", enabled: true, deepseek: { apiKey: "sk-user-own-key-123456" } });
  settings = readAiSettings({ includeSecret: true });
  assert.equal(settings.keySource, "own");
  assert.equal(settings.deepseek.apiKey, "sk-user-own-key-123456");

  // 清除自备 → 回落 shared
  clearAiSettings();
  settings = readAiSettings({ includeSecret: true });
  assert.equal(settings.keySource, "shared");

  // 公开视图不泄露明文
  const publicView = readAiSettings();
  assert.equal(JSON.stringify(publicView).includes(realApiKey), false);
  clearSharedAiKeyCache();
  setActiveLicense({ tier: "master", name: "测试" });
});

test("签发端：勾选共享授权嵌入sk；basic拒签；缺密钥拒签", async () => {
  const pair = await webcrypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"],
  );
  const adminKeys = {
    privateKeyJwk: await webcrypto.subtle.exportKey("jwk", pair.privateKey),
    masterContentKey: "bWFzdGVyLWtleQ",
    sharedApiContentKey: realContentKey,
  };

  const { payload } = await generateInviteCode(adminKeys, { name: "张三", tier: "pro", shareAiKey: true });
  assert.equal(payload.sk, realContentKey);

  const { payload: noShare } = await generateInviteCode(adminKeys, { name: "李四", tier: "pro" });
  assert.equal(noShare.sk, undefined);

  await assert.rejects(
    () => generateInviteCode(adminKeys, { name: "王五", tier: "basic", shareAiKey: true }),
    /basic/,
  );
  await assert.rejects(
    () => generateInviteCode({ ...adminKeys, sharedApiContentKey: undefined }, { name: "赵六", tier: "pro", shareAiKey: true }),
    /共享Key内容密钥/,
  );
});

test("SHARED_API_KEY_PACK结构：iv+data密文", () => {
  assert.ok(SHARED_API_KEY_PACK?.iv);
  assert.ok(SHARED_API_KEY_PACK?.data);
});

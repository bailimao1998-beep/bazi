/*
 * 签发版核心测试：应用内签发的激活码必须能被现有校验逻辑验签通过，
 * 且签发规则（master 才带内容密钥、机器绑定、有效期）与 CLI 工具一致。
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { webcrypto } from "node:crypto";
import { createRequire } from "node:module";

import { verifyInviteCode } from "../../js/services/activation/verifyInviteCode.js";

const require = createRequire(import.meta.url);
const { loadAdminKeys, generateInviteCode, LICENSE_TIERS } = require("../../electron/adminCodeSigner.cjs");

async function makeAdminKeys() {
  const pair = await webcrypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    true,
    ["sign", "verify"],
  );
  return {
    adminKeys: {
      privateKeyJwk: await webcrypto.subtle.exportKey("jwk", pair.privateKey),
      masterContentKey: "dGVzdC1tYXN0ZXIta2V5LXRlc3QtbWFzdGVyLWtleQ",
    },
    publicKeyJwk: await webcrypto.subtle.exportKey("jwk", pair.publicKey),
  };
}

test("签发的pro码可被校验逻辑验签，且不携带内容密钥", async () => {
  const { adminKeys, publicKeyJwk } = await makeAdminKeys();
  const { code, payload } = await generateInviteCode(adminKeys, { name: "张三", tier: "pro" });
  assert.equal(payload.mk, undefined);
  const result = await verifyInviteCode(code, { publicKeyJwk, machineCode: null });
  assert.equal(result.valid, true);
  assert.equal(result.payload.tier, "pro");
  assert.equal(result.payload.name, "张三");
  assert.equal(result.payload.mk, undefined);
});

test("签发的master码携带内容密钥并可验签", async () => {
  const { adminKeys, publicKeyJwk } = await makeAdminKeys();
  const { code } = await generateInviteCode(adminKeys, { name: "主控", tier: "master" });
  const result = await verifyInviteCode(code, { publicKeyJwk, machineCode: null });
  assert.equal(result.valid, true);
  assert.equal(result.payload.mk, adminKeys.masterContentKey);
});

test("缺少内容密钥时拒绝签发master码", async () => {
  const { adminKeys } = await makeAdminKeys();
  delete adminKeys.masterContentKey;
  await assert.rejects(
    () => generateInviteCode(adminKeys, { name: "主控", tier: "master" }),
    /高风险内容密钥/,
  );
});

test("机器绑定：小写输入被规整为大写，且换机器验签失败", async () => {
  const { adminKeys, publicKeyJwk } = await makeAdminKeys();
  const { code, payload } = await generateInviteCode(adminKeys, {
    name: "李四",
    tier: "basic",
    machineId: "ab12-cd34-ef56-ab78",
  });
  assert.equal(payload.machineId, "AB12-CD34-EF56-AB78");
  const ok = await verifyInviteCode(code, { publicKeyJwk, machineCode: "AB12-CD34-EF56-AB78" });
  assert.equal(ok.valid, true);
  const bad = await verifyInviteCode(code, { publicKeyJwk, machineCode: "0000-0000-0000-0000" });
  assert.equal(bad.valid, false);
});

test("有效期：过期码验签失败", async () => {
  const { adminKeys, publicKeyJwk } = await makeAdminKeys();
  const { code } = await generateInviteCode(adminKeys, {
    name: "王五",
    tier: "pro",
    expiresAt: "2020-01-01",
  });
  const result = await verifyInviteCode(code, { publicKeyJwk, machineCode: null });
  assert.equal(result.valid, false);
  assert.match(result.reason, /过期/);
});

test("空姓名与非法档位被拒绝", async () => {
  const { adminKeys } = await makeAdminKeys();
  await assert.rejects(() => generateInviteCode(adminKeys, { name: "  ", tier: "pro" }), /姓名/);
  await assert.rejects(() => generateInviteCode(adminKeys, { name: "x", tier: "god" }), /档位无效/);
  assert.deepEqual(LICENSE_TIERS, ["basic", "pro", "master"]);
});

test("loadAdminKeys：只认含EC私钥的文件，缺失时返回null", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bazi-admin-"));
  const good = path.join(dir, "good.json");
  const bad = path.join(dir, "bad.json");
  const { adminKeys } = await makeAdminKeys();
  fs.writeFileSync(good, JSON.stringify(adminKeys));
  fs.writeFileSync(bad, JSON.stringify({ hello: 1 }));
  assert.equal(loadAdminKeys([path.join(dir, "missing.json"), bad, good])?.masterContentKey, adminKeys.masterContentKey);
  assert.equal(loadAdminKeys([bad]), null);
  assert.equal(loadAdminKeys([]), null);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("pro/master安装包不包含签发密钥文件（打包清单红线）", () => {
  const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
  const files = packageJson.build.files;
  // config 目录只白名单 ai-config 两个文件，签发密钥不在 files 清单内
  assert.equal(files.some((item) => item.includes("activation-admin-keys")), false);
  assert.equal(files.some((item) => item === "config/**/*"), false);
  // 签发密钥只能通过 admin 专属构建配置的 extraResources 进包
  assert.match(packageJson.scripts["dist:win-admin"], /prepare-admin-keys/);
  assert.match(packageJson.scripts["dist:win-admin"], /electron-builder-admin\.config\.cjs/);
  const adminConfig = fs.readFileSync("scripts/electron-builder-admin.config.cjs", "utf8");
  assert.match(adminConfig, /extraResources/);
  assert.match(adminConfig, /activation-admin-keys\.json/);
  assert.equal(packageJson.scripts["dist:win-pro"].includes("admin"), false);
  assert.equal(packageJson.scripts["dist:win-master"].includes("admin"), false);
  // 私钥文件必须保持 gitignore
  const gitignore = fs.readFileSync(".gitignore", "utf8");
  assert.match(gitignore, /config\/activation-admin-keys\.json/);
  assert.match(gitignore, /config\/activation-private-key\.json/);
  assert.match(gitignore, /config\/master-content-key\.json/);
});

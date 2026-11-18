import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import http from "node:http";
import { mkdtemp, mkdir, writeFile, symlink, rm, realpath } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { webcrypto } from "node:crypto";
import { createMobileServer } from "../../scripts/serve-mobile.mjs";
import { verifyInviteCode } from "../../js/services/activation/verifyInviteCode.js";

async function fixture(t) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "bazi-mobile-")));
  await mkdir(path.join(root, "js"));
  await mkdir(path.join(root, "config"));
  await writeFile(path.join(root, "index.html"), "<h1>问猫</h1>");
  await writeFile(path.join(root, "js/app.js"), "export const ready = true;");
  await writeFile(path.join(root, "config/ai-config.json"), '{"apiKey":"private-test-value"}');
  await writeFile(path.join(root, "js/local-deepseek-config.local.js"), "private-test-value");
  await symlink(path.join(root, "config/ai-config.json"), path.join(root, "js/leak.js"));
  const pair = await webcrypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const publicKeyJwk = await webcrypto.subtle.exportKey("jwk", pair.publicKey);
  async function sign(payload) {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    const signature = await webcrypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, pair.privateKey, bytes);
    return `${Buffer.from(bytes).toString("base64url")}.${Buffer.from(signature).toString("base64url")}`;
  }
  async function pack(data) {
    const keyBytes = webcrypto.getRandomValues(new Uint8Array(32));
    const iv = webcrypto.getRandomValues(new Uint8Array(12));
    const key = await webcrypto.subtle.importKey("raw", keyBytes, "AES-GCM", false, ["encrypt"]);
    const encrypted = await webcrypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(data)));
    return { grant: Buffer.from(keyBytes).toString("base64url"), value: { iv: Buffer.from(iv).toString("base64url"), data: Buffer.from(encrypted).toString("base64url") } };
  }
  const master = await pack({ rules: [{ id: "review-fixture" }] });
  const shared = await pack({ apiKey: "shared-test-value" });
  const server = createMobileServer({
    root,
    verifyLicense: (code) => verifyInviteCode(code, { publicKeyJwk, machineCode: null }),
    masterPack: master.value,
    sharedPack: shared.value,
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
    await rm(root, { recursive: true, force: true });
  });
  const url = `http://127.0.0.1:${server.address().port}`;
  const post = (body, headers = {}) => fetch(`${url}/api/mobile/license`, {
    method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body),
  });
  return { url, post, sign, master, shared };
}

test("手机服务可读取前端资源，私有配置、隐藏文件与符号链接不会泄露", async (t) => {
  const { url } = await fixture(t);
  assert.match(await (await fetch(url)).text(), /问猫/);
  assert.equal((await fetch(`${url}/js/app.js?v=mobile`)).status, 200);
  const config = await (await fetch(`${url}/config/ai-config.json`)).json();
  assert.equal(config.apiKey, undefined);
  for (const file of ["/config/activation-private-key.json", "/.git/config", "/js/local-deepseek-config.local.js", "/js/%2e%2e/config/ai-config.example.json", "/js/leak.js"]) {
    assert.ok((await fetch(`${url}${file}`)).status >= 400, file);
  }
  assert.equal((await fetch(`${url}/%ZZ`)).status, 400);
});

test("手机服务使用真实签名校验，拒绝篡改、过期和绑定电脑的激活码", async (t) => {
  const { post, sign } = await fixture(t);
  const code = await sign({ name: "手机试用", tier: "pro" });
  const valid = await (await post({ action: "verify", code })).json();
  assert.equal(valid.valid, true);
  assert.equal(valid.payload.tier, "pro");
  const tampered = `${Buffer.from('{"tier":"master"}').toString("base64url")}.${code.split(".")[1]}`;
  for (const badCode of [tampered, await sign({ expiresAt: "2000-01-01" }), await sign({ machineId: "AAAA-BBBB-CCCC-DDDD" })]) {
    assert.equal((await (await post({ action: "verify", code: badCode })).json()).valid, false);
  }
});

test("手机服务逐次核对授权后才解密主控内容与共享 AI", async (t) => {
  const { post, sign, master, shared } = await fixture(t);
  const masterCode = await sign({ tier: "master", mk: master.grant, sk: shared.grant });
  assert.deepEqual((await (await post({ action: "master", code: masterCode })).json()).rules, [{ id: "review-fixture" }]);
  assert.equal((await (await post({ action: "shared", code: masterCode })).json()).apiKey, "shared-test-value");
  const basic = await sign({ tier: "basic", mk: master.grant, sk: shared.grant });
  assert.equal((await post({ action: "master", code: basic })).status, 403);
  assert.equal((await post({ action: "shared", code: basic })).status, 403);
  const pro = await sign({ tier: "pro", sk: shared.grant });
  assert.equal((await (await post({ action: "shared", code: pro })).json()).apiKey, "shared-test-value");
  const expired = await sign({ tier: "master", mk: master.grant, expiresAt: "2000-01-01" });
  assert.equal((await (await post({ action: "master", code: expired })).json()).valid, false);
});

test("手机授权接口拒绝跨站、错误格式、超长请求和非本机 Host", async (t) => {
  const { url, post } = await fixture(t);
  assert.equal((await post({ action: "verify", code: "bad" }, { Origin: "https://example.com" })).status, 403);
  assert.equal((await post({ action: "verify", code: "bad" }, { "Content-Type": "text/plain" })).status, 403);
  assert.equal((await post({ action: "verify", code: "x".repeat(20000) })).status, 413);
  assert.equal((await fetch(`${url}/api/mobile/license`)).status, 405);
  const hostStatus = await new Promise((resolve, reject) => {
    http.get(url, { headers: { Host: "example.com" } }, (response) => {
      response.resume();
      resolve(response.statusCode);
    }).on("error", reject);
  });
  assert.equal(hostStatus, 403);
  assert.equal((await fetch(url, { method: "POST" })).status, 405);
});

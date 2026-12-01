import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { once } from "node:events";
import { mkdir, mkdtemp, readFile, realpath, rm, symlink, utimes, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createProductPreviewServer } from "../../scripts/serve-product-preview.mjs";
import { prepareAndroidAssets } from "../../scripts/build-android.mjs";
import { isAndroidApkStale, resolveAndroidEmulatorTarget, selectConnectedEmulator } from "../../scripts/start-android-emulator.mjs";
import { androidArtifactName, PRODUCT_ANDROID_VERSION_CODE, PRODUCT_CLASSICAL_REFERENCE_ASSET, PRODUCT_CHART_COMBINATION_ASSET, PRODUCT_CLASSICAL_BOOK_ASSET, PRODUCT_REFERENCE_ASSETS, resolveAndroidVersionCode } from "../../scripts/android-product-config.mjs";

const publicRule = { id: "public-fixture-rule", module: "fixture", allowInUserAnswer: true, sourceRefs: [{ sourceId: "system_synthesis" }] };
const privateRule = { id: "private-fixture-rule", module: "fixture", sourceRefs: [{ sourceId: "private-fixture-source" }] };
function ruleSource(extra = "") {
  return Object.entries({
    IMAGERY_RULE_CORPUS_VERSION: "preview-fixture" + extra,
    IMAGERY_RULES: [{ ...publicRule, name: "公开规则" + extra }, privateRule],
    IMAGERY_METHODOLOGY_RULES: [publicRule, privateRule],
    IMAGERY_RULE_MODULES: [{ id: "fixture", ruleCount: 2 }],
    IMAGERY_SOURCE_REGISTRY: [{ id: "system_synthesis" }, { id: "private-fixture-source" }],
    IMAGERY_SOURCE_CONFLICTS: [], IMAGERY_RESEARCH_PENDING: [],
  }).map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};`).join("\n");
}

async function temporary(t) {
  const directory = await realpath(await mkdtemp(path.join(tmpdir(), "bazi-build-boundaries-")));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

async function fixture(t) {
  const directory = await temporary(t);
  const source = path.join(directory, "source");
  for (const name of ["js/generated", "styles", "config", path.dirname(PRODUCT_CLASSICAL_REFERENCE_ASSET), "data/knowledge"]) {
    await mkdir(path.join(source, name), { recursive: true });
  }
  await writeFile(path.join(source, "package.json"), '{"type":"module"}');
  await writeFile(path.join(source, "product.html"), "<h1>手机预览</h1>");
  await writeFile(path.join(source, "index.html"), "<h1>旧桌面入口</h1>");
  await writeFile(path.join(source, "js/app.js"), "export const live = 1;");
  await writeFile(path.join(source, "styles/product.css"), "body { margin: 0; }");
  await writeFile(path.join(source, "js/generated/imageryRuleBundle.js"), ruleSource());
  await writeFile(path.join(source, "js/generated/masterRulePack.js"), "fixture-must-not-be-served");
  await writeFile(path.join(source, "js/generated/sharedApiKeyPack.js"), "fixture-must-not-be-served");
  await writeFile(path.join(source, "js/generated/imageryRuleBundleCipher.js"), "fixture-must-not-be-served");
  await writeFile(path.join(source, "config/ai-config.json"), '{"apiKey":"synthetic-fixture-private"}');
  await writeFile(path.join(source, PRODUCT_CLASSICAL_REFERENCE_ASSET), '{"nayin":{"text":"公开典籍释义样例"}}');
  await writeFile(path.join(source, PRODUCT_CHART_COMBINATION_ASSET), '{"rules":[{"id":"public-combination"}]}');
  await writeFile(path.join(source, PRODUCT_CLASSICAL_BOOK_ASSET), '{"books":[{"id":"public-book"}]}');
  await writeFile(path.join(source, "data/content/reference/private.json"), "synthetic-fixture-private");
  await writeFile(path.join(source, "data/knowledge/source.json"), "synthetic-fixture-private");
  await writeFile(path.join(source, "config/secret.js"), "synthetic-fixture-private");
  await writeFile(path.join(source, "js/local-config.local.js"), "synthetic-fixture-private");
  await writeFile(path.join(directory, "outside.js"), "synthetic-fixture-private");
  await symlink(path.join(source, "config/ai-config.json"), path.join(source, "js/inside-link.js"));
  await symlink(path.join(directory, "outside.js"), path.join(source, "js/outside-link.js"));
  await symlink(path.join(source, "config"), path.join(source, "js/directory-link"));
  const alias = path.join(directory, "project-alias");
  await symlink(source, alias);
  const server = createProductPreviewServer(alias);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); });
  return { directory, source, url: `http://127.0.0.1:${server.address().port}` };
}

test("产品预览使用与APK一致的公开规则，不提供旧授权内容或真实配置", async t => {
  const { directory, source, url } = await fixture(t);
  const target = path.join(directory, "apk-assets");
  await prepareAndroidAssets(target, { sourceRoot: source, product: true, openAccess: true });
  for (const name of ["imageryRuleBundle.js", "masterRulePack.js", "sharedApiKeyPack.js"]) {
    const response = await fetch(`${url}/js/generated/${name}`);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), await readFile(path.join(target, "js/generated", name), "utf8"));
  }
  const visible = await (await fetch(`${url}/js/generated/imageryRuleBundle.js`)).text();
  assert.ok(visible.includes(publicRule.id));
  assert.ok(!visible.includes(privateRule.id));
  assert.equal((await fetch(`${url}/js/generated/imageryRuleBundleCipher.js`)).status, 404);
  assert.deepEqual(await (await fetch(`${url}/config/ai-config.json`)).json(), { provider: "mock", enabled: false });
  for (const asset of PRODUCT_REFERENCE_ASSETS) {
    const response = await fetch(`${url}/${asset}`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "application/json; charset=utf-8");
    assert.equal(await response.text(), await readFile(path.join(target, asset), "utf8"));
  }
  for (const privateData of ["data/content/reference/private.json", "data/knowledge/source.json"]) {
    assert.equal((await fetch(`${url}/${privateData}`)).status, 404);
    await assert.rejects(readFile(path.join(target, privateData)), { code: "ENOENT" });
  }
});

test("产品阅读资料的确定路径仍拒绝指向其他文件的符号链接", async t => {
  for (const asset of PRODUCT_REFERENCE_ASSETS) {
    await t.test(path.basename(asset), async t => {
      const { directory, source, url } = await fixture(t);
      const catalog = path.join(source, asset);
      await rm(catalog);
      await symlink(path.join(source, "data/content/reference/private.json"), catalog);
      assert.equal((await fetch(`${url}/${asset}`)).status, 404);
      const target = path.join(directory, "linked-reference-apk");
      await assert.rejects(prepareAndroidAssets(target, { sourceRoot: source, product: true, encryptRules: false }), /普通资料文件/);
    });
  }
});

test("产品预览拒绝项目内外符号链接，项目根目录别名仍可正常预览", async t => {
  const { url } = await fixture(t);
  assert.match(await (await fetch(url)).text(), /手机预览/);
  for (const file of ["js/inside-link.js", "js/outside-link.js", "js/directory-link/secret.js", "js/local-config.local.js", ".git/config", "index.html", "config/secret.js"]) {
    const response = await fetch(`${url}/${file}`);
    assert.equal(response.status, 404, file);
    assert.ok(!(await response.text()).includes("synthetic-fixture-private"));
  }
});

test("产品预览支持HEAD与实时编辑，不把状态检查误当禁止访问", async t => {
  const { source, url } = await fixture(t);
  const head = await fetch(`${url}/product.html`, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.ok(Number(head.headers.get("content-length")) > 0);
  assert.equal(await head.text(), "");
  await writeFile(path.join(source, "js/app.js"), "export const live = 2;");
  assert.match(await (await fetch(`${url}/js/app.js?fresh=1`)).text(), /live = 2/);
  await fetch(`${url}/js/generated/imageryRuleBundle.js`);
  await writeFile(path.join(source, "js/generated/imageryRuleBundle.js"), ruleSource("-updated"));
  assert.match(await (await fetch(`${url}/js/generated/imageryRuleBundle.js`)).text(), /-updated/);
  assert.equal((await fetch(`${url}/%ZZ`)).status, 400);
  const method = await fetch(url, { method: "POST" });
  assert.equal(method.status, 405);
  assert.equal(method.headers.get("allow"), "GET, HEAD");
  const wrongHost = await new Promise((resolve, reject) => {
    http.get(url, { headers: { Host: "outside.example" } }, response => { response.resume(); resolve(response.statusCode); }).on("error", reject);
  });
  assert.equal(wrongHost, 403);
});

test("资源准备遇到已有文件停止，防止旧私有资源混进新包", async t => {
  const directory = await temporary(t);
  const destination = path.join(directory, "old-assets");
  await mkdir(destination);
  await writeFile(path.join(destination, "old-config.json"), "synthetic-stale-value");
  await assert.rejects(prepareAndroidAssets(destination, { sourceRoot: directory, encryptRules: false }), /不是空目录/);
  assert.equal(await readFile(path.join(destination, "old-config.json"), "utf8"), "synthetic-stale-value", "不能擅自清空不属于本次构建的文件");
});

test("产品版本与产物名称共用来源，旧普通安卓默认版本不变", () => {
  assert.equal(PRODUCT_ANDROID_VERSION_CODE, 55);
  assert.equal(resolveAndroidVersionCode({ product: true }), PRODUCT_ANDROID_VERSION_CODE);
  assert.equal(resolveAndroidVersionCode(), 6);
  assert.throws(() => resolveAndroidVersionCode({ product: true, override: 54 }), /55/);
  assert.equal(resolveAndroidVersionCode({ product: true, override: 55 }), 55);
  for (const invalid of [0, -1, 1.5, "no-version"]) assert.throws(() => resolveAndroidVersionCode({ override: invalid }), /正整数/);
  const target = resolveAndroidEmulatorTarget("1.0.0", true);
  assert.equal(path.basename(target.apk), androidArtifactName("1.0.0", { product: true }));
  assert.ok(!target.apk.includes("debug"));
  assert.equal(androidArtifactName("1.0.0", { product: true, debuggable: true }), "bazi-mobile-1.0.0-android-debug.apk");
  assert.equal(androidArtifactName("1.0.0", { openAccess: false }), "wenmao-1.0.0-android-licensed.apk");
});

test("多台模拟器必须指定目标，物理手机和离线设备不被误选", () => {
  const devices = "List of devices attached\nemulator-5554 device\nphysical-phone device\nemulator-5556 offline\n";
  assert.equal(selectConnectedEmulator(devices), "emulator-5554");
  const multiple = devices + "emulator-5558 device\n";
  assert.throws(() => selectConnectedEmulator(multiple), /BAZI_ANDROID_SERIAL/);
  assert.equal(selectConnectedEmulator(multiple, { serial: "emulator-5558" }), "emulator-5558");
  assert.throws(() => selectConnectedEmulator(devices, { serial: "physical-phone" }), /未找到指定模拟器/);
  assert.equal(selectConnectedEmulator("physical-phone device\n"), undefined);
});

test("模拟器发现源码比APK新时重建，缺少产物不复用旧包", async t => {
  const directory = await temporary(t);
  const apk = path.join(directory, "release.apk");
  for (const folder of ["js", "styles", "scripts", "android/app/src/main", "android/app/src/product", path.dirname(PRODUCT_CLASSICAL_REFERENCE_ASSET)]) await mkdir(path.join(directory, folder), { recursive: true });
  for (const file of ["product.html", "index.html", "package.json", "scripts/build-android.mjs", "scripts/android-product-config.mjs", "js/app.js", "js/ignored.local.js", ...PRODUCT_REFERENCE_ASSETS]) await writeFile(path.join(directory, file), "fixture");
  assert.equal(await isAndroidApkStale(apk, { sourceRoot: directory, product: true }), true);
  await writeFile(apk, "synthetic-apk");
  const future = new Date(Date.now() + 60000);
  await utimes(apk, future, future);
  assert.equal(await isAndroidApkStale(apk, { sourceRoot: directory, product: true }), false);
  await utimes(path.join(directory, "js/ignored.local.js"), new Date(future.getTime() + 60000), new Date(future.getTime() + 60000));
  assert.equal(await isAndroidApkStale(apk, { sourceRoot: directory, product: true }), false);
  const updated = new Date(future.getTime() + 60000);
  for (const asset of PRODUCT_REFERENCE_ASSETS) {
    await utimes(path.join(directory, asset), updated, updated);
    assert.equal(await isAndroidApkStale(apk, { sourceRoot: directory, product: true }), true);
    assert.equal(await isAndroidApkStale(apk, { sourceRoot: directory }), false);
    await utimes(path.join(directory, asset), future, future);
  }
  await utimes(path.join(directory, "js/app.js"), new Date(future.getTime() + 60000), new Date(future.getTime() + 60000));
  assert.equal(await isAndroidApkStale(apk, { sourceRoot: directory, product: true }), true);
});

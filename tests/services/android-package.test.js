import test from "node:test";
import assert from "node:assert/strict";
import { access, copyFile, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { prepareAndroidAssets } from "../../scripts/build-android.mjs";
import { PRODUCT_CLASSICAL_REFERENCE_ASSET, PRODUCT_CHART_COMBINATION_ASSET, PRODUCT_CLASSICAL_BOOK_ASSET, PRODUCT_REFERENCE_ASSETS } from "../../scripts/android-product-config.mjs";

async function hasFile(file) {
  try { await access(file); return true; } catch { return false; }
}

test("安卓资源采用允许列表，电脑配置与签发材料不进入安装包", async (t) => {
  const temporary = await mkdtemp(path.join(tmpdir(), "wenmao-android-"));
  t.after(() => rm(temporary, { recursive: true, force: true }));
  const source = path.join(temporary, "source");
  const destination = path.join(temporary, "public");
  for (const folder of ["js", "styles", "config", "data/knowledge", path.dirname(PRODUCT_CHART_COMBINATION_ASSET)]) {
    await mkdir(path.join(source, folder), { recursive: true });
  }
  await writeFile(path.join(source, "index.html"), "<h1>问猫</h1>");
  await writeFile(path.join(source, "js/app.js"), "export const ready = true;");
  await writeFile(path.join(source, "styles/main.css"), "body { margin: 0; }");
  for (const name of ["config/ai-config.json", "config/activation-private-key.json", "js/local-deepseek-config.local.js", "js/private.json", "js/.secret.js", "data/knowledge/source.json"]) {
    await writeFile(path.join(source, name), "test-private-value");
  }
  for (const asset of PRODUCT_REFERENCE_ASSETS) await writeFile(path.join(source, asset), "{}");
  await symlink(path.join(source, "config/ai-config.json"), path.join(source, "js/linked-secret.js"));
  await prepareAndroidAssets(destination, { sourceRoot: source, encryptRules: false });
  assert.equal(await hasFile(path.join(destination, "js/app.js")), true);
  assert.equal(await hasFile(path.join(destination, "styles/main.css")), true);
  for (const name of ["config/activation-private-key.json", "js/local-deepseek-config.local.js", "js/private.json", "js/.secret.js", "js/linked-secret.js", "data/knowledge/source.json", ...PRODUCT_REFERENCE_ASSETS]) {
    assert.equal(await hasFile(path.join(destination, name)), false, name);
  }
  assert.deepEqual(JSON.parse(await readFile(path.join(destination, "config/ai-config.json"), "utf8")), { provider: "mock", enabled: false });
});

test("安卓产品包使用独立手机入口，保留电脑入口原样并排除本机配置", async (t) => {
  const temporary = await mkdtemp(path.join(tmpdir(), "bazi-product-android-"));
  t.after(() => rm(temporary, { recursive: true, force: true }));
  const source = path.join(temporary, "source");
  const destination = path.join(temporary, "public");
  for (const folder of ["js/product", "styles", "config", path.dirname(PRODUCT_CLASSICAL_REFERENCE_ASSET)]) {
    await mkdir(path.join(source, folder), { recursive: true });
  }
  const desktop = "<h1>电脑专业版入口</h1>";
  const mobile = '<h1>安卓手机产品版</h1><script type="module" src="js/product/productApp.js"></script>';
  await writeFile(path.join(source, "index.html"), desktop);
  await writeFile(path.join(source, "product.html"), mobile);
  await writeFile(path.join(source, "js/product/productApp.js"), 'export const mode = "product";');
  await writeFile(path.join(source, "styles/product.css"), "body { margin: 0; }");
  await writeFile(path.join(source, "config/android-signing.json"), '{"private":"not-for-app"}');
  await writeFile(path.join(source, PRODUCT_CLASSICAL_REFERENCE_ASSET), '{"tenGods":{"比肩":{"text":"公开条目"}}}');
  await writeFile(path.join(source, PRODUCT_CHART_COMBINATION_ASSET), '{"rules":[{"id":"public-combination"}]}');
  await writeFile(path.join(source, PRODUCT_CLASSICAL_BOOK_ASSET), '{"books":[{"id":"public-book"}]}');
  await prepareAndroidAssets(destination, { sourceRoot: source, product: true, encryptRules: false });
  assert.equal(await readFile(path.join(destination, "index.html"), "utf8"), mobile);
  assert.equal(await readFile(path.join(source, "index.html"), "utf8"), desktop);
  assert.equal(await hasFile(path.join(destination, "js/product/productApp.js")), true);
  assert.equal(await hasFile(path.join(destination, "config/android-signing.json")), false);
  assert.equal(await readFile(path.join(destination, PRODUCT_CHART_COMBINATION_ASSET), "utf8"), '{"rules":[{"id":"public-combination"}]}');
  assert.equal(await readFile(path.join(destination, PRODUCT_CLASSICAL_BOOK_ASSET), "utf8"), '{"books":[{"id":"public-book"}]}');
});

test("安卓打包只加密资源副本，原始规则不被覆盖；授权钥匙可在离线环境解锁", async (t) => {
  const temporary = await mkdtemp(path.join(tmpdir(), "wenmao-encryption-"));
  t.after(() => rm(temporary, { recursive: true, force: true }));
  const source = path.join(temporary, "source");
  const destination = path.join(temporary, "public");
  for (const folder of ["js/generated", "styles", "config", "scripts"]) await mkdir(path.join(source, folder), { recursive: true });
  await writeFile(path.join(source, "package.json"), '{"type":"module"}');
  await writeFile(path.join(source, "index.html"), "<h1>问猫</h1>");
  const grant = randomBytes(32).toString("base64url");
  await writeFile(path.join(source, "config/rule-content-key.json"), JSON.stringify({ key: grant }));
  const exports = {
    IMAGERY_RULE_CORPUS_VERSION: "android-test",
    IMAGERY_RULES: [{ id: "offline-rule-test" }],
    IMAGERY_METHODOLOGY_RULES: [], IMAGERY_RULE_MODULES: [], IMAGERY_RESEARCH_PENDING: [],
    IMAGERY_SOURCE_REGISTRY: [], IMAGERY_SOURCE_CONFLICTS: [],
  };
  const moduleSource = Object.entries(exports).map(([key, value]) => `export const ${key} = ${JSON.stringify(value)};`).join("\n");
  const original = path.join(source, "js/generated/imageryRuleBundle.js");
  await writeFile(original, moduleSource);
  await copyFile(new URL("../../scripts/build-imagery-bundle-cipher.mjs", import.meta.url), path.join(source, "scripts/build-imagery-bundle-cipher.mjs"));
  await prepareAndroidAssets(destination, { sourceRoot: source });
  assert.equal(await readFile(original, "utf8"), moduleSource);
  assert.equal((await readFile(path.join(destination, "js/generated/imageryRuleBundle.js"), "utf8")).includes("offline-rule-test"), false);
  assert.equal(await hasFile(path.join(destination, "config/rule-content-key.json")), false);
  // 直接运行 APK 内同款 ES 模块，验证无码拒绝、正确授权解锁。
  await writeFile(path.join(destination, "package.json"), '{"type":"module"}');
  const loader = await import(pathToFileURL(path.join(destination, "js/generated/imageryRuleBundle.js")));
  assert.equal(await loader.initImageryRuleBundle(null), false);
  assert.equal(await loader.initImageryRuleBundle(grant), true);
  assert.deepEqual(loader.IMAGERY_RULES, exports.IMAGERY_RULES);
});

test("免激活安卓包保留基础规则，省去旧规则密文与共享授权材料", async (t) => {
  const destination = await mkdtemp(path.join(tmpdir(), "wenmao-open-android-"));
  t.after(() => rm(destination, { recursive: true, force: true }));
  await prepareAndroidAssets(destination, { openAccess: true });
  await writeFile(path.join(destination, "package.json"), '{"type":"module"}');
  const generated = (name) => path.join(destination, "js/generated", name);
  const bundle = await import(pathToFileURL(generated("imageryRuleBundle.js")));
  assert.equal(await bundle.initImageryRuleBundle(null), true);
  assert.ok(bundle.IMAGERY_RULES.length > 0);
  assert.ok(bundle.IMAGERY_RULES.every((rule) => rule.riskTier !== "restricted" &&
    rule.sourceRefs.every((ref) => ref.sourceId === "system_synthesis")));
  assert.equal((await import(pathToFileURL(generated("sharedApiKeyPack.js")))).SHARED_API_KEY_PACK, null);
  assert.equal((await import(pathToFileURL(generated("masterRulePack.js")))).MASTER_RULE_PACK, null);
  assert.equal(await hasFile(generated("imageryRuleBundleCipher.js")), false);
});

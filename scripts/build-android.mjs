import { access, chmod, copyFile, cp, lstat, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash, randomBytes } from "node:crypto";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { androidArtifactName, LEGACY_ANDROID_LABEL, PRODUCT_ANDROID_LABEL, PRODUCT_REFERENCE_ASSETS, resolveAndroidVersionCode } from "./android-product-config.mjs";

const runFile = promisify(execFile);
const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "dist/android");
const work = path.join(output, ".work");

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}

async function filesUnder(directory, suffix) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(file, suffix) : (file.endsWith(suffix) ? [file] : []);
  }));
  return nested.flat();
}

export async function prepareAndroidAssets(destination, { sourceRoot = root, encryptRules = true, openAccess = false, product = false } = {}) {
  await mkdir(destination, { recursive: true });
  if ((await readdir(destination)).length) throw new Error("安卓资源目录不是空目录，请使用新的资源目录重新构建，避免混入旧文件。");
  for (const asset of product ? PRODUCT_REFERENCE_ASSETS : []) {
    const parts = asset.split("/");
    let sourceFile = sourceRoot;
    for (const [index, part] of parts.entries()) {
      sourceFile = path.join(sourceFile, part);
      const info = await lstat(sourceFile);
      const regular = index === parts.length - 1 ? info.isFile() : info.isDirectory();
      if (!regular) throw new Error("产品阅读资料必须位于项目内的普通资料文件。");
    }
    const targetFile = path.join(destination, asset);
    await mkdir(path.dirname(targetFile), { recursive: true });
    await copyFile(sourceFile, targetFile);
  }
  await copyFile(path.join(sourceRoot, product ? "product.html" : "index.html"), path.join(destination, "index.html"));
  for (const directory of ["js", "styles"]) {
    await cp(path.join(sourceRoot, directory), path.join(destination, directory), {
      recursive: true,
      filter: async (file) => {
        if (path.basename(file).startsWith(".")) return false;
        const info = await lstat(file);
        if (info.isSymbolicLink()) return false;
        if (openAccess && path.dirname(file) === path.join(sourceRoot, "js/generated") &&
            ["imageryRuleBundleCipher.js", "sharedApiKeyPack.js", "masterRulePack.js"].includes(path.basename(file))) return false;
        return info.isDirectory() || (directory === "js"
          ? file.endsWith(".js") && !file.endsWith(".local.js")
          : file.endsWith(".css"));
      },
    });
  }
  // 手机上的 AI 配置与电脑分开；不复制 config/ 下任何私有文件。
  await mkdir(path.join(destination, "config"), { recursive: true });
  await writeFile(path.join(destination, "config/ai-config.json"), JSON.stringify({ provider: "mock", enabled: false }));
  if (openAccess) {
    await writeOpenRuleAssets(destination, sourceRoot);
  } else if (encryptRules) {
    await runFile(process.execPath, [path.join(sourceRoot, "scripts/build-imagery-bundle-cipher.mjs"), "--pack", "--output-root", destination], {
      cwd: sourceRoot, maxBuffer: 1024 * 1024,
    });
  }
}

export async function getOpenAndroidRuleAssets({ sourceRoot = root, cacheVersion = "" } = {}) {
  const moduleFile = path.join(sourceRoot, "js/generated/imageryRuleBundle.js");
  const info = await lstat(moduleFile);
  const moduleUrl = pathToFileURL(moduleFile);
  moduleUrl.searchParams.set("v", cacheVersion || `${info.mtimeMs}-${info.size}`);
  const bundle = await import(moduleUrl.href);
  const isPublicRule = (rule) => rule.riskTier !== "restricted" && !rule.researchOnly &&
    rule.allowInUserAnswer !== false && rule.sourceRefs?.length > 0 &&
    rule.sourceRefs.every((source) => source.sourceId === "system_synthesis");
  const rules = bundle.IMAGERY_RULES.filter(isPublicRule);
  if (!rules.length) throw new Error("免激活包需要可公开的基础规则，请先检查明文规则库。");

  const exports = {
    IMAGERY_RULE_CORPUS_VERSION: `${bundle.IMAGERY_RULE_CORPUS_VERSION}-open`,
    IMAGERY_RULES: rules,
    IMAGERY_METHODOLOGY_RULES: bundle.IMAGERY_METHODOLOGY_RULES.filter(isPublicRule),
    IMAGERY_RULE_MODULES: bundle.IMAGERY_RULE_MODULES.map((module) => ({
      ...module, ruleCount: rules.filter((rule) => rule.module === module.id).length,
    })).filter((module) => module.ruleCount),
    IMAGERY_SOURCE_REGISTRY: bundle.IMAGERY_SOURCE_REGISTRY.filter((source) => source.id === "system_synthesis"),
    IMAGERY_SOURCE_CONFLICTS: [],
    IMAGERY_RESEARCH_PENDING: [],
  };
  const source = Object.entries(exports).map(([key, value]) => `export const ${key} = ${JSON.stringify(value)};`);
  source.push("export async function initImageryRuleBundle() { return true; }");
  return {
    "imageryRuleBundle.js": source.join("\n") + "\n",
    "sharedApiKeyPack.js": "export const SHARED_API_KEY_PACK = null;\n",
    "masterRulePack.js": "export const MASTER_RULE_PACK = null;\n",
  };
}

async function writeOpenRuleAssets(destination, sourceRoot) {
  const assets = await getOpenAndroidRuleAssets({ sourceRoot });
  const generated = path.join(destination, "js/generated");
  await mkdir(generated, { recursive: true });
  await Promise.all(Object.entries(assets).map(([name, content]) => writeFile(path.join(generated, name), content)));
  await rm(path.join(generated, "imageryRuleBundleCipher.js"), { force: true });
}

async function findJavaHome() {
  const candidates = [
    process.env.BAZI_ANDROID_JAVA_HOME,
    process.env.JAVA_HOME,
    "/Applications/Android Studio.app/Contents/jbr/Contents/Home",
  ].filter(Boolean);
  const cache = path.join(homedir(), ".cache/wenmao-android-tools");
  if (await exists(cache)) {
    for (const entry of await readdir(cache, { withFileTypes: true })) {
      if (entry.isDirectory()) candidates.push(path.join(cache, entry.name, "Contents/Home"));
    }
  }
  for (const candidate of candidates) if (await exists(path.join(candidate, "bin/javac"))) return candidate;
  if (process.platform === "darwin") {
    try {
      const result = await runFile("/usr/libexec/java_home", ["-v", "17"]);
      if (await exists(path.join(result.stdout.trim(), "bin/javac"))) return result.stdout.trim();
    } catch { /* 在下面显示同一条配置提示。 */ }
  }
  throw new Error("未找到 JDK 17 或更新版本。请设置 BAZI_ANDROID_JAVA_HOME，或安装 Android Studio 自带的 JDK。");
}

async function ensureSigning(javaHome) {
  const configPath = path.join(root, "config/android-signing.json");
  const keyPath = path.join(root, "config/android-signing.jks");
  const hasConfig = await exists(configPath);
  const hasKey = await exists(keyPath);
  if (hasConfig !== hasKey) throw new Error("安卓签名文件不完整，请恢复原有签名文件后重试，避免后续安装包无法覆盖更新。");
  if (!hasConfig) {
    const config = { alias: "wenmao", password: randomBytes(24).toString("base64url") };
    const env = { ...process.env, BAZI_ANDROID_STORE_PASSWORD: config.password };
    await runFile(path.join(javaHome, "bin/keytool"), [
      "-genkeypair", "-keystore", keyPath, "-alias", config.alias, "-keyalg", "RSA", "-keysize", "2048",
      "-validity", "10000", "-dname", "CN=Wenmao Android", "-storetype", "PKCS12",
      "-storepass:env", "BAZI_ANDROID_STORE_PASSWORD", "-keypass:env", "BAZI_ANDROID_STORE_PASSWORD",
    ], { env });
    await chmod(keyPath, 0o600);
    await writeFile(configPath, JSON.stringify(config, null, 2), { mode: 0o600 });
  }
  return { ...(JSON.parse(await readFile(configPath, "utf8"))), keyPath };
}

async function buildAndroid() {
  const debug = process.argv.includes("--debuggable");
  const product = process.argv.includes("--product");
  if (product && process.argv.includes("--licensed")) throw new Error("安卓产品版使用免激活入口，不支持旧版授权打包参数。");
  if (product && (!await exists(path.join(root, "config/android-signing.json")) || !await exists(path.join(root, "config/android-signing.jks")))) {
    throw new Error("安卓产品版需要原有签名材料，请恢复 config 中的签名文件后重试；不会自动生成新签名。");
  }
  const openAccess = !process.argv.includes("--licensed");
  const javaHome = await findJavaHome();
  const sdk = process.env.ANDROID_SDK_ROOT ?? process.env.ANDROID_HOME ?? path.join(homedir(), "Library/Android/sdk");
  const tools = path.join(sdk, "build-tools/35.0.1");
  const androidJar = path.join(sdk, "platforms/android-35/android.jar");
  if (!await exists(androidJar) || !await exists(path.join(tools, "aapt2"))) {
    throw new Error("需要 Android SDK Platform 35 与 Build Tools 35.0.1；可通过 ANDROID_SDK_ROOT 指定 SDK 路径。");
  }
  const metadata = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  const versionCode = resolveAndroidVersionCode({ product, override: process.env.BAZI_ANDROID_VERSION_CODE });
  const buildEnv = { ...process.env, JAVA_HOME: javaHome, PATH: `${path.join(javaHome, "bin")}${path.delimiter}${process.env.PATH}` };
  const run = async (file, args, options = {}) => runFile(file, args, { env: buildEnv, cwd: root, maxBuffer: 4 * 1024 * 1024, ...options });
  await mkdir(output, { recursive: true });
  await rm(work, { recursive: true, force: true });
  for (const name of ["assets/public", "classes", "generated", "dex", "res/drawable"]) await mkdir(path.join(work, name), { recursive: true });
  console.log(openAccess ? "正在准备免激活安卓资源……" : "正在准备安卓离线页面与加密规则……");
  await prepareAndroidAssets(path.join(work, "assets/public"), { openAccess, product });
  await cp(path.join(root, "android/app/src/main/res/values"), path.join(work, "res/values"), { recursive: true });
  await writeFile(path.join(work, "res/values/product-mode.xml"), `<?xml version="1.0" encoding="utf-8"?>\n<resources><bool name="product_mode">${product}</bool></resources>\n`);
  if (product) await cp(path.join(root, "android/app/src/product/res"), path.join(work, "res"), { recursive: true });
  else await copyFile(path.join(root, "build/icon.png"), path.join(work, "res/drawable/app_icon.png"));
  const manifest = (await readFile(path.join(root, "android/app/src/main/AndroidManifest.xml"), "utf8"))
    .replace('android:versionName="1.0.0"', `android:versionName="${metadata.version}"`)
    .replace('android:versionCode="1"', `android:versionCode="${versionCode}"`)
    .replace('android:label="问猫"', `android:label="${product ? PRODUCT_ANDROID_LABEL : LEGACY_ANDROID_LABEL}"`);
  const manifestPath = path.join(work, "AndroidManifest.xml");
  await writeFile(manifestPath, manifest);
  const compiled = path.join(work, "resources.zip");
  const unsigned = path.join(work, "unsigned.apk");
  await run(path.join(tools, "aapt2"), ["compile", "--dir", path.join(work, "res"), "-o", compiled]);
  await run(path.join(tools, "aapt2"), ["link", "--auto-add-overlay", "-o", unsigned, "-I", androidJar, "--manifest", manifestPath,
    "-R", compiled, "-A", path.join(work, "assets"), "--java", path.join(work, "generated"), ...(debug ? ["--debug-mode"] : [])]);
  const javaFiles = [...await filesUnder(path.join(root, "android/app/src/main/java"), ".java"), ...await filesUnder(path.join(work, "generated"), ".java")];
  console.log("正在编译安卓应用……");
  const bootClasspath = `${androidJar}${path.delimiter}${path.join(tools, "core-lambda-stubs.jar")}`;
  await run(path.join(javaHome, "bin/javac"), ["-encoding", "UTF-8", "-source", "8", "-target", "8", "-bootclasspath", bootClasspath,
    "-d", path.join(work, "classes"), ...javaFiles]);
  const classesJar = path.join(work, "classes.jar");
  await run(path.join(javaHome, "bin/jar"), ["cf", classesJar, "-C", path.join(work, "classes"), "."]);
  await run(path.join(tools, "d8"), ["--release", "--min-api", "26", "--lib", androidJar, "--output", path.join(work, "dex"), classesJar]);
  await run(path.join(javaHome, "bin/jar"), ["uf", unsigned, "-C", path.join(work, "dex"), "classes.dex"]);
  const aligned = path.join(work, "aligned.apk");
  await run(path.join(tools, "zipalign"), ["-f", "4", unsigned, aligned]);
  const signing = await ensureSigning(javaHome);
  const apkName = androidArtifactName(metadata.version, { product, openAccess, debuggable: debug });
  const apk = path.join(output, apkName);
  await run(path.join(tools, "apksigner"), ["sign", "--ks", signing.keyPath, "--ks-key-alias", signing.alias,
    "--ks-pass", "env:BAZI_ANDROID_STORE_PASSWORD", "--key-pass", "env:BAZI_ANDROID_STORE_PASSWORD", "--out", apk, aligned], {
    env: { ...buildEnv, BAZI_ANDROID_STORE_PASSWORD: signing.password },
  });
  await run(path.join(tools, "apksigner"), ["verify", "--verbose", apk]);
  await run(path.join(tools, "zipalign"), ["-c", "4", apk]);
  const hash = createHash("sha256").update(await readFile(apk)).digest("hex");
  await writeFile(path.join(output, `${apkName}.sha256`), `${hash}  ${apkName}\n`);
  if (!debug && product) {
    await writeFile(path.join(output, "产品版安装说明.txt"), `四柱排盘 · 安卓产品 Beta ${metadata.version}（版本代码 ${versionCode}）\n\n1. 在安卓手机文件管理器中打开 ${apkName} 安装。此包供内测，尚未在应用市场上架。\n2. 底部导航依次为“档案 / 问答 / 排盘 / 报告 / 我的”，中间为排盘入口。问答先选择一份本机档案，对话按档案分别保存。\n3. 排盘与应期内核沿用电脑封版。本机档案、报告和问答由系统私有存储保护，卸载会删除，请按需导出备份。\n4. 问答与原局、大运、流年报告共用“我的”中的 AI 设置。可选 DeepSeek 或使用 Bearer Key 的 OpenAI 兼容 Chat Completions 文本接口；其他接口格式不能仅更换 Key。兼容模式需填写完整 HTTPS 请求地址、准确模型 ID 和对应服务商 Key。费用从用户自己的 API 账户结算。\n5. 服务商不支持 response_format 时，可关闭“发送 JSON 格式参数”，报告仍按原规则检查；不支持流式时可关闭“问答使用流式输出”。真实服务商、模型及手机 WebView 跨域兼容仍需本人试用验证。\n6. 娱乐用途说明用于说明参考范围，不代表平台审核已通过。\n7. 导出备份时由你在系统文件选择器中指定位置，导出的文件包含私人资料，请妥善保管。\n\n适用 Android 8.0 及以上，需较新的 Android 系统 WebView 或 Chrome。此包保留原安装标识和签名，可覆盖此前安卓试用版；不影响电脑上的本地专业版。iOS 当前仅完成平台隔离、安全区和键盘适配准备，尚未构建 iOS 安装包。\n`);
  } else if (!debug && openAccess) {
    await writeFile(path.join(output, "安装说明.txt"), `问猫 · 安卓免激活试用版 ${metadata.version}\n\n1. 在安卓手机的文件管理器里打开 ${apkName} 安装。\n2. 打开后即可排盘、看岁运和复核应期。\n3. 如需联网 AI，点右上角「AI」，展开「DeepSeek 配置教程」并粘贴自己的 API Key。费用从你自己的 DeepSeek API 账户结算。\n\n适用 Android 8.0 及以上，并需较新的 Android 系统 WebView 或 Chrome。已有旧版可覆盖安装，自备 Key 仍保存在本机。\n`);
  } else if (!debug) {
    await writeFile(path.join(output, "旧版授权安装说明.txt"), `问猫 · 旧版授权安装包 ${metadata.version}\n\n安装 ${apkName} 后使用原来的申请码和激活码流程。\n`);
  }
  console.log(`安卓安装包已生成并通过签名验证：${apk}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildAndroid().catch((error) => {
    console.error(`安卓打包未完成：${error.message}`);
    process.exitCode = 1;
  });
}

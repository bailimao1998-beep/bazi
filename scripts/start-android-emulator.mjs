import { execFile, spawn } from "node:child_process";
import { access, open, readFile } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);
const root = fileURLToPath(new URL("../", import.meta.url));
const sdk = process.env.ANDROID_SDK_ROOT ?? process.env.ANDROID_HOME ?? path.join(homedir(), "Library/Android/sdk");
const adb = path.join(sdk, "platform-tools/adb");
const emulator = path.join(sdk, "emulator/emulator");
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function resolveAndroidEmulatorTarget(version, product = false) {
  return {
    apk: path.join(root, "dist/android", `${product ? "bazi-mobile" : "wenmao"}-${version}-android.apk`),
    buildArgs: [path.join(root, "scripts/build-android.mjs"), ...(product ? ["--product"] : [])],
    label: product ? "四柱排盘手机产品版" : "问猫试用版",
  };
}

async function connectedEmulator() {
  const { stdout } = await run(adb, ["devices"]);
  return stdout.split("\n").map((line) => line.trim().split(/\s+/))
    .find(([serial, state]) => serial.startsWith("emulator-") && state === "device")?.[0];
}

async function start() {
  const metadata = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  const product = process.argv.includes("--product");
  const target = resolveAndroidEmulatorTarget(metadata.version, product);
  // 只查看目标路径，供发布前核对；不启动模拟器、安装或重建 APK。
  if (process.argv.includes("--check")) {
    console.log(JSON.stringify(target, null, 2));
    return;
  }
  const apk = target.apk;
  try { await access(apk); }
  catch {
    console.log(`未找到${target.label}安装包，正在构建对应版本……`);
    const result = await run(process.execPath, target.buildArgs, { cwd: root, timeout: 120000, maxBuffer: 4 * 1024 * 1024 });
    if (result.stdout) process.stdout.write(result.stdout);
    await access(apk);
  }
  let serial = await connectedEmulator();
  if (!serial) {
    const { stdout } = await run(emulator, ["-list-avds"]);
    const avd = process.env.BAZI_ANDROID_AVD ?? stdout.trim().split("\n")[0];
    if (!avd) throw new Error("未找到安卓模拟设备，请先创建 Android Virtual Device。");
    const logPath = path.join(tmpdir(), "wenmao-android-emulator.log");
    const log = await open(logPath, "w");
    // 使用电脑显卡，避免把整台模拟手机交给 CPU 软件绘制。
    const child = spawn(emulator, ["-avd", avd, "-no-audio", "-no-snapshot-save", "-no-boot-anim", "-gpu", process.env.BAZI_ANDROID_GPU ?? "host"], {
      detached: true, stdio: ["ignore", log.fd, log.fd],
    });
    await new Promise((resolve, reject) => {
      child.once("spawn", resolve);
      child.once("error", reject);
    });
    child.unref();
    await log.close();
    console.log("正在启动安卓模拟器，请稍候……");
  }
  for (let attempt = 0; attempt < 120; attempt += 1) {
    serial = await connectedEmulator();
    if (serial) {
      try {
        const { stdout } = await run(adb, ["-s", serial, "shell", "getprop", "sys.boot_completed"], { timeout: 3000 });
        if (stdout.trim() === "1") break;
      } catch { /* 系统启动过程中短暂断开会重试。 */ }
    }
    if (attempt === 119) throw new Error("模拟器尚未启动完成，请查看模拟器窗口后重试。");
    await pause(1000);
  }
  // 仅降低模拟设备的像素绘制量；保持约 412px 的页面宽度，APK 在真机上跟随真机屏幕。
  await run(adb, ["-s", serial, "shell", "wm", "size", "720x1600"]);
  await run(adb, ["-s", serial, "shell", "wm", "density", "280"]);
  await run(adb, ["-s", serial, "install", "-r", "--no-incremental", apk], { timeout: 60000 });
  await run(adb, ["-s", serial, "shell", "am", "force-stop", "com.wenmao.bazi"]);
  await run(adb, ["-s", serial, "shell", "am", "start", "-W", "-n", "com.wenmao.bazi/.MainActivity"], { timeout: 30000 });
  console.log(`${target.label}已在安卓模拟器中打开。可用鼠标点击、滚动或拖动；关闭模拟器窗口即可结束试用。`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  start().catch((error) => {
    console.error(`模拟器启动未完成：${error.code === "ENOENT" ? "请先构建对应安卓安装包，并确认 Android SDK 路径。" : error.message}`);
    process.exitCode = 1;
  });
}

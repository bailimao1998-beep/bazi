/*
 * 预加载脚本：向渲染进程安全暴露机器码。
 * 机器码由主机名、平台、架构、CPU型号、内存总量哈希而成，
 * 同一台机器稳定不变，重装系统或更换硬件后会改变。
 */
const { contextBridge } = require("electron");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { loadAdminKeys, generateInviteCode, LICENSE_TIERS } = require("./adminCodeSigner.cjs");

function computeMachineCode() {
  const parts = [
    os.hostname(),
    os.platform(),
    os.arch(),
    os.cpus()?.[0]?.model ?? "",
    String(os.totalmem()),
    os.userInfo()?.username ?? "",
  ].join("|");
  const digest = crypto.createHash("sha256").update(parts).digest("hex").toUpperCase();
  return `${digest.slice(0, 4)}-${digest.slice(4, 8)}-${digest.slice(8, 12)}-${digest.slice(12, 16)}`;
}

const machineCode = computeMachineCode();

contextBridge.exposeInMainWorld("baziMachine", {
  getMachineCode: () => machineCode,
});

/*
 * 签发版专属：仅当构建随包携带 activation-admin-keys.json 时，
 * 才向渲染进程暴露激活码签发能力。pro/master 安装包不含此文件。
 */
const adminKeys = loadAdminKeys([
  process.resourcesPath ? path.join(process.resourcesPath, "activation-admin-keys.json") : null,
  path.join(__dirname, "..", "config", "activation-admin-keys.json"),
]);

if (adminKeys) {
  contextBridge.exposeInMainWorld("baziAdmin", {
    tiers: [...LICENSE_TIERS],
    generateInviteCode: (input) => generateInviteCode(adminKeys, input),
    /*
     * 签发版自动激活：包里本就携带全部密钥，无需再输激活码。
     * 自签一份 master 许可（含高风险内容钥匙 mk 与共享Key钥匙 sk）。
     */
    selfLicense: {
      tier: "master",
      name: "主控者",
      issuedAt: new Date().toISOString().slice(0, 10),
      mk: adminKeys.masterContentKey,
      ...(adminKeys.sharedApiContentKey ? { sk: adminKeys.sharedApiContentKey } : {}),
      ...(adminKeys.ruleContentKey ? { rk: adminKeys.ruleContentKey } : {}),
    },
  });
}

/*
 * 激活码签发核心（仅签发版构建随包携带密钥时生效）。
 * 纯 Node 实现、无 electron 依赖，便于单元测试。
 */
const fs = require("node:fs");
const { webcrypto } = require("node:crypto");

const LICENSE_TIERS = ["basic", "pro", "master"];

function loadAdminKeys(candidatePaths = []) {
  for (const candidate of candidatePaths) {
    try {
      if (candidate && fs.existsSync(candidate)) {
        const parsed = JSON.parse(fs.readFileSync(candidate, "utf8"));
        if (parsed?.privateKeyJwk?.kty === "EC") return parsed;
      }
    } catch {
      // 尝试下一个候选路径
    }
  }
  return null;
}

async function generateInviteCode(adminKeys, { name, tier = "basic", machineId, expiresAt, shareAiKey = false } = {}) {
  if (!adminKeys?.privateKeyJwk) throw new Error("缺少签发私钥");
  const trimmedName = String(name ?? "").trim();
  if (!trimmedName) throw new Error("请填写使用者姓名");
  if (!LICENSE_TIERS.includes(tier)) throw new Error(`档位无效：${tier}`);
  if (tier === "master" && !adminKeys.masterContentKey) {
    throw new Error("缺少高风险内容密钥，无法签发 master 码");
  }
  if (shareAiKey && !adminKeys.sharedApiContentKey) {
    throw new Error("缺少共享Key内容密钥，请先运行 build-shared-api-key.mjs 并重新组装签发密钥");
  }
  if (shareAiKey && tier === "basic") {
    throw new Error("basic 档没有AI权限，勾选共享Key无意义");
  }

  const payload = {
    name: trimmedName,
    tier,
    issuedAt: new Date().toISOString().slice(0, 10),
    ...(machineId ? { machineId: String(machineId).trim().toUpperCase() } : {}),
    ...(expiresAt ? { expiresAt: String(expiresAt).trim() } : {}),
    ...(tier === "master" ? { mk: adminKeys.masterContentKey } : {}),
    ...(shareAiKey ? { sk: adminKeys.sharedApiContentKey } : {}),
    // 规则库解锁钥匙：所有档位必带（打包态规则库为密文，无rk规则库为空）
    ...(adminKeys.ruleContentKey ? { rk: adminKeys.ruleContentKey } : {}),
  };

  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload));
  const key = await webcrypto.subtle.importKey(
    "jwk",
    adminKeys.privateKeyJwk,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const signature = await webcrypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    payloadBytes,
  );
  return {
    code: `${Buffer.from(payloadBytes).toString("base64url")}.${Buffer.from(new Uint8Array(signature)).toString("base64url")}`,
    payload,
  };
}

module.exports = { loadAdminKeys, generateInviteCode, LICENSE_TIERS };

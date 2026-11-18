/*
 * 邀请码离线校验（ECDSA P-256）。
 * 依赖由 scripts/generate-invite-code.mjs 生成的公钥（js/generated/activationPublicKey.js），
 * 因此归属 services 层：架构边界约定 services -> domain/shared/generated，
 * 而 app 层不允许直接依赖 generated，故校验逻辑放在这里，app/activation.js 只负责编排。
 */
import { ACTIVATION_PUBLIC_KEY_JWK } from "../../generated/activationPublicKey.js";
import { requestMobileLicense } from "./mobileLicenseClient.js";

function base64UrlToBytes(text) {
  const normalized = String(text).replaceAll("-", "+").replaceAll("_", "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

export function parseInviteCode(code) {
  const parts = String(code ?? "").trim().split(".");
  if (parts.length !== 2) return null;
  try {
    const payloadBytes = base64UrlToBytes(parts[0]);
    const payload = JSON.parse(new TextDecoder().decode(payloadBytes));
    return { payload, payloadBytes, signatureBytes: base64UrlToBytes(parts[1]) };
  } catch {
    return null;
  }
}

export const LICENSE_TIERS = ["basic", "pro", "master"];

export function normalizeTier(tier) {
  return LICENSE_TIERS.includes(tier) ? tier : "basic";
}

/*
 * 获取本机机器码：Electron 环境由 preload 注入 globalThis.baziMachine；
 * 纯浏览器开发环境返回 null（此时仅接受未绑定机器的邀请码）。
 */
export function getMachineCode() {
  try {
    return globalThis.baziMachine?.getMachineCode?.() ?? null;
  } catch {
    return null;
  }
}

export async function verifyInviteCode(code, {
  publicKeyJwk = ACTIVATION_PUBLIC_KEY_JWK,
  now = Date.now(),
  machineCode = getMachineCode(),
} = {}) {
  const parsed = parseInviteCode(code);
  if (!parsed) return { valid: false, reason: "格式不正确" };
  if (!globalThis.crypto?.subtle) {
    try {
      return await requestMobileLicense("verify", code);
    } catch (error) {
      return { valid: false, reason: error.message };
    }
  }
  const { payload, payloadBytes, signatureBytes } = parsed;
  try {
    const key = await crypto.subtle.importKey(
      "jwk",
      publicKeyJwk,
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"],
    );
    const valid = await crypto.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      key,
      signatureBytes,
      payloadBytes,
    );
    if (!valid) return { valid: false, reason: "签名校验失败" };
  } catch {
    return { valid: false, reason: "签名校验失败" };
  }
  if (payload.expiresAt && now > Date.parse(payload.expiresAt)) {
    return { valid: false, reason: `邀请码已于 ${payload.expiresAt} 过期` };
  }
  if (payload.machineId) {
    if (!machineCode) {
      return { valid: false, reason: "此邀请码绑定了机器，当前环境无法读取机器码" };
    }
    if (payload.machineId !== machineCode) {
      return { valid: false, reason: "邀请码与本机机器码不匹配" };
    }
  }
  return {
    valid: true,
    payload: { ...payload, tier: normalizeTier(payload.tier) },
  };
}

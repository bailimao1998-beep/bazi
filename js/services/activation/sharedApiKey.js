/*
 * 共享AI Key解密（需激活码携带 sk 授权）：
 * 密文随所有安装包分发，解密钥匙只在被授权用户的激活码里。
 * 未授权 → 解不出 → 只能自备Key。
 */
import { SHARED_API_KEY_PACK } from "../../generated/sharedApiKeyPack.js";
import { getSharedAiKeyGrant } from "./licenseState.js";
import { requestMobileLicense } from "./mobileLicenseClient.js";

let cachedKey = null;
let warmed = false;

function base64UrlToBytes(text) {
  const normalized = String(text).replaceAll("-", "+").replaceAll("_", "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

export async function loadSharedAiKey({ grant = getSharedAiKeyGrant() } = {}) {
  if (warmed) return cachedKey;
  warmed = true;
  if (!SHARED_API_KEY_PACK || !grant) return null;
  try {
    if (!globalThis.crypto?.subtle) {
      const result = await requestMobileLicense("shared");
      cachedKey = result.valid ? result.apiKey || null : null;
      return cachedKey;
    }
    const key = await crypto.subtle.importKey(
      "raw", base64UrlToBytes(grant), { name: "AES-GCM" }, false, ["decrypt"],
    );
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64UrlToBytes(SHARED_API_KEY_PACK.iv) },
      key,
      base64UrlToBytes(SHARED_API_KEY_PACK.data),
    );
    cachedKey = String(JSON.parse(new TextDecoder().decode(plain))?.apiKey ?? "").trim() || null;
  } catch {
    cachedKey = null;
  }
  return cachedKey;
}

// 同步读取（应用启动时 loadSharedAiKey 预热后可用）
export function getCachedSharedAiKey() {
  return cachedKey;
}

export function hasSharedAiKeyGrant() {
  return Boolean(getSharedAiKeyGrant());
}

export function clearSharedAiKeyCache() {
  cachedKey = null;
  warmed = false;
}

/*
 * 内测激活门：
 * 主控者用 scripts/generate-invite-code.mjs 签发邀请码（ECDSA P-256 离线签名），
 * 应用启动时校验本机保存的激活码；无效或缺失时显示激活界面。
 * 公钥由生成器写入 js/generated/activationPublicKey.js，私钥只保留在主控者本机。
 */
import { ACTIVATION_PUBLIC_KEY_JWK } from "../generated/activationPublicKey.js";

const STORAGE_KEY = "bazi-activation-code";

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

export async function verifyInviteCode(code, { publicKeyJwk = ACTIVATION_PUBLIC_KEY_JWK, now = Date.now() } = {}) {
  const parsed = parseInviteCode(code);
  if (!parsed) return { valid: false, reason: "格式不正确" };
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
  return { valid: true, payload };
}

export async function ensureActivated({ documentRef = document } = {}) {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const result = await verifyInviteCode(saved);
    if (result.valid) return result.payload;
    localStorage.removeItem(STORAGE_KEY);
  }
  return showActivationGate({ documentRef });
}

function showActivationGate({ documentRef }) {
  return new Promise((resolve) => {
    const overlay = documentRef.createElement("div");
    overlay.className = "activation-overlay";
    overlay.innerHTML = `
      <div class="activation-card">
        <h2>内测激活</h2>
        <p>本软件目前为内测版本，请输入主控者提供的邀请码。</p>
        <textarea id="activationInput" rows="3" placeholder="粘贴邀请码"></textarea>
        <p class="activation-error" id="activationError"></p>
        <button type="button" id="activationSubmit">激活</button>
      </div>
    `;
    documentRef.body.appendChild(overlay);
    const input = overlay.querySelector("#activationInput");
    const errorBox = overlay.querySelector("#activationError");
    overlay.querySelector("#activationSubmit").addEventListener("click", async () => {
      const code = input.value.trim();
      const result = await verifyInviteCode(code);
      if (!result.valid) {
        errorBox.textContent = `激活失败：${result.reason}`;
        return;
      }
      localStorage.setItem(STORAGE_KEY, code);
      overlay.remove();
      resolve(result.payload);
    });
  });
}

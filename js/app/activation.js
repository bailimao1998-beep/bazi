/*
 * 内测激活门：
 * 主控者用 scripts/generate-invite-code.mjs 签发邀请码（ECDSA P-256 离线签名），
 * 应用启动时校验本机保存的激活码；无效或缺失时显示激活界面。
 * 签名校验逻辑在 js/services/activation/verifyInviteCode.js
 *（services 层允许依赖 generated 公钥，app 层不允许，故拆分至此，见架构边界测试）。
 */
import { verifyInviteCode, getMachineCode } from "../services/activation/verifyInviteCode.js";
import { buildActivationRequestCode } from "../services/activation/requestCode.js";
import { setActiveLicense, TIER_LABELS } from "../services/activation/licenseState.js";
import { copyText } from "../shared/clipboard.js";

const STORAGE_KEY = "bazi-activation-code";

export async function ensureActivated({ documentRef = document } = {}) {
  // 签发版（admin构建）：随包密钥在场即自动以 master 身份激活，不出激活界面。
  const selfLicense = globalThis.baziAdmin?.selfLicense;
  if (selfLicense?.tier === "master") {
    setActiveLicense(selfLicense);
    return selfLicense;
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const result = await verifyInviteCode(saved);
    if (result.valid) {
      setActiveLicense(result.payload);
      return result.payload;
    }
    localStorage.removeItem(STORAGE_KEY);
  }
  const payload = await showActivationGate({ documentRef });
  setActiveLicense(payload);
  return payload;
}

function showActivationGate({ documentRef }) {
  return new Promise((resolve) => {
    const machineCode = getMachineCode();
    const requestCode = buildActivationRequestCode(machineCode);
    const overlay = documentRef.createElement("div");
    overlay.className = "activation-overlay";
    overlay.innerHTML = `
      <div class="activation-card">
        <h2>软件激活</h2>
        <p>第一次使用请把申请码发给为你开通的人，收到激活码后粘贴到下方完成激活。</p>
        ${requestCode ? `
        <div class="activation-machine">
          <button type="button" id="activationCopyRequest">复制申请码</button>
          <span class="activation-copy-hint" id="activationCopyHint">申请码只用于开通本机授权，不包含个人信息。</span>
        </div>` : `<p class="activation-machine-missing">当前使用网页版，请输入未绑定电脑机器码的激活码。</p>`}
        <textarea id="activationInput" rows="3" placeholder="粘贴激活码" autocapitalize="off" spellcheck="false"></textarea>
        <p class="activation-error" id="activationError"></p>
        <button type="button" id="activationSubmit">激活</button>
      </div>
    `;
    documentRef.body.appendChild(overlay);
    const input = overlay.querySelector("#activationInput");
    const errorBox = overlay.querySelector("#activationError");
    overlay.querySelector("#activationCopyRequest")?.addEventListener("click", async () => {
      const hint = overlay.querySelector("#activationCopyHint");
      try {
        await copyText(requestCode);
        if (hint) hint.textContent = "已复制，微信发给对方即可。";
      } catch (error) {
        if (hint) hint.textContent = error.message;
      }
    });
    overlay.querySelector("#activationSubmit").addEventListener("click", async () => {
      const code = input.value.trim();
      const result = await verifyInviteCode(code);
      if (!result.valid) {
        errorBox.textContent = `激活失败：${result.reason}`;
        return;
      }
      localStorage.setItem(STORAGE_KEY, code);
      overlay.remove();
      const tierLabel = TIER_LABELS[result.payload.tier] ?? result.payload.tier;
      console.info(`已激活：${result.payload.name ?? ""}（${tierLabel}）`);
      resolve(result.payload);
    });
  });
}

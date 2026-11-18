/*
 * 右上角 AI Key 状态入口：
 * 显示当前 Key 来源（共享授权 / 自备 / 未配置），点开可粘贴或清除自备 Key。
 * 解析优先级：自备 Key > 共享 Key（激活码授权）。
 */
import { copyText } from "../../shared/clipboard.js";

const DEEPSEEK_KEY_PAGE = "https://platform.deepseek.com/api_keys";

const SOURCE_LABEL = {
  config: "内置配置 Key",
  own: "自备 Key",
  shared: "共享 AI（已授权）",
  none: "未配置",
};

export function renderAiKeyPanel({
  documentRef = document,
  getStatus = () => ({ keySource: "none", maskedApiKey: "", sharedGrant: false, canUseAi: false }),
  onSaveKey = () => {},
  onClearKey = () => {},
} = {}) {
  if (documentRef.querySelector("#aiKeyChip")) return;

  const chip = documentRef.createElement("button");
  chip.type = "button";
  chip.id = "aiKeyChip";
  chip.className = "ai-key-chip";

  const panel = documentRef.createElement("div");
  panel.id = "aiKeyPanel";
  panel.className = "ai-key-panel";
  panel.hidden = true;

  function refresh() {
    const status = getStatus();
    const label = SOURCE_LABEL[status.keySource] ?? "未配置";
    chip.textContent = status.keySource === "shared" ? "AI · 共享授权"
      : status.keySource === "own" ? "AI · 自备 Key"
        : status.keySource === "config" ? "AI · 本机配置"
          : status.sharedGrant ? "AI · 授权待恢复" : "AI · 待配置";
    chip.classList.toggle("is-missing", status.keySource === "none" && status.canUseAi);

    panel.innerHTML = `
      <header>
        <strong>AI 设置</strong>
        <button type="button" id="aiKeyClose" aria-label="关闭">×</button>
      </header>
      <p class="ai-key-status">
        当前来源：<b>${label}</b>
        ${status.keySource === "own" && status.maskedApiKey ? `（${status.maskedApiKey}）` : ""}
      </p>
      ${status.sharedGrant
        ? `<p class="ai-key-note">你的激活码已开通共享 AI，无需填写 Key。使用自备 Key 时会优先使用你自己的。</p>`
        : `<p class="ai-key-note">到 DeepSeek 开放平台创建自己的 API Key，填在下方。联网问答费用由 DeepSeek 从你的 API 账户结算。</p>`}
      ${status.sharedGrant && status.keySource === "none"
        ? `<p class="ai-key-note is-warn">共享授权已开通，但尚未读取成功。请重新打开软件；若仍未恢复，请联系为你开通的人。</p>` : ""}
      ${!status.canUseAi
        ? `<p class="ai-key-note is-warn">当前档位不含 AI 功能，配置 Key 也无法使用，请联系主控者升级。</p>` : ""}
      <details class="ai-key-guide">
        <summary>DeepSeek 配置教程</summary>
        <ol>
          <li>在浏览器打开 DeepSeek 开放平台，登录后创建一个 API Key。</li>
          <li>复制 Key，回到问猫，粘贴到「自备 DeepSeek Key」并保存。</li>
          <li>用示例盘打开「AI 问答」，试问「请用通俗语言解释这个盘的一句话总览」。</li>
        </ol>
        <p class="ai-key-guide-address">${DEEPSEEK_KEY_PAGE}</p>
        <button type="button" class="ai-key-guide-copy" id="aiKeyGuideCopy">复制官网网址</button>
        <p class="ai-key-guide-feedback" id="aiKeyGuideFeedback" role="status"></p>
        <p class="ai-key-note">保存只完成本机配置。联网问答使用你的 DeepSeek API 余额。排盘、岁运和本地应期复核不需要 Key。</p>
        <p class="ai-key-note">出现 401 时检查 Key，出现 402 时去开放平台查看余额。只把 Key 粘贴到设置框，别发给他人。</p>
      </details>
      <details class="ai-key-own-settings" ${status.keySource === "own" || !status.sharedGrant ? "open" : ""}>
      <summary>使用自备 Key（可选）</summary>
      <label>自备 DeepSeek Key
        <input type="password" id="aiKeyInput" placeholder="sk- 开头，仅保存在本机" autocomplete="off" />
      </label>
      <div class="ai-key-actions">
        <button type="button" id="aiKeySave">保存</button>
        ${status.keySource === "own"
          ? `<button type="button" id="aiKeyClear" class="is-secondary">清除自备 Key</button>` : ""}
      </div>
      <p class="ai-key-error" id="aiKeyError"></p>
      </details>
    `;

    panel.querySelector("#aiKeyClose").addEventListener("click", () => { panel.hidden = true; });
    panel.querySelector("#aiKeyGuideCopy").addEventListener("click", async () => {
      const feedback = panel.querySelector("#aiKeyGuideFeedback");
      try {
        await copyText(DEEPSEEK_KEY_PAGE);
        feedback.textContent = "网址已复制，请打开浏览器粘贴访问。";
      } catch {
        feedback.textContent = "请长按上方网址复制，再到浏览器打开。";
      }
    });
    panel.querySelector("#aiKeySave").addEventListener("click", () => {
      const errorBox = panel.querySelector("#aiKeyError");
      const value = panel.querySelector("#aiKeyInput").value.trim();
      if (!value) {
        errorBox.textContent = "请粘贴 Key 后再保存";
        return;
      }
      if (!/^sk-[A-Za-z0-9_-]{10,}$/.test(value)) {
        errorBox.textContent = "Key 格式不像 DeepSeek Key（应以 sk- 开头）";
        return;
      }
      onSaveKey(value);
      refresh();
    });
    panel.querySelector("#aiKeyClear")?.addEventListener("click", () => {
      onClearKey();
      refresh();
    });
  }

  function positionPanel() {
    // 面板锚定在胶囊正下方（fixed坐标按胶囊实时位置计算，右缘对齐）
    const rect = chip.getBoundingClientRect();
    panel.style.setProperty("--ai-key-panel-top", `${Math.round(rect.bottom + 8)}px`);
    panel.style.right = `${Math.max(12, Math.round(window.innerWidth - rect.right))}px`;
  }

  chip.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      refresh();
      positionPanel();
    }
  });

  // 点外部或按ESC关闭，与其余弹层交互一致
  documentRef.addEventListener("pointerdown", (event) => {
    if (panel.hidden) return;
    if (panel.contains(event.target) || chip.contains(event.target)) return;
    panel.hidden = true;
  });

  documentRef.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) panel.hidden = true;
  });

  refresh();
  // 收进"问猫"标题卡右上角，不再全程悬浮遮挡内容
  const heroHost = documentRef.querySelector(".hero") ?? documentRef.body;
  heroHost.appendChild(chip);
  heroHost.appendChild(panel);
}

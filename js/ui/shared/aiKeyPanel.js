/*
 * 右上角 AI Key 状态入口：
 * 显示当前 Key 来源（共享授权 / 自备 / 未配置），点开可粘贴或清除自备 Key。
 * 解析优先级：自备 Key > 共享 Key（激活码授权）。
 */
const SOURCE_LABEL = {
  config: "内置配置 Key",
  own: "自备 Key",
  shared: "共享 Key（已授权）",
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
    chip.textContent = `AI Key · ${label}`;
    chip.classList.toggle("is-missing", status.keySource === "none" && status.canUseAi);

    panel.innerHTML = `
      <header>
        <strong>AI Key 设置</strong>
        <button type="button" id="aiKeyClose" aria-label="关闭">×</button>
      </header>
      <p class="ai-key-status">
        当前来源：<b>${label}</b>
        ${status.keySource === "own" && status.maskedApiKey ? `（${status.maskedApiKey}）` : ""}
      </p>
      ${status.sharedGrant
        ? `<p class="ai-key-note">你的激活码已获授权使用主控者的共享 Key，无需自备；填写自备 Key 后将优先使用你自己的。</p>`
        : `<p class="ai-key-note">你的激活码未包含共享 Key 授权，使用 AI 功能需填写自己的 DeepSeek Key。</p>`}
      ${!status.canUseAi
        ? `<p class="ai-key-note is-warn">当前档位不含 AI 功能，配置 Key 也无法使用，请联系主控者升级。</p>` : ""}
      <label>自备 DeepSeek Key
        <input type="password" id="aiKeyInput" placeholder="sk- 开头，仅保存在本机" autocomplete="off" />
      </label>
      <div class="ai-key-actions">
        <button type="button" id="aiKeySave">保存</button>
        ${status.keySource === "own"
          ? `<button type="button" id="aiKeyClear" class="is-secondary">清除自备 Key</button>` : ""}
      </div>
      <p class="ai-key-error" id="aiKeyError"></p>
    `;

    panel.querySelector("#aiKeyClose").addEventListener("click", () => { panel.hidden = true; });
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
    panel.style.top = `${Math.round(rect.bottom + 8)}px`;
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

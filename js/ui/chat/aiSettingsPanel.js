export function renderAiSettingsPanel(root, state = {}, actions = {}) {
  if (!root) return;
  const settings = state.settings ?? {};
  const deepseek = settings.deepseek ?? {};
  const hasLocalKey = Boolean(deepseek.hasApiKey || deepseek.apiKey);
  const sourceLabels = {
    config: "内置配置",
    own: "自备 Key",
    shared: "共享 Key（激活码授权）",
    none: "未配置",
  };
  const sourceLabel = sourceLabels[settings.keySource] ?? (hasLocalKey ? "已配置" : "未配置");
  root.innerHTML = `
    <div class="plugin-header">
      <p class="eyebrow">AI 配置</p>
      <h2>DeepSeek 设置</h2>
    </div>
    <p class="${hasLocalKey ? "muted" : "error-text"}">
      ${hasLocalKey
        ? `AI Key 已就绪（来源：${escapeHtml(sourceLabel)}），点击原局 AI 分析即可生成。`
        : "未配置 AI Key：点击右上角“AI Key”填入自己的 DeepSeek Key，或联系主控者签发带共享 Key 授权的激活码。"}
    </p>
    <p class="muted">${escapeHtml(state.status ?? "")}</p>
    <div class="settings-grid readonly-settings">
      ${renderReadonlyField("Provider", settings.provider ?? "mock")}
      ${renderReadonlyField("Endpoint", deepseek.endpoint ?? "https://api.deepseek.com/chat/completions")}
      ${renderReadonlyField("Model", deepseek.model ?? "deepseek-chat")}
      ${renderReadonlyField("API Key", hasLocalKey ? `已配置 · ${sourceLabel}` : "未配置")}
    </div>
  `;
}

function renderReadonlyField(label, value) {
  return `
    <div>
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

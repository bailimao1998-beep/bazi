import { NOTICE, e } from "./productViewHelpers.js";
import { icon } from "./productIcons.js";
import { renderUiButton, renderUiField, renderUiSwitch, renderUiBadge } from "./components/primitives.js";
import { renderUiCard, renderUiDisclosure, renderUiStatus } from "./components/compositions.js";
import { renderUiSelect } from "./components/controls.js";

function settingsSummary(symbol, title, description, status = "") {
  return `<span class="p-settings-icon">${icon(symbol)}</span><span class="p-settings-label"><b>${e(title)}</b><small>${e(description)}</small></span>${status ? `<span class="p-context">${e(status)}</span>` : ""}`;
}

const action = (name, label, { variant = "ghost", className = "p-link", ...options } = {}) => renderUiButton({ action: name, label, variant, className, ...options });

const settingsGroup = (symbol, title, description, contentHtml, { status, ...options } = {}) => renderUiDisclosure({
  ...options, title, summaryHtml: settingsSummary(symbol, title, description, status), contentHtml,
  className: `p-settings-group ${options.className || ""}`.trim(),
});

export function renderSettings({ settings, encrypted, consent, profileCount, busy = false, aiConfigError = "", pendingAiTask = null }) {
  const ai = settings.deepseek, compatible = settings.provider === "compatible", maskedKey = ai.maskedApiKey;
  const aiStatus = aiConfigError ? "配置待处理" : maskedKey ? "已配置" : "未设置";
  const endpointOptions = renderUiDisclosure({
    title: `接口与模型${compatible ? " · 需要填写" : " · 已使用默认值"}`, open: compatible,
    className: "p-details", attributes: { id: "productEndpointOptions" },
    contentHtml: `${renderUiField({ name: "endpoint", label: "完整接口地址", type: "url", value: ai.endpoint, placeholder: "https://服务商地址/v1/chat/completions", required: true, readOnly: !compatible, disabled: busy, attributes: { inputmode: "url", spellcheck: "false", autocomplete: "off" } })}${renderUiField({ name: "model", label: "模型 ID", value: ai.model, placeholder: "服务商提供的模型 ID", required: true, disabled: busy, attributes: { maxlength: 160, spellcheck: "false", autocomplete: "off" } })}<p class="p-muted">其他兼容服务需填写完整 Chat Completions 请求地址，Key 与地址由同一家服务商提供。</p>`,
  });
  const advancedOptions = renderUiDisclosure({ title: "高级兼容选项", className: "p-details", contentHtml:
    `${renderUiSwitch({ name: "jsonMode", label: "报告发送 JSON 格式参数", description: "服务不支持此参数时可关闭，报告仍需通过内容结构检查。", checked: ai.jsonMode !== false, disabled: busy })}${renderUiSwitch({ name: "stream", label: "问答逐步显示回答", description: "接口不支持流式输出时关闭，等待完整回答。", checked: ai.stream !== false, disabled: busy })}`,
  });
  const aiContent = `<div class="p-settings-content"><p class="p-muted">问答与原局、大运、流年报告共用下方配置，保存设置不会调用 AI。</p>${maskedKey ? `<p class="p-muted">已保存 Key：${e(maskedKey)}。同一服务和地址下，留空可保留原 Key。</p>` : ""}
    ${aiConfigError ? renderUiStatus({ tone: "error", message: aiConfigError, className: "p-error" }) : ""}${busy ? renderUiStatus({ tone: "loading", message: "当前内容正在生成，完成后可修改 AI 配置。", className: "p-loading" }) : ""}
    <form id="productKeyForm" novalidate><fieldset class="p-ai-fields" ${busy ? "disabled" : ""}>
    ${renderUiField({ id: "productProvider", label: "服务类型", disabled: busy, controlHtml: renderUiSelect({ name: "provider", label: "服务类型", value: compatible ? "compatible" : "deepseek", options: [{ value: "deepseek", label: "DeepSeek" }, { value: "compatible", label: "其他 OpenAI 兼容 API" }], disabled: busy, attributes: { id: "productProvider" } }) })}
    ${renderUiField({ name: "apiKey", label: "你的 API Key", type: "password", placeholder: maskedKey ? "留空保留同一服务的原 Key" : "粘贴对应服务商的 Key", required: !maskedKey, disabled: busy, attributes: { autocomplete: "off", spellcheck: "false", maxlength: 512 } })}
    ${endpointOptions}${advancedOptions}${renderUiButton({ label: "保存 AI 配置", type: "submit", variant: "primary", block: true, disabled: busy, className: "p-primary p-full" })}</fieldset></form>
    ${action("clear-key", "清除本机 AI 配置", { variant: "danger", className: "p-link p-danger", disabled: busy })}<p class="p-muted">${encrypted ? "Key 和档案已使用本机系统加密存储保护。" : "当前是浏览器预览，未启用原生加密存储，请仅使用示例资料。"}</p></div>`;
  return `${renderUiCard({ className: "p-account-summary", contentHtml: `<div><p class="p-kicker">我的命盘簿</p><h2>${e(profileCount)} 份档案</h2><p class="p-context">资料保存在此设备</p></div>${renderUiBadge({ label: `AI ${aiStatus}`, tone: aiConfigError ? "danger" : maskedKey ? "success" : "neutral", className: "p-chip", attributes: { "data-state": aiConfigError ? "error" : maskedKey ? "ready" : "empty" } })}` })}${pendingAiTask ? `<div class="p-task-resume"><span>${pendingAiTask.type === "chat" ? "继续刚才的问题" : "回到刚才的报告"}</span>${action("resume-ai", "返回")}</div>` : ""}
    ${settingsGroup("chat", "AI 连接", "报告与问答共用一套配置", aiContent, { status: aiStatus, open: Boolean(pendingAiTask || aiConfigError), attributes: { id: "productAiSettings" } })}
    ${settingsGroup("book", "使用指南", "申请 Key，连接自己的 AI", `<h3>第一次连接 DeepSeek</h3><ol class="p-help"><li><b>打开自己的开放平台账号</b><p>复制下方地址，在手机浏览器登录。</p>${action("copy-platform", "复制开放平台地址", { variant: "secondary", className: "p-secondary" })}</li><li><b>创建 Key，查看 API 余额</b><p>API 余额与聊天 App 额度分开，由本人操作并保管账号。</p></li><li><b>回到这里粘贴并保存</b><p>保存不会调用模型。打开报告或发送问题后，才会使用自己的 API 账户。</p></li></ol><h3>其他 AI 服务</h3><p class="p-muted">选择兼容 API 后填写地址、模型和 Key。原生 Claude、Gemini、Responses 等不同格式的接口还需要单独适配。切换地址后需重新填写对应 Key，发送前会说明接收服务商。</p>`, { className: "p-card" })}
    ${settingsGroup("chart", "备份与恢复", "导出或找回本机资料", `<p class="p-muted">档案不自动上传开发者后台。卸载会删除本机资料，请按需导出备份。</p><div class="p-toolbar">${action("backup", "导出备份", { variant: "secondary", className: "p-secondary" })}${action("restore", "恢复备份", { variant: "secondary", className: "p-secondary" })}</div>`)}
    ${settingsGroup("shield", "隐私与数据", "查看用途与管理数据", `${action("privacy", "资料如何保存和使用")}<p class="p-muted">当前 AI 发送选择：${consent ? "已同意，可撤回" : "尚未同意，使用时询问"}</p>${action("revoke-consent", "撤回 AI 数据发送同意")}<br>${action("clear-data", "删除全部本机档案与历史", { variant: "danger", className: "p-link p-danger" })}`, { className: "p-card" })}<p class="p-context p-about">四柱排盘 · 1.0.0</p>`;
}

export function renderPrivacy({ encrypted = false } = {}) {
  return `<p class="p-page-context">更新于 2026.11.20</p><section class="p-card p-body"><h2>用途说明</h2><p>${e(NOTICE)}</p><h2>保存在手机中的内容</h2><p>你选择保存的出生信息、排盘设置、生成成功的报告和完成的问答会写入本机档案。资料按档案分别保存。${encrypted ? "当前安装包使用本机系统加密存储保护资料。" : "浏览器预览未启用原生加密存储，建议只使用示例资料。"}卸载应用或清除应用数据可能导致无法找回。</p><h2>外部 AI</h2><p>首次使用外部 AI 前会告知接收服务商，并询问是否允许发送所选档案的相关命盘事实与问题。切换服务商或接口地址后会重新询问。Key 用于接口认证，费用从你自己的账户结算。本产品没有开发者代收 Key 的服务器。已有的本地应期复核不需要外部 AI 请求。</p><h2>导出和删除</h2><p>可按档案删除，或在设置中删除全部档案与历史。Key 单独清除。备份与报告导出文件由你选择位置保存，文件可能包含出生信息与私人对话，请自行保管。备份不包含 API Key。删除手机内数据不会删除你已保存到其他位置的文件。</p><h2>当前未开通的能力</h2><p>当前没有云同步、用户账号、开发者后台采集或支付赞赏。后续增加云服务时会另行说明用途和用户选择。</p><h2>帮助他人建档</h2><p>请确认有处理相关信息的适当依据。分享或导出前检查内容，不要公开他人的出生信息和私人对话。</p></section>`;
}

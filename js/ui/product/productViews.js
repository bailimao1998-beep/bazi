import { escapeHtml } from "../../shared/html.js";
import { renderAiText } from "../shared/aiTextRenderer.js";

export const NOTICE = "本软件为传统文化娱乐与学习工具。解读与 AI 内容仅供娱乐参考和人工复核，不承诺预测结果，不作为婚育、医疗、投资等重大决策依据。";
export const e = value => escapeHtml(String(value ?? "")).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const t = value => Array.isArray(value) ? value.map(t).filter(Boolean).join("；") : value && typeof value === "object" ? t(value.text || value.summary || value.description || value.label || "") : String(value || "");
export const dateLabel = value => { const d = new Date(value); return Number.isNaN(d.getTime()) ? "" : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`; };
export const notice = () => `<p class="p-notice">${e(NOTICE)}</p>`;
export const button = (action, label, extra = "") => `<button type="button" data-action="${action}" ${extra}>${label}</button>`;
export const empty = (title, description) => `<section class="p-empty"><span class="p-empty-icon">◇</span><h2>${e(title)}</h2><p>${e(description)}</p></section>`;

export function renderHome() {
  return `<section class="p-intro"><p class="p-kicker">一张命盘，清楚记录</p><h1>从出生信息开始</h1><p>本机排盘 · 私密档案 · 按需生成报告</p></section>${notice()}<section class="p-card"><div id="productBirthForm"></div><p class="p-muted">点击“排盘并保存”后，资料仅保存在此设备。当前填写值为示例，请改成实际出生信息。</p></section><button type="button" class="p-secondary p-full" data-action="example">先看示例，不保存档案</button><div class="p-feature-grid"><section><b>本机保存</b><small>支持导出备份与删除</small></section><section><b>自己的 AI</b><small>Key 自备，费用清楚</small></section></div>`;
}

export function renderArchives(profiles) {
  return `<div class="p-page-heading"><p class="p-kicker">只在这台设备中保存</p><h1>我的档案</h1><p>${profiles.length} 份命盘 · 云同步未开通</p></div><div class="p-toolbar">${button("new", "＋ 新建命盘")}${button("backup", "导出备份", 'class="p-secondary"')}${button("restore", "恢复备份", 'class="p-secondary"')}</div>${profiles.length ? profiles.map(p => `<article class="p-card p-profile"><button class="p-profile-open" data-action="open" data-id="${e(p.id)}"><span class="p-profile-icon">${e((p.title || "命").slice(0, 1))}</span><span><b>${e(p.title || "未命名命盘")}</b><small>${e(p.input.birthDate)} ${e(p.input.birthTime)} · ${p.input.gender === "female" ? "女" : "男"}</small><small>${p.reportCount} 份报告 · ${p.messageCount} 轮问答 · ${dateLabel(p.updatedAt)}</small></span><span>›</span></button><div class="p-profile-actions">${button("chat-with-profile", "问答", `class="p-link" data-id="${e(p.id)}"`)}${button("edit", "编辑资料", `class="p-link" data-id="${e(p.id)}"`)}${button("delete", "删除", `class="p-link p-danger" data-id="${e(p.id)}"`)}</div></article>`).join("") : empty("还没有本机档案", "排盘并保存后，可以在这里找回命盘、报告和问答。")}`;
}

export function renderChatPickerList(profiles, selectedId = null, query = "") {
  const needle = String(query).trim().toLocaleLowerCase();
  const matches = profiles.filter(p => String(p.title || "未命名档案").toLocaleLowerCase().includes(needle));
  if (!matches.length) return empty("没有找到这份档案", "可以换个称呼搜索，或先新建并保存命盘。");
  return matches.map(p => `<button type="button" class="p-card p-chat-picker" data-action="chat-with-profile" data-id="${e(p.id)}"><span class="p-profile-open"><span class="p-profile-icon">${e((p.title || "命").slice(0, 1))}</span><span><b>${e(p.title || "未命名档案")}</b><small>${e(p.input.birthDate)} ${e(p.input.birthTime)} · ${p.input.gender === "female" ? "女" : "男"}</small><small>${p.messageCount} 轮历史对话${p.id === selectedId ? " · 上次选择" : ""}</small></span><span class="p-link">问答 ›</span></span></button>`).join("");
}

export function renderChatPicker(profiles, selectedId = null) {
  return `<div class="p-page-heading"><p class="p-kicker">一份档案，一段独立对话</p><h1>选择问答档案</h1><p>先选一份已保存的命盘，对话会分别保存在各自档案中。</p></div>${profiles.length ? `<label class="p-chat-picker-search">按称呼查找<input id="productChatSearch" type="search" maxlength="80" placeholder="搜索档案称呼" autocomplete="off" /></label><div id="productChatPickerList">${renderChatPickerList(profiles, selectedId)}</div>` : `${empty("先保存一份命盘", "当前没有可选择的档案。新建并保存后，就能围绕它继续提问。")}${button("new", "新建并保存命盘", 'class="p-primary p-full"')}`}`;
}

export function renderChart(workspace, saved) {
  const r = workspace.natalImageReport;
  const pillars = workspace.baseBaziViewModel.pillars;
  const images = [...(r.coreImages?.core || []), ...(r.coreImages?.support || []), ...(r.coreImages?.tension || [])];
  const currentLuck = workspace.luckImageReport.luckItems.find(i => i.isCurrent);
  return `<div class="p-page-heading"><p class="p-kicker">排盘结果 · ${saved ? "本机档案" : "示例体验"}</p><h1>${e(workspace.input.name || "当前命盘")}</h1><p>${e(workspace.input.birthDate)} ${e(workspace.input.birthTime)} · ${workspace.input.gender === "female" ? "女" : "男"} · ${e(workspace.input.birthplace)}</p><small>${e(workspace.baseBaziViewModel.birthInfo.lunarDate)}</small></div>
  <section class="p-card"><div class="p-pillars">${pillars.map(p => `<div><small>${e(p.name)}</small><span class="p-god">${e(p.stemTenGod)}</span><b>${e(p.stem)}</b><strong>${e(p.branch)}</strong><span class="p-god">${e(p.branchMainTenGod)}</span></div>`).join("")}</div><details class="p-details"><summary>藏干、纳音与神煞</summary>${pillars.map(p => `<div class="p-detail-row"><b>${e(p.name)} · ${e(p.pillar)}</b><p>藏干　${e(p.hiddenStems.map(h => `${h.stem}·${h.tenGod}`).join(" "))}</p><p>纳音　${e(p.nayin)} · ${e(p.twelveGrowth)}</p><p>神煞　${e(p.shensha.map(s => s.name).join("、") || "无")}</p></div>`).join("")}</details></section>
  <h2 class="p-section-title">一句话总览</h2><section class="p-card p-overview"><p>${e(r.structureSynopsis?.headline || r.masterSummary?.verdictLine || r.summary.mainImage)}</p><small>主断倾向，需结合证据与现实情况复核。</small></section>
  <h2 class="p-section-title">证据链</h2><section class="p-card">${images.length ? images.map(i => `<details class="p-details"><summary>${e(i.name)}</summary><p>${e(i.brief)}</p><dl><dt>断法依据</dt><dd>${e(t(i.evidence))}</dd><dt>成立条件</dt><dd>${e(t(i.conditions))}</dd><dt>反证条件</dt><dd>${e(t(i.counterEvidence))}</dd></dl><small class="p-reference">${e(i.sourceRuleId || i.id)}</small></details>`).join("") : '<p class="p-muted">当前证据较少，需结合复核卡片核对。</p>'}</section>
  <h2 class="p-section-title">专业复核卡片</h2>${r.twelveDomains.map(d => `<details class="p-card p-review"><summary>${e(d.title)}</summary><dl><dt>主断倾向</dt><dd>${e(t(d.judgement || d.summary))}</dd><dt>断法依据</dt><dd>${e(t(d.evidence || d.structureBasis))}</dd><dt>现实应象</dt><dd>${e(t(d.manifestation))}</dd><dt>成立条件</dt><dd>${e(t(d.condition) || "对照实际经历和岁运触发核对")}</dd><dt>反证条件</dt><dd>${e(t(d.counterEvidence) || "缺少相应证据时暂缓判断")}</dd><dt>师傅复核点</dt><dd>${e(t(d.checkPoints) || "区分原局倾向与实际事件，结合已有记录核对")}</dd></dl></details>`).join("")}
  <h2 class="p-section-title">大运流年</h2><section class="p-card"><div class="p-row"><h3>当前大运</h3><span class="p-tag">${e(currentLuck ? `${currentLuck.ganZhi} · ${currentLuck.ageRange}` : "起运前")}</span></div><div class="p-scroll-row">${workspace.luckImageReport.luckItems.map(i => `<button class="p-transit ${i.isCurrent ? "selected" : ""}" data-action="luck" data-year="${i.selectionYear}" data-month="${i.selectionMonth}"><b>${e(i.ganZhi)}</b><span>${e(i.ageRange)}</span><small>${e(i.yearRange)}</small></button>`).join("")}</div><form id="productYearForm" class="p-year-form"><label>查看年份<input name="targetYear" type="number" min="1900" max="2299" value="${workspace.input.targetYear}" required /></label><button type="submit">切换年份</button></form><div class="p-scroll-row">${workspace.yearImageReports.map(r => `<button data-action="year" data-year="${r.yearItem.year}" class="p-year ${r.yearItem.year === workspace.input.targetYear ? "selected" : ""}">${r.yearItem.year}<small>${e(r.yearItem.ganZhi)}</small></button>`).join("")}</div><p class="p-body">${e(workspace.yearImageReport.summary.overview)}</p></section>
  <h2 class="p-section-title">AI 生成报告</h2><p class="p-muted">主动点击才生成，使用你自己的 API 余额。</p><div class="p-report-menu">${["natal", "luck", "year"].map((scope, i) => button("generate", `${["原局", "大运", workspace.input.targetYear + " 年"] [i]}报告 <span>→</span>`, `data-scope="${scope}" class="p-card"`)).join("")}</div><button class="p-primary p-full" data-action="chat">选择档案开始问答</button>${notice()}`;
}

export function reportText(state) {
  if (state.text) return state.text;
  const r = state.structured;
  if (!r) return "";
  const parts = [`# ${r.title || "原局报告"}`, r.overview?.headline, r.overview?.summary];
  for (const s of r.sections || []) parts.push(`## ${s.title}`, s.summary, s.advantage && `可用之处：${s.advantage}`, s.cost && `现实压力：${s.cost}`, s.advice && `复核建议：${s.advice}`, s.evidenceRefs?.length ? `证据引用：${s.evidenceRefs.join("、")}` : "");
  if (r.summaryAdvice) { parts.push("## 综合建议", r.summaryAdvice.headline, r.summaryAdvice.summary); for (const p of r.summaryAdvice.priorities || []) parts.push(`### ${p.title}`, p.action, p.reason); parts.push(r.summaryAdvice.caution); }
  if (r.reviewQuestions?.length) parts.push("## 复核问题", ...r.reviewQuestions.map(q => `${q.question}\n${q.reviewFocus || ""}`));
  parts.push(...(r.boundaries || []));
  return parts.filter(Boolean).join("\n\n");
}

export function renderReportList(profiles, archive) {
  const reports = profiles.flatMap(p => (archive.get(p.id)?.reports || []).map(r => ({ ...r, profile: p })));
  reports.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return `<div class="p-page-heading"><p class="p-kicker">生成后保存，随时回看</p><h1>报告历史</h1><p>${reports.length} 份本机报告</p></div>${reports.length ? reports.map(r => `<button class="p-card p-report-item" data-action="history" data-profile="${e(r.profile.id)}" data-id="${e(r.id)}"><span class="p-tag">${e({ natal: "原局", luck: "大运", year: "流年" }[r.scope])}</span><h3>${e(r.profile.title || "未命名命盘")}</h3><p>${e(r.context)} · ${dateLabel(r.createdAt)}</p><span class="p-link">阅读报告　→</span></button>`).join("") : empty("还没有生成的报告", "保存命盘后，生成成功的报告会留在这里，重新打开不重复调用 AI。")}`;
}

export function renderReportDetail(state, title, context, busy) {
  const text = reportText(state);
  return `<div class="p-page-heading"><p class="p-kicker">AI 生成报告</p><h1>${e(title)}</h1><p>${e(context)}</p></div>${notice()}${state.error ? `<p class="p-error">${e(state.error)}</p>` : ""}${state.loading ? '<p class="p-loading">正在生成，请稍候。离开此页面不会重新计费。</p>' : ""}${text ? `<section class="p-card p-report-body">${renderAiText(text)}</section><div class="p-toolbar">${button("copy-report", "复制报告", 'class="p-secondary"')}${button("export-report", "导出报告", 'class="p-secondary"')}</div>` : empty("按需生成一份报告", "生成会使用你的 AI 服务商 API 余额，首次使用前会说明发送的数据范围。")}${button("run-report", text ? "重新生成报告" : "AI 生成报告", `class="p-primary p-full" ${busy ? "disabled" : ""}`)}${button("chat", "选择档案继续问答", 'class="p-link p-full"')}`;
}

export function renderChat({ profile, messages = [], loading, error, pendingQuestion, more = false }) {
  return `<section class="p-chat-heading"><p class="p-kicker">独立问答</p><h1>档案问答</h1><p class="p-muted">完整年限复核，区分既往记录与未来候选。</p></section><section class="p-chat-profile"><span class="p-profile-icon">${e((profile.input.name || "命").slice(0, 1))}</span><div><b>${e(profile.input.name || "未命名档案")}</b><small>${e(profile.input.birthDate)} ${e(profile.input.birthTime)} · ${profile.input.gender === "female" ? "女" : "男"}</small><small>本次提问只使用这份档案</small></div>${button("choose-chat-profile", "切换档案", `class="p-secondary" ${loading ? "disabled" : ""}`)}</section>${notice()}${more ? button("older-chat", "查看更早的对话", 'class="p-secondary p-full"') : ""}<div id="productChatMessages">${messages.length ? messages.map((m, index) => `<article class="p-exchange"><p class="p-question">${e(m.question)}</p><div class="p-card p-answer">${renderAiText(m.answer)}${m.unsaved ? '<p class="p-unsaved">本次回答尚未保存，请先复制。</p>' : ""}${button("copy-answer", "复制", `class="p-link" data-index="${index}"`)}</div></article>`).join("") : `<div class="p-chat-suggestions">${["这个人哪年结婚的？", "一生哪些年份有较大的变化？", "这张命盘的事业主线是什么？"].map(q => button("suggest", e(q), `data-question="${e(q)}" class="p-secondary"`)).join("")}</div>`}</div>${loading ? `<div class="p-exchange"><p class="p-question">${e(pendingQuestion)}</p><div class="p-card p-answer" id="productStream"><p class="p-muted">正在核对并组织回答…</p></div></div>` : ""}${error ? `<p class="p-error">${e(error)}</p>` : ""}<form id="productChatForm" class="p-composer"><label class="p-visually-hidden" for="productQuestion">输入问题</label><textarea id="productQuestion" name="question" maxlength="2000" rows="2" placeholder="输入你想问的问题" ${loading ? "disabled" : ""}></textarea><button class="p-primary" ${loading ? "disabled" : ""}>${loading ? "生成中" : "发送"}</button></form>`;
}

export function renderSettings({ settings, encrypted, consent, profileCount, busy = false, aiConfigError = "" }) {
  const ai = settings.deepseek, compatible = settings.provider === "compatible", maskedKey = ai.maskedApiKey;
  return `<div class="p-page-heading"><p class="p-kicker">自己的资料，自己的 AI</p><h1>我的与设置</h1><p>档案只保存在这台设备 · ${profileCount} 份</p></div>
  <section class="p-card"><div class="p-row"><h2>AI 服务设置</h2><span class="p-tag">${maskedKey ? "已配置" : "待配置"}</span></div><p class="p-muted">问答与原局、大运、流年报告共用下方配置，保存设置不会调用 AI。</p>${maskedKey ? `<p class="p-muted">已保存 Key：${e(maskedKey)}。同一服务和地址下，留空可保留原 Key。</p>` : ""}
  ${aiConfigError ? `<p class="p-error">${e(aiConfigError)}</p>` : ""}${busy ? '<p class="p-loading">当前内容正在生成，完成后可修改 AI 配置。</p>' : ""}<form id="productKeyForm"><fieldset class="p-ai-fields" ${busy ? "disabled" : ""}><label>服务类型<select name="provider"><option value="deepseek" ${!compatible ? "selected" : ""}>DeepSeek</option><option value="compatible" ${compatible ? "selected" : ""}>其他 OpenAI 兼容 API</option></select></label>
  <label>完整 Chat Completions 接口地址<input name="endpoint" type="url" inputmode="url" value="${e(ai.endpoint)}" placeholder="https://服务商地址/v1/chat/completions" spellcheck="false" autocomplete="off" required ${compatible ? "" : "readonly"} /></label>
  <label>模型 ID<input name="model" value="${e(ai.model)}" placeholder="填写服务商提供的模型 ID" maxlength="160" spellcheck="false" autocomplete="off" required /></label>
  <label>你的 API Key<input type="password" name="apiKey" autocomplete="off" spellcheck="false" maxlength="512" placeholder="${maskedKey ? "留空保留同一服务的原 Key" : "粘贴对应服务商的 Key"}" ${maskedKey ? "" : "required"} /></label>
  <details class="p-details"><summary>高级兼容选项</summary><label class="p-check"><input type="checkbox" name="jsonMode" ${ai.jsonMode !== false ? "checked" : ""} />发送 JSON 格式参数</label><p class="p-muted">报告需要完整结构。服务商不支持 response_format 时可关闭此参数，报告仍会按原有规则检查，格式不合格时不会直接保存为成功报告。</p><label class="p-check"><input type="checkbox" name="stream" ${ai.stream !== false ? "checked" : ""} />问答使用流式输出</label><p class="p-muted">服务商不支持流式接口时关闭，等待完整回答后展示。</p></details>
  <button class="p-primary p-full">保存 AI 配置</button></fieldset></form>${button("clear-key", "清除本机 AI 配置", `class="p-link p-danger" ${busy ? "disabled" : ""}`)}<p class="p-muted">${encrypted ? "Key 和档案已使用本机系统加密存储保护。" : "当前是浏览器预览，未启用原生加密存储，请仅使用示例资料。"}</p></section>
  <section class="p-card"><h2>第一次配置</h2><h3>使用 DeepSeek</h3><ol class="p-help"><li><b>登录自己的开放平台账号</b><p>复制地址，在手机浏览器打开 DeepSeek 开放平台。</p>${button("copy-platform", "复制 DeepSeek 开放平台地址", 'class="p-secondary"')}</li><li><b>创建自己的 Key 并查看 API 余额</b><p>API 余额与聊天 App 的额度分开，费用由你自己的 API 账户结算。</p></li><li><b>回来粘贴保存</b><p>不会操作时可请开发者提供教程或指导，账号登录、充值和 Key 由你本人操作和保管。</p></li></ol>
  <h3>使用其他服务商</h3><p class="p-body">选择“其他 OpenAI 兼容 API”，填写该服务商提供的完整 Chat Completions 接口地址、模型 ID 和 Key。先确认服务支持对应模型及 JSON 报告；原生 Claude、Gemini、Responses 等不同格式的接口需要额外适配，不能仅替换 Key。</p><p class="p-muted">切换服务商或地址时需重新填写对应 Key。命盘事实与问题会发送到你配置的地址，请核对服务商来源。</p></section>
  <section class="p-card"><h2>资料与隐私</h2><p>排盘在本机完成。主动使用外部 AI 时，所选档案的相关命盘事实与问题会发送给你配置的 AI 服务商；档案不会自动上传开发者后台。</p><p class="p-muted">云同步、后台统计、账号和赞赏尚未开通。</p><div class="p-toolbar">${button("privacy", "查看数据说明", 'class="p-secondary"')}${button("backup", "导出备份", 'class="p-secondary"')}${button("restore", "恢复备份", 'class="p-secondary"')}</div><p>当前服务的数据发送选择：${consent ? "已同意，可以撤回" : "尚未同意，首次使用时询问"}</p>${button("revoke-consent", "撤回 AI 数据发送同意", 'class="p-link"')}${button("clear-data", "删除全部本机档案与历史", 'class="p-link p-danger"')}</section>${notice()}`;
}

export function renderPrivacy({ encrypted = false } = {}) {
  return `<div class="p-page-heading"><p class="p-kicker">数据使用说明 · 2026-11-20</p><h1>资料如何保存和使用</h1></div><section class="p-card p-body"><h2>保存在手机中的内容</h2><p>你选择保存的出生信息、排盘设置、生成成功的报告和完成的问答会写入本机档案。资料按档案分别保存。${encrypted ? "当前安装包使用本机系统加密存储保护资料。" : "浏览器预览未启用原生加密存储，建议只使用示例资料。"}卸载应用或清除应用数据可能导致无法找回。</p><h2>外部 AI</h2><p>首次使用外部 AI 前会告知接收服务商，并询问是否允许发送所选档案的相关命盘事实与问题。切换服务商或接口地址后会重新询问。Key 用于接口认证，费用从你自己的账户结算。本产品没有开发者代收 Key 的服务器。已有的本地应期复核不需要外部 AI 请求。</p><h2>导出和删除</h2><p>可按档案删除，或在设置中删除全部档案与历史。Key 单独清除。备份与报告导出文件由你选择位置保存，文件可能包含出生信息与私人对话，请自行保管。备份不包含 API Key。删除手机内数据不会删除你已保存到其他位置的文件。</p><h2>当前未开通的能力</h2><p>当前没有云同步、用户账号、开发者后台采集或支付赞赏。后续增加云服务时会另行说明用途和用户选择。</p><h2>帮助他人建档</h2><p>请确认有处理相关信息的适当依据。分享或导出前检查内容，不要公开他人的出生信息和私人对话。</p></section>${notice()}`;
}

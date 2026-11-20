import { escapeHtml } from "../../shared/html.js";
import { renderAiText } from "../shared/aiTextRenderer.js";
import { icon } from "./productIcons.js";

export const NOTICE = "本软件为传统文化娱乐与学习工具。解读与 AI 内容仅供娱乐参考和人工复核，不承诺预测结果，不作为婚育、医疗、投资等重大决策依据。";
export const e = value => escapeHtml(String(value ?? "")).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const t = value => Array.isArray(value) ? value.map(t).filter(Boolean).join("；") : value && typeof value === "object" ? t(value.text || value.summary || value.description || value.label || "") : String(value || "");
export const dateLabel = value => { const d = new Date(value); return Number.isNaN(d.getTime()) ? "" : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`; };
export const notice = () => `<p class="p-notice">解读供学习与复核参考。${button("privacy", "查看用途与资料说明", 'class="p-link"')}</p>`;
export const button = (action, label, extra = "") => `<button type="button" data-action="${action}" ${extra}>${label}</button>`;
export const empty = (title, description) => `<section class="p-empty"><span class="p-empty-icon">${icon("book")}</span><h2>${e(title)}</h2><p>${e(description)}</p></section>`;

export function renderHome({ profiles = [], lastOpenedId = null, lastReport = null, reportCount = 0, hasAi = false } = {}) {
  const recent = [...profiles].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  const selected = profiles.find(p => p.id === lastOpenedId) || recent[0];
  return `<div class="p-dashboard"><div class="p-welcome"><p class="p-kicker">${profiles.length ? "欢迎回来" : "自己的命盘，清楚掌握"}</p><h1>排盘工作台</h1><p>${profiles.length ? `${profiles.length} 份档案 · ${reportCount} 份报告` : "本机排盘 · 岁运研判 · 按需使用 AI"}</p></div>
  ${selected ? `<section class="p-card p-continue"><div class="p-row"><span class="p-chip">最近查看</span><span class="p-context">${e(dateLabel(selected.updatedAt))}</span></div><h2>${e(selected.title)}</h2><p class="p-context">${e(selected.input.birthDate)} ${e(selected.input.birthTime)} · ${selected.input.gender === "female" ? "女" : "男"}</p><div class="p-toolbar">${button("open", "继续查看命盘", `class="p-primary" data-id="${e(selected.id)}"`)}${button("chat-with-profile", "围绕档案提问", `class="p-link" data-id="${e(selected.id)}"`)}</div></section>` : `<section class="p-hero"><div class="p-home-symbol">${icon("chart")}</div><h2>从一份命盘开始</h2><p>填写出生信息，查看四柱结构与岁运。档案、报告和对话都留在这台设备。</p>${button("new", `${icon("plus")}建立我的命盘`, 'class="p-primary p-full p-with-icon"')}${button("example", "先看一份示例", 'class="p-link p-full"')}</section>`}
  <div class="p-quick-grid">${profiles.length ? button("new", `${icon("plus")}<span><b>新建命盘</b><small>保存出生资料</small></span>`, 'class="p-quick-action"') : `<a class="p-quick-action" href="#chat-select">${icon("chat")}<span><b>档案问答</b><small>围绕一份命盘交流</small></span></a>`}<a class="p-quick-action" href="#reports">${icon("book")}<span><b>我的报告</b><small>已生成内容随时读</small></span></a></div>
  ${lastReport ? `<section class="p-card"><p class="p-kicker">继续阅读</p><h3>${e(lastReport.title)} · ${e(humanReportContext(lastReport.context, lastReport.scope))}</h3><p class="p-context">${e(dateLabel(lastReport.createdAt))} · 已保存到本机</p>${button("history", "打开上次的报告", `class="p-link" data-profile="${e(lastReport.profileId)}" data-id="${e(lastReport.id)}"`)}</section>` : ""}
  ${recent.length ? `<div class="p-card-title"><h2>最近档案</h2><a href="#archives" class="p-context">查看全部</a></div><div class="p-list">${recent.slice(0, 3).map(p => `<article class="p-card"><button class="p-profile-open" data-action="open" data-id="${e(p.id)}"><span class="p-avatar">${e(p.title.slice(0, 1))}</span><span><b>${e(p.title)}</b><small>${e(p.input.birthDate)} · ${p.reportCount} 份报告</small></span>${icon("arrow")}</button></article>`).join("")}</div>` : ""}
  <div class="p-home-trust">${icon("shield")}<p>排盘无需 Key · 资料保存在本机</p></div>${!hasAi ? `<a href="#settings" class="p-ai-entry"><span>需要 AI 解读时，再连接自己的服务</span>${icon("arrow")}</a>` : ""}<p class="p-home-purpose">传统文化学习与娱乐工具 · 解读供参考与复核</p></div>`;
}

export function renderBirthPage({ editing = false } = {}) {
  return `<div class="p-form-heading"><p class="p-kicker">${editing ? "修改资料 · 另存为新档案" : "建立本机档案"}</p><h1>${editing ? "编辑出生资料" : "新建命盘"}</h1><p>按实际资料填写，排盘与保存后可以继续查看报告和问答。</p></div><section class="p-card"><div id="productBirthForm"></div></section>`;
}

export function renderArchives(profiles) {
  return `<div class="p-page-heading p-row"><div><p class="p-kicker">本机资料库</p><h1>我的档案</h1><p>${profiles.length} 份独立保存的命盘</p></div>${button("new", icon("plus"), 'class="p-icon p-new-icon" aria-label="新建命盘"')}</div>${profiles.length ? '<label class="p-search"><span class="p-visually-hidden">搜索档案</span><input id="productArchiveSearch" type="search" maxlength="100" placeholder="按称呼搜索档案" autocomplete="off" /></label>' : ""}<div id="productArchiveList">${renderArchiveList(profiles)}</div><details class="p-details"><summary>备份与恢复</summary><p>导出文件不含 Key。备份文件包含私人资料，请妥善保管。</p><div class="p-toolbar">${button("backup", "导出备份", 'class="p-secondary"')}${button("restore", "恢复备份", 'class="p-secondary"')}</div></details>`;
}

export function renderArchiveList(profiles, query = "") {
  const matches = [...profiles].filter(p => p.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  if (!matches.length) return `${empty(profiles.length ? "没有匹配的档案" : "建立你的第一份档案", profiles.length ? "换一个称呼再搜索。" : "保存后，命盘、报告与问答都会归在对应档案中。")}${!profiles.length ? button("new", "新建命盘", 'class="p-primary p-full"') : ""}`;
  return `<div class="p-list">${matches.map(p => `<article class="p-card p-profile"><button class="p-profile-open" data-action="open" data-id="${e(p.id)}"><span class="p-avatar">${e((p.title || "命").slice(0, 1))}</span><span><b>${e(p.title)}</b><small>${e(p.input.birthDate)} ${e(p.input.birthTime)} · ${p.input.gender === "female" ? "女" : "男"}</small><small>${p.reportCount} 份报告 · ${p.messageCount} 轮问答</small></span>${icon("arrow")}</button><div class="p-profile-actions">${button("chat-with-profile", "进入问答", `class="p-link" data-id="${e(p.id)}"`)}<details class="p-profile-menu"><summary aria-label="${e(p.title)}的更多操作">${icon("more")}</summary><div>${button("edit", "编辑资料", `data-id="${e(p.id)}"`)}${button("delete", "删除档案", `class="p-danger" data-id="${e(p.id)}"`)}</div></details></div></article>`).join("")}</div>`;
}

export function renderChatPickerList(profiles, selectedId = null, query = "") {
  const needle = String(query).trim().toLocaleLowerCase();
  const matches = profiles.filter(p => String(p.title || "未命名档案").toLocaleLowerCase().includes(needle));
  if (!matches.length) return empty("没有找到这份档案", "可以换个称呼搜索，或先新建并保存命盘。");
  return matches.map(p => `<button type="button" class="p-card p-chat-picker" data-action="chat-with-profile" data-id="${e(p.id)}"><span class="p-profile-open"><span class="p-profile-icon">${e((p.title || "命").slice(0, 1))}</span><span><b>${e(p.title || "未命名档案")}</b><small>${e(p.input.birthDate)} ${e(p.input.birthTime)} · ${p.input.gender === "female" ? "女" : "男"}</small><small>${p.messageCount} 轮历史对话${p.id === selectedId ? " · 上次选择" : ""}</small></span><span class="p-link">问答 ›</span></span></button>`).join("");
}

export function renderChatPicker(profiles, selectedId = null) {
  const sorted = [...profiles].sort((a, b) => a.id === selectedId ? -1 : b.id === selectedId ? 1 : String(b.updatedAt).localeCompare(String(a.updatedAt)));
  return `<div class="p-page-heading"><p class="p-kicker">围绕一份命盘继续交流</p><h1>档案问答</h1><p>选择这次要聊的档案，对话分别保存。</p></div>${profiles.length ? `<label class="p-search"><span class="p-visually-hidden">搜索问答档案</span><input id="productChatSearch" type="search" maxlength="80" placeholder="搜索档案称呼" autocomplete="off" /></label><div id="productChatPickerList">${renderChatPickerList(sorted, selectedId)}</div>` : `${empty("先建立一份档案", "问答会使用所选命盘的资料，已有回答可在同一份档案里回看。")}${button("new", "建立我的档案", 'class="p-primary p-full"')}`}`;
}

export function renderChart(workspace, saved) {
  const r = workspace.natalImageReport;
  const pillars = workspace.baseBaziViewModel.pillars;
  const images = [...(r.coreImages?.core || []), ...(r.coreImages?.support || []), ...(r.coreImages?.tension || [])];
  const currentLuck = workspace.luckImageReport.luckItems.find(i => i.isCurrent);
  return `<div class="p-page-heading"><p class="p-kicker">排盘结果 · ${saved ? "本机档案" : "示例体验"}</p><h1>${e(workspace.input.name || "当前命盘")}</h1><p>${e(workspace.input.birthDate)} ${e(workspace.input.birthTime)} · ${workspace.input.gender === "female" ? "女" : "男"} · ${e(workspace.input.birthplace)}</p><small>${e(workspace.baseBaziViewModel.birthInfo.lunarDate)}</small></div>
  <section class="p-card"><div class="p-pillars">${pillars.map(p => `<div><small>${e(p.name)}</small><span class="p-god">${e(p.stemTenGod)}</span><b>${e(p.stem)}</b><strong>${e(p.branch)}</strong><span class="p-god">${e(p.branchMainTenGod)}</span></div>`).join("")}</div><details class="p-details"><summary>藏干、纳音与神煞</summary>${pillars.map(p => `<div class="p-detail-row"><b>${e(p.name)} · ${e(p.pillar)}</b><p>藏干　${e(p.hiddenStems.map(h => `${h.stem}·${h.tenGod}`).join(" "))}</p><p>纳音　${e(p.nayin)} · ${e(p.twelveGrowth)}</p><p>神煞　${e(p.shensha.map(s => s.name).join("、") || "无")}</p></div>`).join("")}</details></section>
  <nav class="p-section-nav" aria-label="命盘阅读目录">${[["productChartOverview", "总览"], ["productChartEvidence", "证据"], ["productChartReview", "复核"], ["productChartTransit", "岁运"]].map(([id, label]) => button("reader-section", label, `data-target="${id}"`)).join("")}</nav>
  <h2 class="p-section-title" id="productChartOverview">一句话总览</h2><section class="p-card p-overview"><p>${e(r.structureSynopsis?.headline || r.masterSummary?.verdictLine || r.summary.mainImage)}</p><small>主断倾向，需结合证据与现实情况复核。</small></section>
  <h2 class="p-section-title" id="productChartEvidence">证据链</h2><section class="p-card">${images.length ? images.map(i => `<details class="p-details"><summary>${e(i.name)}</summary><p>${e(i.brief)}</p><dl><dt>断法依据</dt><dd>${e(t(i.evidence))}</dd><dt>成立条件</dt><dd>${e(t(i.conditions))}</dd><dt>反证条件</dt><dd>${e(t(i.counterEvidence))}</dd></dl><small class="p-reference">${e(i.sourceRuleId || i.id)}</small></details>`).join("") : '<p class="p-muted">当前证据较少，需结合复核卡片核对。</p>'}</section>
  <h2 class="p-section-title" id="productChartReview">专业复核卡片</h2><div class="p-review-list">${r.twelveDomains.map(d => `<details class="p-card p-review"><summary>${e(d.title)}</summary><dl><dt>主断倾向</dt><dd>${e(t(d.judgement || d.summary))}</dd><dt>断法依据</dt><dd>${e(t(d.evidence || d.structureBasis))}</dd><dt>现实应象</dt><dd>${e(t(d.manifestation))}</dd><dt>成立条件</dt><dd>${e(t(d.condition) || "对照实际经历和岁运触发核对")}</dd><dt>反证条件</dt><dd>${e(t(d.counterEvidence) || "缺少相应证据时暂缓判断")}</dd><dt>师傅复核点</dt><dd>${e(t(d.checkPoints) || "区分原局倾向与实际事件，结合已有记录核对")}</dd></dl></details>`).join("")}</div>
  <h2 class="p-section-title" id="productChartTransit">大运流年</h2><section class="p-card"><div class="p-row"><h3>当前大运</h3><span class="p-tag">${e(currentLuck ? `${currentLuck.ganZhi} · ${currentLuck.ageRange}` : "起运前")}</span></div><div class="p-scroll-row">${workspace.luckImageReport.luckItems.map(i => `<button class="p-transit ${i.isCurrent ? "selected" : ""}" data-action="luck" data-year="${i.selectionYear}" data-month="${i.selectionMonth}"><b>${e(i.ganZhi)}</b><span>${e(i.ageRange)}</span><small>${e(i.yearRange)}</small></button>`).join("")}</div><form id="productYearForm" class="p-year-form"><label>查看年份<input name="targetYear" type="number" min="1900" max="2299" value="${workspace.input.targetYear}" required /></label><button type="submit">切换年份</button></form><div class="p-scroll-row">${workspace.yearImageReports.map(r => `<button data-action="year" data-year="${r.yearItem.year}" class="p-year ${r.yearItem.year === workspace.input.targetYear ? "selected" : ""}">${r.yearItem.year}<small>${e(r.yearItem.ganZhi)}</small></button>`).join("")}</div><p class="p-body">${e(workspace.yearImageReport.summary.overview)}</p></section>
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
  return `<div class="p-page-heading"><p class="p-kicker">保存一次，随时回看</p><h1>我的报告</h1><p>${reports.length} 份报告 · 打开历史不会再次调用 AI</p></div>${reports.length ? `<div class="p-report-library">${reports.map(r => `<button class="p-card p-report-item" data-action="history" data-profile="${e(r.profile.id)}" data-id="${e(r.id)}"><div class="p-row"><span class="p-chip">${e(humanReportContext(r.context, r.scope))}</span>${icon("arrow")}</div><h3>${e(r.profile.title || "未命名命盘")}</h3><p>${dateLabel(r.createdAt)} · 保存在本机</p>${!r.structured ? '<p class="p-context">旧版文本报告 · 阅读时请留意复核提示</p>' : ""}</button>`).join("")}</div>` : `${empty("留下一份自己的解读", "从命盘中选择原局、大运或流年报告，生成后会归档到这里。")}<a class="p-secondary p-full p-block-link" href="#archives">选择一份档案</a>`}`;
}

export function humanReportContext(context = "", scope = "natal") {
  if (context === "natal" || scope === "natal") return "原局报告";
  const parts = String(context).split(":");
  if (parts[0] === "year" && /^\d{4}$/.test(parts[1])) return `${parts[1]} 年流年报告`;
  if (parts[0] === "luck") return `${parts[2] && parts[2] !== "起运前" ? parts[2] + "大运" : "起运前"}报告`;
  return scope === "year" ? "流年报告" : "大运报告";
}

export function renderReportDetail(state, title, context, busy, { profile, saveStatus, createdAt } = {}) {
  const text = reportText(state);
  const scope = String(context).startsWith("year:") ? "year" : String(context).startsWith("luck:") ? "luck" : "natal";
  const name = profile?.input?.name || "当前命盘";
  const labels = { saved: "已保存到本机", history: "本机历史报告", unsaved: "本次内容尚未保存", sample: "示例会话 · 未归档", loading: "生成中", failed: "本次生成未完成" };
  let index = 0; const chapters = [];
  const body = renderAiText(text).replace(/<section class="(ai-output-section[^\"]*)">([\s\S]*?)<\/section>/g, (whole, classes, contents) => {
    const id = `productReaderSection${index++}`; let heading = contents.match(/<h4>([\s\S]*?)<\/h4>/)?.[1];
    if (index === 1 && heading && /报告|原局.*分析|出生原局/.test(heading)) { contents = contents.replace(/<h4>[\s\S]*?<\/h4>/, ""); heading = null; if (!contents.replace(/<[^>]*>|\s/g, "")) return ""; }
    if (heading) chapters.push(button("reader-section", heading, `data-target="${id}"`));
    return `<section id="${id}" class="${classes}">${contents}</section>`;
  });
  const warnings = [...new Set(state.warnings || [])];
  return `<div class="p-page-heading"><p class="p-kicker">${e(name)}的报告</p><h1>${e(humanReportContext(context, scope) || title)}</h1><p>${profile?.input?.birthDate ? `${e(profile.input.birthDate)} ${e(profile.input.birthTime)} · ` : ""}AI 生成解读</p></div>${(text || state.loading || state.error) ? `<div class="p-report-status"><span class="p-chip">${e(labels[saveStatus] || "按需生成")}</span>${createdAt ? `<span>${e(dateLabel(createdAt))}</span>` : ""}</div>` : ""}${state.error ? `<p class="p-error" role="alert">${e(state.error)}</p>` : ""}${warnings.length ? `<details class="p-notice" open><summary>本报告的复核提示</summary>${warnings.map(w => `<p>${e(w)}</p>`).join("")}</details>` : ""}${text && !state.structured ? '<p class="p-notice">这份内容未附完整结构校验结果，保留供查看与人工复核。</p>' : ""}${state.loading ? '<p class="p-loading">正在整理命盘与依据。可以留在这里阅读进度，完成后会提示保存状态。</p>' : ""}${text ? `<nav class="p-reader-nav" aria-label="报告章节">${chapters.slice(0, 18).join("")}</nav><section class="p-report-body">${body}</section><div class="p-reader-actions">${button("copy-report", "复制报告", 'class="p-secondary"')}${button("export-report", "导出文件", 'class="p-secondary"')}</div><details class="p-details"><summary>需要一份新报告？</summary><p class="p-muted">重新生成会再次调用你配置的 AI 服务，现有历史报告仍会保留。</p>${button("run-report", "生成新版报告", `class="p-secondary" ${busy ? "disabled" : ""}`)}</details>` : `<section class="p-card p-report-intro">${icon("book")}<h2>按需生成，慢慢阅读</h2><p class="p-muted">围绕所选命盘整理主线、依据和复核条件。调用费用由你自己的 AI 服务账户结算。</p>${button("run-report", "AI 生成报告", `class="p-primary p-full" ${busy ? "disabled" : ""}`)}</section>`}${button("chat", "选择档案，继续提问", 'class="p-link p-full"')}${notice()}`;
}

export function renderChat({ profile, messages = [], loading, error, pendingQuestion, more = false }) {
  return `<section class="p-chat-topbar"><span class="p-avatar">${e((profile.input.name || "命").slice(0, 1))}</span><div><b>${e(profile.input.name || "未命名档案")}</b><small>${e(profile.input.birthDate)} ${e(profile.input.birthTime)} · ${profile.input.gender === "female" ? "女" : "男"}</small></div>${button("choose-chat-profile", "切换", `class="p-link" ${loading ? "disabled" : ""}`)}</section>${more ? button("older-chat", "查看更早的对话", 'class="p-link p-full"') : ""}<div id="productChatMessages">${messages.length ? messages.map((m, index) => `<article class="p-exchange"><p class="p-question">${e(m.question)}</p><div class="p-card p-answer">${renderAiText(m.answer)}${m.unsaved ? '<p class="p-unsaved">本次回答尚未保存，请先复制。</p>' : ""}${button("copy-answer", "复制回答", `class="p-link" data-index="${index}"`)}</div></article>`).join("") : `<div class="p-chat-start"><span class="p-empty-icon">${icon("chat")}</span><h2>从你关心的问题开始</h2><p class="p-muted">这段对话只使用当前档案。已有回答分别保存在对应档案中。</p><div class="p-chat-suggestions">${["这个人哪年结婚的？", "这张命盘的事业主线是什么？", "这份解读有哪些需要复核的地方？"].map(q => button("suggest", e(q), `data-question="${e(q)}" class="p-secondary"`)).join("")}</div></div>`}</div>${loading ? `<div class="p-exchange"><p class="p-question">${e(pendingQuestion)}</p><div class="p-card p-answer" id="productStream"><p class="p-muted">正在核对并组织回答…</p></div></div>` : ""}${error ? `<p class="p-error" role="alert">${e(error)}</p>` : ""}<form id="productChatForm" class="p-composer"><label class="p-visually-hidden" for="productQuestion">输入问题</label><textarea id="productQuestion" name="question" maxlength="2000" rows="2" placeholder="围绕这份命盘提问…" ${loading ? "disabled" : ""}></textarea><div class="p-composer-bottom"><small>解读供参考与复核</small><button class="p-primary" ${loading ? "disabled" : ""}>${loading ? "生成中" : "发送"}</button></div></form>`;
}

export function renderSettings({ settings, encrypted, consent, profileCount, busy = false, aiConfigError = "", pendingAiTask = null }) {
  const ai = settings.deepseek, compatible = settings.provider === "compatible", maskedKey = ai.maskedApiKey;
  return `<div class="p-page-heading"><p class="p-kicker">自己的资料，自己的 AI</p><h1>我的</h1><p>本机已保存 ${profileCount} 份档案</p></div>${pendingAiTask ? `<section class="p-card p-soft"><h3>${pendingAiTask.type === "chat" ? "继续刚才的问题" : "回到刚才的报告"}</h3><p class="p-muted">保存 AI 配置后返回原任务，核对后再主动发送或生成。</p>${button("resume-ai", "返回原任务", 'class="p-secondary"')}</section>` : ""}
  <section class="p-card"><div class="p-row"><h2>AI 服务设置</h2><span class="p-tag">${maskedKey ? "已配置" : "待配置"}</span></div><p class="p-muted">问答与原局、大运、流年报告共用下方配置，保存设置不会调用 AI。</p>${maskedKey ? `<p class="p-muted">已保存 Key：${e(maskedKey)}。同一服务和地址下，留空可保留原 Key。</p>` : ""}
  ${aiConfigError ? `<p class="p-error">${e(aiConfigError)}</p>` : ""}${busy ? '<p class="p-loading">当前内容正在生成，完成后可修改 AI 配置。</p>' : ""}<form id="productKeyForm"><fieldset class="p-ai-fields" ${busy ? "disabled" : ""}><label>服务类型<select name="provider"><option value="deepseek" ${!compatible ? "selected" : ""}>DeepSeek</option><option value="compatible" ${compatible ? "selected" : ""}>其他 OpenAI 兼容 API</option></select></label>
  <label>你的 API Key<input type="password" name="apiKey" autocomplete="off" spellcheck="false" maxlength="512" placeholder="${maskedKey ? "留空保留同一服务的原 Key" : "粘贴对应服务商的 Key"}" ${maskedKey ? "" : "required"} /></label>
  <details class="p-details" id="productEndpointOptions" ${compatible ? "open" : ""}><summary>接口与模型${compatible ? " · 需要填写" : " · 已使用默认值"}</summary><label>完整接口地址<input name="endpoint" type="url" inputmode="url" value="${e(ai.endpoint)}" placeholder="https://服务商地址/v1/chat/completions" spellcheck="false" autocomplete="off" required ${compatible ? "" : "readonly"} /></label><label>模型 ID<input name="model" value="${e(ai.model)}" placeholder="服务商提供的模型 ID" maxlength="160" spellcheck="false" autocomplete="off" required /></label><p class="p-muted">其他兼容服务需填写完整 Chat Completions 请求地址，Key 与地址由同一家服务商提供。</p></details>
  <details class="p-details"><summary>高级兼容选项</summary><label class="p-check"><input type="checkbox" name="jsonMode" ${ai.jsonMode !== false ? "checked" : ""} />报告发送 JSON 格式参数</label><p class="p-muted">服务不支持此参数时可关闭，报告仍需通过内容结构检查。</p><label class="p-check"><input type="checkbox" name="stream" ${ai.stream !== false ? "checked" : ""} />问答逐步显示回答</label><p class="p-muted">接口不支持流式输出时关闭，等待完整回答。</p></details>
  <button class="p-primary p-full">保存 AI 配置</button></fieldset></form>${button("clear-key", "清除本机 AI 配置", `class="p-link p-danger" ${busy ? "disabled" : ""}`)}<p class="p-muted">${encrypted ? "Key 和档案已使用本机系统加密存储保护。" : "当前是浏览器预览，未启用原生加密存储，请仅使用示例资料。"}</p></section>
  <details class="p-card p-settings-group"><summary>使用指南</summary><h3>第一次连接 DeepSeek</h3><ol class="p-help"><li><b>打开自己的开放平台账号</b><p>复制下方地址，在手机浏览器登录。</p>${button("copy-platform", "复制开放平台地址", 'class="p-secondary"')}</li><li><b>创建 Key，查看 API 余额</b><p>API 余额与聊天 App 额度分开，由本人操作并保管账号。</p></li><li><b>回到这里粘贴并保存</b><p>保存不会调用模型。打开报告或发送问题后，才会使用自己的 API 账户。</p></li></ol><h3>其他 AI 服务</h3><p class="p-muted">选择兼容 API 后填写地址、模型和 Key。原生 Claude、Gemini、Responses 等不同格式的接口还需要单独适配。切换地址后需重新填写对应 Key，发送前会说明接收服务商。</p></details>
  <section class="p-card"><div class="p-card-title"><h2>资料与备份</h2>${icon("shield")}</div><p class="p-muted">档案不自动上传开发者后台。卸载会删除本机资料，请按需导出备份。</p><div class="p-toolbar">${button("backup", "导出备份", 'class="p-secondary"')}${button("restore", "恢复备份", 'class="p-secondary"')}</div>${button("privacy", "资料如何保存和使用", 'class="p-link"')}</section>
  <details class="p-card p-settings-group"><summary>隐私与数据管理</summary><p class="p-muted">当前 AI 发送选择：${consent ? "已同意，可撤回" : "尚未同意，使用时询问"}</p>${button("revoke-consent", "撤回 AI 数据发送同意", 'class="p-link"')}<br>${button("clear-data", "删除全部本机档案与历史", 'class="p-link p-danger"')}</details><p class="p-context p-about">四柱排盘 · ${encrypted ? "本机加密存储" : "浏览器预览"}<br>云同步、账号与支付暂未开通。</p>${notice()}`;
}

export function renderPrivacy({ encrypted = false } = {}) {
  return `<div class="p-page-heading"><p class="p-kicker">数据使用说明 · 2026-11-20</p><h1>资料如何保存和使用</h1></div><section class="p-card p-body"><h2>用途说明</h2><p>${e(NOTICE)}</p><h2>保存在手机中的内容</h2><p>你选择保存的出生信息、排盘设置、生成成功的报告和完成的问答会写入本机档案。资料按档案分别保存。${encrypted ? "当前安装包使用本机系统加密存储保护资料。" : "浏览器预览未启用原生加密存储，建议只使用示例资料。"}卸载应用或清除应用数据可能导致无法找回。</p><h2>外部 AI</h2><p>首次使用外部 AI 前会告知接收服务商，并询问是否允许发送所选档案的相关命盘事实与问题。切换服务商或接口地址后会重新询问。Key 用于接口认证，费用从你自己的账户结算。本产品没有开发者代收 Key 的服务器。已有的本地应期复核不需要外部 AI 请求。</p><h2>导出和删除</h2><p>可按档案删除，或在设置中删除全部档案与历史。Key 单独清除。备份与报告导出文件由你选择位置保存，文件可能包含出生信息与私人对话，请自行保管。备份不包含 API Key。删除手机内数据不会删除你已保存到其他位置的文件。</p><h2>当前未开通的能力</h2><p>当前没有云同步、用户账号、开发者后台采集或支付赞赏。后续增加云服务时会另行说明用途和用户选择。</p><h2>帮助他人建档</h2><p>请确认有处理相关信息的适当依据。分享或导出前检查内容，不要公开他人的出生信息和私人对话。</p></section>`;
}

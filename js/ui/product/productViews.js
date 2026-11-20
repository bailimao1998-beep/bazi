import { renderAiText } from "../shared/aiTextRenderer.js";
import { icon } from "./productIcons.js";
import { e, t, button, empty, dateLabel, notice } from "./productViewHelpers.js";
import { humanReportContext } from "./productReportViews.js";
import { productText, productMessage } from "./productContent.js";

export { NOTICE, e, button, empty, dateLabel, notice } from "./productViewHelpers.js";
export { reportText, humanReportContext, renderReportList, renderReportDetail } from "./productReportViews.js";
export { renderSettings, renderPrivacy } from "./productSettingsViews.js";

export function renderHome({ profiles = [], lastOpenedId = null, lastReport = null } = {}) {
  const recent = [...profiles].sort((a, b) => a.id === lastOpenedId ? -1 : b.id === lastOpenedId ? 1 : String(b.updatedAt).localeCompare(String(a.updatedAt)));
  return `<div class="p-dashboard">${!profiles.length ? '<section class="p-home-start"><h2>从出生信息开始</h2><p>查看命盘与岁运，按需生成解读。</p></section>' : ''}<div class="p-home-actions">${button('new', '新建命盘', 'class="p-primary p-full"')}${button('example', '查看示例', 'class="p-link"')}</div>
  ${recent.length ? `<section class="p-home-section"><h2>最近命盘</h2><div class="p-list">${recent.slice(0, 3).map(p => `<article class="p-card"><button class="p-profile-open" data-action="open" data-id="${e(p.id)}"><span class="p-avatar">${e(p.title.slice(0, 1))}</span><span><b>${e(p.title)}</b><small>${e(p.input.birthDate)} ${e(p.input.birthTime)}</small></span>${icon('arrow')}</button></article>`).join('')}</div></section>` : ''}
  ${lastReport ? `<section class="p-home-section"><h2>继续阅读</h2><button class="p-profile-open p-resume-reading" data-action="history" data-profile="${e(lastReport.profileId)}" data-id="${e(lastReport.id)}"><span><b>${e(lastReport.title)} · ${e(humanReportContext(lastReport.context, lastReport.scope))}</b><small>${e(dateLabel(lastReport.createdAt))}</small></span>${icon('arrow')}</button></section>` : ''}
  <p class="p-home-purpose">本机保存 · 解读供娱乐与复核参考</p></div>`;
}

export function renderBirthPage({ editing = false } = {}) {
  return `<p class="p-page-context">${editing ? '修改后另存为新档案，原有报告仍保留。' : '填写实际出生资料，计算与保存在本机完成。'}</p><div id="productBirthForm"></div>`;
}

export function renderArchives(profiles) {
  return `${profiles.length ? '<label class="p-search"><span class="p-visually-hidden">搜索档案</span><input id="productArchiveSearch" type="search" maxlength="100" placeholder="搜索档案" autocomplete="off" /></label>' : ''}<p class="p-list-count">${profiles.length} 份档案</p><div id="productArchiveList">${renderArchiveList(profiles)}</div>`;
}

export function renderArchiveList(profiles, query = '') {
  const matches = [...profiles].filter(p => p.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  if (!matches.length) return `${empty(profiles.length ? '没有匹配的档案' : '尚无档案', profiles.length ? '换一个称呼搜索。' : '建立一份命盘，报告和问答会归在对应档案中。')}${!profiles.length ? button('new', '新建命盘', 'class="p-primary p-full"') : ''}`;
  return `<div class="p-list">${matches.map(p => `<article class="p-card p-profile p-profile-row"><button class="p-profile-open" data-action="open" data-id="${e(p.id)}"><span class="p-avatar">${e((p.title || '命').slice(0, 1))}</span><span><b>${e(p.title)}</b><small>${e(p.input.birthDate)} ${e(p.input.birthTime)} · ${p.input.gender === 'female' ? '女' : '男'}</small>${p.reportCount || p.messageCount ? `<small>${p.reportCount} 份报告 · ${p.messageCount} 轮问答</small>` : ''}</span></button><div class="p-profile-actions"><details class="p-profile-menu"><summary aria-label="${e(p.title)}的更多操作">${icon('more')}</summary><div>${button('chat-with-profile', '进入问答', `data-id="${e(p.id)}"`)}${button('edit', '编辑资料', `data-id="${e(p.id)}"`)}${button('delete', '删除档案', `class="p-danger" data-id="${e(p.id)}"`)}</div></details></div></article>`).join('')}</div>`;
}

export function renderChatPickerList(profiles, selectedId = null, query = '') {
  const needle = String(query).trim().toLocaleLowerCase();
  const matches = profiles.filter(p => String(p.title || '未命名档案').toLocaleLowerCase().includes(needle));
  if (!matches.length) return empty('没有匹配的档案', '换一个称呼搜索。');
  return `<div class="p-list">${matches.map(p => `<button type="button" class="p-card p-chat-picker" data-action="chat-with-profile" data-id="${e(p.id)}"><span class="p-profile-open"><span class="p-avatar">${e((p.title || '命').slice(0, 1))}</span><span><b>${e(p.title || '未命名档案')}</b><small>${e(p.input.birthDate)} ${e(p.input.birthTime)} · ${p.input.gender === 'female' ? '女' : '男'}</small>${p.messageCount ? `<small>${p.messageCount} 轮对话</small>` : ''}</span>${icon('arrow')}</span></button>`).join('')}</div>`;
}

export function renderChatPicker(profiles, selectedId = null) {
  const sorted = [...profiles].sort((a, b) => a.id === selectedId ? -1 : b.id === selectedId ? 1 : String(b.updatedAt).localeCompare(String(a.updatedAt)));
  return `<p class="p-page-context">选择一份档案，开始问答。</p>${profiles.length ? `<label class="p-search"><span class="p-visually-hidden">搜索问答档案</span><input id="productChatSearch" type="search" maxlength="80" placeholder="搜索档案" autocomplete="off" /></label><div id="productChatPickerList">${renderChatPickerList(sorted, selectedId)}</div>` : `${empty('先建立一份档案', '对话会使用所选命盘，分别保存在各自档案中。')}${button('new', '新建命盘', 'class="p-primary p-full"')}`}`;
}

export function renderChart(workspace, saved) {
  const r = workspace.natalImageReport;
  const pillars = workspace.baseBaziViewModel.pillars;
  const images = [...(r.coreImages?.core || []), ...(r.coreImages?.support || []), ...(r.coreImages?.tension || [])];
  const currentLuck = workspace.luckImageReport.luckItems.find(i => i.isCurrent);
  return `<div class="p-page-heading"><h2>${e(workspace.input.name || "当前命盘")}</h2>${!saved ? '<span class="p-context">示例 · 未保存</span>' : ""}<p>${e(workspace.input.birthDate)} ${e(workspace.input.birthTime)} · ${workspace.input.gender === "female" ? "女" : "男"} · ${e(workspace.input.birthplace)}</p><small>${e(workspace.baseBaziViewModel.birthInfo.lunarDate)}</small></div>
  <section class="p-card"><div class="p-pillars">${pillars.map(p => `<div><small>${e(p.name)}</small><span class="p-god">${e(p.stemTenGod)}</span><b>${e(p.stem)}</b><strong>${e(p.branch)}</strong><span class="p-god">${e(p.branchMainTenGod)}</span></div>`).join("")}</div><details class="p-details"><summary>藏干、纳音与神煞</summary>${pillars.map(p => `<div class="p-detail-row"><b>${e(p.name)} · ${e(p.pillar)}</b><p>藏干　${e(p.hiddenStems.map(h => `${h.stem}·${h.tenGod}`).join(" "))}</p><p>纳音　${e(p.nayin)} · ${e(p.twelveGrowth)}</p><p>神煞　${e(p.shensha.map(s => s.name).join("、") || "无")}</p></div>`).join("")}</details></section>
  <nav class="p-section-nav" aria-label="命盘阅读目录">${[["productChartOverview", "总览"], ["productChartEvidence", "证据"], ["productChartReview", "复核"], ["productChartTransit", "岁运"]].map(([id, label]) => button("reader-section", label, `data-target="${id}"`)).join("")}</nav>
  <h2 class="p-section-title" id="productChartOverview">一句话总览</h2><section class="p-card p-overview"><p>${e(r.structureSynopsis?.headline || r.masterSummary?.verdictLine || r.summary.mainImage)}</p><small>主断倾向，需结合证据与现实情况复核。</small></section>
  <h2 class="p-section-title" id="productChartEvidence">证据链</h2><section class="p-card">${images.length ? images.map(i => `<details class="p-details"><summary>${e(i.name)}</summary><p>${e(i.brief)}</p><dl><dt>断法依据</dt><dd>${e(t(i.evidence))}</dd><dt>成立条件</dt><dd>${e(t(i.conditions))}</dd><dt>反证条件</dt><dd>${e(t(i.counterEvidence))}</dd></dl><details class="p-details p-reference"><summary>查看规则来源</summary><p>规则标识：${e(i.sourceRuleId || i.id)}</p></details></details>`).join("") : '<p class="p-muted">当前证据较少，需结合复核卡片核对。</p>'}</section>
  <h2 class="p-section-title" id="productChartReview">专业复核卡片</h2><div class="p-review-list">${r.twelveDomains.map(d => `<details class="p-card p-review"><summary>${e(d.title)}</summary><dl><dt>主断倾向</dt><dd>${e(t(d.judgement || d.summary))}</dd><dt>断法依据</dt><dd>${e(t(d.evidence || d.structureBasis))}</dd><dt>现实应象</dt><dd>${e(t(d.manifestation))}</dd><dt>成立条件</dt><dd>${e(t(d.condition) || "对照实际经历和岁运触发核对")}</dd><dt>反证条件</dt><dd>${e(t(d.counterEvidence) || "缺少相应证据时暂缓判断")}</dd><dt>师傅复核点</dt><dd>${e(t(d.checkPoints) || "区分原局倾向与实际事件，结合已有记录核对")}</dd></dl></details>`).join("")}</div>
  <h2 class="p-section-title" id="productChartTransit">大运流年</h2><section class="p-card"><div class="p-row"><h3>当前大运</h3><span class="p-tag">${e(currentLuck ? `${currentLuck.ganZhi} · ${currentLuck.ageRange}` : "起运前")}</span></div><div class="p-scroll-row">${workspace.luckImageReport.luckItems.map(i => `<button class="p-transit ${i.isCurrent ? "selected" : ""}" data-action="luck" data-year="${i.selectionYear}" data-month="${i.selectionMonth}"><b>${e(i.ganZhi)}</b><span>${e(i.ageRange)}</span><small>${e(i.yearRange)}</small></button>`).join("")}</div><form id="productYearForm" class="p-year-form"><label>查看年份<input name="targetYear" type="number" min="1900" max="2299" value="${workspace.input.targetYear}" required /></label><button type="submit">切换年份</button></form><div class="p-scroll-row">${workspace.yearImageReports.map(r => `<button data-action="year" data-year="${r.yearItem.year}" class="p-year ${r.yearItem.year === workspace.input.targetYear ? "selected" : ""}">${r.yearItem.year}<small>${e(r.yearItem.ganZhi)}</small></button>`).join("")}</div><p class="p-body">${e(workspace.yearImageReport.summary.overview)}</p></section>
  <h2 class="p-section-title">AI 生成报告</h2><p class="p-muted">主动点击才生成，使用你自己的 API 余额。</p><div class="p-report-menu">${["natal", "luck", "year"].map((scope, i) => button("generate", `${["原局", "大运", workspace.input.targetYear + " 年"] [i]}报告 <span>→</span>`, `data-scope="${scope}" class="p-card"`)).join("")}</div><button class="p-primary p-full" data-action="chat">选择档案开始问答</button>${notice()}`;
}

export function renderChat({ profile, messages = [], loading, error, pendingQuestion, more = false }) {
  return `<section class="p-chat-topbar"><p class="p-context">${e(profile.input.birthDate)} ${e(profile.input.birthTime)} · ${profile.input.gender === "female" ? "女" : "男"}</p>${button("choose-chat-profile", "切换档案", `class="p-link" ${loading ? "disabled" : ""}`)}</section>${more ? button("older-chat", "查看更早的对话", 'class="p-link p-full"') : ""}<div id="productChatMessages">${messages.length ? messages.map((m, index) => `<article class="p-exchange"><p class="p-question">${e(m.question)}</p><div class="p-card p-answer">${renderAiText(productText(m.answer))}${m.unsaved ? '<p class="p-unsaved">本次回答尚未保存，请先复制。</p>' : ""}${button("copy-answer", "复制回答", `class="p-link" data-index="${index}"`)}</div></article>`).join("") : `<div class="p-chat-start"><h2>从一个问题开始</h2><div class="p-chat-suggestions">${["这个人哪年结婚的？", "这张命盘的事业主线是什么？", "这份解读有哪些需要复核的地方？"].map(q => button("suggest", e(q), `data-question="${e(q)}" class="p-secondary"`)).join("")}</div></div>`}</div>${loading ? `<div class="p-exchange"><p class="p-question">${e(pendingQuestion)}</p><div class="p-card p-answer" id="productStream"><p class="p-muted">正在核对并组织回答…</p></div></div>` : ""}${error ? `<p class="p-error" role="alert">${e(productMessage(error))}</p>` : ""}<form id="productChatForm" class="p-composer"><label class="p-visually-hidden" for="productQuestion">输入问题</label><textarea id="productQuestion" name="question" maxlength="2000" rows="2" placeholder="围绕这份命盘提问…" ${loading ? "disabled" : ""}></textarea><div class="p-composer-bottom"><small>解读供参考与复核</small><button class="p-primary" ${loading ? "disabled" : ""}>${loading ? "生成中" : "发送"}</button></div></form>`;
}

import { renderAiText } from "../shared/aiTextRenderer.js";
import { icon } from "./productIcons.js";
import { e, button, empty, dateLabel } from "./productViewHelpers.js";
import { humanReportContext } from "./productReportViews.js";
import { productText, productMessage } from "./productContent.js";
import { renderUiButton, renderUiField } from "./components/primitives.js";
import { renderUiMenu } from "./components/compositions.js";

export { NOTICE, e, button, empty, dateLabel, notice } from "./productViewHelpers.js";
export { reportText, humanReportContext, renderReportList, renderReportDetail } from "./productReportViews.js";
export { renderSettings, renderPrivacy } from "./productSettingsViews.js";

function profileIdentity(profile, { showGender = false, showConversation = false, showArrow = true } = {}) {
  return `<span class="p-avatar">${e((profile.title || '命').slice(0, 1))}</span><span><b>${e(profile.title || '未命名档案')}</b><small>${e(profile.input.birthDate)} ${e(profile.input.birthTime)}${showConversation ? ` · ${profile.input.gender === 'female' ? '女' : '男'}` : ''}</small>${showGender ? `<small>${profile.input.gender === 'female' ? '女' : '男'}${profile.input.birthplace ? ` · ${e(profile.input.birthplace)}` : ''}</small>` : ''}${showConversation ? `<small class="p-conversation-count">${profile.messageCount ? `${profile.messageCount} 轮对话 · 继续聊聊` : '开始这份命盘的第一次对话'}</small>` : ''}</span>${showArrow ? icon('arrow') : ''}`;
}

function profileButton(profile, options = {}) {
  const { className = '', action = 'open', ...identityOptions } = options;
  return renderUiButton({ action, contentHtml: profileIdentity(profile, identityOptions), variant: 'ghost', className: `p-profile-open ${className}`, attributes: { 'data-id': profile.id } });
}

function profileSearch({ id, label, placeholder, maxLength = 100 }) {
  return `<div class="p-search">${icon('search')}${renderUiField({ id, type: 'search', placeholder, attributes: { maxlength: maxLength, autocomplete: 'off', 'aria-label': label } })}</div>`;
}

function entryTile(action, image, title, description) {
  return renderUiButton({ action, className: 'p-entry-tile', contentHtml: `<span class="p-entry-icon">${icon(image)}</span><span><b>${e(title)}</b><small>${e(description)}</small></span>${icon('arrow')}` });
}

export function renderHome({ profiles = [], lastOpenedId = null, lastReport = null } = {}) {
  const recent = [...profiles].sort((a, b) => a.id === lastOpenedId ? -1 : b.id === lastOpenedId ? 1 : String(b.updatedAt).localeCompare(String(a.updatedAt)));
  const current = recent[0];
  const fourMark = '<span class="p-four-mark" aria-hidden="true"><i>年</i><i>月</i><i>日</i><i>时</i></span>';
  return `<div class="p-dashboard">
    <div class="p-home-intro"><div><p class="p-kicker">四柱 · 岁运 · 解读</p><h2>你的随身命盘簿</h2></div><span class="p-page-seal" aria-hidden="true">四<br>柱</span></div>
    <section class="p-workspace-card ${current ? '' : 'p-workspace-empty'}">
      <div class="p-workspace-heading"><span>${current ? '最近打开的命盘' : '从出生信息开始'}</span>${fourMark}</div>
      ${current ? `<h2>${e(current.title)}</h2><p class="p-workspace-birth">${e(current.input.birthDate)}<span>${e(current.input.birthTime)}</span><span>${current.input.gender === 'female' ? '女' : '男'}</span></p><p class="p-workspace-place">${e(current.input.birthplace || '本机独立档案')}</p><div class="p-workspace-actions">${button('open', `打开命盘 ${icon('arrow')}`, `data-id="${e(current.id)}" class="p-workspace-primary"`)}${button('chat-with-profile', '继续问答', `data-id="${e(current.id)}" class="p-workspace-secondary"`)}</div>` : `<h2>一份命盘，<br>从这里展开。</h2><p class="p-workspace-description">填写实际出生信息，查看四柱与岁运，<br>让每一次解读都有据可循。</p><div class="p-workspace-actions">${button('new', `新建命盘 ${icon('plus')}`, 'class="p-workspace-primary"')}${button('example', '先看示例', 'class="p-workspace-secondary"')}</div>`}
      <div class="p-workspace-foot">${icon('shield')}<span>本机排盘 · 资料独立保存</span></div>
    </section>
    ${current ? `<div class="p-home-actions">${entryTile('new', 'plus', '新建命盘', '记录一份出生资料')}${entryTile('example', 'chart', '查看示例', '熟悉排盘与解读')}</div>` : `<div class="p-getting-started"><span>01 <b>建立档案</b></span><i></i><span>02 <b>查看命盘</b></span><i></i><span>03 <b>按需解读</b></span></div>`}
    ${lastReport ? `<section class="p-home-section"><div class="p-section-heading"><h2>继续阅读</h2><a href="#reports">全部报告 ${icon('arrow')}</a></div>${renderUiButton({ action: 'history', variant: 'ghost', className: 'p-profile-open p-resume-reading', attributes: { 'data-profile': lastReport.profileId, 'data-id': lastReport.id }, contentHtml: `<span class="p-entry-icon">${icon('book')}</span><span><b>${e(lastReport.title)}</b><small>${e(humanReportContext(lastReport.context, lastReport.scope))} · ${e(dateLabel(lastReport.createdAt))}</small></span>${icon('arrow')}` })}</section>` : ''}
    ${recent.length ? `<section class="p-home-section"><div class="p-section-heading"><h2>最近命盘</h2><a href="#archives">查看档案 ${icon('arrow')}</a></div><div class="p-list p-recent-list">${recent.slice(0, 3).map(p => `<article class="p-card">${profileButton(p)}</article>`).join('')}</div></section>` : ''}
    <p class="p-home-purpose">把命盘留在身边，把判断交给复核。</p>
  </div>`;
}

export function renderBirthPage({ editing = false } = {}) {
  return `<div class="p-form-intro p-birth-intro"><p>${editing ? '修改后另存，原档案与历史继续保留。' : '记下出生资料，展开一份新的命盘。'}</p></div><div id="productBirthForm"></div>`;
}

export function renderArchives(profiles) {
  return `<p class="p-library-intro">出生资料、解读与对话，按命盘收好。</p>${profiles.length ? profileSearch({ id: 'productArchiveSearch', label: '搜索档案', placeholder: '搜索称呼，找到那份命盘' }) : ''}<div class="p-library-toolbar"><p class="p-list-count">${profiles.length} 份档案</p><span>最近更新</span></div><div id="productArchiveList">${renderArchiveList(profiles)}</div>`;
}

export function renderArchiveList(profiles, query = '') {
  const matches = [...profiles].filter(p => p.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  if (!matches.length) return `${empty(profiles.length ? '没有匹配的档案' : '尚无档案', profiles.length ? '换一个称呼搜索。' : '建立一份命盘，报告和问答会归在对应档案中。')}${!profiles.length ? button('new', '新建命盘', 'class="p-primary p-full"') : ''}`;
  return `<div class="p-list p-archive-list">${matches.map(p => `<article class="p-card p-profile p-profile-row">${profileButton(p, { showGender: true, showArrow: false })}<div class="p-profile-actions">${renderUiMenu({label:`${p.title}的更多操作`,iconHtml:icon('more'),className:'p-profile-menu',contentHtml:button('chat-with-profile','进入问答',`data-id="${e(p.id)}"`)+button('edit','编辑资料',`data-id="${e(p.id)}"`)+button('delete','删除档案',`class="p-danger" data-id="${e(p.id)}"`)})}</div><div class="p-profile-footer"><span>${p.reportCount} 份报告<span>·</span>${p.messageCount} 轮问答</span>${button('chat-with-profile', `聊聊这份命盘 ${icon('arrow')}`, `data-id="${e(p.id)}" class="p-link"`)}</div></article>`).join('')}</div>`;
}

export function renderChatPickerList(profiles, selectedId = null, query = '') {
  const needle = String(query).trim().toLocaleLowerCase();
  const matches = profiles.filter(p => String(p.title || '未命名档案').toLocaleLowerCase().includes(needle));
  if (!matches.length) return empty('没有匹配的档案', '换一个称呼搜索。');
  return `<div class="p-list p-chat-picker-list">${matches.map(p => renderUiButton({ action: 'chat-with-profile', className: 'p-card p-chat-picker', attributes: { 'data-id': p.id }, contentHtml: `<span class="p-profile-open">${profileIdentity(p, { showConversation: true })}</span>` })).join('')}</div>`;
}

export function renderChatPicker(profiles, selectedId = null) {
  const sorted = [...profiles].sort((a, b) => a.id === selectedId ? -1 : b.id === selectedId ? 1 : String(b.updatedAt).localeCompare(String(a.updatedAt)));
  return `<div class="p-conversation-intro"><span class="p-entry-icon">${icon('chat')}</span><h2>选一份命盘，<br>开始一场有据的对话。</h2><p>每份档案都有独立的问答记录。</p></div>${profiles.length ? `${profileSearch({ id: 'productChatSearch', label: '搜索问答档案', placeholder: '搜索档案', maxLength: 80 })}<div id="productChatPickerList">${renderChatPickerList(sorted, selectedId)}</div>` : `${empty('先建立一份档案', '对话会使用所选命盘，分别保存在各自档案中。')}${button('new', '新建命盘', 'class="p-primary p-full"')}`}`;
}

export { renderChart } from "./productChartView.js";

export function renderChat({ profile, messages = [], loading, error, pendingQuestion, more = false }) {
  return `<section class="p-chat-topbar"><p class="p-context">${e(profile.input.birthDate)} ${e(profile.input.birthTime)} · ${profile.input.gender === "female" ? "女" : "男"}</p>${button("choose-chat-profile", "切换档案", `class="p-link" ${loading ? "disabled" : ""}`)}</section>${more ? button("older-chat", "查看更早的对话", 'class="p-link p-full"') : ""}<div id="productChatMessages">${messages.length ? messages.map((m, index) => `<article class="p-exchange"><p class="p-question">${e(m.question)}</p><div class="p-card p-answer">${renderAiText(productText(m.answer))}${m.unsaved ? '<p class="p-unsaved">本次回答尚未保存，请先复制。</p>' : ""}${button("copy-answer", "复制回答", `class="p-link" data-index="${index}"`)}</div></article>`).join("") : `<div class="p-chat-start"><span class="p-chat-emblem">${icon("chat")}</span><p class="p-kicker">围绕当前命盘</p><h2>从一个问题开始</h2><p class="p-muted">聊聊事业、关系，或一起核对解读的依据。</p><div class="p-chat-suggestions">${["这个人哪年结婚的？", "这张命盘的事业主线是什么？", "这份解读有哪些需要复核的地方？"].map(q => button("suggest", `<span>${e(q)}</span>${icon("arrow")}`, `data-question="${e(q)}" class="p-secondary"`)).join("")}</div></div>`}</div>${loading ? `<div class="p-exchange"><p class="p-question">${e(pendingQuestion)}</p><div class="p-card p-answer" id="productStream"><p class="p-muted">正在核对并组织回答…</p></div></div>` : ""}${error ? `<p class="p-error" role="alert">${e(productMessage(error))}</p>` : ""}<form id="productChatForm" class="p-composer">${renderUiField({id:'productQuestion',name:'question',multiline:true,rows:2,placeholder:'围绕这份命盘提问…',disabled:loading,attributes:{maxlength:2000,'aria-label':'输入问题'}})}<div class="p-composer-bottom"><small>解读供参考与复核</small>${renderUiButton({type:"submit",variant:"primary",label:"发送",loading,loadingLabel:"生成中",className:"p-primary"})}</div></form>`;
}

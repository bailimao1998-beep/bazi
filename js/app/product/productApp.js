import { enableOpenAccess } from "../../services/activation/licenseState.js";
import { unlockRuleBundle } from "../../services/activation/ruleBundleUnlock.js";
import { createProductPlatform } from "../../services/product/platform.js";
import { createLocalArchive } from "../../services/product/localArchive.js";
import { parseProductYearReportContext } from "../../shared/productReportContext.js";
import { loadLocationCatalog } from "../../services/location/locationCatalogClient.js";
import { readAiSettings, saveAiSettings, clearAiSettings } from "../../services/ai/client/aiSettingsClient.js";
import { renderProductBirthForm } from "../../ui/product/productBirthForm.js";
import { renderAiText } from "../../ui/shared/aiTextRenderer.js";
import { resolveMarriageReviewScope } from "../../application/marriageTimingReview.js";
import { resolveLifetimeTimingRequest } from "../../application/lifetimeTimingReview.js";
import { createProductSession } from "./productSession.js";
import { createProfileChat } from "./profileChat.js";
import { createProductNavigation, isProductRoot } from "./productNavigation.js";
import { productText, productMessage, productReportContent } from "../../ui/product/productContent.js";
import { getChartTransitContext } from "../../ui/product/productChartView.js";
import { mountProductPillarReader } from "../../ui/product/productChartReader.js";
import { NOTICE, e, button, empty, renderHome, renderBirthPage, renderArchives, renderArchiveList, renderChart, renderReportList, renderReportDetail, renderChat, renderChatPicker, renderChatPickerList, renderSettings, renderPrivacy, humanReportContext } from "../../ui/product/productViews.js";

import { openUiSelect } from '../../ui/product/components/selectors.js';
import { openUiDialog, closeTopUiOverlay } from '../../ui/product/components/overlay.js';
import { renderUiButton } from '../../ui/product/components/primitives.js';
import { renderUiToast, showUiToast } from '../../ui/product/components/feedback.js';
import { mountUiViewport } from '../../ui/product/components/viewport.js';
import { mountUiControls, mountUiFormValidation } from '../../ui/product/components/controls.js';
import { mountUiCompositions, closeTopUiMenu, renderUiAppHeader, renderUiNavigation } from '../../ui/product/components/compositions.js';

// The same components render the application shell and the component catalogue.
document.querySelector('.p-header').outerHTML = renderUiAppHeader();
document.querySelector('.p-tabs').outerHTML = renderUiNavigation();
document.querySelector('#productToast').outerHTML = renderUiToast();
const root = document.querySelector("#productScreen");
const consentKey = "product.aiConsent.v1";
const initialInput = { name: "", calendarType: "solar", birthDate: "", birthTime: "", gender: "", birthProvince: "", birthplace: "", trueSolarTime: true, preInterpretNatalAi: false };
const exampleInput = { name: "示例命盘", birthDate: "1971-10-03", birthTime: "00:40", gender: "male", birthProvince: "北京市", birthplace: "北京", trueSolarTime: false, preInterpretNatalAi: false };
let platform, storage, archive, locations, session, profileChat, activeId = null, editingId = null, scope = "natal", viewedReport = null;
let draft = { ...initialInput }, pendingQuestion = "", chatDraft = "", chatLimit = 20, modalCancel;
let phase = "idle", archiveError = "", aiConfigError = "", route = "home";
let lastOpenedId = null, lastReport = null, pendingAiTask = null, ready = false, requestedScrollY = null;
const navigation = createProductNavigation(), scrollPositions = new Map(), reportMeta = new Map();
const chartDisclosures = new Map();
const chartRelationViews = new Map();
let chartNavFrame = 0;
let unmountUi = () => {}, uiViewport;
let birthFormController = null, birthPickerClose = null, birthSubmitError = '';
const uiKey = "product.navigation.v1";

function rememberNavigation() {
  try { storage.setItem(uiKey, JSON.stringify({ lastOpenedId, lastReport })); } catch { /* 导航偏好保存失败不影响已保存的私人档案。 */ }
}
function captureReadingPosition() {
  scrollPositions.set(readingKey(), window.scrollY);
  const reading = viewedReport || (route === "report" && lastReport?.profileId === activeId
    ? archive.get(activeId)?.reports.find(r => r.id === lastReport.id && r.scope === scope && r.context === session?.context(scope))
    : null);
  if (route === "report" && reading && activeId) {
    lastReport = { profileId: activeId, id: reading.id, y: Math.max(0, Math.round(window.scrollY)) };
    rememberNavigation();
  }
}
function resumeReport() {
  if (!lastReport) return null;
  const profile = archive.list().find(p => p.id === lastReport.profileId);
  if (!profile) return null;
  const report = archive.get(profile.id).reports.find(r => r.id === lastReport.id);
  return report ? { ...report, profileId: profile.id, title: profile.title } : null;
}

const toast = message => showUiToast(message);

function confirmAction(title, message, accept = "确认") {
  if (modalCancel) return Promise.resolve(false);
  return new Promise(resolve => {
    let accepted = false;
    const dialog = openUiDialog({ title, description: message, showCloseButton: false,
      footerHtml: renderUiButton({label:'取消',attributes:{'data-no':''}}) + renderUiButton({label:accept,variant:'primary',attributes:{'data-yes':''}}),
      onClose() { modalCancel = null; resolve(accepted); }
    });
    modalCancel = () => dialog.close('cancel');
    dialog.element.querySelector('[data-no]').onclick = () => dialog.close('cancel');
    dialog.element.querySelector('[data-yes]').onclick = () => { accepted = true; dialog.close('confirm'); };
  });
}

function isBusy() { return phase !== "idle" || Boolean(session?.busy()) || Boolean(profileChat?.busy()); }
function requireIdle() { if (isBusy()) throw new Error("请等待当前排盘或生成完成后再进行这项操作。"); }
function readingKey() {
  if (route === "report") return `report:${activeId}:${viewedReport?.id || session?.context(scope)}`;
  if (route === "chart") return `chart:${activeId || "example"}`;
  if (route === "chat") return `chat:${profileChat?.getProfile()?.id}`;
  return route;
}
function renderDestination() {
  render();
  const targetRoute = route, y = requestedScrollY ?? scrollPositions.get(readingKey()) ?? 0;
  requestedScrollY = null;
  requestAnimationFrame(() => { if (route === targetRoute) window.scrollTo(0, y); });
}
function navigate(next, options = {}) {
  captureReadingPosition();
  next = navigation.enter(next, route, options);
  // 原生返回使用明确父页面；网址只反映当前页，避免浏览器残留路由套用另一份档案。
  history.replaceState(null, "", `#${next}`);
  renderDestination();
}
function currentRecord() { return activeId ? archive.get(activeId) : null; }
function messages() { return profileChat?.messages() || []; }
function serviceId() { const s = readAiSettings(); return `${s.provider}|${s.deepseek.endpoint}`; }
function serviceHost() { try { return new URL(readAiSettings().deepseek.endpoint).hostname; } catch { return "所配置的 AI 服务商"; } }
function consent() { try { const choice = JSON.parse(storage.getItem(consentKey) || "null"); return choice?.accepted === true && choice.serviceId === serviceId(); } catch { return false; } }

async function ensureAi(task) {
  if (!readAiSettings().deepseek.hasApiKey) { pendingAiTask = task; toast("连接自己的 AI 后，可以回到刚才的报告或问题。"); navigate("settings"); return false; }
  if (!consent()) {
    const accepted = await confirmAction("允许本次及后续 AI 数据发送？", `生成报告或普通 AI 问答时，所选档案的相关命盘事实与问题将发送给 ${serviceHost()}，Key 用于认证，费用从你自己的服务商 API 账户扣除。可在设置撤回；切换服务商后会重新询问。本地排盘和本地应期复核无需这项同意。`, "同意并继续");
    if (!accepted) return false;
    storage.setItem(consentKey, JSON.stringify({ accepted: true, version: 2, serviceId: serviceId(), at: new Date().toISOString() }));
  }
  return true;
}

function onChange(event = {}) {
  if (route === "report") render();
}

function onChatChange(event = {}) {
  if (event.streaming && route === "chat") {
    const node = document.querySelector("#productStream");
    if (node) node.innerHTML = renderAiText(productText(profileChat.getSession()?.store.chatState.streamingAnswer || "正在组织回答…", { streaming: true }));
    return;
  }
  if (route === "chat") render();
}

async function selectChatProfile(id, { remember = true } = {}) {
  requireIdle();
  const previousId = profileChat.getProfile()?.id;
  if (chatDraft.trim() && previousId !== id && !await confirmAction("切换问答档案？", "切换后会清空尚未发送的问题，已经完成的对话仍保留在各自档案中。", "切换档案")) return;
  phase = "chat-profile";
  root.innerHTML = '<p class="p-loading">正在读取所选档案…</p>';
  await new Promise(resolve => setTimeout(resolve, 25));
  try {
    profileChat.select(id);
    if (previousId !== id) chatDraft = "";
    pendingQuestion = ""; chatLimit = 20;
    requestedScrollY = 0;
    navigate("chat", { remember });
  } finally { phase = "idle"; render(); }
}

async function openInput(input, id = null, { show = true } = {}) {
  captureReadingPosition();
  requireIdle(); phase = "chart";
  root.innerHTML = '<p class="p-loading">正在本机排盘，请稍候…</p>';
  await new Promise(resolve => setTimeout(resolve, 25));
  try {
    const history = id ? archive.get(id) : null;
    const next = createProductSession({ input: { ...input, preInterpretNatalAi: false }, locations, history, onChange });
    session = next; activeId = id; viewedReport = null; editingId = null;
    if (id) { lastOpenedId = id; rememberNavigation(); }
    if (show) { requestedScrollY = 0; navigate("chart"); }
  } finally { phase = "idle"; if (show) render(); }
}

function bindBirthForm() {
  const node = document.querySelector("#productBirthForm");
  birthFormController = renderProductBirthForm(node, { initialValue: { ...draft, preInterpretNatalAi: false }, locationCatalog: locations, editing: Boolean(editingId), error: birthSubmitError,
    onOverlayChange(close) { birthPickerClose = close; },
    onChange(payload) { draft = { ...payload, preInterpretNatalAi: false }; birthSubmitError = ''; }, async onSubmit(payload) {
    draft = { ...payload, preInterpretNatalAi: false };
    birthSubmitError = '';
    try { await saveBirth(draft); }
    catch (error) { birthSubmitError = productMessage(error); throw error; }
  } });
}

async function saveBirth(input) {
  requireIdle();
  // 先计算成功再保存。修改出生信息另存一份，避免旧报告变成新命盘的报告。
  phase = "chart";
  await new Promise(resolve => setTimeout(resolve, 25));
  try {
    const next = createProductSession({ input, locations, onChange });
    const saved = archive.upsertProfile({ input: next.store.currentInput });
    session = next; activeId = saved.id; editingId = null; viewedReport = null;
    lastOpenedId = saved.id; rememberNavigation();
    toast("已保存到本机档案"); requestedScrollY = 0; navigate("chart");
  } finally { phase = "idle"; if (route !== 'birth') render(); }
}

function rememberChartReading() {
  const chart = root.querySelector('.p-chart-content[data-reading-key]');
  if (chart) chartDisclosures.set(chart.dataset.readingKey, new Set([...chart.querySelectorAll('details[data-chart-disclosure][open]')].map(node => node.dataset.chartDisclosure)));
}

function restoreChartReading() {
  const chart = root.querySelector('.p-chart-content');
  if (!chart) return;
  chart.dataset.readingKey = activeId || 'example';
  const opened = chartDisclosures.get(chart.dataset.readingKey);
  if (opened) chart.querySelectorAll('details[data-chart-disclosure]').forEach(node => { node.open = opened.has(node.dataset.chartDisclosure); });
  updateChartSection();
}

function updateChartSection() {
  if (route !== 'chart') return;
  const nav = root.querySelector('.p-section-nav');
  if (!nav) return;
  const threshold = document.querySelector('.p-header').offsetHeight + nav.offsetHeight + 24;
  const buttons = [...nav.querySelectorAll('[data-target]')];
  let selected = null;
  for (const button of buttons) {
    const target = document.getElementById(button.dataset.target);
    if (target && target.getBoundingClientRect().top <= threshold) selected = button;
  }
  const scroll = document.scrollingElement;
  const lastButton = buttons.at(-1);
  if (selected && lastButton && scroll.scrollHeight - scroll.scrollTop - scroll.clientHeight <= 2) {
    selected = lastButton;
  }
  for (const button of buttons) {
    if (button === selected) button.setAttribute('aria-current', 'location');
    else button.removeAttribute('aria-current');
  }
}

function render() {
  if (!ready) return;
  rememberChartReading();
  unmountUi();
  birthFormController?.destroy(); birthFormController = null; birthPickerClose = null;
  route = location.hash.slice(1) || "home";
  if (route === "chat" && !profileChat.getProfile()) { location.replace("#chat-select"); return; }
  document.body.classList.toggle("p-in-chat", route === "chat");
  document.body.classList.toggle("p-detail-page", !isProductRoot(route));
  document.body.dataset.route = route;
  document.querySelectorAll("[data-tab]").forEach(a => {
    const active = a.dataset.tab === route || (["chart", "birth"].includes(route) && a.dataset.tab === "home") || (route === "report" && a.dataset.tab === "reports") || (route === "privacy" && a.dataset.tab === "settings") || (["chat", "chat-select"].includes(route) && a.dataset.tab === "chat");
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.querySelector("#productBack").hidden = isProductRoot(route);
  const titles = { home: "四柱排盘", archives: "档案", "chat-select": "问答", reports: "报告", settings: "我的", birth: editingId ? "编辑命盘" : "新建命盘", chart: "命盘", privacy: "隐私与说明", chat: profileChat.getProfile()?.input.name || "档案问答", report: humanReportContext(viewedReport?.context || session?.context(scope), scope) };
  document.querySelector("#productHeaderTitle").textContent = archiveError ? "资料暂时无法读取" : titles[route] || "四柱排盘";
  document.querySelector("#productCreate").hidden = route !== "archives" || Boolean(archiveError);
  document.querySelector("#productSettings").hidden = route !== "home" || Boolean(archiveError);
  if (archiveError) { root.innerHTML = `<section class="p-card"><p class="p-error">${e(archiveError)}</p><p>旧数据没有被自动清空。请先保留应用和资料，避免直接卸载。</p>${button("recover-clear", "明确删除损坏档案后重新开始", 'class="p-danger p-secondary"')}</section>`; return; }
  const profiles = archive.list();
  if (route === "home") root.innerHTML = renderHome({ profiles, lastOpenedId, lastReport: resumeReport() });
  else if (route === "birth") { root.innerHTML = renderBirthPage({ editing: Boolean(editingId) }); bindBirthForm(); }
  else if (route === "archives") root.innerHTML = renderArchives(profiles);
  else if (route === "chart") root.innerHTML = session ? renderChart(session.store.state, Boolean(activeId)) : empty("先选择一份命盘", "到档案中打开已有命盘，或新建一份。");
  else if (route === "reports") root.innerHTML = renderReportList(profiles, archive);
  else if (route === "report") {
    if (!session) { root.innerHTML = empty("先选择命盘", "从档案中打开命盘，再按需生成报告。"); return; }
    const state = viewedReport || session.store[`${scope}AiState`];
    const context = viewedReport?.context || session.context(scope), profile = currentRecord();
    const saved = profile?.reports.findLast(r => r.scope === scope && r.context === context);
    const meta = reportMeta.get(`${activeId}:${context}`) || {};
    root.innerHTML = renderReportDetail(state, { natal: "原局报告", luck: "大运报告", year: "流年报告" }[scope], context, isBusy(), {
      scope, aiReady: readAiSettings().deepseek.hasApiKey, profile: profile || { input: session.store.currentInput },
      saveStatus: viewedReport ? "history" : state.loading ? "loading" : state.error || state.incomplete ? "failed" : meta.saveStatus || (saved ? "saved" : activeId ? "unsaved" : "sample"),
      createdAt: viewedReport?.createdAt || meta.createdAt || saved?.createdAt,
    });
  } else if (route === "chat-select" || (route === "chat" && !profileChat.getProfile())) {
    root.innerHTML = renderChatPicker(profiles, profileChat.getProfile()?.id);
  } else if (route === "chat") {
    const selected = profileChat.getProfile();
    const state = profileChat.getSession().store.chatState;
    const all = messages();
    root.innerHTML = renderChat({ profile: selected, messages: all.slice(-chatLimit), loading: state.loading || phase === "chat-start", error: state.error, pendingQuestion, more: all.length > chatLimit });
    const input = root.querySelector("#productQuestion"); if (input) input.value = chatDraft;
  } else if (route === "settings") root.innerHTML = renderSettings({ settings: readAiSettings(), encrypted: storage.encrypted, consent: consent(), profileCount: profiles.length, busy: isBusy(), aiConfigError, pendingAiTask });
  else if (route === "privacy") root.innerHTML = renderPrivacy({ encrypted: storage.encrypted });
  else { navigate("home", { remember: false }); return; }
  if (route === 'chart') restoreChartReading();
  bindForms();
  const cleanups = [mountUiControls(root), mountUiCompositions(root), mountUiFormValidation(root)];
  if (route === "chart" && session) {
    const key = activeId || "example";
    const view = chartRelationViews.get(key) || {};
    chartRelationViews.set(key, view);
    const readingSession = session;
    const workspace = readingSession.store.state;
    cleanups.push(mountProductPillarReader(root, workspace, getChartTransitContext(workspace), view, {
      onTransitSelect(year, month) {
        return run(() => {
          if (route === "chart" && session === readingSession) changeYear(year, month);
        });
      },
    }));
  }
  unmountUi = () => cleanups.forEach(cleanup => cleanup());
  uiViewport?.refresh();
}

function bindForms() {
  root.querySelectorAll('.p-reader-nav [data-target]').forEach(button => { button.title = button.textContent.trim(); button.setAttribute('aria-label', button.title); });
  root.querySelector("#productArchiveSearch")?.addEventListener("input", event => {
    root.querySelector("#productArchiveList").innerHTML = renderArchiveList(archive.list(), event.target.value);
  });
  root.querySelector("#productChatSearch")?.addEventListener("input", event => {
    root.querySelector("#productChatPickerList").innerHTML = renderChatPickerList(archive.list(), profileChat.getProfile()?.id, event.target.value);
  });
  root.querySelector('[name="provider"]')?.addEventListener("change", event => {
    const form = event.currentTarget.form, isDefault = event.currentTarget.value === "deepseek", saved = readAiSettings();
    form.elements.endpoint.value = isDefault ? "https://api.deepseek.com/chat/completions" : saved.provider === "compatible" ? saved.deepseek.endpoint : "";
    form.elements.model.value = isDefault ? "deepseek-flash" : saved.provider === "compatible" ? saved.deepseek.model : "";
    form.elements.endpoint.readOnly = isDefault;
    form.elements.apiKey.value = "";
    const options = form.querySelector("#productEndpointOptions"); if (options) options.open = !isDefault;
  });
  root.querySelector("#productKeyForm")?.addEventListener("invalid", event => { const details = event.target.closest("details"); if (details) details.open = true; }, true);
  root.querySelector("#productKeyForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    run(() => {
      requireIdle();
      const data = new FormData(form), previous = readAiSettings();
      const provider = String(data.get("provider")), endpoint = String(data.get("endpoint") || "").trim(), model = String(data.get("model") || "").trim();
      const key = String(data.get("apiKey") || "").trim();
      if (/\s/.test(key)) throw new Error("请粘贴完整的 Key，不要包含空格或换行。");
      const sameService = provider === previous.provider && endpoint === previous.deepseek.endpoint;
      if (!key && !(sameService && previous.deepseek.hasApiKey)) throw new Error("请填写这个服务商的 Key。切换服务商或地址时不会沿用旧 Key。");
      saveAiSettings({ provider, enabled: true, deepseek: { apiKey: key, endpoint, model, jsonMode: data.has("jsonMode"), stream: data.has("stream") } });
      aiConfigError = "";
      form.reset(); render(); toast(pendingAiTask ? "AI 配置已保存，可以返回刚才的任务。本次未调用 AI。" : "AI 配置已保存，本次未调用 AI。");
    });
  });
  root.querySelector("#productQuestion")?.addEventListener("input", event => { chatDraft = event.target.value; });
  root.querySelector("#productChatForm")?.addEventListener("submit", event => { event.preventDefault(); run(ask); });
}

function run(fn) { return Promise.resolve().then(fn).catch(error => { toast(productMessage(error) || "操作未完成，请重试。"); }); }

function changeYear(year, month) {
  if (!session) return;
  requireIdle();
  const before = Object.fromEntries(["state", "currentInput", "yearAiGenerationId", "natalAiState", "luckAiState", "yearAiState"].map(key => [key, session.store[key]]));
  try {
    session.selectYear(year, month, currentRecord()?.reports || []);
    if (activeId) archive.upsertProfile({ id: activeId, input: session.store.currentInput });
    viewedReport = null;
  } catch (error) {
    Object.assign(session.store, before);
    throw error;
  } finally { render(); }
}

async function generateReport() {
  if (!session) return;
  requireIdle();
  if (scope !== 'natal' && !getChartTransitContext(session.store.state).available) throw new Error('所选年月未匹配可用的大运背景，请先选择对应大运或年份再生成岁运报告。');
  if (!await ensureAi({ type: "report", profileId: activeId, scope, context: session.context(scope), input: { ...session.store.currentInput } })) return;
  const started = session, profileId = activeId, reportScope = scope, context = started.context(reportScope);
  const metaKey = `${profileId}:${context}`;
  viewedReport = null;
  const result = await started.generate(reportScope);
  if (result.error || result.incomplete || result.status === "incomplete") { reportMeta.set(metaKey, { saveStatus: "failed" }); render(); return; }
  if (productReportContent(result).blocked) {
    reportMeta.set(metaKey, { saveStatus: "failed" });
    result.error = "本次内容未能整理为可读报告，未保存到正常历史。请重新生成。";
    render(); return;
  }
  if (result.structured && !/^\s*### 本次AI报告生成不完整/.test(result.text || "")) {
    if (profileId) {
      try {
        const updated = archive.saveReport(profileId, { scope: reportScope, context, text: result.text || "", structured: result.structured, warnings: result.warnings || [] });
        const saved = updated.reports.at(-1);
        reportMeta.set(metaKey, { saveStatus: "saved", createdAt: saved.createdAt });
        lastReport = { profileId, id: saved.id, y: 0 }; rememberNavigation();
        toast("报告已保存，下次可从报告页继续阅读");
      } catch (error) { reportMeta.set(metaKey, { saveStatus: "unsaved" }); toast(`${productMessage(error)} 当前报告仍可复制或导出。`); }
    } else { reportMeta.set(metaKey, { saveStatus: "sample" }); toast("示例报告仅在本次会话中保留，可复制或导出。"); }
  } else {
    reportMeta.set(metaKey, { saveStatus: "failed" });
    result.error = "这份报告尚未完成结构检查，未存入正常历史。可保留已有内容，稍后重试。";
  }
  render();
}

async function ask() {
  if (!profileChat.getProfile()) { navigate("chat-select"); return; }
  requireIdle();
  const selectedId = profileChat.getProfile().id;
  const question = chatDraft.trim(); if (!question) return;
  const localReview = Boolean(resolveMarriageReviewScope(question) || resolveLifetimeTimingRequest(question).length);
  if (!localReview && !await ensureAi({ type: "chat", profileId: selectedId, question })) return;
  if (profileChat.getProfile()?.id !== selectedId) { toast("问答档案已变化，请核对档案后重新发送。"); return; }
  phase = "chat-start";
  pendingQuestion = question; chatDraft = "";
  render();
  try {
    await new Promise(resolve => setTimeout(resolve, 20));
    const result = await profileChat.ask(question);
    if (result.error) chatDraft = question;
    else if (result.saveError) toast(`${productMessage(result.saveError)} 当前回答仍可复制，请先备份。`);
  } catch (error) { chatDraft = question; throw error; }
  finally { phase = "idle"; pendingQuestion = ""; render(); }
}

async function exportFile(name, text, mime = "text/plain") {
  const result = await platform.exportText(name, text, mime);
  if (result.success) toast(platform.kind === "browser" ? "已交给浏览器下载，请妥善保管文件。" : "文件已保存，请妥善保管。");
}

async function backup() {
  requireIdle();
  if (!await confirmAction("导出私人资料备份", "文件包含出生信息、报告和问答，不包含 API Key。导出的 JSON 文件没有加密，请保存到你信任的位置。", "选择保存位置")) return;
  await exportFile(`四柱排盘-本机备份-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(archive.exportData()), "application/json");
}

async function importBackup(text) {
  requireIdle();
  if (new TextEncoder().encode(text).byteLength > 2 * 1024 * 1024) throw new Error("备份文件超过 2 MiB，无法导入。");
  let data;
  try { data = JSON.parse(text); } catch { throw new Error("这个文件不是有效的资料备份，请选择本产品导出的备份文件。"); }
  if (!Array.isArray(data?.profiles) || data.version !== 1) throw new Error("请选择本产品导出的资料备份。");
  if (!await confirmAction("恢复备份", `备份包含 ${data.profiles.length} 份档案。恢复会合并到本机，重名档案保留为独立记录，不覆盖现有档案。`, "恢复到本机")) return;
  const result = archive.importData(data); toast(`已恢复 ${result.importedCount} 份档案`); navigate("archives"); render();
}

async function restore() {
  requireIdle();
  const text = await platform.importText();
  if (text != null) await importBackup(text);
}

async function deleteProfile(id) {
  requireIdle();
  if (!await confirmAction("删除这份档案？", "出生资料及这份档案的报告、问答历史会从本机删除。已经导出的文件不受影响。", "删除档案")) return;
  const selectedChat = profileChat.getProfile()?.id;
  archive.deleteProfile(id);
  profileChat.forgetProfile(id);
  if (activeId === id) { session = null; activeId = null; viewedReport = null; }
  if (selectedChat === id) chatDraft = "";
  if (lastOpenedId === id) lastOpenedId = null;
  if (lastReport?.profileId === id) lastReport = null;
  if (pendingAiTask?.profileId === id) pendingAiTask = null;
  rememberNavigation(); render();
}

async function openHistoryReport(profileId, reportId) {
  requireIdle();
  const profile = archive.get(profileId), report = profile?.reports.find(r => r.id === reportId);
  if (!report) return;
  captureReadingPosition();
  const restoreY = lastReport?.profileId === profile.id && lastReport?.id === report.id ? lastReport.y : 0;
  await openInput(profile.input, profile.id, { show: false });
  scope = report.scope;
  if (scope === "year") {
    const context = parseProductYearReportContext(report.context);
    if (context) session.selectYear(context.year, context.month, profile.reports);
  }
  if (scope === "luck") {
    const index = Number(report.context.split(":")[1]);
    const luck = session.store.state.luckImageReport.luckItems.find(item => item.index === index);
    if (luck) session.selectYear(luck.selectionYear, luck.selectionMonth, profile.reports);
  }
  viewedReport = report;
  lastReport = { profileId: profile.id, id: report.id, y: restoreY };
  rememberNavigation(); requestedScrollY = restoreY; navigate("report");
}

async function resumeAiTask() {
  requireIdle();
  const task = pendingAiTask;
  if (!task) return;
  pendingAiTask = null;
  if (task.type === "chat") {
    if (profileChat.getProfile()?.id !== task.profileId) await selectChatProfile(task.profileId, { remember: false });
    if (profileChat.getProfile()?.id !== task.profileId) { pendingAiTask = task; return; }
    chatDraft = task.question || chatDraft;
    navigate("chat", { remember: false });
  } else {
    if (activeId !== task.profileId || !session || session.context(task.scope) !== task.context) await openInput(task.input, task.profileId, { show: false });
    scope = task.scope;
    viewedReport = null;
    navigate("report", { remember: false });
  }
  toast("已返回原任务，确认内容后再发送或生成");
}

async function action(actionName, element) {
  if (actionName === "new") { requireIdle(); birthSubmitError = ""; editingId = null; draft = { ...initialInput }; requestedScrollY = 0; navigate("birth"); }
  else if (actionName === "example") await openInput({ ...exampleInput });
  else if (actionName === "open") { const p = archive.get(element.dataset.id); if (p) await openInput(p.input, p.id); }
  else if (actionName === "edit") { requireIdle(); birthSubmitError = ""; const p = archive.get(element.dataset.id); if (p) { editingId = p.id; draft = p.input; navigate("birth"); } }
  else if (actionName === "delete") await deleteProfile(element.dataset.id);
  else if (actionName === "generate") { requireIdle(); if (!session) return; if (!["natal", "luck", "year"].includes(element.dataset.scope)) return; scope = element.dataset.scope; viewedReport = null; requestedScrollY = 0; navigate("report"); }
  else if (actionName === "run-report") await generateReport();
  else if (actionName === "chat" || actionName === "choose-chat-profile") { if (profileChat.busy()) throw new Error("当前回答正在生成，请完成后再切换档案。"); navigate("chat-select"); }
  else if (actionName === "chat-with-profile") await selectChatProfile(element.dataset.id);
  else if (actionName === "chat-current" && activeId) await selectChatProfile(activeId);
  else if (actionName === "history") await openHistoryReport(element.dataset.profile, element.dataset.id);
  else if (actionName === "resume-ai") await resumeAiTask();
  else if (actionName === "reader-directory") {
    const options = [...root.querySelectorAll('.p-reader-nav [data-target]')].map(button => ({value:button.dataset.target,label:button.textContent.trim()}));
    openUiSelect({title:'报告目录',options,searchable:options.length>8,confirmOnSelect:true,onConfirm(id) { document.getElementById(id)?.scrollIntoView({block:'start',behavior:'auto'}); }});
  }
  else if (actionName === "reader-section") {
    const target = document.getElementById(element.dataset.target);
    if (target && root.contains(target)) target.scrollIntoView({ block: "start", behavior: "auto" });
  } else if (actionName === "copy-report" || actionName === "export-report") {
    const state = viewedReport || session?.store[`${scope}AiState`]; if (!state) return;
    const content = productReportContent(state);
    if (content.blocked || !content.text) throw new Error("这份报告暂未形成可读内容，请先重新生成。");
    const text = `AI 生成报告\n\n${content.text}\n\n${NOTICE}`;
    if (actionName === "copy-report") { await platform.copyText(text); toast("已复制报告"); }
    else await exportFile("四柱排盘-报告.txt", text);
  } else if (actionName === "suggest") { chatDraft = element.dataset.question; const input = root.querySelector("#productQuestion"); input.value = chatDraft; input.focus(); }
  else if (actionName === "older-chat") { chatLimit += 20; render(); }
  else if (actionName === "copy-answer") { const m = messages().slice(-chatLimit)[Number(element.dataset.index)]; if (m) { await platform.copyText(`${productText(m.answer)}\n\n${NOTICE}`); toast("已复制回答"); } }
  else if (actionName === "copy-platform") { await platform.copyText("https://platform.deepseek.com/api_keys"); toast("已复制地址，请在手机浏览器打开"); }
  else if (actionName === "copy-reference-link" && /^https:\/\//.test(element.dataset.url || "")) {
    const status = element.parentElement.querySelector("[data-chart-reference-copy-status]");
    status.textContent = "";
    try {
      await platform.copyText(element.dataset.url);
      status.textContent = "已复制原文链接";
    } catch {
      status.textContent = "复制未完成，请重试。";
    }
  }
  else if (actionName === "clear-key") { requireIdle(); if (await confirmAction("清除本机 AI 配置？", "清除此设备保存的 Key 和接口设置，档案和报告仍保留。", "清除 AI 配置")) { clearAiSettings(); aiConfigError = ""; render(); } }
  else if (actionName === "revoke-consent") { requireIdle(); storage.removeItem(consentKey); render(); toast("已撤回，后续外部 AI 调用会重新询问"); }
  else if (actionName === "privacy") navigate("privacy");
  else if (actionName === "backup") await backup();
  else if (actionName === "restore") await restore();
  else if (actionName === "clear-data" || actionName === "recover-clear") {
    requireIdle(); if (await confirmAction("删除全部本机档案？", "全部命盘、报告和问答将从此设备删除。此操作无法撤销，Key 需在设置中另行清除。", "删除全部档案")) { archive.clear(); profileChat = createProfileChat({ archive, locations, onChange: onChatChange }); archiveError = ""; session = null; activeId = null; viewedReport = null; chatDraft = ""; lastOpenedId = null; lastReport = null; pendingAiTask = null; rememberNavigation(); navigate("archives"); render(); }
  }
}

root.addEventListener("click", event => { const element = event.target.closest("[data-action]"); if (element) { element.closest(".p-profile-menu")?.removeAttribute("open"); run(() => action(element.dataset.action, element)); } });
window.addEventListener("hashchange", renderDestination);
window.addEventListener('scroll', () => {
  if (route !== 'chart' || chartNavFrame) return;
  chartNavFrame = requestAnimationFrame(() => { chartNavFrame = 0; updateChartSection(); });
}, { passive: true });
document.querySelector("#productSettings").onclick = () => { if (ready) navigate("settings"); };
document.querySelector("#productCreate").onclick = () => { if (ready) run(() => action("new")); };
document.querySelector(".p-tabs").addEventListener("click", event => {
  if (!ready) { event.preventDefault(); return; }
});
document.addEventListener("click", event => {
  const referenceLink = event.target.closest('.p-chart-reference-sheet [data-action="copy-reference-link"]');
  if (ready && referenceLink) run(() => action("copy-reference-link", referenceLink));
  const link = event.target.closest('a[href^="#"]');
  if (ready && link) { event.preventDefault(); navigate(link.hash.slice(1)); }
  root.querySelectorAll(".p-profile-menu[open]").forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
});
document.addEventListener("visibilitychange", () => { if (document.hidden && ready) captureReadingPosition(); });
function goBack() {
  if (closeTopUiOverlay('back')) return true;
  if (closeTopUiMenu(root)) return true;
  if (birthPickerClose) { birthPickerClose(); return true; }
  if (modalCancel) { modalCancel(); return true; }
  if (route === "home") return false;
  navigate(navigation.back(route) || "home", { remember: false }); return true;
}
document.querySelector("#productBack").onclick = goBack;

function bindViewport() {
  uiViewport = mountUiViewport(document);
  const viewport = window.visualViewport;
  let normalHeight = window.innerHeight;
  const sync = () => {
    const focused = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
    if (!focused) normalHeight = window.innerHeight;
    const offset = viewport ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
    document.documentElement.style.setProperty("--product-keyboard-offset", `${focused ? offset : 0}px`);
    document.body.classList.toggle("p-keyboard-open", focused && (offset > 100 || normalHeight - window.innerHeight > 100));
  };
  viewport?.addEventListener("resize", sync, { passive: true });
  viewport?.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync, { passive: true });
  document.addEventListener("focusin", sync);
  document.addEventListener("focusout", () => setTimeout(sync, 80));
  sync();
}

async function start() {
  platform = createProductPlatform();
  document.documentElement.classList.toggle("android-app", platform.kind === "android");
  enableOpenAccess(); await unlockRuleBundle();
  storage = await platform.getStorage(); globalThis.baziPrivateStorage = storage;
  platform.installBackHandler(goBack);
  bindViewport();
  // 只迁移旧版本在本机保存的 Key，成功写入系统加密存储后才删除旧值。
  try {
    let raw = storage.getItem("fortune-ai-settings");
    if (storage.encrypted && raw == null) {
      const old = globalThis.localStorage?.getItem("fortune-ai-settings");
      if (old) { storage.setItem("fortune-ai-settings", old); globalThis.localStorage.removeItem("fortune-ai-settings"); raw = old; }
    }
    if (raw != null) JSON.parse(raw);
  } catch {
    aiConfigError = "本机 AI 配置暂时无法读取，旧配置未被自动清空。本机档案仍可使用；请在此处明确清除 AI 配置后重新填写。";
  }
  archive = createLocalArchive({ storage });
  try { archive.list(); } catch (error) { archiveError = productMessage(error, { fallback: "本机资料暂时无法读取，请保留原有数据并重新打开应用。" }); }
  locations = await loadLocationCatalog();
  profileChat = createProfileChat({ archive, locations, onChange: onChatChange });
  try { const preferences = JSON.parse(storage.getItem(uiKey) || "null"); lastOpenedId = preferences?.lastOpenedId || null; lastReport = preferences?.lastReport || null; } catch { /* 偏好不可读时使用普通首页。 */ }
  ready = true;
  render();
  if (aiConfigError) toast("AI 配置无法读取，本机排盘与档案仍可使用。请到“我的”处理。");
}
start().catch(error => { root.innerHTML = `<section class="p-card"><h1>暂时无法打开</h1><p class="p-error">${e(productMessage(error))}</p><p>请保留原有资料，重新打开应用或检查系统 WebView 更新。</p></section>`; });

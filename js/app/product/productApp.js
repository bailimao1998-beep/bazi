import { enableOpenAccess } from "../../services/activation/licenseState.js";
import { unlockRuleBundle } from "../../services/activation/ruleBundleUnlock.js";
import { createPrivateStorage } from "../../services/product/privateStorage.js";
import { createLocalArchive } from "../../services/product/localArchive.js";
import { loadLocationCatalog } from "../../services/location/locationCatalogClient.js";
import { readAiSettings, saveAiSettings, clearAiSettings } from "../../services/ai/client/aiSettingsClient.js";
import { copyText } from "../../shared/clipboard.js";
import { renderBirthForm } from "../../ui/shared/birthForm.js";
import { renderAiText } from "../../ui/shared/aiTextRenderer.js";
import { resolveMarriageReviewScope } from "../../application/marriageTimingReview.js";
import { resolveLifetimeTimingRequest } from "../../application/lifetimeTimingReview.js";
import { createProductSession } from "./productSession.js";
import { NOTICE, e, button, empty, renderHome, renderArchives, renderChart, renderReportList, renderReportDetail, renderChat, renderSettings, renderPrivacy, reportText } from "../../ui/product/productViews.js";

const root = document.querySelector("#productScreen");
const consentKey = "product.aiConsent.v1";
const initialInput = { name: "", birthDate: "1998-09-11", birthTime: "00:30", gender: "male", birthProvince: "北京市", birthplace: "北京", trueSolarTime: true, preInterpretNatalAi: false };
let storage, archive, locations, session, activeId = null, editingId = null, scope = "natal", viewedReport = null;
let draft = { ...initialInput }, pendingQuestion = "", chatDraft = "", chatLimit = 20, toastTimer, modalCancel;
let phase = "idle", archiveError = "", route = "home";

function toast(message) {
  const node = document.querySelector("#productToast");
  node.textContent = String(message); node.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { node.hidden = true; }, 4500);
}

function confirmAction(title, message, accept = "确认") {
  if (modalCancel) return Promise.resolve(false);
  return new Promise(resolve => {
    const previous = document.activeElement;
    const overlay = document.createElement("div"); overlay.className = "p-modal-backdrop";
    overlay.innerHTML = `<section class="p-modal" role="dialog" aria-modal="true" aria-labelledby="productDialogTitle"><h2 id="productDialogTitle">${e(title)}</h2><p>${e(message)}</p><div class="p-toolbar"><button data-no class="p-secondary">取消</button><button data-yes class="p-primary">${e(accept)}</button></div></section>`;
    const finish = value => { overlay.remove(); modalCancel = null; previous?.focus?.({ preventScroll: true }); resolve(value); };
    modalCancel = () => finish(false);
    overlay.querySelector("[data-no]").onclick = () => finish(false);
    overlay.querySelector("[data-yes]").onclick = () => finish(true);
    overlay.addEventListener("keydown", event => {
      if (event.key === "Escape") finish(false);
      if (event.key === "Tab") { const controls = [...overlay.querySelectorAll("button")]; event.preventDefault(); controls[document.activeElement === controls[0] ? 1 : 0].focus(); }
    });
    document.body.append(overlay); overlay.querySelector("[data-no]").focus();
  });
}

function isBusy() { return phase !== "idle" || Boolean(session?.busy()); }
function requireIdle() { if (isBusy()) throw new Error("请等待当前排盘或生成完成后再切换档案。"); }
function navigate(next) {
  if (location.hash === `#${next}`) render();
  else location.hash = next;
}
function currentRecord() { return activeId ? archive.get(activeId) : null; }
function messages() { return currentRecord()?.messages || session?.store.chatState.messages || []; }
function consent() { try { return JSON.parse(storage.getItem(consentKey) || "null")?.accepted === true; } catch { return false; } }

async function ensureAi() {
  if (!readAiSettings().deepseek.hasApiKey) { toast("先填写自己的 DeepSeek Key，保存不会调用 AI。"); navigate("settings"); return false; }
  if (!consent()) {
    const accepted = await confirmAction("允许本次及后续 AI 数据发送？", "生成报告或普通 AI 问答时，相关命盘事实与问题将发送给 DeepSeek，Key 用于认证，费用从你自己的 API 账户扣除。可在设置撤回。本地排盘和本地应期复核无需这项同意。", "同意并继续");
    if (!accepted) return false;
    storage.setItem(consentKey, JSON.stringify({ accepted: true, version: 1, at: new Date().toISOString() }));
  }
  return true;
}

function onChange(event = {}) {
  if (event.streaming && route === "chat") {
    const node = document.querySelector("#productStream");
    if (node) node.innerHTML = renderAiText(session.store.chatState.streamingAnswer || "正在组织回答…");
    return;
  }
  if (route === "chat" || route === "report") render();
}

async function openInput(input, id = null) {
  requireIdle(); phase = "chart";
  root.innerHTML = '<p class="p-loading">正在本机排盘，请稍候…</p>';
  await new Promise(resolve => setTimeout(resolve, 25));
  try {
    const history = id ? archive.get(id) : null;
    const next = createProductSession({ input: { ...input, preInterpretNatalAi: false }, locations, history, onChange });
    session = next; activeId = id; viewedReport = null; chatLimit = 20; chatDraft = ""; editingId = null;
    navigate("chart");
  } finally { phase = "idle"; render(); }
}

function bindBirthForm() {
  const node = document.querySelector("#productBirthForm");
  renderBirthForm(node, { initialValue: { ...draft, preInterpretNatalAi: false }, locationCatalog: locations, autoSubmitOnChange: false, nameLabel: "称呼 · 可用昵称", onChange(payload) { draft = { ...payload, preInterpretNatalAi: false }; decorateBirthForm(node); }, onSubmit(payload) {
    draft = { ...payload, preInterpretNatalAi: false };
    saveBirth(draft).catch(error => { toast(error.message); render(); });
  } });
  decorateBirthForm(node);
}

function decorateBirthForm(node) {
  const label = node.querySelector("[name=name]")?.closest("label")?.querySelector("span");
  if (label) label.textContent = "称呼 · 可用昵称";
  const submit = node.querySelector('[type="submit"]');
  if (submit) submit.textContent = editingId ? "修改后另存为新档案" : "排盘并保存到本机";
  const hint = node.querySelector(".birth-form-hint-row");
  if (hint && !node.querySelector(".p-calculation-details")) {
    const details = document.createElement("details"); details.className = "p-details p-calculation-details";
    details.innerHTML = "<summary>查看历法与时间校正说明</summary>";
    hint.after(details); details.append(hint);
    const fine = node.querySelector(".fine-print"); if (fine) details.append(fine);
  }
}

async function saveBirth(input) {
  requireIdle();
  // 先计算成功再保存。修改出生信息另存一份，避免旧报告变成新命盘的报告。
  phase = "chart"; root.innerHTML = '<p class="p-loading">正在本机排盘并保存…</p>';
  await new Promise(resolve => setTimeout(resolve, 25));
  try {
    const next = createProductSession({ input, locations, onChange });
    const saved = archive.upsertProfile({ input: next.store.currentInput });
    session = next; activeId = saved.id; editingId = null; viewedReport = null; chatLimit = 20;
    toast("已保存到本机档案"); navigate("chart");
  } finally { phase = "idle"; render(); }
}

function render() {
  route = location.hash.slice(1) || "home";
  if (archiveError) { root.innerHTML = `<section class="p-card"><h1>本机资料暂时无法读取</h1><p class="p-error">${e(archiveError)}</p><p>旧数据没有被自动清空。请先保留应用和资料，避免直接卸载。</p>${button("recover-clear", "明确删除损坏档案后重新开始", 'class="p-danger p-secondary"')}</section>`; return; }
  document.body.classList.toggle("p-in-chat", route === "chat");
  document.querySelectorAll("[data-tab]").forEach(a => a.classList.toggle("active", a.dataset.tab === route || (route === "chart" && a.dataset.tab === "home") || (route === "report" && a.dataset.tab === "reports")));
  document.querySelector("#productBack").hidden = route === "home";
  const profiles = archive.list();
  if (route === "home") { root.innerHTML = renderHome(); bindBirthForm(); }
  else if (route === "archives") root.innerHTML = renderArchives(profiles);
  else if (route === "chart") root.innerHTML = session ? renderChart(session.store.state, Boolean(activeId)) : empty("先选择一份命盘", "到档案中打开已有命盘，或新建一份。");
  else if (route === "reports") root.innerHTML = renderReportList(profiles, archive);
  else if (route === "report") {
    if (!session) { root.innerHTML = empty("先选择命盘", "从档案中打开命盘，再按需生成报告。"); return; }
    const state = viewedReport || session.store[`${scope}AiState`];
    root.innerHTML = renderReportDetail(state, { natal: "原局报告", luck: "大运报告", year: "流年报告" }[scope], viewedReport?.context || session.context(scope), isBusy());
  } else if (route === "chat") {
    if (!session) { root.innerHTML = empty("先打开一份命盘", "问答会围绕这份命盘展开。"); return; }
    const all = messages();
    root.innerHTML = renderChat({ messages: all.slice(-chatLimit), loading: session.store.chatState.loading, error: session.store.chatState.error, pendingQuestion, more: all.length > chatLimit });
    const input = root.querySelector("#productQuestion"); if (input) input.value = chatDraft;
  } else if (route === "settings") root.innerHTML = renderSettings({ maskedKey: readAiSettings().deepseek.maskedApiKey, encrypted: storage.encrypted, consent: consent(), profileCount: profiles.length });
  else if (route === "privacy") root.innerHTML = renderPrivacy();
  else { navigate("home"); return; }
  bindForms();
}

function bindForms() {
  root.querySelector("#productYearForm")?.addEventListener("submit", event => { event.preventDefault(); const form = event.currentTarget; run(() => changeYear(Number(new FormData(form).get("targetYear")))); });
  root.querySelector("#productKeyForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    run(() => {
      const key = String(new FormData(form).get("apiKey") || "").trim();
      if (!key || /\s/.test(key)) throw new Error("请粘贴完整的 Key，不要包含空格或换行。");
      saveAiSettings({ provider: "deepseek", enabled: true, deepseek: { apiKey: key } });
      form.reset(); render(); toast("Key 已保存，本次未调用 AI。");
    });
  });
  root.querySelector("#productQuestion")?.addEventListener("input", event => { chatDraft = event.target.value; });
  root.querySelector("#productChatForm")?.addEventListener("submit", event => { event.preventDefault(); run(ask); });
}

function run(fn) { return Promise.resolve().then(fn).catch(error => { toast(error?.message || "操作未完成，请重试。"); }); }

function changeYear(year, month) {
  if (!session) return;
  session.selectYear(year, month, currentRecord()?.reports || []);
  if (activeId) archive.upsertProfile({ id: activeId, input: session.store.currentInput });
  viewedReport = null; render();
}

async function generateReport() {
  if (!session) return;
  requireIdle(); if (!await ensureAi()) return;
  const started = session, profileId = activeId, reportScope = scope, context = started.context(reportScope);
  viewedReport = null;
  const result = await started.generate(reportScope);
  if (result.error) { render(); return; }
  if ((result.structured || result.text) && !/^\s*### 本次AI报告生成不完整/.test(result.text || "")) {
    if (profileId) {
      try { archive.saveReport(profileId, { scope: reportScope, context, text: result.text || "", structured: result.structured || null, warnings: result.warnings || [] }); toast("报告已保存到本机历史"); }
      catch (error) { toast(`${error.message} 当前报告仍可复制或导出。`); }
    } else toast("示例报告仅在本次会话中保留，可复制或导出。");
  }
  render();
}

async function ask() {
  if (!session) return;
  requireIdle();
  const question = chatDraft.trim(); if (!question) return;
  const localReview = Boolean(resolveMarriageReviewScope(question) || resolveLifetimeTimingRequest(question).length);
  if (!localReview && !await ensureAi()) return;
  const started = session, profileId = activeId;
  pendingQuestion = question; chatDraft = "";
  await new Promise(resolve => setTimeout(resolve, 20));
  const result = await started.ask(question);
  if (result.error) chatDraft = question;
  else {
    const answer = result.messages.at(-1);
    if (profileId && answer?.question === question) {
      try { archive.appendMessage(profileId, answer); }
      catch (error) { toast(`${error.message} 请先复制本次回答。`); }
    }
  }
  pendingQuestion = ""; render();
}

async function exportFile(name, text, mime = "text/plain") {
  const bridge = globalThis.baziMachine;
  if (typeof bridge?.exportText === "function") {
    if (!bridge.exportText(name, text, mime)) throw new Error("系统保存窗口未能打开，请稍后重试。");
    return;
  }
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob), link = document.createElement("a"); link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast("已交给浏览器下载，请妥善保管文件。");
}

async function backup() {
  requireIdle();
  if (!await confirmAction("导出私人资料备份", "文件包含出生信息、报告和问答，不包含 API Key。导出的 JSON 文件没有加密，请保存到你信任的位置。", "选择保存位置")) return;
  await exportFile(`四柱排盘-本机备份-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(archive.exportData()), "application/json");
}

async function importBackup(text) {
  requireIdle();
  if (new TextEncoder().encode(text).byteLength > 2 * 1024 * 1024) throw new Error("备份文件超过 2 MiB，无法导入。");
  const data = JSON.parse(text);
  if (!Array.isArray(data?.profiles) || data.version !== 1) throw new Error("请选择本产品导出的资料备份。");
  if (!await confirmAction("恢复备份", `备份包含 ${data.profiles.length} 份档案。恢复会合并到本机，重名档案保留为独立记录，不覆盖现有档案。`, "恢复到本机")) return;
  const result = archive.importData(data); toast(`已恢复 ${result.importedCount} 份档案`); navigate("archives"); render();
}

async function restore() {
  requireIdle();
  if (typeof globalThis.baziMachine?.importText === "function") {
    if (!globalThis.baziMachine.importText()) throw new Error("系统文件选择窗口未能打开。"); return;
  }
  const input = document.createElement("input"); input.type = "file"; input.accept = ".json,application/json";
  input.onchange = () => run(async () => { const file = input.files[0]; if (file) await importBackup(await file.text()); }); input.click();
}

async function action(actionName, element) {
  if (actionName === "new") { requireIdle(); editingId = null; draft = { ...initialInput }; navigate("home"); }
  else if (actionName === "example") await openInput({ ...initialInput, name: "示例命盘", trueSolarTime: false });
  else if (actionName === "open") { const p = archive.get(element.dataset.id); if (p) await openInput(p.input, p.id); }
  else if (actionName === "edit") { requireIdle(); const p = archive.get(element.dataset.id); if (p) { editingId = p.id; draft = p.input; navigate("home"); } }
  else if (actionName === "delete") {
    requireIdle(); if (await confirmAction("删除这份档案？", "出生资料及这份档案的报告、问答历史会从本机删除。已经导出的文件不受影响。", "删除档案")) { archive.deleteProfile(element.dataset.id); if (activeId === element.dataset.id) { session = null; activeId = null; viewedReport = null; } render(); }
  } else if (actionName === "generate") { if (!session) return; scope = element.dataset.scope; viewedReport = null; navigate("report"); }
  else if (actionName === "run-report") await generateReport();
  else if (actionName === "chat") navigate("chat");
  else if (actionName === "year") changeYear(Number(element.dataset.year));
  else if (actionName === "luck") changeYear(Number(element.dataset.year), Number(element.dataset.month));
  else if (actionName === "history") {
    requireIdle(); const p = archive.get(element.dataset.profile), r = p?.reports.find(r => r.id === element.dataset.id); if (!r) return;
    await openInput(p.input, p.id); scope = r.scope;
    if (scope === "year") session.selectYear(Number(r.context.split(":")[1]), undefined, p.reports);
    if (scope === "luck") { const i = Number(r.context.split(":")[1]), luck = session.store.state.luckImageReport.luckItems.find(l => l.index === i); if (luck) session.selectYear(luck.selectionYear, luck.selectionMonth, p.reports); }
    viewedReport = r; navigate("report");
  } else if (actionName === "copy-report" || actionName === "export-report") {
    const state = viewedReport || session?.store[`${scope}AiState`]; if (!state) return;
    const text = `AI 生成报告\n\n${reportText(state)}\n\n${NOTICE}`;
    if (actionName === "copy-report") { await copyText(text); toast("已复制报告"); }
    else await exportFile("四柱排盘-报告.txt", text);
  } else if (actionName === "suggest") { chatDraft = element.dataset.question; const input = root.querySelector("#productQuestion"); input.value = chatDraft; input.focus(); }
  else if (actionName === "older-chat") { chatLimit += 20; render(); }
  else if (actionName === "copy-answer") { const m = messages().slice(-chatLimit)[Number(element.dataset.index)]; if (m) { await copyText(`${m.answer}\n\n${NOTICE}`); toast("已复制回答"); } }
  else if (actionName === "copy-platform") { await copyText("https://platform.deepseek.com/api_keys"); toast("已复制地址，请在手机浏览器打开"); }
  else if (actionName === "clear-key") { requireIdle(); if (await confirmAction("清除本机 Key？", "只清除此设备保存的 Key，档案和报告仍保留。", "清除 Key")) { clearAiSettings(); render(); } }
  else if (actionName === "revoke-consent") { requireIdle(); storage.removeItem(consentKey); render(); toast("已撤回，后续外部 AI 调用会重新询问"); }
  else if (actionName === "privacy") navigate("privacy");
  else if (actionName === "backup") await backup();
  else if (actionName === "restore") await restore();
  else if (actionName === "clear-data" || actionName === "recover-clear") {
    requireIdle(); if (await confirmAction("删除全部本机档案？", "全部命盘、报告和问答将从此设备删除。此操作无法撤销，Key 需在设置中另行清除。", "删除全部档案")) { archive.clear(); archiveError = ""; session = null; activeId = null; viewedReport = null; navigate("archives"); render(); }
  }
}

root.addEventListener("click", event => { const element = event.target.closest("[data-action]"); if (element) run(() => action(element.dataset.action, element)); });
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
document.querySelector("#productSettings").onclick = () => navigate("settings");
globalThis.baziProductBack = () => {
  if (modalCancel) { modalCancel(); return true; }
  if (route === "home") return false;
  navigate(["chat", "report"].includes(route) && session ? "chart" : "home"); return true;
};
document.querySelector("#productBack").onclick = () => globalThis.baziProductBack();
window.addEventListener("bazi-export-result", event => { const r = event.detail; if (r?.success) toast("文件已保存，请妥善保管"); else if (!r?.cancelled) toast(r?.error || "文件未能保存"); });
window.addEventListener("bazi-import-result", event => { const r = event.detail; if (r?.success) run(() => importBackup(r.text)); else if (!r?.cancelled) toast(r?.error || "文件未能读取"); });

async function start() {
  document.documentElement.classList.add("android-app");
  enableOpenAccess(); await unlockRuleBundle();
  storage = createPrivateStorage(); globalThis.baziPrivateStorage = storage;
  // 只迁移旧版本在本机保存的 Key，成功写入系统加密存储后才删除旧值。
  if (storage.encrypted && storage.getItem("fortune-ai-settings") == null) {
    const old = globalThis.localStorage?.getItem("fortune-ai-settings");
    if (old) { storage.setItem("fortune-ai-settings", old); globalThis.localStorage.removeItem("fortune-ai-settings"); }
  }
  archive = createLocalArchive({ storage });
  try { archive.list(); } catch (error) { archiveError = error.message; }
  locations = await loadLocationCatalog(); render();
}
start().catch(error => { root.innerHTML = `<section class="p-card"><h1>暂时无法打开</h1><p class="p-error">${e(error.message)}</p><p>请保留原有资料，重新打开应用或检查系统 WebView 更新。</p></section>`; });

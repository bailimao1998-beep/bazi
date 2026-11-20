import { renderAiText } from "../shared/aiTextRenderer.js";
import { icon } from "./productIcons.js";
import { e, button, empty, dateLabel, notice } from "./productViewHelpers.js";
import { productReportContent, productMessage } from "./productContent.js";

export const reportText = state => productReportContent(state).text;

export function renderReportList(profiles, archive) {
  const reports = profiles.flatMap(p => (archive.get(p.id)?.reports || []).map(r => ({ ...r, profile: p })));
  reports.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return `<p class="p-list-count">${reports.length} 份报告</p>${reports.length ? `<div class="p-list p-report-library">${reports.map(r => `<button class="p-card p-report-item" data-action="history" data-profile="${e(r.profile.id)}" data-id="${e(r.id)}"><span class="p-report-cover" aria-hidden="true"><small>${{ natal: "原局", luck: "大运", year: "流年" }[r.scope] || "报告"}</small>${icon("book")}</span><span><b>${e(r.profile.title || '未命名命盘')}</b><span class="p-context">${e(humanReportContext(r.context, r.scope))}</span><small>${dateLabel(r.createdAt)}${!r.structured ? ' · 旧版文本' : ''}</small></span>${icon('arrow')}</button>`).join('')}</div>` : `${empty('暂无报告', '从命盘中选择报告，生成后会保存在这里。')}<a class="p-secondary p-full p-block-link" href="#archives">选择一份档案</a>`}`;
}

export function humanReportContext(context = "", scope = "natal") {
  if (context === "natal" || scope === "natal") return "原局报告";
  const parts = String(context).split(":");
  if (parts[0] === "year" && /^\d{4}$/.test(parts[1])) return `${parts[1]} 年流年报告`;
  if (parts[0] === "luck") return `${parts[2] && parts[2] !== "起运前" ? parts[2] + "大运" : "起运前"}报告`;
  return scope === "year" ? "流年报告" : "大运报告";
}

export function renderReportDetail(state, title, context, busy, { profile, saveStatus, createdAt } = {}) {
  const content = productReportContent(state);
  const text = content.text;
  const name = profile?.input?.name || "当前命盘";
  const labels = { saved: "已保存到本机", history: "本机历史报告", unsaved: "本次内容尚未保存", sample: "示例会话 · 未归档", loading: "生成中", failed: "本次生成未完成" };
  let index = 0; const chapters = [];
  const body = renderAiText(text).replace(/<section class="(ai-output-section[^\"]*)">([\s\S]*?)<\/section>/g, (whole, classes, contents) => {
    const id = `productReaderSection${index++}`; let heading = contents.match(/<h4>([\s\S]*?)<\/h4>/)?.[1];
    if (index === 1 && heading && /报告|原局.*分析|出生原局/.test(heading)) { contents = contents.replace(/<h4>[\s\S]*?<\/h4>/, ""); heading = null; if (!contents.replace(/<[^>]*>|\s/g, "")) return ""; }
    if (heading) chapters.push(button("reader-section", heading, `data-target="${id}"`));
    return `<section id="${id}" class="${classes}">${contents}</section>`;
  });
  const warnings = [...new Set([...(state.warnings || []).map(w => productMessage(w, { fallback: "本次内容有未完成的复核项，请结合依据检查。" })), content.warning].filter(Boolean))];
  const references = content.references.length ? `<details class="p-details p-reference"><summary>查看依据引用</summary>${content.references.map(ref => `<p>${ref.kind === "rule" ? "规则" : "证据"}标识：${e(ref.id)}</p>`).join("")}</details>` : "";
  return `<div class="p-reader-identity"><p class="p-reader-kicker">${e(title || "命盘研读")} · AI 生成</p><p class="p-reader-owner">${e(name)}</p><p class="p-context">${profile?.input?.birthDate ? `${e(profile.input.birthDate)} ${e(profile.input.birthTime)}` : ""}</p></div>${(text || state.loading || state.error) ? `<div class="p-report-status"><span class="p-chip">${e(labels[saveStatus] || "按需生成")}</span>${createdAt ? `<span>${e(dateLabel(createdAt))}</span>` : ""}</div>` : ""}${state.error ? `<p class="p-error" role="alert">${e(productMessage(state.error))}</p>` : ""}${warnings.length ? `<details class="p-notice" open><summary>本报告的复核提示</summary>${warnings.map(w => `<p>${e(w)}</p>`).join("")}</details>` : ""}${text && !content.blocked && !state.structured ? '<p class="p-notice">这份内容未附完整结构校验结果，保留供查看与人工复核。</p>' : ""}${state.loading ? '<p class="p-loading">正在整理命盘与依据。可以留在这里阅读进度，完成后会提示保存状态。</p>' : ""}${text ? `<nav class="p-reader-nav" aria-label="报告章节">${chapters.slice(0, 18).join("")}</nav><section class="p-report-body">${body}</section>${references}<div class="p-reader-actions">${button("copy-report", "复制报告", `class="p-secondary" ${content.blocked ? "disabled" : ""}`)}${button("export-report", "导出文件", `class="p-secondary" ${content.blocked ? "disabled" : ""}`)}</div><details class="p-details"><summary>需要一份新报告？</summary><p class="p-muted">重新生成会再次调用你配置的 AI 服务，现有历史报告仍会保留。</p>${button("run-report", "生成新版报告", `class="p-secondary" ${busy ? "disabled" : ""}`)}</details>` : `<section class="p-card p-report-intro">${icon("book")}<h2>按需生成，慢慢阅读</h2><p class="p-muted">围绕所选命盘整理主线、依据和复核条件。调用费用由你自己的 AI 服务账户结算。</p>${button("run-report", "AI 生成报告", `class="p-primary p-full" ${busy ? "disabled" : ""}`)}</section>`}${button("chat", "选择档案，继续提问", 'class="p-link p-full"')}${notice()}`;
}


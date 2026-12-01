import { renderAiText } from "../shared/aiTextRenderer.js";
import { parseProductYearReportContext } from "../../shared/productReportContext.js";
import { icon } from "./productIcons.js";
import { e, empty, dateLabel, notice } from "./productViewHelpers.js";
import { productReportContent, productMessage } from "./productContent.js";
import { renderUiButton, renderUiBadge } from "./components/primitives.js";
import { renderUiCard, renderUiDisclosure, renderUiStatus } from "./components/compositions.js";

const action = (name, label, { className = "p-secondary", variant = "secondary", ...options } = {}) => renderUiButton({ action: name, label, variant, className, ...options });

const reportGuides = {
  natal: {
    heading: "把盘里的特点对照到生活",
    chapters: [
      ["能力与事业", "什么做法能发挥你的长处，什么环境容易让你费力。"],
      ["金钱与关系", "你处理资源和亲密关系的方式，各有哪些优势和代价。"],
      ["经历核对", "用具体的过往经历区分同一线索的不同表现。"],
    ],
  },
  luck: {
    heading: "看这十年如何展开",
    chapters: [
      ["前后段的侧重", "哪些主题先浮现，哪些更影响长期安排。"],
      ["事业与关系", "哪些方向值得推进，哪些需要控制投入。"],
      ["换运交接", "这步运到尾声时，有哪些安排值得收尾或准备。"],
    ],
  },
  year: {
    heading: "看这一年的变化从哪里起",
    chapters: [
      ["事件轮廓", "把所选流年放进大运背景，找出变化较集中的领域。"],
      ["机会与压力", "同一变化可能带来什么机会，又会增加哪些协调成本。"],
      ["生活里的表现", "分别看工作方向、关系互动和身心节奏。"],
    ],
  },
};

function renderReportIntro(scope, busy, aiReady) {
  const { heading, chapters } = reportGuides[scope] || reportGuides.natal;
  const label = aiReady ? "AI 生成报告" : "连接 AI 服务";
  const usage = aiReady ? "生成时使用你配置的 AI 服务额度。" : "连接自己的 AI 服务后，可以回到这份报告。";
  return renderUiCard({
    className: "p-card p-report-intro",
    contentHtml: `<h2>${e(heading)}</h2>
      <dl class="p-report-guide">${chapters.map(([label, description]) => `<div><dt>${e(label)}</dt><dd>${e(description)}</dd></div>`).join("")}</dl>
      ${action("run-report", label, { variant: "primary", className: "p-primary p-full", block: true, disabled: busy })}
      <p class="p-muted p-report-usage">${e(usage)}</p>`,
  });
}

export const reportText = state => productReportContent(state).text;

export function renderReportList(profiles, archive) {
  const reports = profiles.flatMap(p => (archive.get(p.id)?.reports || []).map(r => ({ ...r, profile: p })));
  reports.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return `<p class="p-list-count">${reports.length} 份报告</p>${reports.length ? `<div class="p-list p-report-library">${reports.map(r => renderUiButton({ action: "history", variant: "ghost", className: "p-card p-report-item", attributes: { "data-profile": r.profile.id, "data-id": r.id }, contentHtml: `<span class="p-report-cover" aria-hidden="true"><small>${{ natal: "原局", luck: "大运", year: "流年" }[r.scope] || "报告"}</small>${icon("book")}</span><span><b>${e(r.profile.title || '未命名命盘')}</b><span class="p-context">${e(humanReportContext(r.context, r.scope))}</span><small>${e(dateLabel(r.createdAt))}${!r.structured ? ' · 旧版文本' : ''}</small></span>${icon('arrow')}` })).join('')}</div>` : `${empty('暂无报告', '从命盘中选择报告，生成后会保存在这里。')}<a class="up-button up-button--secondary up-button--block p-secondary p-full p-block-link" href="#archives">选择一份档案</a>`}`;
}

export function humanReportContext(context = "", scope = "natal") {
  if (context === "natal" || scope === "natal") return "原局报告";
  const selection = parseProductYearReportContext(context);
  if (selection) {
    const label = `${selection.year} 年流年报告`;
    if (!selection.month) return label;
    // 流月 1–11 对应当年 2–12 月，流月 12 对应次年 1 月。
    const monthLabel = selection.month === 12 ? `${selection.year + 1} 年 1 月` : `${selection.month + 1} 月`;
    return `${label} · ${monthLabel}定位`;
  }
  const parts = String(context).split(":");
  if (parts[0] === "luck") return `${parts[2] && parts[2] !== "起运前" ? parts[2] + "大运" : "起运前"}报告`;
  return scope === "year" ? "流年报告" : "大运报告";
}

export function renderReportDetail(state, title, context, busy, { profile, saveStatus, createdAt, scope = "natal", aiReady = true } = {}) {
  const content = productReportContent(state);
  const text = content.text;
  const name = profile?.input?.name || "当前命盘";
  const labels = { saved: "已保存到本机", history: "本机历史报告", unsaved: "本次内容尚未保存", sample: "示例会话 · 未归档", loading: "生成中", failed: "本次生成未完成" };
  let index = 0; const chapters = [];
  const body = renderAiText(text).replace(/<section class="(ai-output-section[^\"]*)">([\s\S]*?)<\/section>/g, (whole, classes, contents) => {
    const id = `productReaderSection${index++}`; let heading = contents.match(/<h4>([\s\S]*?)<\/h4>/)?.[1];
    if (index === 1 && heading && /报告|原局.*分析|出生原局/.test(heading)) { contents = contents.replace(/<h4>[\s\S]*?<\/h4>/, ""); heading = null; if (!contents.replace(/<[^>]*>|\s/g, "")) return ""; }
    if (heading) chapters.push(action("reader-section", "", { contentHtml: heading, variant: "ghost", className: "p-link", attributes: { "data-target": id } }));
    return `<section id="${id}" class="${classes}">${contents}</section>`;
  });
  const warnings = [...new Set([...(state.warnings || []).map(w => productMessage(w, { fallback: "本次内容有未完成的复核项，请结合依据检查。" })), content.warning].filter(Boolean))];
  const references = content.references.length ? renderUiDisclosure({ title: "查看依据引用", className: "p-details p-reference", contentHtml: content.references.map(ref => `<p>${ref.kind === "rule" ? "规则" : "证据"}标识：${e(ref.id)}</p>`).join("") }) : "";
  const statusTone = { saved: "success", history: "neutral", unsaved: "warning", sample: "neutral", loading: "accent", failed: "danger" };
  const metadata = (text || state.loading || state.error) ? `<div class="p-report-status">${renderUiBadge({ label: labels[saveStatus] || "按需生成", tone: statusTone[saveStatus] || "neutral", className: "p-chip" })}${createdAt ? `<span>${e(dateLabel(createdAt))}</span>` : ""}</div>` : "";
  const warningHtml = warnings.length ? renderUiDisclosure({ title: "本报告的复核提示", open: true, className: "p-notice", contentHtml: warnings.map(w => `<p>${e(w)}</p>`).join("") }) : "";
  const reportActions = `<div class="p-reader-actions">${action("copy-report", "复制报告", { disabled: content.blocked })}${action("export-report", "导出文件", { disabled: content.blocked })}</div>`;
  const readerNav = chapters.length ? `<div class="p-reader-directory">${action("reader-directory", "查看报告目录", {variant:"ghost",className:"p-link"})}<span>章节可横向滑动</span></div><nav class="p-reader-nav" aria-label="报告章节">${chapters.join("")}</nav>` : "";
  const regenerate = renderUiDisclosure({ title: "需要一份新报告？", className: "p-details", contentHtml: `<p class="p-muted">重新生成会再次调用你配置的 AI 服务，现有历史报告仍会保留。</p>${action("run-report", "生成新版报告", { disabled: busy })}` });
  return `<div class="p-reader-identity"><p class="p-reader-kicker">${e(title || "命盘研读")} · AI 生成</p><p class="p-reader-owner">${e(name)}</p><p class="p-context">${profile?.input?.birthDate ? `${e(profile.input.birthDate)} ${e(profile.input.birthTime)}` : ""}</p></div>${metadata}
    ${state.error ? renderUiStatus({ tone: "error", message: productMessage(state.error), className: "p-error" }) : ""}${warningHtml}
    ${text && !content.blocked && !state.structured ? renderUiStatus({ tone: "info", message: "这份内容未附完整结构校验结果，保留供查看与人工复核。", className: "p-notice" }) : ""}
    ${state.loading ? renderUiStatus({ tone: "loading", message: "正在整理命盘与依据。可以留在这里阅读进度，完成后会提示保存状态。", className: "p-loading" }) : ""}
    ${text ? `${readerNav}<section class="p-report-body">${body}</section>${references}${reportActions}${regenerate}` : renderReportIntro(scope, busy, aiReady)}
    ${action("chat", "选择档案，继续提问", { variant: "ghost", className: "p-link p-full", block: true })}${notice()}`;
}


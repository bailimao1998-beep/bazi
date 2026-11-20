import { escapeHtml } from "../../shared/html.js";
import { icon } from "./productIcons.js";
import { productTerminology } from "./productContent.js";

export const NOTICE = "本软件为传统文化娱乐与学习工具。解读与 AI 内容仅供娱乐参考和人工复核，不承诺预测结果，不作为婚育、医疗、投资等重大决策依据。";
export const e = value => escapeHtml(String(value ?? "")).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
export const t = value => Array.isArray(value) ? value.map(t).filter(Boolean).join("；") : value && typeof value === "object" ? t(value.text || value.summary || value.description || value.label || "") : productTerminology(String(value || ""));
export const dateLabel = value => { const d = new Date(value); return Number.isNaN(d.getTime()) ? "" : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`; };
export const notice = () => `<p class="p-notice">解读供学习与复核参考。${button("privacy", "查看用途与资料说明", 'class="p-link"')}</p>`;
export const button = (action, label, extra = "") => `<button type="button" data-action="${action}" ${extra}>${label}</button>`;
export const empty = (title, description) => `<section class="p-empty"><span class="p-empty-icon">${icon("book")}</span><h2>${e(title)}</h2><p>${e(description)}</p></section>`;


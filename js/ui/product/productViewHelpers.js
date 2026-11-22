import { escapeHtml } from "../../shared/html.js";
import { icon } from "./productIcons.js";
import { productTerminology } from "./productContent.js";
import { renderUiButton, renderUiEmpty } from './components/primitives.js';

export const NOTICE = "本软件为传统文化娱乐与学习工具。解读与 AI 内容仅供娱乐参考和人工复核，不承诺预测结果，不作为婚育、医疗、投资等重大决策依据。";
export const e = value => escapeHtml(String(value ?? "")).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
export const t = value => Array.isArray(value) ? value.map(t).filter(Boolean).join("；") : value && typeof value === "object" ? t(value.text || value.summary || value.description || value.label || "") : productTerminology(String(value || ""));
export const dateLabel = value => { const d = new Date(value); return Number.isNaN(d.getTime()) ? "" : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`; };
export const notice = () => `<p class="p-notice">解读供学习与复核参考。${button("privacy", "查看用途与资料说明", 'class="p-link"')}</p>`;
// Existing product views pass internally generated markup. Decode once before the
// library's attribute whitelist escapes it, preserving identifiers and questions.
const decodeAttribute = value => value.replace(/&(amp|quot|#39|lt|gt);/g, (_, entity) => ({amp:'&',quot:'"','#39':"'",lt:'<',gt:'>'})[entity]);
export const button = (action, contentHtml, extra = "") => {
  const attributes = {};
  for (const match of extra.matchAll(/([a-z][a-z0-9-]*)(?:="([^"]*)")?/gi)) attributes[match[1]] = match[2] === undefined ? true : decodeAttribute(match[2]);
  const variant = /p-primary/.test(attributes.class) ? 'primary' : /p-link|p-icon/.test(attributes.class) ? 'ghost' : /p-danger/.test(attributes.class) ? 'danger' : 'secondary';
  return renderUiButton({action,contentHtml,variant,attributes,disabled:attributes.disabled === true});
};
export const empty = (title, description) => renderUiEmpty({title,description,iconHtml:icon('book'),className:'p-empty'});


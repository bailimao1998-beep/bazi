import { escapeHtml } from "../../../shared/html.js";

/** Text and attribute escaping. Raw markup is accepted only by explicitly named *Html slots. */
export const escapeUi = value => escapeHtml(value).replaceAll('"', "&quot;").replaceAll("'", "&#39;");

const booleanAttributes = new Set(["disabled", "required", "readonly", "checked", "hidden", "autofocus", "multiple", "selected", "open"]);
const allowedAttributes = new Set([
  "id", "class", "name", "title", "role", "tabindex", "type", "value", "for", "form",
  "placeholder", "autocomplete", "autocapitalize", "spellcheck", "inputmode", "enterkeyhint",
  "maxlength", "minlength", "min", "max", "step", "pattern", "rows", "cols", "wrap",
  ...booleanAttributes,
]);

/** Structured attributes only: event handlers, styles and URL-bearing attributes are never copied. */
export function uiAttributes(attributes = {}) {
  if (!attributes || typeof attributes !== "object" || Array.isArray(attributes)) return "";
  return Object.entries(attributes).flatMap(([key, value]) => {
    const name = key.toLowerCase();
    if (name !== key || (!allowedAttributes.has(name) && !/^data-[a-z][a-z0-9_-]*$/.test(name) && !/^aria-[a-z][a-z0-9-]*$/.test(name))) return [];
    if (value === undefined || value === null || !["string", "number", "boolean"].includes(typeof value)) return [];
    if (booleanAttributes.has(name)) return value ? [name] : [];
    return [`${name}="${escapeUi(value)}"`];
  }).join(" ");
}

const classes = (...values) => values.filter(Boolean).join(" ");
const enumValue = (value, allowed, fallback) => allowed.includes(value) ? value : fallback;
const attrClass = attributes => typeof attributes?.class === "string" ? attributes.class : "";
const fieldId = (id, name, kind = "field") => String(id || `up-${kind}-${String(name || "control").replace(/[^a-zA-Z0-9_-]/g, "-")}`);

/** action maps to the product's delegated data-action handler. attributes is a structured whitelist. */
export function renderUiButton({
  label = "", contentHtml, iconHtml = "", trailingHtml = "", action,
  variant = "secondary", size = "regular", type = "button", disabled = false,
  loading = false, loadingLabel = "处理中…", block = false, className = "", attributes = {},
} = {}) {
  const safeVariant = enumValue(variant, ["primary", "secondary", "ghost", "danger"], "secondary");
  const safeSize = enumValue(size, ["regular", "compact"], "regular");
  const attrs = {
    ...attributes,
    type: enumValue(type, ["button", "submit", "reset"], "button"),
    class: classes("up-button", `up-button--${safeVariant}`, `up-button--${safeSize}`, block && "up-button--block", loading && "is-loading", className, attrClass(attributes)),
    disabled: disabled || loading,
    ...(action === undefined ? {} : { "data-action": action }),
    ...(loading ? { "aria-busy": "true" } : {}),
  };
  const content = loading ? escapeUi(loadingLabel) : contentHtml ?? escapeUi(label);
  const leading = loading ? '<span class="up-spinner" aria-hidden="true"></span>' : iconHtml && `<span class="up-button__icon" aria-hidden="true">${iconHtml}</span>`;
  return `<button ${uiAttributes(attrs)}>${leading || ""}<span class="up-button__label">${content}</span>${trailingHtml ? `<span class="up-button__trailing" aria-hidden="true">${trailingHtml}</span>` : ""}</button>`;
}

export function renderUiIconButton({ label = "", iconHtml = "", className = "", attributes = {}, ...options } = {}) {
  if (!String(label).trim()) throw new TypeError("Icon buttons need an accessible label.");
  return renderUiButton({ ...options, label, contentHtml: `<span class="up-sr-only">${escapeUi(label)}</span>`, iconHtml,
    className: classes("up-icon-button", className), attributes: { ...attributes, "aria-label": String(label) } });
}

/** Text fields intentionally exclude date/time/select/number native widgets. Use inputmode for numeric entry. */
export function renderUiField({
  id, name = "", label = "", value = "", type = "text", placeholder = "", hint = "", error = "",
  required = false, disabled = false, readOnly = false, multiline = false, rows = 4,
  className = "", attributes = {}, controlHtml,
} = {}) {
  const inputId = fieldId(id, name);
  const describedBy = [attributes["aria-describedby"], hint && `${inputId}-hint`, error && `${inputId}-error`].filter(Boolean).join(" ");
  const attrs = {
    ...attributes, id: inputId, name,
    class: classes("up-input", multiline && "up-input--multiline", attrClass(attributes)),
    placeholder, required, disabled, readonly: readOnly,
    ...(describedBy ? { "aria-describedby": describedBy } : {}),
    ...(error ? { "aria-invalid": "true" } : {}),
  };
  let control = controlHtml;
  if (control === undefined) {
    control = multiline
      ? `<textarea ${uiAttributes({ ...attrs, rows: Math.max(2, Math.min(20, Number(rows) || 4)) })}>${escapeUi(value)}</textarea>`
      : `<input ${uiAttributes({ ...attrs, type: enumValue(type, ["text", "password", "search", "email", "url", "tel", "hidden"], "text"), value })}>`;
  }
  return `<div class="${escapeUi(classes("up-field", error && "is-error", disabled && "is-disabled", className))}">${label ? `<label class="up-field__label" for="${escapeUi(inputId)}">${escapeUi(label)}${required ? '<span class="up-field__required" aria-hidden="true"> · 必填</span>' : ""}</label>` : ""}<div class="up-field__control">${control}</div>${hint ? `<p class="up-field__hint" id="${escapeUi(inputId)}-hint">${escapeUi(hint)}</p>` : ""}${error ? `<p class="up-inline-error" id="${escapeUi(inputId)}-error" role="status">${escapeUi(error)}</p>` : ""}</div>`;
}

export function renderUiSwitch({ id, name = "", label = "", description = "", checked = false, disabled = false, value = "on", className = "", attributes = {} } = {}) {
  const inputId = fieldId(id, name, "switch");
  const attrs = { ...attributes, class: classes("up-switch__input", attrClass(attributes)), id: inputId, type: "checkbox", role: "switch", name, value, checked, disabled,
    ...(description ? { "aria-describedby": `${inputId}-description` } : {}) };
  return `<label class="${escapeUi(classes("up-switch", disabled && "is-disabled", className))}" for="${escapeUi(inputId)}"><span class="up-switch__copy"><span class="up-switch__label">${escapeUi(label)}</span>${description ? `<span class="up-switch__description" id="${escapeUi(inputId)}-description">${escapeUi(description)}</span>` : ""}</span><span class="up-switch__control"><input ${uiAttributes(attrs)}><span class="up-switch__track" aria-hidden="true"><span class="up-switch__thumb"></span></span></span></label>`;
}

export function renderUiSegmented({ id, name = "", value = "", label = "", options = [], disabled = false, className = "", attributes = {} } = {}) {
  const groupId = fieldId(id, name, "segments");
  const items = options.map((option, index) => {
    const optionValue = String(option.value ?? "");
    const attrs = { ...option.attributes, id: `${groupId}-${index}`, class: "up-segmented__input", type: "radio", name, value: optionValue, checked: optionValue === String(value), disabled: disabled || Boolean(option.disabled) };
    return `<label class="up-segmented__item"><input ${uiAttributes(attrs)}><span class="up-segmented__option">${escapeUi(option.label ?? optionValue)}</span></label>`;
  }).join("");
  return `<fieldset ${uiAttributes({ ...attributes, id: groupId, class: classes("up-segmented", className, attrClass(attributes)), disabled })}>${label ? `<legend class="up-sr-only">${escapeUi(label)}</legend>` : ""}<div class="up-segmented__options">${items}</div></fieldset>`;
}

export function renderUiBadge({ label = "", tone = "neutral", className = "", attributes = {} } = {}) {
  return `<span ${uiAttributes({ ...attributes, class: classes("up-badge", `up-badge--${enumValue(tone, ["neutral", "accent", "success", "warning", "danger"], "neutral")}`, className, attrClass(attributes)) })}>${escapeUi(label)}</span>`;
}

export function renderUiEmpty({ title = "", description = "", iconHtml = "", actionHtml = "", className = "", attributes = {} } = {}) {
  return `<section ${uiAttributes({ ...attributes, class: classes("up-empty", className, attrClass(attributes)) })}>${iconHtml ? `<span class="up-empty__icon" aria-hidden="true">${iconHtml}</span>` : ""}<h2 class="up-empty__title">${escapeUi(title)}</h2>${description ? `<p class="up-empty__description">${escapeUi(description)}</p>` : ""}${actionHtml ? `<div class="up-empty__action">${actionHtml}</div>` : ""}</section>`;
}

export function renderUiCardHeader({ title = "", description = "", kicker = "", iconHtml = "", actionHtml = "", level = 2, className = "", attributes = {} } = {}) {
  const heading = [2, 3, 4].includes(Number(level)) ? Number(level) : 2;
  return `<header ${uiAttributes({ ...attributes, class: classes("up-card-header", className, attrClass(attributes)) })}><div class="up-card-header__main">${iconHtml ? `<span class="up-card-header__icon" aria-hidden="true">${iconHtml}</span>` : ""}<div>${kicker ? `<p class="up-card-header__kicker">${escapeUi(kicker)}</p>` : ""}<h${heading} class="up-card-header__title">${escapeUi(title)}</h${heading}>${description ? `<p class="up-card-header__description">${escapeUi(description)}</p>` : ""}</div></div>${actionHtml ? `<div class="up-card-header__action">${actionHtml}</div>` : ""}</header>`;
}

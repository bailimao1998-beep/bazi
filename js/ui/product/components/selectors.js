import { escapeUi, renderUiButton } from "./primitives.js";
import { openUiSheet } from "./overlay.js";

/** Values use HTML form semantics; 0 and an explicitly provided empty option remain valid. */
export function normalizeUiOptions(options = []) {
  const seen = new Set();
  return (Array.isArray(options) ? options : []).flatMap(option => {
    if (!option || typeof option !== "object" || option.value === undefined || option.value === null) return [];
    const value = String(option.value);
    if (seen.has(value)) return [];
    seen.add(value);
    return [{ value, label: String(option.label ?? value), description: String(option.description ?? ""), disabled: Boolean(option.disabled), original: option }];
  });
}

export function filterUiOptions(options, query = "") {
  const needle = String(query).trim().toLocaleLowerCase();
  return options.filter(option => !needle || `${option.label} ${option.description}`.toLocaleLowerCase().includes(needle));
}

export function getUiSelectedOption(options, value) {
  if (value === undefined || value === null) return null;
  return options.find(option => option.value === String(value) && !option.disabled) ?? null;
}

export function parseUiTime(value) {
  const text = String(value ?? "");
  const match = text.length === 5 ? /^([01]\d|2[0-3]):([0-5]\d)$/.exec(text) : null;
  return match ? { hour: match[1], minute: match[2] } : null;
}

function validPart(value, max) {
  const text = String(value ?? "");
  return /^[0-9]{1,2}$/.exec(text)?.[0] === text && Number(text) <= max;
}

/** Blank, negative, decimal and out-of-range input is rejected rather than corrected silently. */
export function formatUiTime(hour, minute) {
  if (!validPart(hour, 23) || !validPart(minute, 59)) return null;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function optionHtml(option, selected, index) {
  return `<button type="button" class="up-select-option" role="option" data-ui-option="${index}" aria-selected="${option === selected}" tabindex="${option === selected ? "0" : "-1"}"${option.disabled ? ' disabled aria-disabled="true"' : ""}><span class="up-select-option-copy"><span class="up-select-option-label">${escapeUi(option.label)}</span>${option.description ? `<span class="up-select-option-description">${escapeUi(option.description)}</span>` : ""}</span><span class="up-select-option-check" aria-hidden="true">${option === selected ? "✓" : ""}</span></button>`;
}

function revealSelection(container, selector) {
  const selected = container.querySelector(selector);
  if (!selected || !container.clientHeight) return;
  const offset = selected.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;
  if (offset < container.scrollTop || offset + selected.offsetHeight > container.scrollTop + container.clientHeight) {
    container.scrollTop = Math.max(0, offset - (container.clientHeight - selected.offsetHeight) / 2);
  }
}

/** Self-rendered list, with an explicit commit. A local search never changes selection. */
export function openUiSelect({
  title = "请选择", description = "", options = [], value,
  searchable = false, searchPlaceholder = "搜索选项", emptyLabel = "没有匹配的选项",
  confirmLabel = "确认选择", confirmOnSelect = false, layout = "list", onConfirm, onClose,
} = {}) {
  const items = normalizeUiOptions(options);
  let selected = getUiSelectedOption(items, value);
  let committed = false;
  let query = "";
  let controller;
  const commit = () => {
    if (committed || !selected || controller.closed) return;
    committed = true;
    const choice = selected;
    controller.close("confirm");
    onConfirm?.(choice.value, choice.original);
  };
  controller = openUiSheet({
    title, description, onClose,
    contentHtml: `${searchable ? `<label class="up-select-search"><span class="up-sr-only">${escapeUi(searchPlaceholder)}</span><input class="up-input" type="text" data-ui-select-search placeholder="${escapeUi(searchPlaceholder)}" autocomplete="off" spellcheck="false"></label>` : ""}<p class="up-select-status" data-ui-select-status role="status" aria-live="polite"></p><div class="up-select-list${layout === "grid" ? " up-select-list--grid" : ""}" data-ui-select-list role="listbox" aria-label="${escapeUi(title)}"></div>`,
    footerHtml: confirmOnSelect ? "" : renderUiButton({ label: confirmLabel, variant: "primary", block: true, disabled: !selected, attributes: { "data-ui-select-confirm": "" } }),
    onMount(mounted) {
      const list = mounted.body.querySelector("[data-ui-select-list]");
      const status = mounted.body.querySelector("[data-ui-select-status]");
      const confirm = mounted.actions.querySelector("[data-ui-select-confirm]");
      const search = mounted.body.querySelector("[data-ui-select-search]");
      const render = () => {
        const filtered = filterUiOptions(items, query);
        list.innerHTML = filtered.map(option => optionHtml(option, selected, items.indexOf(option))).join("");
        const enabled = list.querySelector("button:not(:disabled)");
        if (!list.querySelector('[tabindex="0"]') && enabled) enabled.tabIndex = 0;
        status.textContent = filtered.length ? `${filtered.length} 个选项` : emptyLabel;
        if (confirm) confirm.disabled = !selected;
        revealSelection(list, '[aria-selected="true"]');
      };
      const onClick = event => {
        const button = event.target.closest("[data-ui-option]");
        if (!button || button.disabled) return;
        const next = items[Number(button.dataset.uiOption)];
        if (!next || next.disabled) return;
        selected = next;
        if (confirmOnSelect) commit();
        else {
          render();
          list.querySelector(`[data-ui-option="${items.indexOf(next)}"]`)?.focus({ preventScroll: true });
        }
      };
      const onSearch = () => { query = search.value; render(); };
      const onListKey = event => {
        if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
        const buttons = Array.from(list.querySelectorAll("button:not(:disabled)"));
        if (!buttons.length) return;
        event.preventDefault();
        const index = buttons.indexOf(document.activeElement);
        const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : event.key === "ArrowUp" ? Math.max(0, index - 1) : Math.min(buttons.length - 1, index + 1);
        buttons.forEach((button, i) => { button.tabIndex = i === nextIndex ? 0 : -1; });
        buttons[nextIndex].focus();
      };
      render();
      list.addEventListener("click", onClick);
      list.addEventListener("keydown", onListKey);
      search?.addEventListener("input", onSearch);
      confirm?.addEventListener("click", commit);
      return () => {
        list.removeEventListener("click", onClick);
        list.removeEventListener("keydown", onListKey);
        search?.removeEventListener("input", onSearch);
        confirm?.removeEventListener("click", commit);
      };
    },
  });
  return controller;
}

function timeGrid(part, length, selected) {
  return Array.from({ length }, (_, index) => {
    const value = String(index).padStart(2, "0");
    return `<button type="button" class="up-time-choice" data-ui-time-part="${part}" data-ui-time-value="${value}" aria-pressed="${selected === value}">${value}</button>`;
  }).join("");
}

/** No new time is inferred. The caller receives one HH:MM only after a valid confirmation. */
export function openUiTimePicker({ value = "", title = "出生时间", description = "按出生记录选择钟表时间", confirmLabel = "确认时间", onConfirm, onClose } = {}) {
  const parsed = parseUiTime(value);
  let hour = parsed?.hour ?? "";
  let minute = parsed?.minute ?? "";
  let committed = false;
  let controller;
  const commit = () => {
    const nextValue = formatUiTime(hour, minute);
    if (!nextValue || committed || controller.closed) return;
    committed = true;
    controller.close("confirm");
    onConfirm?.(nextValue);
  };
  controller = openUiSheet({
    title, description, onClose,
    contentHtml: `<p class="up-time-preview" data-ui-time-preview aria-live="polite">${parsed ? escapeUi(value) : "-- : --"}</p>
      <div class="up-time-fields"><label><span>小时</span><input class="up-input" type="text" inputmode="numeric" enterkeyhint="next" maxlength="2" autocomplete="off" data-ui-time-input="hour" value="${hour}" placeholder="00–23" aria-label="出生小时，0至23" aria-describedby="up-time-help"></label><span class="up-time-separator" aria-hidden="true">:</span><label><span>分钟</span><input class="up-input" type="text" inputmode="numeric" enterkeyhint="done" maxlength="2" autocomplete="off" data-ui-time-input="minute" value="${minute}" placeholder="00–59" aria-label="出生分钟，0至59" aria-describedby="up-time-help"></label></div>
      <p class="up-time-help" id="up-time-help">24小时制。可输入数字，也可在下方点选。</p><p class="up-inline-error" data-ui-time-error role="status" hidden></p>
      <div class="up-time-columns"><fieldset><legend>小时</legend><div class="up-time-grid">${timeGrid("hour", 24, hour)}</div></fieldset><fieldset><legend>分钟</legend><div class="up-time-grid">${timeGrid("minute", 60, minute)}</div></fieldset></div>`,
    footerHtml: renderUiButton({ label: confirmLabel, variant: "primary", block: true, disabled: !parsed, attributes: { "data-ui-time-confirm": "" } }),
    onMount(mounted) {
      mounted.panel.classList.add("up-time-sheet");
      const hourInput = mounted.body.querySelector('[data-ui-time-input="hour"]');
      const minuteInput = mounted.body.querySelector('[data-ui-time-input="minute"]');
      const preview = mounted.body.querySelector("[data-ui-time-preview]");
      const error = mounted.body.querySelector("[data-ui-time-error]");
      const confirm = mounted.actions.querySelector("[data-ui-time-confirm]");
      const help = mounted.body.querySelector(".up-time-help");
      // Multiple nested pickers must not duplicate the aria-describedby target.
      help.id = `${mounted.element.dataset.uiOverlay}-time-help`;
      hourInput.setAttribute("aria-describedby", help.id);
      minuteInput.setAttribute("aria-describedby", help.id);
      const update = () => {
        const valid = formatUiTime(hour, minute);
        const invalidHour = hour !== "" && !validPart(hour, 23);
        const invalidMinute = minute !== "" && !validPart(minute, 59);
        preview.textContent = valid ?? `${validPart(hour, 23) ? hour.padStart(2, "0") : "--"} : ${validPart(minute, 59) ? minute.padStart(2, "0") : "--"}`;
        confirm.disabled = !valid;
        hourInput.setAttribute("aria-invalid", String(invalidHour));
        minuteInput.setAttribute("aria-invalid", String(invalidMinute));
        error.hidden = !invalidHour && !invalidMinute;
        error.textContent = invalidHour ? "小时请填写 0 至 23 的整数。" : invalidMinute ? "分钟请填写 0 至 59 的整数。" : "";
        for (const button of mounted.body.querySelectorAll("[data-ui-time-part]")) {
          const current = button.dataset.uiTimePart === "hour" ? hour : minute;
          button.setAttribute("aria-pressed", String(validPart(current, button.dataset.uiTimePart === "hour" ? 23 : 59) && Number(current) === Number(button.dataset.uiTimeValue)));
        }
        for (const grid of mounted.body.querySelectorAll(".up-time-grid")) revealSelection(grid, '[aria-pressed="true"]');
      };
      const onInput = event => {
        if (event.target === hourInput) hour = hourInput.value;
        else if (event.target === minuteInput) minute = minuteInput.value;
        else return;
        update();
      };
      const onClick = event => {
        const button = event.target.closest("[data-ui-time-part]");
        if (!button || button.disabled) return;
        if (button.dataset.uiTimePart === "hour") hourInput.value = hour = button.dataset.uiTimeValue;
        else minuteInput.value = minute = button.dataset.uiTimeValue;
        update();
      };
      const onKeyDown = event => {
        if (event.key === "Enter" && (event.target === hourInput || event.target === minuteInput)) {
          event.preventDefault();
          if (event.target === hourInput && !minute) minuteInput.focus();
          else commit();
        }
      };
      mounted.body.addEventListener("input", onInput);
      mounted.body.addEventListener("click", onClick);
      mounted.body.addEventListener("keydown", onKeyDown);
      confirm.addEventListener("click", commit);
      update();
      return () => {
        mounted.body.removeEventListener("input", onInput);
        mounted.body.removeEventListener("click", onClick);
        mounted.body.removeEventListener("keydown", onKeyDown);
        confirm.removeEventListener("click", commit);
      };
    },
  });
  return controller;
}

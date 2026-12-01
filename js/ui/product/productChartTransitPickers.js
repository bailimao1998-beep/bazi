import { openUiSheet } from "./components/overlay.js";
import { escapeUi, renderUiButton, renderUiField, renderUiSegmented } from "./components/primitives.js";

const YEAR_FIELD = "[data-chart-year-field]";
const LUCK_CHOICE = "[data-chart-luck-choice]";
const MIN_YEAR = 1900;
const MAX_YEAR = 2299;
const MONTH_OPTIONS = Array.from({ length: 12 }, (_, index) => ({
  value: index + 1,
  label: index === 11 ? "次年1月" : `${index + 2}月`,
  attributes: { "data-chart-reference-month": "" },
}));
let nextYearPickerId = 0;

function parseReferenceYear(value) {
  const normalized = String(value ?? "").normalize("NFKC").trim();
  const year = Number(normalized);
  return /^\d{4}$/.test(normalized) && year >= MIN_YEAR && year <= MAX_YEAR ? year : null;
}

function parseReferenceMonth(value) {
  const month = Number(value);
  return Number.isInteger(month) && month >= 1 && month <= MONTH_OPTIONS.length ? month : null;
}

function renderLuckChoice(item) {
  return renderUiButton({
    contentHtml: `<strong class="p-chart-luck-choice__name">${escapeUi(item.ganZhi)}</strong><span class="p-chart-luck-choice__range">${escapeUi(item.dateRangeLabel || item.yearRange)}</span>`,
    block: true,
    size: "compact",
    className: "p-chart-luck-choice",
    disabled: !item.isCurrent && (!parseReferenceYear(item.selectionYear) || !parseReferenceMonth(item.selectionMonth)),
    attributes: { "data-chart-luck-choice": item.index, "aria-pressed": Boolean(item.isCurrent) },
  });
}

export function openProductChartLuckPicker(workspace, { onSelect, onClose } = {}) {
  const items = workspace?.luckImageReport?.luckItems ?? [];
  const activeChoice = `${LUCK_CHOICE}[aria-pressed="true"]`;

  return openUiSheet({
    title: "选择大运",
    contentHtml: items.length
      ? `<div class="p-chart-luck-picker-options">${items.map(renderLuckChoice).join("")}</div>`
      : '<p class="p-chart-luck-picker-empty">暂无可选大运</p>',
    initialFocus: activeChoice,
    onClose,
    onMount(mounted) {
      const active = mounted.body.querySelector(activeChoice);
      if (active) {
        const activeBounds = active.getBoundingClientRect();
        const bodyBounds = mounted.body.getBoundingClientRect();
        mounted.body.scrollTop += Math.max(0, activeBounds.bottom + 6 - bodyBounds.bottom);
      }
      const select = event => {
        const choice = event.target.closest(LUCK_CHOICE);
        if (!choice || choice.disabled) return;
        const item = items.find(item => String(item.index) === choice.dataset.chartLuckChoice);
        if (!item) return;
        if (item.isCurrent) {
          mounted.close("confirm");
          return;
        }
        const year = parseReferenceYear(item.selectionYear);
        const month = parseReferenceMonth(item.selectionMonth);
        if (year && month && mounted.close("confirm")) onSelect?.(year, month);
      };
      mounted.body.addEventListener("click", select);
      return () => mounted.body.removeEventListener("click", select);
    },
  });
}

export function openProductChartYearPicker(workspace, { onSelect, onClose } = {}) {
  const year = parseReferenceYear(workspace?.input?.targetYear);
  const month = parseReferenceMonth(workspace?.input?.selectedMonth) ?? 1;
  const formId = `product-chart-year-${++nextYearPickerId}`;
  const yearErrorId = `${formId}-error`;
  const yearFieldHtml = renderUiField({
    id: `${formId}-field`,
    name: "product-chart-year",
    label: "年份",
    value: year ?? "",
    placeholder: `${MIN_YEAR}–${MAX_YEAR}`,
    attributes: {
      inputmode: "numeric", enterkeyhint: "done", autocomplete: "off",
      "aria-describedby": yearErrorId, "data-chart-year-field": "",
    },
  });
  const monthOptionsHtml = renderUiSegmented({
    id: `${formId}-months`,
    name: "product-chart-reference-month",
    value: month,
    label: "定位月份",
    options: MONTH_OPTIONS,
    className: "p-chart-year-picker__months",
  });

  return openUiSheet({
    title: "选择流年",
    contentHtml: `<form class="p-chart-year-picker" id="${formId}" novalidate>
      <div>${yearFieldHtml}<p class="up-inline-error" id="${yearErrorId}" role="alert" hidden></p></div>
      <div><p class="up-field__label p-chart-year-picker__month-label" aria-hidden="true">定位月份</p>${monthOptionsHtml}</div>
    </form>`,
    footerHtml: renderUiButton({
      label: "确定", variant: "primary", type: "submit", block: true,
      attributes: { form: formId, "data-chart-year-confirm": "" },
    }),
    onClose,
    onMount(mounted) {
      const form = mounted.body.querySelector(`#${formId}`);
      const field = form.querySelector(YEAR_FIELD);
      const fieldContainer = field.closest(".up-field");
      const error = form.querySelector(`#${yearErrorId}`);
      let selectTextFrame;
      const selectYearText = () => {
        selectTextFrame = requestAnimationFrame(() => {
          if (field === document.activeElement) field.select();
        });
      };
      const clearError = () => {
        field.removeAttribute("aria-invalid");
        fieldContainer.classList.remove("is-error");
        error.hidden = true;
        error.textContent = "";
      };
      const select = event => {
        event.preventDefault();
        const selectedYear = parseReferenceYear(field.value);
        if (!selectedYear) {
          field.setAttribute("aria-invalid", "true");
          fieldContainer.classList.add("is-error");
          error.textContent = `请输入 ${MIN_YEAR}–${MAX_YEAR} 之间的四位年份`;
          error.hidden = false;
          field.focus();
          return;
        }
        const checkedMonth = form.querySelector("[data-chart-reference-month]:checked");
        const selectedMonth = parseReferenceMonth(checkedMonth?.value) ?? month;
        if (mounted.close("confirm")) onSelect?.(selectedYear, selectedMonth);
      };
      field.addEventListener("focus", selectYearText);
      field.addEventListener("input", clearError);
      form.addEventListener("submit", select);
      return () => {
        cancelAnimationFrame(selectTextFrame);
        field.removeEventListener("focus", selectYearText);
        field.removeEventListener("input", clearError);
        form.removeEventListener("submit", select);
      };
    },
  });
}

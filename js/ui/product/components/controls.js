import { escapeUi, uiAttributes } from './primitives.js';
import { openUiSelect, openUiTimePicker, parseUiTime, normalizeUiOptions } from './selectors.js';

const mounted = new WeakMap();
let sequence = 0;
let validationSequence = 0;
const normalized = options => normalizeUiOptions(options).map(({ original, ...option }) => option);

/** A successful form field plus an app-owned trigger; never opens a native picker. */
export function renderUiSelect({ name, label, value = '', options = [], placeholder = '请选择', layout = 'list', disabled = false, attributes = {} } = {}) {
  const items = normalized(options), selected = items.find(item => item.value === String(value) && !item.disabled);
  const id = attributes.id || `up-select-${++sequence}`;
  return `<span class="up-select" data-ui-select data-layout="${layout === 'grid' ? 'grid' : 'list'}" data-options="${escapeUi(JSON.stringify(items))}" data-title="${escapeUi(label || '请选择')}" data-placeholder="${escapeUi(placeholder)}"><input type="hidden" name="${escapeUi(name)}" value="${escapeUi(selected?.value || '')}" ${disabled ? 'disabled' : ''}/><button type="button" class="up-select__trigger up-input" ${uiAttributes({ ...attributes, id, 'aria-label': label, 'aria-haspopup': 'dialog', disabled })}><span data-ui-select-label ${selected ? '' : 'class="up-placeholder"'}>${escapeUi(selected?.label || placeholder)}</span><span class="up-select__chevron" aria-hidden="true">⌄</span></button></span>`;
}

export function renderUiTimeField({ name = 'birthTime', label = '出生时间', value = '', attributes = {}, disabled = false } = {}) {
  const valid = Boolean(parseUiTime(value));
  return `<span class="up-select" data-ui-time data-title="${escapeUi(label)}"><input type="hidden" name="${escapeUi(name)}" value="${valid ? value : ''}" ${disabled ? 'disabled' : ''}/><button type="button" class="up-select__trigger up-input" ${uiAttributes({ ...attributes, 'aria-label': label, 'aria-haspopup': 'dialog', disabled })}><span data-ui-select-label ${valid ? '' : 'class="up-placeholder"'}>${valid ? value : '选择时、分'}</span><span class="up-select__chevron" aria-hidden="true">⌄</span></button></span>`;
}

export function setUiSelectOptions(input, options, value = input?.value || '') {
  const control = input?.closest('[data-ui-select]');
  if (!control) return;
  const items = normalized(options), selected = items.find(item => item.value === String(value) && !item.disabled);
  control.dataset.options = JSON.stringify(items);
  input.value = selected?.value || '';
  const text = control.querySelector('[data-ui-select-label]');
  text.textContent = selected?.label || control.dataset.placeholder;
  text.classList.toggle('up-placeholder', !selected);
}

export function mountUiControls(root) {
  const cleanups = [];
  for (const control of root.querySelectorAll('[data-ui-select],[data-ui-time]')) {
    if (mounted.has(control)) continue;
    const input = control.querySelector('input'), trigger = control.querySelector('button');
    let overlay;
    const open = event => {
      event.preventDefault();
      if (overlay && !overlay.closed || input.disabled || trigger.disabled || trigger.matches(':disabled') || control.closest('fieldset:disabled')) return;
      const confirm = (value, option) => {
        input.value = value;
        const text = control.querySelector('[data-ui-select-label]');
        text.textContent = option?.label || value;
        text.classList.remove('up-placeholder');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };
      const base = { title: control.dataset.title, value: input.value, onConfirm: confirm, onClose() { trigger.setAttribute('aria-expanded', 'false'); } };
      trigger.setAttribute('aria-expanded', 'true');
      overlay = control.hasAttribute('data-ui-time') ? openUiTimePicker(base) : openUiSelect({ ...base, options: JSON.parse(control.dataset.options), layout: control.dataset.layout, confirmOnSelect: true });
    };
    trigger.addEventListener('click', open);
    const cleanup = () => { trigger.removeEventListener('click', open); overlay?.destroy(); mounted.delete(control); };
    mounted.set(control, cleanup); cleanups.push(cleanup);
  }
  return () => cleanups.forEach(cleanup => cleanup());
}

/** Prevent browser validation bubbles; keep errors next to the field in our visual system. */
export function mountUiFormValidation(root) {
  root.querySelectorAll('form').forEach(form => { form.noValidate = true; });
  const errors = new Map();
  const clearError = field => {
    const record = errors.get(field);
    if (!record) return;
    record.node.remove();
    field.removeAttribute('aria-invalid');
    if (record.description == null) field.removeAttribute('aria-describedby');
    else field.setAttribute('aria-describedby', record.description);
    errors.delete(field);
  };
  const onInput = event => clearError(event.target);
  const validate = event => {
    const form = event.target;
    if (form.id === 'productBirthEntry') return; // Domain-specific birth validation is more precise.
    for (const field of errors.keys()) if (form.contains(field)) clearError(field);
    let first;
    for (const field of form.querySelectorAll('input,textarea')) {
      field.removeAttribute('aria-invalid');
      if (!field.willValidate || field.disabled || field.type === 'hidden') continue;
      let message = '';
      if (field.required && !field.value.trim()) message = '请填写这一项。';
      else if (field.type === 'url' && field.value && !/^https?:\/\/[^\s/]+(?:\/[^\s]*)?$/.test(field.value)) message = '请填写完整的接口网址。';
      else if (field.pattern && field.value && !new RegExp(`^(?:${field.pattern})$`).test(field.value)) message = field.name === 'targetYear' ? '请输入1900—2299之间的四位年份。' : '请检查填写格式。';
      if (!message) continue;
      field.setAttribute('aria-invalid', 'true');
      const error = document.createElement('span'); error.className = 'up-field__error'; error.dataset.uiValidation = ''; error.setAttribute('role', 'alert'); error.textContent = message;
      error.id = `up-validation-${++validationSequence}`;
      const description = field.getAttribute('aria-describedby');
      errors.set(field, {node:error,description});
      field.setAttribute('aria-describedby', [description, error.id].filter(Boolean).join(' '));
      field.insertAdjacentElement('afterend', error);
      for (let details = field.closest('details'); details; details = details.parentElement?.closest('details')) details.open = true;
      first ||= field;
    }
    if (first) { event.preventDefault(); event.stopImmediatePropagation(); first.focus(); first.scrollIntoView({ block: 'center' }); }
  };
  root.addEventListener('submit', validate, true);
  root.addEventListener('input', onInput);
  return () => {
    root.removeEventListener('submit', validate, true);
    root.removeEventListener('input', onInput);
    for (const field of errors.keys()) clearError(field);
  };
}

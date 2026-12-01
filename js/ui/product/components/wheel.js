import { escapeUi } from './primitives.js';
import { normalizeUiOptions } from './selectors.js';

let sequence = 0;

function prepareOptions(options, value, placeholder) {
  const items = normalizeUiOptions(options).filter(item => !item.disabled);
  if (!items.some(item => item.value === value || item.value === '')) {
    items.unshift({ value: '', label: placeholder });
  }
  const selected = items.findIndex(item => item.value === value);
  return { items, index: selected < 0 ? items.findIndex(item => item.value === '') : selected };
}

function optionsHtml(id, items, selectedIndex) {
  return items.map(({ value, label }, index) =>
    `<div class="up-wheel-option" id="${id}-option-${index}" role="option" data-ui-wheel-option="${escapeUi(value)}" aria-selected="${index === selectedIndex}"${value === '' ? ' aria-label="未选择"' : ''}>${escapeUi(label)}</div>`
  ).join('');
}

export function renderUiWheel({ name, label, options, value = '', placeholder = '—' } = {}) {
  const id = `up-wheel-${++sequence}`;
  const { items, index } = prepareOptions(options, String(value ?? ''), placeholder);
  return `<div class="up-wheel" data-ui-wheel="${escapeUi(name)}" data-ui-wheel-value="${escapeUi(items[index].value)}" data-ui-wheel-placeholder="${escapeUi(placeholder)}">
    <span class="up-wheel-label" id="${id}-label">${escapeUi(label)}</span>
    <div class="up-wheel-frame">
      <div class="up-wheel-list" data-ui-wheel-list id="${id}" tabindex="0" role="listbox" aria-labelledby="${id}-label" aria-activedescendant="${id}-option-${index}">${optionsHtml(id, items, index)}</div>
    </div>
  </div>`;
}

/** The scroll position may still be moving when the sheet's confirm button is pressed. */
export function mountUiWheel(root, { onChange } = {}) {
  const list = root.querySelector('[data-ui-wheel-list]');
  const view = root.ownerDocument.defaultView;
  const listeners = new view.AbortController();
  const listening = { signal: listeners.signal };
  let options = [...list.children];
  let index = options.findIndex(option => option.getAttribute('aria-selected') === 'true');
  let timer;
  let placedTop = list.scrollTop;

  const valueAt = position => options[position].dataset.uiWheelOption;
  const rowHeight = () => options[0]?.getBoundingClientRect().height ?? 0;

  function nearest() {
    const height = rowHeight();
    if (!height) return index;
    return Math.max(0, Math.min(options.length - 1, Math.round(list.scrollTop / height)));
  }

  function place() {
    view.clearTimeout(timer);
    list.scrollTop = rowHeight() * index;
    placedTop = list.scrollTop;
  }

  function mark(next) {
    options[index]?.setAttribute('aria-selected', 'false');
    index = next;
    options[index].setAttribute('aria-selected', 'true');
    list.setAttribute('aria-activedescendant', options[index].id);
    root.dataset.uiWheelValue = valueAt(index);
  }

  function choose(next) {
    const changed = next !== index;
    if (changed) mark(next);
    place();
    if (changed) onChange?.(valueAt(index));
  }

  function settle() {
    if (Math.abs(list.scrollTop - placedTop) > 0.5) choose(nearest());
  }

  function getValue() {
    return valueAt(Math.abs(list.scrollTop - placedTop) > 0.5 ? nearest() : index);
  }

  place();
  const observer = typeof view.ResizeObserver === 'function' ? new view.ResizeObserver(() => place()) : null;
  observer?.observe(list);

  list.addEventListener('scroll', () => {
    if (Math.abs(list.scrollTop - placedTop) <= 0.5) return;
    view.clearTimeout(timer);
    timer = view.setTimeout(settle, 140);
  }, { ...listening, passive: true });
  list.addEventListener('scrollend', settle, listening);
  list.addEventListener('click', event => {
    const option = event.target.closest('[data-ui-wheel-option]');
    if (option && list.contains(option)) choose(options.indexOf(option));
  }, listening);
  list.addEventListener('keydown', event => {
    const current = nearest();
    const last = options.length - 1;
    const positions = {
      ArrowUp: Math.max(0, current - 1), ArrowDown: Math.min(last, current + 1),
      Home: 0, End: last, PageUp: Math.max(0, current - 5), PageDown: Math.min(last, current + 5),
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    choose(positions[event.key]);
  }, listening);

  return {
    getValue,
    setValue(value) {
      const target = String(value ?? '');
      const next = options.findIndex(option => option.dataset.uiWheelOption === target);
      if (next < 0) return;
      mark(next);
      place();
    },
    setOptions(values, value = valueAt(index)) {
      const { items, index: next } = prepareOptions(values, String(value ?? ''), root.dataset.uiWheelPlaceholder);
      if (options.length !== items.length || items.some((item, position) =>
        item.value !== valueAt(position) || item.label !== options[position].textContent
      )) {
        list.innerHTML = optionsHtml(list.id, items, next);
        options = [...list.children];
        index = next;
      }
      mark(next);
      place();
    },
    destroy() {
      observer?.disconnect();
      listeners.abort();
      view.clearTimeout(timer);
    },
  };
}

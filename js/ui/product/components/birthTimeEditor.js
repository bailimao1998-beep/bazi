import { openUiSheet } from './overlay.js';
import { renderUiButton, renderUiField } from './primitives.js';
import { formatUiTime, parseUiTime } from './selectors.js';
import { mountUiWheel, renderUiWheel } from './wheel.js';

let sequence = 0;
const normalize = value => String(value ?? '').normalize('NFKC').trim();

function splitTime(value) {
  const match = /^(\d{1,2}):(\d{1,2})$/.exec(value) || /^(\d{2})(\d{2})$/.exec(value);
  return match && { hour: match[1], minute: match[2] };
}

export function openProductBirthTimeEditor({
  time = {}, parsePastedDateTime, onConfirm, onPaste, onClose,
} = {}) {
  const id = `up-birth-time-${++sequence}`;
  const hour = normalize(time.hour);
  const minute = normalize(time.minute);
  const field = (part, label, value, keyHint) => renderUiField({
    id: `${id}-${part}`, name: part, label, value, placeholder: '—',
    attributes: {
      [`data-birth-time-${part}`]: '', inputmode: 'numeric', enterkeyhint: keyHint,
      autocomplete: 'off', spellcheck: 'false', 'aria-required': 'true',
      'aria-describedby': `${id}-hint`,
    },
  });

  return openUiSheet({
    title: '出生时间',
    initialFocus: formatUiTime(hour, '0') ? '[data-birth-time-minute]' : '[data-birth-time-hour]',
    onClose,
    contentHtml: `<form class="up-birth-time-editor" novalidate>
      <div class="up-birth-time-fields" role="group" aria-label="出生时间（24 小时制）">
        ${field('hour', '小时', hour, 'next')}
        <span class="up-birth-time-separator" aria-hidden="true">:</span>
        ${field('minute', '分钟', minute, 'done')}
      </div>
      <p class="up-birth-time-hint" id="${id}-hint">24 小时制，凌晨零点半填 00:30。</p>
      <p class="up-inline-error" id="${id}-error" data-birth-time-error role="alert" hidden></p>
    </form>`,
    footerHtml: renderUiButton({
      label: '完成', variant: 'primary', block: true,
      attributes: { 'data-birth-time-confirm': '' },
    }),
    onMount(sheet) {
      sheet.panel.classList.add('up-birth-time-sheet');
      const editor = sheet.body.querySelector('form');
      const hourInput = editor.querySelector('[data-birth-time-hour]');
      const minuteInput = editor.querySelector('[data-birth-time-minute]');
      const error = editor.querySelector('[data-birth-time-error]');
      const confirm = sheet.actions.querySelector('[data-birth-time-confirm]');
      const listeners = new sheet.panel.ownerDocument.defaultView.AbortController();
      const options = { signal: listeners.signal };
      let attempted = false;

      function update() {
        const hours = normalize(hourInput.value);
        const minutes = normalize(minuteInput.value);
        const invalidHour = !formatUiTime(hours, '0') && (hours !== '' || attempted);
        const invalidMinute = !formatUiTime('0', minutes) && (minutes !== '' || attempted);
        const message = invalidHour ? (hours ? '小时请输入 0 至 23。' : '请填写小时。')
          : invalidMinute ? (minutes ? '分钟请输入 0 至 59。' : '请填写分钟。') : '';
        error.hidden = !message;
        if (error.textContent !== message) error.textContent = message;
        hourInput.setAttribute('aria-invalid', String(invalidHour));
        minuteInput.setAttribute('aria-invalid', String(invalidMinute));
        hourInput.setAttribute('aria-describedby', (invalidHour ? `${id}-error ` : '') + `${id}-hint`);
        minuteInput.setAttribute('aria-describedby', (!invalidHour && invalidMinute ? `${id}-error ` : '') + `${id}-hint`);
      }

      function writeTime(timeParts) {
        hourInput.value = timeParts.hour;
        minuteInput.value = timeParts.minute;
        update();
      }

      function complete() {
        const value = formatUiTime(normalize(hourInput.value), normalize(minuteInput.value));
        if (value) {
          if (sheet.close('confirm')) onConfirm?.(value);
          return;
        }
        attempted = true;
        update();
        const invalid = hourInput.getAttribute('aria-invalid') === 'true' ? hourInput : minuteInput;
        invalid.focus();
        invalid.select();
      }

      editor.addEventListener('focusin', event => {
        if (event.target === hourInput || event.target === minuteInput) event.target.select();
      }, options);
      editor.addEventListener('input', event => {
        if (event.isComposing) return;
        const input = event.target;
        const value = normalize(input.value);
        const pair = input === hourInput && splitTime(value);
        if (pair) {
          writeTime(pair);
          return;
        }
        const hourWithSeparator = input === hourInput && /^(\d{1,2}):$/.exec(value);
        const next = hourWithSeparator ? hourWithSeparator[1]
          : input === minuteInput ? value.replace(/^:/, '') : value;
        if (input.value !== next) input.value = next;
        update();
        const typedHour = next.length === 2 && event.inputType?.startsWith('insert');
        if (input === hourInput && (hourWithSeparator || typedHour) && formatUiTime(next, '0')) minuteInput.focus();
      }, options);
      editor.addEventListener('paste', event => {
        const raw = normalize(event.clipboardData?.getData('text'));
        const pasted = onPaste && parsePastedDateTime?.(raw);
        if (pasted) {
          event.preventDefault();
          if (sheet.close('confirm')) onPaste(pasted);
          return;
        }
        const pair = splitTime(raw);
        if (pair) {
          event.preventDefault();
          writeTime(pair);
        }
      }, options);
      editor.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.isComposing) return;
        event.preventDefault();
        if (event.target === hourInput && formatUiTime(normalize(hourInput.value), '0')) minuteInput.focus();
        else complete();
      }, options);
      editor.addEventListener('submit', event => {
        event.preventDefault();
        complete();
      }, options);
      confirm.addEventListener('click', complete, options);
      update();
      return () => listeners.abort();
    },
  });
}

function timeWheelOptions(length) {
  return [{ value: '', label: '—' }, ...Array.from({ length }, (_, index) => {
    const value = String(index).padStart(2, '0');
    return { value, label: value };
  })];
}

const birthHours = timeWheelOptions(24);
const birthMinutes = timeWheelOptions(60);

export function openProductBirthTimeWheel({ time = '', unknown = false, onConfirm, onUnknown, onClose } = {}) {
  const selected = parseUiTime(time);
  const id = `up-birth-time-wheel-${++sequence}`;
  return openUiSheet({
    title: '选择出生时间',
    description: '24 小时制',
    onClose,
    contentHtml: `<div class="up-birth-time-wheel-fields" role="group" aria-label="出生时分">
      ${renderUiWheel({ name: 'hour', label: '小时', options: birthHours, value: selected?.hour })}
      ${renderUiWheel({ name: 'minute', label: '分钟', options: birthMinutes, value: selected?.minute })}
    </div>
    <p class="up-inline-error up-birth-time-wheel-error" id="${id}-error" data-birth-time-error role="alert" hidden></p>`,
    footerHtml: `${renderUiButton({
      label: '时辰不详',
      variant: 'ghost',
      className: 'up-birth-time-unknown-button',
      attributes: { 'data-birth-time-mark-unknown': '', 'aria-current': unknown ? 'true' : undefined },
    })}${renderUiButton({
      label: '确定',
      variant: 'primary',
      attributes: { 'data-birth-time-confirm': '' },
    })}`,
    onMount(sheet) {
      sheet.panel.classList.add('up-birth-time-wheel-sheet');
      const hours = sheet.body.querySelector('[data-ui-wheel="hour"]');
      const minutes = sheet.body.querySelector('[data-ui-wheel="minute"]');
      const hourList = hours.querySelector('[data-ui-wheel-list]');
      const minuteList = minutes.querySelector('[data-ui-wheel-list]');
      const error = sheet.body.querySelector('[data-birth-time-error]');
      const confirm = sheet.actions.querySelector('[data-birth-time-confirm]');
      const markUnknown = sheet.actions.querySelector('[data-birth-time-mark-unknown]');
      const listeners = new sheet.panel.ownerDocument.defaultView.AbortController();
      const wheelHours = mountUiWheel(hours, { onChange: clearError });
      const wheelMinutes = mountUiWheel(minutes, { onChange: clearError });

      function clearError() {
        error.hidden = true;
        hourList.removeAttribute('aria-invalid');
        hourList.removeAttribute('aria-describedby');
        minuteList.removeAttribute('aria-invalid');
        minuteList.removeAttribute('aria-describedby');
      }

      confirm.addEventListener('click', () => {
        const hour = wheelHours.getValue();
        const minute = wheelMinutes.getValue();
        const valid = formatUiTime(hour, minute);
        if (valid) {
          if (sheet.close('confirm')) onConfirm?.(valid);
          return;
        }

        clearError();
        const missing = hour === '' ? hourList : minuteList;
        error.textContent = hour === '' ? '请选择小时。' : '请选择分钟。';
        error.hidden = false;
        missing.setAttribute('aria-invalid', 'true');
        missing.setAttribute('aria-describedby', error.id);
        missing.focus();
      }, { signal: listeners.signal });
      markUnknown.addEventListener('click', () => {
        if (sheet.close('unknown')) onUnknown?.();
      }, { signal: listeners.signal });

      return () => {
        listeners.abort();
        wheelHours.destroy();
        wheelMinutes.destroy();
      };
    },
  });
}

import { formatLunarDate, getLunarMonthOptions, getSolarDayCount, lunarToSolar, solarToLunar } from '../../../domain/bazi/calendar/lunarCalendar.js';
import { openUiSheet } from './overlay.js';
import { renderUiButton, renderUiField, renderUiSegmented, renderUiSwitch } from './primitives.js';
import { formatUiTime, parseUiTime } from './selectors.js';

const dateParts = [
  { name: 'year', label: '年', placeholder: '四位', min: 1900, max: 2100, digits: 4 },
  { name: 'month', label: '月', placeholder: '—', min: 1, max: 12, digits: 2 },
  { name: 'day', label: '日', placeholder: '—', min: 1, max: 31, digits: 2 },
];
const timeParts = [
  { name: 'hour', label: '时', placeholder: '—', min: 0, max: 23, digits: 2 },
  { name: 'minute', label: '分', placeholder: '—', min: 0, max: 59, digits: 2 },
];
const parts = [...dateParts, ...timeParts];
const normalize = value => String(value ?? '').normalize('NFKC').trim();
const pad = value => String(value).padStart(2, '0');
const calendarName = calendar => calendar === 'lunar' ? '农历' : '公历';
let sequence = 0;

function solarParts(date) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || '');
  return match ? { year: match[1], month: match[2], day: match[3], isLeapMonth: false } : null;
}

function partIssue(part, raw) {
  const value = normalize(raw);
  const missing = !value;
  const number = Number(value);
  if (!missing && /^\d+$/.test(value) && value.length <= part.digits && number >= part.min && number <= part.max) return null;
  return {
    field: part.name,
    missing,
    message: missing ? `请填写${part.label}。` : `${part.label}请输入 ${part.min}–${part.max}。`,
  };
}

function dateResult(calendar, draft) {
  const issues = dateParts.map(part => partIssue(part, draft[part.name])).filter(Boolean);
  if (issues.length) return { issue: issues.find(issue => !issue.missing) || issues[0] };
  const year = Number(normalize(draft.year));
  const month = Number(normalize(draft.month));
  const day = Number(normalize(draft.day));
  try {
    if (calendar === 'solar') {
      const max = getSolarDayCount(year, month);
      if (day > max) return { issue: { field: 'day', message: `该月只有 ${max} 天，请修改日期。` } };
      const birthDate = `${year}-${pad(month)}-${pad(day)}`;
      return { birthDate, lunar: solarToLunar(birthDate) };
    }
    const isLeapMonth = draft.isLeapMonth === true;
    const monthOption = getLunarMonthOptions(year).find(item => item.value === month && item.isLeapMonth === isLeapMonth);
    if (!monthOption) return { issue: { field: 'month', message: isLeapMonth ? `该年没有可填写的闰${month}月，请修改年月或关闭闰月。` : '该农历月超出支持的公历范围。' } };
    if (day > monthOption.days) return { issue: { field: 'day', message: `该农历月可填写 1–${monthOption.days} 日，请修改日期。` } };
    const lunar = { year, month, day, isLeapMonth };
    const birthDate = lunarToSolar(lunar);
    if (Number(birthDate.slice(0, 4)) > 2100) return { issue: { field: 'day', message: '该日期换算后超出支持的公历范围。' } };
    return { birthDate, lunar };
  } catch {
    return { issue: { field: 'day', message: '日期无效，请核对年月日。' } };
  }
}

function initialDrafts(value) {
  const solar = solarParts(value.birthDate) || { year: value.solarYear, month: value.solarMonth, day: value.solarDay, isLeapMonth: false };
  let lunar = { year: value.lunarYear, month: value.lunarMonth, day: value.lunarDay, isLeapMonth: value.lunarLeapMonth === true };
  if (value.birthDate && !lunar.year) {
    try { lunar = solarToLunar(value.birthDate); } catch { /* Leave dates that cannot be converted for the user to edit. */ }
  }
  return { solar, lunar };
}

function parsePastedDateTime(raw) {
  const text = normalize(raw);
  const numeric = /^(公历|农历)?\s*(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})[ T]+(\d{1,2}):(\d{1,2})$/i.exec(text);
  if (numeric) {
    const [, calendar, year, month, day, hour, minute] = numeric;
    return { calendar, year, month, day, hour, minute, isLeapMonth: false };
  }
  const chinese = /^(公历|农历)?\s*(\d{4})年\s*(闰)?(\d{1,2})月\s*(\d{1,2})日\s*(\d{1,2})(?::|时|点)\s*(\d{1,2})分?$/.exec(text);
  if (!chinese) return null;
  const [, calendar, year, leap, month, day, hour, minute] = chinese;
  return { calendar: leap ? '农历' : calendar, year, month, day, hour, minute, isLeapMonth: Boolean(leap) };
}

/** Edit a date and time together, committing only after explicit confirmation. */
export function openProductBirthDateTimePicker({ value = {}, onConfirm, onClose } = {}) {
  let calendar = value.calendarType === 'lunar' ? 'lunar' : 'solar';
  const drafts = initialDrafts(value);
  const time = parseUiTime(value.birthTime) || {};
  const id = `up-datetime-${++sequence}`;
  const fieldHtml = part => renderUiField({
    id: `${id}-${part.name}`,
    name: part.name,
    label: part.label,
    placeholder: part.placeholder,
    value: drafts[calendar][part.name] ?? time[part.name] ?? '',
    attributes: {
      'data-birth-datetime-part': part.name,
      'aria-required': 'true',
      inputmode: 'numeric',
      enterkeyhint: part.name === 'minute' ? 'done' : 'next',
      autocomplete: 'off',
    },
  });
  return openUiSheet({
    title: '出生日期和时间',
    onClose,
    contentHtml: `<form class="up-birth-datetime-form" novalidate>
      ${renderUiSegmented({ id: `${id}-calendar`, name: 'birthDateTimeCalendar', label: '出生历法', value: calendar, options: [{ value: 'solar', label: '公历' }, { value: 'lunar', label: '农历' }] })}
      <div class="up-birth-datetime-fields" role="group" aria-label="出生日期与24小时制时间">${parts.map(fieldHtml).join('')}</div>
      <div data-birth-datetime-leap hidden>${renderUiSwitch({ id: `${id}-leap`, name: 'birthDateTimeLeapMonth', label: '闰月', checked: drafts[calendar].isLeapMonth })}</div>
      <p class="up-birth-datetime-hint">可粘贴 <span>1998-09-11 00:30</span> 到任一栏。</p>
      <p class="up-birth-datetime-preview" data-birth-datetime-preview role="status" hidden></p>
      <p id="${id}-error" class="up-inline-error up-birth-datetime-error" data-birth-datetime-error role="alert" hidden></p>
    </form>`,
    footerHtml: renderUiButton({ label: '确认日期与时间', variant: 'primary', block: true, attributes: { 'data-birth-datetime-confirm': '' } }),
    onMount(sheet) {
      sheet.panel.classList.add('up-birth-datetime-sheet');
      const form = sheet.body.querySelector('form');
      const inputs = Object.fromEntries(parts.map(part => [part.name, form.elements.namedItem(part.name)]));
      const leapRow = form.querySelector('[data-birth-datetime-leap]');
      const leapInput = form.elements.namedItem('birthDateTimeLeapMonth');
      const calendarInputs = Array.from(form.querySelectorAll('[name="birthDateTimeCalendar"]'));
      const preview = form.querySelector('[data-birth-datetime-preview]');
      const error = form.querySelector('[data-birth-datetime-error]');
      const confirm = sheet.actions.querySelector('[data-birth-datetime-confirm]');
      let calendarNote = '';
      let attempted = false;

      function readDate() {
        const { year, month, day } = inputs;
        return { year: year.value, month: month.value, day: day.value, isLeapMonth: calendar === 'lunar' && leapInput.checked };
      }

      function writeDate(draft) {
        for (const { name } of dateParts) inputs[name].value = draft[name] ?? '';
        leapInput.checked = draft.isLeapMonth === true;
      }

      function update() {
        const draft = readDate();
        const year = Number(normalize(draft.year));
        const month = Number(normalize(draft.month));
        const hasLeapMonth = calendar === 'lunar' && !partIssue(dateParts[0], draft.year) && !partIssue(dateParts[1], draft.month)
          && getLunarMonthOptions(year).some(option => option.value === month && option.isLeapMonth);
        leapRow.hidden = calendar !== 'lunar' || (!hasLeapMonth && !draft.isLeapMonth);
        const date = dateResult(calendar, draft);
        const hour = normalize(inputs.hour.value);
        const minute = normalize(inputs.minute.value);
        const issues = [date.issue, partIssue(timeParts[0], hour), partIssue(timeParts[1], minute)].filter(Boolean);
        const autoIssue = issues.find(issue => !issue.missing && !(issue.field === 'year' && /^\d{1,3}$/.test(normalize(draft.year))));
        const issue = attempted ? issues[0] : autoIssue;
        const previewText = calendarNote || (date.birthDate ? (calendar === 'lunar' ? `对应公历 ${date.birthDate}` : `对应${formatLunarDate(date.lunar)}`) : '');
        preview.hidden = !previewText;
        if (preview.textContent !== previewText) preview.textContent = previewText;
        error.hidden = !issue;
        if (error.textContent !== (issue?.message || '')) error.textContent = issue?.message || '';
        for (const [name, input] of Object.entries(inputs)) {
          const invalid = issue?.field === name;
          input.setAttribute('aria-invalid', String(invalid));
          if (invalid) input.setAttribute('aria-describedby', error.id);
          else input.removeAttribute('aria-describedby');
        }
        return { issue: issues[0], date, birthTime: formatUiTime(hour, minute) };
      }

      function changeCalendar(next) {
        if (next === calendar) return;
        const draft = drafts[calendar] = readDate();
        const date = dateResult(calendar, draft);
        const converted = date.birthDate && (next === 'lunar' ? date.lunar : solarParts(date.birthDate));
        const canConvert = converted && !partIssue(dateParts[0], converted.year);
        if (canConvert) drafts[next] = converted;
        calendarNote = '';
        if (!canConvert && date.birthDate) calendarNote = `对应${calendarName(next)}年份超出填写范围。`;
        else if (!canConvert && dateParts.some(({ name }) => normalize(draft[name]))) calendarNote = `已保留${calendarName(calendar)}草稿，切回可以继续填写。`;
        calendar = next;
        attempted = false;
        writeDate(drafts[calendar]);
        update();
      }

      function revealField(input) {
        if (!input) return;
        const field = input.closest('.up-field') || input;
        const rect = field.getBoundingClientRect();
        const bodyRect = sheet.body.getBoundingClientRect();
        if (rect.top < bodyRect.top || rect.bottom > bodyRect.bottom) field.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }

      form.addEventListener('input', event => {
        if (event.target.name === 'birthDateTimeCalendar') return;
        calendarNote = '';
        update();
      });
      form.addEventListener('change', event => {
        if (event.target.name === 'birthDateTimeCalendar') changeCalendar(event.target.value);
      });
      form.addEventListener('focusin', event => {
        if (event.target.matches('[data-birth-datetime-part]')) revealField(event.target);
      });
      form.addEventListener('keydown', event => {
        const name = event.target.dataset.birthDatetimePart;
        if (event.key !== 'Enter' || event.isComposing || !name) return;
        event.preventDefault();
        const index = parts.findIndex(part => part.name === name);
        const next = parts[index + 1];
        if (next) inputs[next.name].focus();
        else event.target.blur();
      });
      form.addEventListener('paste', event => {
        if (!event.target.matches('[data-birth-datetime-part]')) return;
        const pasted = parsePastedDateTime(event.clipboardData?.getData('text'));
        if (!pasted) return;
        event.preventDefault();
        if (pasted.calendar) {
          drafts[calendar] = readDate();
          calendar = pasted.calendar === '农历' ? 'lunar' : 'solar';
          for (const radio of calendarInputs) radio.checked = radio.value === calendar;
        }
        writeDate(pasted);
        inputs.hour.value = pasted.hour;
        inputs.minute.value = pasted.minute;
        calendarNote = '';
        update();
      });
      // The keyboard's Next/Done actions move or dismiss focus. Only this button commits.
      form.addEventListener('submit', event => event.preventDefault());
      confirm.addEventListener('click', () => {
        if (sheet.closed) return;
        attempted = true;
        const { issue, date, birthTime } = update();
        if (issue || !birthTime) {
          const input = inputs[issue?.field];
          input?.focus();
          revealField(input);
          return;
        }
        const { birthDate, lunar } = date;
        sheet.close('confirm');
        onConfirm?.({ calendarType: calendar, birthDate, birthTime, lunarYear: lunar.year, lunarMonth: lunar.month, lunarDay: lunar.day, lunarLeapMonth: lunar.isLeapMonth });
      });
      const viewport = form.ownerDocument.defaultView.visualViewport;
      let frame = 0;
      const keepFocusVisible = () => {
        if (frame) return;
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          const focused = form.ownerDocument.activeElement;
          if (form.contains(focused) && focused.matches('[data-birth-datetime-part]')) revealField(focused);
        });
      };
      viewport?.addEventListener('resize', keepFocusVisible, { passive: true });
      update();
      return () => {
        viewport?.removeEventListener('resize', keepFocusVisible);
        if (frame) window.cancelAnimationFrame(frame);
      };
    },
  });
}

import { formatLunarDate, getLunarMonthOptions, getSolarDayCount, lunarToSolar, solarToLunar } from '../../../domain/bazi/calendar/lunarCalendar.js';
import { icon } from '../productIcons.js';
import { openUiSheet } from './overlay.js';
import { renderUiButton, renderUiField, renderUiSegmented, renderUiSwitch } from './primitives.js';
import { openProductBirthTimeWheel } from './birthTimeEditor.js';
import { renderUiWheel, mountUiWheel } from './wheel.js';
import { formatUiTime, parseUiTime } from './selectors.js';

const dateParts = [
  { name: 'year', label: '年', min: 1900, max: 2100, digits: 4 },
  { name: 'month', label: '月', min: 1, max: 12, digits: 2 },
  { name: 'day', label: '日', min: 1, max: 31, digits: 2 },
];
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
  const compact = /^(公历|农历)?\s*(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(text);
  if (compact) {
    const [, calendar, year, month, day, hour, minute] = compact;
    return { calendar, year, month, day, hour, minute, isLeapMonth: false };
  }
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

function parseDateInput(raw) {
  const text = normalize(raw);
  const numeric = /^(公历|农历)?\s*(\d{4})(\d{2})(\d{2})$/.exec(text)
    || /^(公历|农历)?\s*(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(text);
  if (numeric) {
    const [, calendar, year, month, day] = numeric;
    return { calendar, year, month, day, isLeapMonth: false };
  }
  const chinese = /^(公历|农历)?\s*(\d{4})年\s*(闰)?(\d{1,2})月\s*(\d{1,2})日$/.exec(text);
  if (!chinese) return null;
  const [, calendar, year, leap, month, day] = chinese;
  return { calendar: leap ? '农历' : calendar, year, month, day, isLeapMonth: Boolean(leap) };
}

function timeInputParts(raw) {
  const text = normalize(raw);
  const match = /^(\d{2})(\d{2})$/.exec(text) || /^(\d{1,2}):(\d{1,2})$/.exec(text);
  return match ? { hour: match[1], minute: match[2] } : {};
}

const blankOption = { value: '', label: '—' };
const wheelOptions = Object.fromEntries(dateParts.map(part => {
  const options = Array.from({ length: part.max - part.min + 1 }, (_, index) => {
    const value = String(part.min + index).padStart(part.digits, '0');
    return { value, label: value };
  });
  options.splice(part.name === 'year' ? 2000 - part.min : 0, 0, blankOption);
  return [part.name, options];
}));

function readDateDraft(calendar, draft) {
  const date = dateResult(calendar, draft);
  if (date.issue) return { issue: date.issue };
  const { birthDate, lunar } = date;
  return {
    value: {
      calendarType: calendar, birthDate,
      lunarYear: lunar.year, lunarMonth: lunar.month, lunarDay: lunar.day, lunarLeapMonth: lunar.isLeapMonth,
    },
  };
}

function readQuick(text, current) {
  const pasted = parsePastedDateTime(text) || parseDateInput(text);
  if (!pasted) return { issue: { message: normalize(text) ? '请按年月日输入，例如 20010203。' : '请填写出生日期。' } };
  const calendarType = pasted.calendar ? (pasted.calendar === '农历' ? 'lunar' : 'solar') : current.calendarType;
  const sameLunarDate = calendarType === 'lunar' && !pasted.calendar
    && dateParts.every(({ name }) => Number(pasted[name]) === Number(current[name]));
  const draft = {
    hour: current.hour, minute: current.minute,
    ...pasted,
    calendarType,
    isLeapMonth: pasted.isLeapMonth || (sameLunarDate && current.isLeapMonth === true),
  };
  return { ...readDateDraft(calendarType, draft), draft, pastedTime: pasted.hour !== undefined };
}

function displayDate({ calendarType, birthDate, lunarYear, lunarMonth, lunarDay, lunarLeapMonth }) {
  return calendarType === 'lunar'
    ? `${lunarYear}年${lunarLeapMonth ? '闰' : ''}${lunarMonth}月${lunarDay}日`
    : birthDate;
}

function draftFromValue(value) {
  const calendar = (value.birthDateTimeDraft?.calendarType ?? value.calendarType) === 'lunar' ? 'lunar' : 'solar';
  return {
    calendarType: calendar,
    ...initialDrafts(value)[calendar], ...parseUiTime(value.birthTime),
    ...value.birthDateTimeDraft,
  };
}

function renderCalendar(id, calendar) {
  return renderUiSegmented({
    id, name: 'birthDateTimeCalendar', label: '出生历法', value: calendar,
    options: [{ value: 'solar', label: '公历' }, { value: 'lunar', label: '农历' }],
  });
}

export function renderProductBirthDateTimeFields({ value = {} } = {}) {
  const id = `up-datetime-${++sequence}`;
  const initial = draftFromValue(value);
  return `<section class="up-birth-datetime-form" data-birth-datetime-fields aria-label="出生资料">
    <div class="up-birth-datetime-calendar">
      <span class="birth-control-label">出生历法</span>
      ${renderCalendar(`${id}-calendar`, initial.calendarType)}
    </div>
    <div class="up-birth-selectors">
      <div class="up-birth-date-row">
        ${renderUiButton({
          block: true, className: 'up-birth-selector up-birth-date-trigger',
          label: '出生日期', iconHtml: icon('calendar'), trailingHtml: icon('arrow'),
          attributes: { 'data-birth-datetime-entry': 'datetime', 'aria-haspopup': 'dialog', 'aria-label': '滚轮选择出生日期' },
        })}
        ${renderUiField({
          id: `${id}-date`, name: 'birthDateDirect', className: 'up-birth-date-field', placeholder: '如 20010203',
          attributes: { 'data-birth-datetime-inline': '', inputmode: 'numeric', enterkeyhint: 'done', autocomplete: 'off', 'aria-required': 'true', 'aria-label': '出生日期' },
        })}
      </div>
      ${renderUiButton({
        block: true, className: 'up-birth-selector up-birth-time-trigger',
        attributes: { 'data-birth-time-trigger': '', 'aria-haspopup': 'dialog' },
        iconHtml: icon('clock'), trailingHtml: icon('arrow'),
        contentHtml: '<span>出生时间</span><span class="up-birth-time-value" data-birth-time-value>选择时分</span>',
      })}
    </div>
    <p id="${id}-error" class="up-inline-error up-birth-datetime-error" data-birth-datetime-error role="alert" hidden></p>
  </section>`;
}

export function mountProductBirthDateTimeFields(fields, {
  value = {}, onChange = () => {}, onOverlayChange = () => {},
} = {}) {
  const entry = fields.querySelector('[data-birth-datetime-entry]');
  const dateInput = fields.querySelector('[data-birth-datetime-inline]');
  const timeTrigger = fields.querySelector('[data-birth-time-trigger]');
  const timeValue = fields.querySelector('[data-birth-time-value]');
  const radios = [...fields.querySelectorAll('[name="birthDateTimeCalendar"]')];
  const error = fields.querySelector('[data-birth-datetime-error]');
  const { directText, dateText = directText, timeText, ...initial } = draftFromValue(value);
  const calendarDrafts = new Map();
  let draft = initial;
  let dateDirty = typeof dateText === 'string';
  let clock = timeText ?? formatUiTime(initial.hour, initial.minute) ?? '';
  let timeUnknown = initial.timeUnknown === true;
  let editor = null;
  let attempted = false;

  function readDate() {
    return dateDirty ? readQuick(dateInput.value, draft)
      : { ...readDateDraft(draft.calendarType, draft), draft };
  }

  function read({ showErrors = false, focus = false } = {}) {
    if (showErrors || focus) attempted = true;
    const date = readDate();
    const { hour, minute } = timeInputParts(clock);
    const birthTime = formatUiTime(hour, minute);
    const timeIssue = !timeUnknown && !birthTime;
    const invalidField = attempted && (date.issue ? dateInput : timeIssue ? timeTrigger : null);
    const message = invalidField === dateInput
      ? (date.issue.missing ? '请填写出生日期。' : date.issue.message)
      : invalidField === timeTrigger
        ? (normalize(clock) ? '出生时间无效，请重新选择时分。' : '请选择出生时间。')
        : '';
    const label = timeUnknown ? '时辰不详' : birthTime || '选择时分';
    if (timeValue.textContent !== label) timeValue.textContent = label;
    timeValue.classList.toggle('is-empty', !timeUnknown && !birthTime);
    error.hidden = !message;
    if (error.textContent !== message) error.textContent = message;
    for (const input of [dateInput, timeTrigger]) {
      input.setAttribute('aria-invalid', String(invalidField === input));
      if (invalidField === input) input.setAttribute('aria-describedby', error.id);
      else input.removeAttribute('aria-describedby');
    }
    if (invalidField && focus) {
      invalidField.focus({ preventScroll: true });
      invalidField.scrollIntoView({ block: 'center' });
    }
    return {
      value: date.value && !timeIssue ? { ...date.value, birthTime: timeUnknown ? null : birthTime } : null,
      timeUnknown,
      draft: {
        ...draft, dateText: dateDirty ? dateInput.value : undefined,
        hour, minute, timeText: clock, timeUnknown,
      },
    };
  }

  function writeDate() {
    radios.forEach(radio => { radio.checked = radio.value === draft.calendarType; });
    const { value: confirmed } = readDateDraft(draft.calendarType, draft);
    dateInput.value = confirmed ? displayDate(confirmed) : '';
    dateInput.toggleAttribute('data-birth-date-wide', confirmed?.calendarType === 'lunar');
  }

  function writePastedTime(parts) {
    clock = `${pad(parts.hour)}:${pad(parts.minute)}`;
    timeUnknown = false;
    if (!formatUiTime(parts.hour, parts.minute)) attempted = true;
  }

  function commitDate() {
    if (!dateDirty) return;
    const result = readDate();
    if (result.value) {
      if (result.pastedTime) writePastedTime(result.draft);
      draft = result.draft;
      dateDirty = false;
      writeDate();
    } else if (normalize(dateInput.value)) attempted = true;
    onChange(read());
  }

  dateInput.oninput = () => {
    dateDirty = true;
    const result = readDate();
    if (result.value && result.pastedTime) writePastedTime(result.draft);
    onChange(read());
  };
  dateInput.onfocus = () => {
    if (!dateDirty && dateInput.value) dateInput.select();
  };
  dateInput.onblur = commitDate;
  dateInput.onkeydown = event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    dateInput.blur();
  };

  function changeCalendar(next) {
    if (next === draft.calendarType) return;
    const current = readDate();
    calendarDrafts.set(draft.calendarType, { draft, text: dateDirty ? dateInput.value : undefined, incomplete: Boolean(current.issue) });
    const saved = calendarDrafts.get(next);
    const converted = current.value && (next === 'lunar'
      ? { year: current.value.lunarYear, month: current.value.lunarMonth, day: current.value.lunarDay, isLeapMonth: current.value.lunarLeapMonth }
      : solarParts(current.value.birthDate));
    const canConvert = converted && !partIssue(dateParts[0], converted.year);
    const restoreDraft = saved && (!canConvert || (saved.incomplete && normalize(saved.text)));
    draft = { ...(restoreDraft ? saved.draft : canConvert ? converted : {}), calendarType: next };
    dateDirty = restoreDraft && typeof saved.text === 'string';
    attempted = false;
    if (dateDirty) dateInput.value = saved.text;
    else writeDate();
    onChange(read());
  }

  radios.forEach(radio => { radio.onchange = () => changeCalendar(radio.value); });

  function closeEditor() {
    editor = null;
    onOverlayChange(null);
  }

  for (const trigger of [entry, timeTrigger]) {
    trigger.onpointerdown = event => {
      if (event.pointerType === 'touch' && dateInput === fields.ownerDocument.activeElement) event.preventDefault();
    };
  }

  entry.onclick = () => {
    if (editor) return;
    entry.focus({ preventScroll: true });
    editor = openBirthDateSheet({ ...draft, hour: undefined, minute: undefined }, {
      onConfirm(next) {
        if (next.hour !== undefined) writePastedTime(next);
        draft = next;
        dateDirty = false;
        writeDate();
        onChange(read());
      },
      onClose: closeEditor,
    });
    onOverlayChange(() => editor?.close());
  };

  timeTrigger.onclick = () => {
    if (editor) return;
    timeTrigger.focus({ preventScroll: true });
    const { hour, minute } = timeInputParts(clock);
    editor = openProductBirthTimeWheel({
      time: formatUiTime(hour, minute) ?? '',
      unknown: timeUnknown,
      onConfirm(next) {
        clock = next;
        timeUnknown = false;
        onChange(read());
      },
      onUnknown() {
        timeUnknown = true;
        onChange(read());
      },
      onClose: closeEditor,
    });
    onOverlayChange(() => editor?.close());
  };

  if (dateDirty) dateInput.value = dateText;
  else writeDate();
  read();
  return { read, destroy() { editor?.destroy(); } };
}

function dayLimit(calendar, draft) {
  const { year, month, isLeapMonth } = draft;
  if (partIssue(dateParts[0], year) || partIssue(dateParts[1], month)) return 31;
  if (calendar === 'solar') return getSolarDayCount(year, month);
  return getLunarMonthOptions(year).find(option => option.value === Number(month) && option.isLeapMonth === (isLeapMonth === true))?.days ?? 31;
}

function optionsFor(part, calendar, draft) {
  const options = wheelOptions[part.name];
  return part.name === 'day' ? options.slice(0, dayLimit(calendar, draft) + 1) : options;
}

function wheelValue(part, draft) {
  const text = normalize(draft[part.name]);
  return text ? text.padStart(part.digits, '0') : '';
}

function openBirthDateSheet(initial, { onConfirm, onClose }) {
  const id = `up-datetime-edit-${++sequence}`;
  let calendar = initial.calendarType;
  let draft = { ...initial };

  return openUiSheet({
    title: '选择出生日期',
    description: calendarName(calendar),
    onClose,
    contentHtml: `<form class="up-birth-datetime-editor" novalidate>
      <div class="up-birth-datetime-wheels" aria-label="滚动选择出生日期" role="group">
        ${dateParts.map(part => renderUiWheel({ name: part.name, label: part.label, options: optionsFor(part, calendar, draft), value: wheelValue(part, draft) })).join('')}
      </div>
      <div data-birth-datetime-leap hidden>${renderUiSwitch({
        id: `${id}-leap`, name: 'birthDateTimeLeapMonth', label: '闰月', checked: draft.isLeapMonth,
      })}</div>
      <p class="up-birth-datetime-preview" data-birth-datetime-preview role="status" hidden></p>
      ${renderUiField({
        id: `${id}-quick`, name: 'birthDateTimeQuick', placeholder: '快速输入，如 20010203',
        attributes: { 'data-birth-datetime-quick': '', inputmode: 'numeric', enterkeyhint: 'done', autocomplete: 'off', 'aria-label': '快速输入日期' },
      })}
      <p id="${id}-error" class="up-inline-error up-birth-datetime-error" data-birth-datetime-sheet-error role="alert" hidden></p>
    </form>`,
    footerHtml: renderUiButton({ label: '完成', variant: 'primary', block: true, attributes: { 'data-birth-datetime-confirm': '' } }),
    onMount(sheet) {
      sheet.panel.classList.add('up-birth-datetime-sheet');
      const form = sheet.body.querySelector('form');
      const quick = form.querySelector('[data-birth-datetime-quick]');
      const leapRow = form.querySelector('[data-birth-datetime-leap]');
      const leapInput = leapRow.querySelector('input');
      const calendarLabel = sheet.panel.querySelector('.up-overlay-heading > p');
      const preview = form.querySelector('[data-birth-datetime-preview]');
      const error = form.querySelector('[data-birth-datetime-sheet-error]');
      const confirm = sheet.actions.querySelector('[data-birth-datetime-confirm]');
      const wheels = Object.fromEntries(dateParts.map(part => [
        part.name, mountUiWheel(form.querySelector(`[data-ui-wheel="${part.name}"]`), {
          onChange(value) { changePart(part.name, value); },
        }),
      ]));
      let quickIssue = '';

      function showError(message = '', inputIssue = false) {
        error.hidden = !message;
        if (error.textContent !== message) error.textContent = message;
        quick.setAttribute('aria-invalid', String(inputIssue));
        if (inputIssue) quick.setAttribute('aria-describedby', error.id);
        else quick.removeAttribute('aria-describedby');
      }

      function canChooseLeap() {
        return calendar === 'lunar' && !partIssue(dateParts[0], draft.year) && !partIssue(dateParts[1], draft.month)
          && getLunarMonthOptions(draft.year).some(option => option.value === Number(draft.month) && option.isLeapMonth);
      }

      function updatePreview() {
        leapRow.hidden = !canChooseLeap();
        leapInput.checked = draft.isLeapMonth === true;
        const { birthDate, lunar } = dateResult(calendar, draft);
        const time = formatUiTime(draft.hour, draft.minute);
        const text = [
          birthDate && calendar === 'lunar' ? `对应公历 ${birthDate}` : '',
          !birthDate || calendar === 'lunar' ? '' : formatLunarDate(lunar),
          time ? `同时填入 ${time}` : '',
        ].filter(Boolean).join(' · ');
        preview.hidden = !text;
        if (preview.textContent !== text) preview.textContent = text;
      }

      function syncDays() {
        if (Number(draft.day) > dayLimit(calendar, draft)) draft.day = '';
        wheels.day.setOptions(optionsFor(dateParts[2], calendar, draft), wheelValue(dateParts[2], draft));
      }

      function writeWheels() {
        for (const part of dateParts) {
          if (part.name === 'day') syncDays();
          else wheels[part.name].setValue(wheelValue(part, draft));
        }
        updatePreview();
      }

      function clearQuick() {
        quick.value = '';
        quickIssue = '';
        showError();
      }

      function changePart(name, value) {
        if (normalize(draft[name]) === value) return;
        draft[name] = value;
        clearQuick();
        if (name === 'year' || name === 'month') {
          if (!canChooseLeap()) draft.isLeapMonth = false;
          syncDays();
        }
        updatePreview();
      }

      function applyQuick({ showIncomplete = false } = {}) {
        const text = normalize(quick.value);
        quickIssue = '';
        if (!text) { showError(); return; }
        const result = readQuick(text, draft);
        const invalidTime = result.pastedTime && !formatUiTime(result.draft.hour, result.draft.minute);
        if (result.issue || invalidTime) {
          quickIssue = result.issue?.message || '粘贴的出生时间无效，请核对时分。';
          const showIssue = showIncomplete || text.length >= 8;
          showError(showIssue ? quickIssue : '', showIssue);
          return;
        }
        draft = result.draft;
        calendar = draft.calendarType;
        calendarLabel.textContent = calendarName(calendar);
        showError();
        writeWheels();
      }

      function complete() {
        const selection = Object.fromEntries(dateParts.map(({ name }) => [name, wheels[name].getValue()]));
        const wheelsEdited = dateParts.some(part => selection[part.name] !== wheelValue(part, draft));
        if (normalize(quick.value) && !wheelsEdited) {
          applyQuick({ showIncomplete: true });
          if (quickIssue) { quick.focus(); return; }
        } else {
          clearQuick();
          draft = { ...draft, ...selection };
          if (!canChooseLeap()) draft.isLeapMonth = false;
          syncDays();
          updatePreview();
        }
        const { issue } = readDateDraft(calendar, draft);
        if (issue) {
          showError(issue.missing ? `请选择${dateParts.find(part => part.name === issue.field).label}。` : issue.message);
          error.scrollIntoView({ block: 'nearest' });
          return;
        }
        if (sheet.close('confirm')) onConfirm(draft);
      }

      quick.addEventListener('input', event => {
        if (!event.isComposing) applyQuick();
      });
      quick.addEventListener('compositionend', () => applyQuick());
      form.addEventListener('submit', event => { event.preventDefault(); complete(); });
      confirm.addEventListener('click', complete);
      leapInput.onchange = () => {
        draft.isLeapMonth = leapInput.checked;
        clearQuick();
        syncDays();
        updatePreview();
      };
      updatePreview();
      return () => Object.values(wheels).forEach(wheel => wheel.destroy());
    },
  });
}

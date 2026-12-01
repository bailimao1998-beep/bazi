import { formatLunarDay, getLunarMonthOptions, getSolarDayCount } from '../../../domain/bazi/calendar/lunarCalendar.js';
import { openUiSheet } from './overlay.js';
import { renderUiButton, renderUiField } from './primitives.js';

let sequence = 0;
const normalize = value => String(value ?? '').normalize('NFKC').trim();
const supportsYear = value => /^\d{4}$/.test(value) && Number(value) >= 1900 && Number(value) <= 2100;

function monthOptions(calendar, year) {
  if (!supportsYear(year)) return [];
  if (calendar === 'lunar') return getLunarMonthOptions(year);
  return Array.from({ length: 12 }, (_, index) => {
    const value = index + 1;
    return { value, label: `${value}月`, isLeapMonth: false, days: getSolarDayCount(year, value) };
  });
}

export function openProductBirthDateEditor({ calendar, draft = {}, validateDate, parsePastedDateTime, onConfirm, onPaste, onClose } = {}) {
  const id = `up-birth-date-${++sequence}`;
  const lunar = calendar === 'lunar';
  const yearField = renderUiField({
    id: `${id}-year`, label: '年份', name: 'year', value: draft.year ?? '', placeholder: '四位年份',
    attributes: { 'data-birth-date-year': '', 'aria-required': 'true', inputmode: 'numeric', maxlength: 4, enterkeyhint: 'next', autocomplete: 'off' },
  });
  const stageButton = (stage, label) => renderUiButton({
    label, size: 'compact', className: 'up-birth-date-stage',
    attributes: { 'data-birth-date-stage': stage, 'aria-controls': `${id}-choices`, 'aria-expanded': 'false' },
  });
  return openUiSheet({
    title: '出生日期', description: lunar ? '农历' : '公历', onClose,
    initialFocus: supportsYear(normalize(draft.year)) ? undefined : '[data-birth-date-year]',
    contentHtml: `<form class="up-birth-date-editor" novalidate>
      <div class="up-birth-date-entry">${yearField}${stageButton('month', '选月份')}${stageButton('day', '选日期')}</div>
      <p id="${id}-error" data-birth-date-error class="up-inline-error" role="status" hidden></p>
      <div id="${id}-choices" class="up-birth-date-choices" data-birth-date-choices role="group" hidden></div>
    </form>`,
    footerHtml: renderUiButton({ label: '完成', variant: 'primary', block: true, attributes: { 'data-birth-date-confirm': '' } }),
    onMount(sheet) {
      sheet.panel.classList.add('up-birth-date-sheet');
      const form = sheet.body.querySelector('form');
      const yearInput = form.querySelector('[data-birth-date-year]');
      const monthButton = form.querySelector('[data-birth-date-stage="month"]');
      const dayButton = form.querySelector('[data-birth-date-stage="day"]');
      const choices = form.querySelector('[data-birth-date-choices]');
      const error = form.querySelector('[data-birth-date-error]');
      const confirm = sheet.actions.querySelector('[data-birth-date-confirm]');
      let month = Number(draft.month) || 0;
      let day = Number(draft.day) || 0;
      let isLeapMonth = lunar && draft.isLeapMonth === true;
      let stage = day ? 'day' : 'month';
      let months = [];
      let selectedMonth;

      const read = () => ({ year: normalize(yearInput.value), month: month || '', day: day || '', isLeapMonth });
      const dayLabel = value => lunar ? formatLunarDay(value) : `${value}日`;

      function showIssue(issue) {
        error.hidden = !issue;
        error.textContent = issue?.message || '';
        if (issue?.field === 'year') {
          yearInput.setAttribute('aria-invalid', 'true');
          yearInput.setAttribute('aria-describedby', error.id);
        } else {
          yearInput.removeAttribute('aria-invalid');
          yearInput.removeAttribute('aria-describedby');
        }
      }

      function update({ focusChoice = false } = {}) {
        const entry = read();
        months = monthOptions(calendar, entry.year);
        selectedMonth = months.find(option => option.value === month && option.isLeapMonth === isLeapMonth);
        if (!selectedMonth) stage = 'month';

        monthButton.disabled = !months.length;
        dayButton.disabled = !selectedMonth;
        monthButton.querySelector('.up-button__label').textContent = selectedMonth?.label || '选月份';
        dayButton.querySelector('.up-button__label').textContent = selectedMonth && day > 0 && day <= selectedMonth.days ? dayLabel(day) : '选日期';
        monthButton.setAttribute('aria-expanded', String(Boolean(months.length) && stage === 'month'));
        dayButton.setAttribute('aria-expanded', String(Boolean(selectedMonth) && stage === 'day'));

        choices.hidden = !months.length;
        choices.dataset.birthDateChoices = stage;
        choices.setAttribute('aria-label', stage === 'month' ? '选择月份' : '选择日期，选中后完成');
        confirm.disabled = !validateDate(calendar, entry).birthDate;

        if (stage === 'month') {
          choices.innerHTML = months.map(option => renderUiButton({
            label: option.label, size: 'compact',
            attributes: { 'data-birth-date-month': option.value, 'data-birth-date-leap': option.isLeapMonth ? '' : undefined, 'aria-pressed': option === selectedMonth },
          })).join('');
        } else {
          choices.innerHTML = Array.from({ length: selectedMonth.days }, (_, index) => index + 1).map(value => renderUiButton({
            label: dayLabel(value), size: 'compact',
            attributes: { 'data-birth-date-day': value, 'aria-pressed': value === day },
          })).join('');
        }
        if (focusChoice) (choices.querySelector('[aria-pressed="true"]') || choices.querySelector('button'))?.focus();
      }

      function finish() {
        const entry = read();
        const result = validateDate(calendar, entry);
        if (!result.birthDate) { showIssue(result.issue); return; }
        if (sheet.close('confirm')) onConfirm?.(entry);
      }

      yearInput.addEventListener('focus', () => yearInput.select());
      yearInput.addEventListener('input', () => {
        const year = normalize(yearInput.value);
        showIssue(year.length === 4 && !supportsYear(year) ? { field: 'year', message: '年份请输入 1900–2100。' } : null);
        update();
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!months.length) { showIssue(validateDate(calendar, read()).issue); return; }
        update({ focusChoice: true });
      });
      yearInput.addEventListener('paste', event => {
        const pasted = parsePastedDateTime?.(event.clipboardData?.getData('text'));
        if (!pasted || !onPaste) return;
        event.preventDefault();
        const pastedCalendar = pasted.calendar ? (pasted.calendar === '农历' ? 'lunar' : 'solar') : calendar;
        const result = validateDate(pastedCalendar, pasted);
        if (!result.birthDate) { showIssue(result.issue); return; }
        if (sheet.close('paste')) onPaste(pasted);
      });
      form.addEventListener('pointerdown', event => {
        if (event.pointerType === 'touch' && yearInput === form.ownerDocument.activeElement
            && event.target.closest('button:not(:disabled)')) {
          // Keep the month or day under the finger until its click is handled.
          event.preventDefault();
        }
      });
      form.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button || button.disabled) return;
        yearInput.blur();
        const { birthDateStage, birthDateMonth, birthDateDay } = button.dataset;
        showIssue(null);
        if (birthDateStage) stage = birthDateStage;
        if (birthDateMonth) {
          month = Number(birthDateMonth);
          isLeapMonth = button.hasAttribute('data-birth-date-leap');
          const option = months.find(item => item.value === month && item.isLeapMonth === isLeapMonth);
          if (day > option.days) day = 0;
          stage = 'day';
        }
        if (birthDateDay) {
          day = Number(birthDateDay);
          finish();
          return;
        }
        update({ focusChoice: event.detail === 0 });
      });
      confirm.addEventListener('click', finish);
      update();
    },
  });
}

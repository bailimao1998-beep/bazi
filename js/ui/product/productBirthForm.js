import { productMessage } from './productContent.js';
import { formatLunarDate, formatLunarDay, getLunarMonthOptions, getSolarDayCount, lunarToSolar, solarToLunar } from '../../domain/bazi/calendar/lunarCalendar.js';
import { resolveTransitSelection } from '../../domain/transit/currentTransitSelection.js';
import { findLocation } from '../../shared/locationCatalog.js';
import { e } from './productViewHelpers.js';
import { icon } from './productIcons.js';
import { renderUiButton, renderUiField, renderUiSegmented, renderUiSwitch } from './components/primitives.js';
import { renderUiDisclosure, mountUiCompositions } from './components/compositions.js';
import { renderUiSelect, renderUiTimeField, setUiSelectOptions, mountUiControls } from './components/controls.js';
import { openProductLocationPicker, locationLabel, locationKey } from './productLocationPicker.js';


const validYear = value => /^\d{4}$/.test(String(value)) && Number(value) >= 1900 && Number(value) <= 2100;
const monthOptions = year => validYear(year) ? getLunarMonthOptions(Number(year)) : [];

export function productBirthDateReview(values = {}) {
  let birthDate;
  if (values.calendarType === 'lunar') {
    if (!validYear(values.lunarYear) || !values.lunarMonth || !values.lunarDay) return null;
    birthDate = lunarToSolar({ year: Number(values.lunarYear), month: Number(values.lunarMonth), day: Number(values.lunarDay), isLeapMonth: values.lunarLeapMonth === true });
  } else if (values.solarYear !== undefined || values.solarMonth !== undefined || values.solarDay !== undefined) {
    if (!validYear(values.solarYear) || !values.solarMonth || !values.solarDay) return null;
    birthDate = `${values.solarYear}-${String(values.solarMonth).padStart(2, '0')}-${String(values.solarDay).padStart(2, '0')}`;
  } else birthDate = String(values.birthDate || '');
  if (!birthDate) return null;
  const lunar = solarToLunar(birthDate);
  return { birthDate, lunar, solarLabel: `公历 ${birthDate.replace('-', '年').replace('-', '月')}日`, lunarLabel: formatLunarDate(lunar) };
}

export function productBirthTimeReview(value = '') {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return '';
  const hour = Number(value.slice(0, 2));
  const period = hour < 5 ? '凌晨' : hour < 9 ? '清晨' : hour < 12 ? '上午' : hour < 13 ? '中午' : hour < 18 ? '下午' : '晚间';
  return `${value} · ${period}${hour === 23 ? '（晚子时）' : ''}`;
}

export function resolveProductBirthLocation(values, catalog = {}) {
  const records = (catalog.cities || []).filter(item => item.province === values.birthProvince);
  if (values.selectedLocation) return records.find(item => locationKey(item) === locationKey(values.selectedLocation)) || null;
  if (values.birthLongitude != null && values.birthLatitude != null) {
    const exact = records.filter(item => Number(item.longitude) === Number(values.birthLongitude) && Number(item.latitude) === Number(values.birthLatitude));
    const named = exact.find(item => item.name === values.birthplace || item.fullName === values.birthplace);
    if (named || exact.length === 1) return named || exact[0];
  }
  return findLocation(catalog, values);
}

// Collection only: reuse the original calendar, coordinates and transit defaults.
export function buildProductBirthInput(values, locationCatalog = {}) {
  let birthDate = String(values.birthDate || '');
  if (values.calendarType === 'lunar') {
    if (!values.lunarYear || !values.lunarMonth || !values.lunarDay) throw new Error('请完整填写农历出生日期。');
    birthDate = lunarToSolar({ year: Number(values.lunarYear), month: Number(values.lunarMonth), day: Number(values.lunarDay), isLeapMonth: values.lunarLeapMonth === true });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) throw new Error('请选择实际出生日期。');
  const lunar = solarToLunar(birthDate), birthTime = String(values.birthTime || '');
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(birthTime)) throw new Error('请填写实际出生时间。');
  if (!['male', 'female'].includes(values.gender)) throw new Error('请选择用于排盘的性别。');
  const location = resolveProductBirthLocation(values, locationCatalog);
  if (!location || !values.birthProvince || !values.birthplace || location.province !== values.birthProvince) throw new Error('请选择完整的出生地。');
  return {
    name: String(values.name || '').trim(), calendarType: values.calendarType === 'lunar' ? 'lunar' : 'solar', birthDate, birthTime, gender: values.gender,
    lunarYear: lunar.year, lunarMonth: lunar.month, lunarDay: lunar.day, lunarLeapMonth: lunar.isLeapMonth,
    birthProvince: location.province, birthplace: location.name,
    birthLongitude: location.longitude ?? null, birthLatitude: location.latitude ?? null, standardMeridian: location.standardMeridian ?? 120,
    ...resolveTransitSelection(values), trueSolarTime: values.trueSolarTime !== false, preInterpretNatalAi: false,
  };
}

export function renderProductBirthForm(root, { initialValue = {}, locationCatalog = {}, editing = false, error = '', onChange = () => {}, onSubmit = () => {}, onOverlayChange = () => {} } = {}) {
  let state = { name: '', calendarType: 'solar', birthDate: '', birthTime: '', gender: '', birthProvince: '', birthplace: '', trueSolarTime: true, ...initialValue };
  let picker = null, submitting = false, destroyed = false, unmountControls = () => {}, unmountCompositions = () => {};
  if (state.birthDate && !state.solarYear) {
    const [year, month, day] = state.birthDate.split('-');
    Object.assign(state, { solarYear: year, solarMonth: Number(month), solarDay: Number(day) });
  }
  if (state.birthDate && !state.lunarYear) {
    try { assignLunar(solarToLunar(state.birthDate)); } catch { /* Checked on submission. */ }
  }
  state.selectedLocation ||= resolveProductBirthLocation(state, locationCatalog) || null;

  function assignLunar(lunar) {
    Object.assign(state, { lunarYear: lunar.year, lunarMonth: lunar.month, lunarDay: lunar.day, lunarLeapMonth: lunar.isLeapMonth });
  }
  function capture(calendarOverride) {
    const form = root.querySelector('form'), data = new FormData(form);
    const calendarType = calendarOverride || String(data.get('calendarType'));
    state = { ...state, name: String(data.get('name') || ''), gender: String(data.get('gender') || ''), calendarType, birthTime: String(data.get('birthTime') || ''), trueSolarTime: data.has('trueSolarTime') };
    if (calendarType === 'solar') Object.assign(state, { solarYear: String(data.get('solarYear') || ''), solarMonth: Number(data.get('solarMonth')) || undefined, solarDay: Number(data.get('solarDay')) || undefined });
    else {
      const [month, leap] = String(data.get('lunarMonth') || '').split('|');
      Object.assign(state, { lunarYear: String(data.get('lunarYear') || ''), lunarMonth: Number(month) || undefined, lunarDay: Number(data.get('lunarDay')) || undefined, lunarLeapMonth: leap === '1' });
    }
    // Switching calendars converts a complete date; incomplete choices remain incomplete.
    try {
      const review = productBirthDateReview(state);
      state.birthDate = review?.birthDate || '';
      if (review) {
        if (calendarType === 'solar') assignLunar(review.lunar);
        else { const [year, month, day] = review.birthDate.split('-'); Object.assign(state, { solarYear: year, solarMonth: Number(month), solarDay: Number(day) }); }
      }
    } catch { state.birthDate = ''; }
    form.elements.birthDate.value = state.birthDate;
    onChange({ ...state });
    return state;
  }
  function dateChoices() {
    if (state.calendarType === 'lunar') {
      const months = monthOptions(state.lunarYear), key = state.lunarMonth ? `${state.lunarMonth}|${state.lunarLeapMonth ? 1 : 0}` : '';
      return { months: months.map(m => ({ value: `${m.value}|${m.isLeapMonth ? 1 : 0}`, label: m.label })), key, day: state.lunarDay, days: months.find(m => `${m.value}|${m.isLeapMonth ? 1 : 0}` === key)?.days || 0 };
    }
    return { months: Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: `${i + 1}月` })), key: state.solarMonth, day: state.solarDay, days: validYear(state.solarYear) && state.solarMonth ? getSolarDayCount(state.solarYear, state.solarMonth) : 31 };
  }
  function updateDateOptions() {
    const form = root.querySelector('form'), lunar = state.calendarType === 'lunar';
    const year = form.elements[lunar ? 'lunarYear' : 'solarYear'].value;
    if (!validYear(year)) return; // Do not discard the other fields while the year is being typed.
    const monthName = lunar ? 'lunarMonth' : 'solarMonth', dayName = lunar ? 'lunarDay' : 'solarDay';
    const monthControl = form.elements[monthName], dayControl = form.elements[dayName];
    const oldMonth = monthControl.value, oldDay = dayControl.value;
    if (lunar) {
      const months = monthOptions(year);
      setUiSelectOptions(monthControl, months.map(m => ({value: `${m.value}|${m.isLeapMonth ? 1 : 0}`, label: m.label})), oldMonth);
    }
    const month = monthControl.value;
    const days = lunar ? monthOptions(year).find(m => `${m.value}|${m.isLeapMonth ? 1 : 0}` === month)?.days || 0 : month ? getSolarDayCount(year, month) : 31;
    setUiSelectOptions(dayControl, Array.from({ length: days }, (_, i) => ({ value: i + 1, label: lunar ? formatLunarDay(i + 1) : `${i + 1}日` })), oldDay);
    const invalidated = Boolean(oldMonth && !monthControl.value || oldDay && !dayControl.value);
    if (invalidated) showFieldError('birthDate', '这一天不在当前年月中，请重新选择，不会自动改成其他日期。');
    return invalidated;
  }
  function showFieldError(field, message) {
    const node = root.querySelector(`[data-birth-error="${field}"]`);
    if (node) { node.textContent = message; node.hidden = !message; }
    root.querySelectorAll(`[data-birth-field="${field}"]`).forEach(input => { if (message) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); });
  }
  function updateReview() {
    if (destroyed) return;
    const form = root.querySelector('form');
    let date;
    try { date = productBirthDateReview(state); } catch { /* Keep missing/invalid dates explicit. */ }
    const review = root.querySelector('#productBirthDateReview');
    review.textContent = date ? `${date.solarLabel} · ${date.lunarLabel}` : '可直接输入年份；公历与农历会同步换算供核对。';
    root.querySelector('#productBirthTimeReview').textContent = productBirthTimeReview(state.birthTime) || '填写出生记录上的钟表时间，使用24小时制。';
    root.querySelector('#productBirthSolarStatus').textContent = state.trueSolarTime ? '真太阳时已开启' : '使用标准时间';
    root.querySelector('#productBirthSummary').textContent = [state.gender === 'male' ? '男' : state.gender === 'female' ? '女' : '待选性别', date ? date.birthDate : '待填生日', state.birthTime || '待填时间', state.selectedLocation ? locationLabel(state.selectedLocation) : '待选出生地'].join(' · ');
    form.elements.birthProvince.value = state.birthProvince || '';
    form.elements.birthplace.value = state.birthplace || '';
    root.querySelector('#productBirthLocationValue').textContent = state.selectedLocation ? locationLabel(state.selectedLocation) : '搜索或选择出生地';
    root.querySelector('#productBirthLocationValue').classList.toggle('is-empty', !state.selectedLocation);
  }
  function focusError(field) {
    const input = root.querySelector(`[data-birth-field="${field}"]`);
    input?.focus({ preventScroll: true });
    input?.scrollIntoView({ block: 'center', behavior: 'auto' });
  }
  function openLocation() {
    capture();
    if (picker) return;
    picker = openProductLocationPicker({ catalog: locationCatalog, selected: { birthProvince: state.birthProvince, birthplace: state.birthplace, selectedLocation: state.selectedLocation }, onSelect(location) {
      state.selectedLocation = location;
      state.birthProvince = location.province; state.birthplace = location.name;
      onChange({ ...state }); showFieldError('birthplace', ''); updateReview();
    }, onClose() { picker = null; onOverlayChange(null); } });
    onOverlayChange(() => picker?.close());
  }
  function draw() {
    unmountControls(); unmountCompositions();
    const lunar = state.calendarType === 'lunar', choices = dateChoices();
    const yearName = lunar ? 'lunarYear' : 'solarYear', monthName = lunar ? 'lunarMonth' : 'solarMonth', dayName = lunar ? 'lunarDay' : 'solarDay';
    root.innerHTML = `<form id="productBirthEntry" class="birth-form p-birth-native" data-calendar="${state.calendarType}" novalidate>
      <section class="p-birth-section"><div class="p-birth-section-heading"><span>01</span><h2>基本资料</h2></div>
        ${renderUiField({name:'name',label:'称呼 · 选填',value:state.name,placeholder:'例如：小林',attributes:{maxlength:100,autocomplete:'off'}})}
        <div class="p-birth-gender"><span class="birth-control-label" id="productGenderLabel">性别</span>${renderUiSegmented({name:'gender',label:'性别',value:state.gender,options:[{value:'male',label:'男',attributes:{'data-birth-field':'gender'}},{value:'female',label:'女',attributes:{'data-birth-field':'gender'}}]})}</div><p class="p-birth-field-error" data-birth-error="gender" role="status" hidden></p>
      </section>
      <section class="p-birth-section"><div class="p-birth-section-heading"><span>02</span><h2>出生日期与时间</h2></div>
        <div class="p-birth-calendar"><span class="birth-control-label">出生历法</span>${renderUiSegmented({name:'calendarType',label:'出生历法',value:state.calendarType,options:[{value:'solar',label:'公历'},{value:'lunar',label:'农历'}]})}</div>
        <div class="p-date-grid">${renderUiField({name:yearName,label:'年',value:state[yearName] || '',placeholder:'出生年份',required:true,attributes:{'data-birth-field':'birthDate',inputmode:'numeric',maxlength:4,pattern:'[0-9]{4}',autocomplete:'off','aria-label':`${lunar?'农历':'公历'}出生年份`}})}<div class="up-field"><span class="up-field__label">月</span>${renderUiSelect({name:monthName,label:'出生月份',layout:'grid',value:choices.key,options:choices.months,placeholder:'选择月',attributes:{'data-birth-field':'birthDate'}})}</div><div class="up-field"><span class="up-field__label">日</span>${renderUiSelect({name:dayName,label:'出生日期',layout:'grid',value:choices.day,options:Array.from({length:choices.days},(_,i)=>({value:i+1,label:lunar?formatLunarDay(i+1):`${i+1}日`})),placeholder:'选择日',attributes:{'data-birth-field':'birthDate'}})}</div></div>
        <input type="hidden" name="birthDate" value="${e(state.birthDate)}" /><p class="p-birth-field-error" data-birth-error="birthDate" role="status" hidden></p><p class="p-birth-review" id="productBirthDateReview" aria-live="polite"></p>
        <div class="up-field p-birth-time"><span class="up-field__label">出生时间</span>${renderUiTimeField({value:state.birthTime,attributes:{'data-birth-field':'birthTime'}})}</div><p class="p-birth-field-error" data-birth-error="birthTime" role="status" hidden></p><p class="p-birth-review" id="productBirthTimeReview" aria-live="polite"></p>
      </section>
      <section class="p-birth-section"><div class="p-birth-section-heading"><span>03</span><h2>出生地与排盘选项</h2></div>
        ${renderUiButton({className:'p-birth-location-trigger',variant:'ghost',attributes:{id:'productBirthLocation','data-birth-field':'birthplace','aria-haspopup':'dialog'},contentHtml:`<span class="p-entry-icon">${icon('search')}</span><span><small>出生地</small><b id="productBirthLocationValue"></b></span>${icon('arrow')}`})}<input type="hidden" name="birthProvince" value="${e(state.birthProvince)}" /><input type="hidden" name="birthplace" value="${e(state.birthplace)}" /><p class="p-birth-field-error" data-birth-error="birthplace" role="status" hidden></p><p class="p-birth-review">请填写出生时所在地点。</p>
        ${renderUiDisclosure({className:'p-birth-options',summaryHtml:'<span>排盘选项</span><small id="productBirthSolarStatus"></small>',contentHtml:renderUiSwitch({name:'trueSolarTime',label:'使用真太阳时校正',checked:state.trueSolarTime,description:'根据出生地校正钟表时间，结果分别显示原始时刻与实际排盘时刻。'})+'<p>晚子时、节气与夏令时沿用现有排盘口径；出生时间不清楚时，请先核实资料。</p>'})}
      </section>
      <p class="p-error" id="productBirthSubmitError" role="alert" ${error ? '' : 'hidden'}>${e(error)}</p>
      <div class="p-birth-submit"><p id="productBirthSummary"></p>${renderUiButton({type:'submit',variant:'primary',block:true,label:editing?'另存为新命盘':'开始排盘',trailingHtml:icon('arrow'),className:'p-primary p-full'})}<small>完成后保存到本机档案 · 无需调用 AI</small></div>
    </form>`;
    const form = root.querySelector('form');
    form.addEventListener('input', event => {
      if (event.target.name === 'calendarType') return;
      const invalidated = ['solarYear', 'lunarYear'].includes(event.target.name) && updateDateOptions();
      capture(); updateReview();
      const field = event.target.dataset.birthField || event.target.closest('[data-ui-select],[data-ui-time]')?.querySelector('button')?.dataset.birthField;
      if (field && !invalidated) showFieldError(field, '');
      root.querySelector('#productBirthSubmitError').hidden = true;
    });
    form.addEventListener('change', event => {
      if (event.target.name === 'calendarType') {
        // Capture the old calendar's fields before replacing them with their converted counterpart.
        const requested = event.target.value;
        capture(state.calendarType);
        if (!state.birthDate) {
          if (requested === 'solar') Object.assign(state, { solarYear: '', solarMonth: undefined, solarDay: undefined });
          else Object.assign(state, { lunarYear: '', lunarMonth: undefined, lunarDay: undefined, lunarLeapMonth: false });
        }
        state.calendarType = requested; onChange({ ...state }); draw();
        root.querySelector(`[name="calendarType"][value="${requested}"]`).focus({ preventScroll: true });
        return;
      }
      if (['solarMonth', 'lunarMonth', 'solarYear', 'lunarYear'].includes(event.target.name)) updateDateOptions();
      capture(); updateReview();
      form.querySelectorAll('[name="gender"]').forEach(radio => radio.closest('label').classList.toggle('is-active', radio.checked));
    });
    root.querySelector('#productBirthLocation').onclick = openLocation;
    form.addEventListener('submit', async event => {
      event.preventDefault(); if (submitting) return;
      capture();
      const failures = [];
      if (!['male', 'female'].includes(state.gender)) failures.push(['gender', '请选择用于排盘的性别。']);
      if (!state.birthDate) failures.push(['birthDate', '请完整选择有效的出生年月日（1900—2100年）。']);
      if (!productBirthTimeReview(state.birthTime)) failures.push(['birthTime', '请填写实际出生时间，使用24小时制。']);
      if (!state.selectedLocation) failures.push(['birthplace', '请选择完整的出生地。']);
      for (const [field, message] of failures) showFieldError(field, message);
      if (failures.length) { focusError(failures[0][0]); return; }
      try {
        const payload = buildProductBirthInput(state, locationCatalog);
        submitting = true; form.querySelectorAll('input,select,button').forEach(control => { control.disabled = true; }); const submit = form.querySelector('[type="submit"]'); submit.disabled = true; submit.setAttribute('aria-busy', 'true'); submit.querySelector('.up-button__label').textContent = '正在排盘…';
        await onSubmit(payload);
      } catch (failure) {
        if (!destroyed) { const node = root.querySelector('#productBirthSubmitError'); node.textContent = productMessage(failure); node.hidden = false; node.scrollIntoView({ block: 'center' }); }
      } finally {
        submitting = false;
        if (!destroyed && root.contains(form)) { form.querySelectorAll('input,select,button').forEach(control => { control.disabled = false; }); const submit = form.querySelector('[type="submit"]'); submit.disabled = false; submit.removeAttribute('aria-busy'); submit.querySelector('.up-button__label').textContent = editing ? '另存为新命盘' : '开始排盘'; }
      }
    });
    unmountControls = mountUiControls(root); unmountCompositions = mountUiCompositions(root);
    updateReview();
  }
  draw();
  return { destroy() { destroyed = true; unmountControls(); unmountCompositions(); picker?.close(); picker = null; onOverlayChange(null); } };
}

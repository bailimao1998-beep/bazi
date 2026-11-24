import { productMessage } from './productContent.js';
import { formatLunarDate, lunarToSolar, solarToLunar } from '../../domain/bazi/calendar/lunarCalendar.js';
import { resolveTransitSelection } from '../../domain/transit/currentTransitSelection.js';
import { findLocation } from '../../shared/locationCatalog.js';
import { e } from './productViewHelpers.js';
import { icon } from './productIcons.js';
import { renderUiButton, renderUiField, renderUiSegmented, renderUiSwitch } from './components/primitives.js';
import { renderUiDisclosure, mountUiCompositions } from './components/compositions.js';
import { openProductBirthDateTimePicker } from './components/birthDateTimePicker.js';
import { openProductLocationPicker, locationLabel, locationKey } from './productLocationPicker.js';


const validYear = value => /^\d{4}$/.test(String(value)) && Number(value) >= 1900 && Number(value) <= 2100;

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

function birthPickerButton({ id, field, label, image }) {
  return renderUiButton({
    variant: 'secondary',
    className: 'p-birth-picker',
    attributes: {
      id, 'data-birth-field': field, 'aria-haspopup': 'dialog',
      'aria-labelledby': `${id}Label ${id}Value`, 'aria-describedby': `${id}Error`,
    },
    iconHtml: icon(image),
    contentHtml: `<span class="p-birth-picker__label" id="${id}Label">${label}</span><span class="p-birth-picker__value" id="${id}Value"></span>`,
    trailingHtml: icon('arrow'),
  });
}

export function renderProductBirthForm(root, {
  initialValue = {}, locationCatalog = {}, editing = false, error = '',
  onChange = () => {}, onSubmit = () => {}, onOverlayChange = () => {},
} = {}) {
  const state = { name: '', calendarType: 'solar', birthDate: '', birthTime: '', gender: '', birthProvince: '', birthplace: '', trueSolarTime: true, ...initialValue };
  if (state.birthDate && !state.lunarYear) {
    try {
      const lunar = solarToLunar(state.birthDate);
      Object.assign(state, { lunarYear: lunar.year, lunarMonth: lunar.month, lunarDay: lunar.day, lunarLeapMonth: lunar.isLeapMonth });
    } catch { /* Existing invalid data can be corrected in the picker. */ }
  }
  state.selectedLocation ||= resolveProductBirthLocation(state, locationCatalog) || null;
  let picker = null, submitting = false, destroyed = false;

  const submitLabel = editing ? '另存为新命盘' : '开始排盘';
  const dateTimeButton = birthPickerButton({ id: 'productBirthDateTime', field: 'datetime', label: '出生日期和时间', image: 'calendar' });
  const locationButton = birthPickerButton({ id: 'productBirthLocation', field: 'birthplace', label: '出生地', image: 'location' });
  root.innerHTML = `<form id="productBirthEntry" class="birth-form p-birth-native" novalidate>
    <section class="p-birth-section" aria-labelledby="productBirthBasic">
      <div class="p-birth-section-heading"><h2 id="productBirthBasic">基本资料</h2></div>
      ${renderUiField({ name: 'name', label: '称呼（选填）', value: state.name, placeholder: '例如小林', attributes: { maxlength: 100, autocomplete: 'off' } })}
      <div class="p-birth-gender"><span class="birth-control-label">性别</span>${renderUiSegmented({
        name: 'gender', label: '用于排盘的性别', value: state.gender,
        options: [['male', '男'], ['female', '女']].map(([value, label]) => ({ value, label, attributes: { 'data-birth-field': 'gender', 'aria-describedby': 'productBirthGenderError' } })),
      })}</div>
      <p class="p-birth-field-error" id="productBirthGenderError" data-birth-error="gender" role="status" hidden></p>
    </section>
    <section class="p-birth-section" aria-labelledby="productBirthDetails">
      <div class="p-birth-section-heading"><h2 id="productBirthDetails">出生资料</h2></div>
      <div class="p-birth-picker-field">${dateTimeButton}
        <p class="p-birth-review" id="productBirthDateReview" aria-live="polite" hidden></p>
        <p class="p-birth-field-error" id="productBirthDateTimeError" data-birth-error="datetime" role="status" hidden></p>
      </div>
      <div class="p-birth-picker-field">${locationButton}
        <p class="p-birth-field-error" id="productBirthLocationError" data-birth-error="birthplace" role="status" hidden></p>
      </div>
      <input type="hidden" name="birthDate"><input type="hidden" name="birthTime"><input type="hidden" name="calendarType">
      <input type="hidden" name="birthProvince"><input type="hidden" name="birthplace">
      ${renderUiDisclosure({
        className: 'p-birth-options',
        summaryHtml: '<span>排盘选项</span><small id="productBirthSolarStatus"></small>',
        contentHtml: renderUiSwitch({ name: 'trueSolarTime', label: '使用真太阳时校正', checked: state.trueSolarTime, description: '根据出生地校正钟表时间，结果中会列出两种时刻。' }),
      })}
    </section>
    <p class="p-error" id="productBirthSubmitError" role="alert" ${error ? '' : 'hidden'}>${e(error)}</p>
    <div class="p-birth-submit">${renderUiButton({ type: 'submit', variant: 'primary', block: true, label: submitLabel, className: 'p-primary p-full' })}</div>
  </form>`;

  const form = root.querySelector('form');
  const query = selector => form.querySelector(selector);
  const mainError = query('#productBirthSubmitError');

  function updateReview() {
    const review = query('#productBirthDateReview');
    const dateTime = query('#productBirthDateTimeValue');
    let checkedDate;
    try { checkedDate = productBirthDateReview(state); } catch { /* Invalid date must be corrected explicitly. */ }
    const hasDateTime = Boolean(checkedDate && productBirthTimeReview(state.birthTime));
    const lunar = state.calendarType === 'lunar';
    dateTime.textContent = hasDateTime
      ? `${lunar ? checkedDate.lunarLabel : checkedDate.solarLabel} · ${state.birthTime}`
      : '填写年月日和时分';
    dateTime.classList.toggle('is-empty', !hasDateTime);
    review.textContent = hasDateTime
      ? [lunar ? checkedDate.solarLabel : checkedDate.lunarLabel, state.birthTime.startsWith('23:') ? '晚子时' : ''].filter(Boolean).join(' · ')
      : '';
    review.hidden = !hasDateTime;
    const location = query('#productBirthLocationValue');
    location.textContent = state.selectedLocation ? locationLabel(state.selectedLocation) : '选择城市或区县';
    location.classList.toggle('is-empty', !state.selectedLocation);
    query('#productBirthSolarStatus').textContent = state.trueSolarTime ? '真太阳时已开启' : '使用标准时间';
    for (const field of ['birthDate', 'birthTime', 'calendarType', 'birthProvince', 'birthplace']) form.elements[field].value = state[field] || '';
  }

  function showFieldError(field, message) {
    const node = query(`[data-birth-error="${field}"]`);
    node.textContent = message;
    node.hidden = !message;
    form.querySelectorAll(`[data-birth-field="${field}"]`).forEach(control => {
      if (message) control.setAttribute('aria-invalid', 'true');
      else control.removeAttribute('aria-invalid');
    });
  }

  function capture() {
    const data = new FormData(form);
    state.name = String(data.get('name') || '');
    state.gender = String(data.get('gender') || '');
    state.trueSolarTime = data.has('trueSolarTime');
  }

  function filled(field, values) {
    if (destroyed) return;
    Object.assign(state, values);
    showFieldError(field, '');
    mainError.hidden = true;
    updateReview();
    onChange({ ...state });
  }

  function closePicker() {
    picker = null;
    onOverlayChange(null);
  }

  query('#productBirthDateTime').onclick = () => {
    if (picker || submitting) return;
    picker = openProductBirthDateTimePicker({
      value: state,
      onConfirm(value) {
        const [year, month, day] = value.birthDate.split('-');
        filled('datetime', { ...value, solarYear: year, solarMonth: Number(month), solarDay: Number(day) });
      },
      onClose: closePicker,
    });
    onOverlayChange(() => picker?.close());
  };

  query('#productBirthLocation').onclick = () => {
    if (picker || submitting) return;
    picker = openProductLocationPicker({
      catalog: locationCatalog,
      selected: state,
      onSelect(location) { filled('birthplace', { selectedLocation: location, birthProvince: location.province, birthplace: location.name }); },
      onClose: closePicker,
    });
    onOverlayChange(() => picker?.close());
  };

  form.addEventListener('input', event => {
    capture();
    if (event.target.name === 'gender') showFieldError('gender', '');
    mainError.hidden = true;
    updateReview();
    onChange({ ...state });
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitting) return;
    capture();

    let date;
    try { date = productBirthDateReview(state); } catch { /* Show the error beside the field. */ }
    const messages = {
      gender: ['male', 'female'].includes(state.gender) ? '' : '请选择用于排盘的性别。',
      datetime: date && productBirthTimeReview(state.birthTime) ? '' : '请填写完整的出生日期和时间。',
      birthplace: state.selectedLocation ? '' : '请选择出生地。',
    };
    for (const [field, message] of Object.entries(messages)) showFieldError(field, message);
    const firstError = Object.keys(messages).find(field => messages[field]);
    if (firstError) {
      const control = query(`[data-birth-field="${firstError}"]`);
      control.focus({ preventScroll: true });
      control.scrollIntoView({ block: 'center', behavior: 'auto' });
      return;
    }

    const controls = [...form.querySelectorAll('input,button')];
    const submit = query('[type="submit"]');
    const label = submit.querySelector('.up-button__label');
    try {
      const payload = buildProductBirthInput(state, locationCatalog);
      submitting = true;
      controls.forEach(control => { control.disabled = true; });
      submit.setAttribute('aria-busy', 'true');
      label.textContent = '正在排盘…';
      await onSubmit(payload);
    } catch (failure) {
      if (!destroyed) {
        mainError.textContent = productMessage(failure);
        mainError.hidden = false;
        mainError.scrollIntoView({ block: 'center' });
      }
    } finally {
      submitting = false;
      if (!destroyed) {
        controls.forEach(control => { control.disabled = false; });
        submit.removeAttribute('aria-busy');
        label.textContent = submitLabel;
      }
    }
  });

  const unmount = mountUiCompositions(root);
  updateReview();
  return { destroy() { destroyed = true; unmount(); picker?.close(); closePicker(); } };
}

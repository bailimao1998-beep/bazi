import { productMessage } from './productContent.js';
import { formatLunarDate, lunarToSolar, solarToLunar } from '../../domain/bazi/calendar/lunarCalendar.js';
import { previewUnknownBirthTime } from '../../domain/bazi/previewUndatedHour.js';
import { resolveTransitSelection } from '../../domain/transit/currentTransitSelection.js';
import { findLocation } from '../../shared/locationCatalog.js';
import { e } from './productViewHelpers.js';
import { icon } from './productIcons.js';
import { renderUiButton, renderUiField, renderUiSegmented, renderUiSwitch } from './components/primitives.js';
import { renderUiDisclosure, mountUiCompositions } from './components/compositions.js';
import { openUiSheet } from './components/overlay.js';
import { renderProductBirthDateTimeFields, mountProductBirthDateTimeFields } from './components/birthDateTimePicker.js';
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

function renderBirthLocationButton() {
  return renderUiButton({
    variant: 'secondary',
    className: 'p-birth-picker',
    attributes: {
      id: 'productBirthLocation', 'data-birth-field': 'birthplace', 'aria-haspopup': 'dialog',
      'aria-labelledby': 'productBirthLocationLabel productBirthLocationValue', 'aria-describedby': 'productBirthLocationError',
    },
    iconHtml: icon('location'),
    contentHtml: '<span class="p-birth-picker__label" id="productBirthLocationLabel">出生地</span><span class="p-birth-picker__value" id="productBirthLocationValue"></span>',
    trailingHtml: icon('arrow'),
  });
}

function openUnknownTimePreview(date, location, trueSolarTime, onClose) {
  const useTrueSolarTime = trueSolarTime && Number.isFinite(location?.longitude);
  const { combinations } = previewUnknownBirthTime({
    ...date,
    birthLongitude: location?.longitude,
    birthLatitude: location?.latitude,
    standardMeridian: location?.standardMeridian,
    birthplace: location?.name,
    trueSolarTime: useTrueSolarTime,
  });
  const locationNote = useTrueSolarTime ? `按${locationLabel(location)}的真太阳时预览` : '按北京时间预览';
  return openUiSheet({
    title: '时辰不详 · 三柱预览',
    closeLabel: '返回',
    onClose,
    contentHtml: `<section class="up-birth-partial-chart" data-birth-partial-chart>
      <p class="up-birth-partial-date">${e(date.birthDate)} · ${e(locationNote)}</p>
      <table aria-label="当天可能的柱组合">
        <thead><tr><th scope="col">年柱</th><th scope="col">月柱</th><th scope="col">日柱</th><th scope="col">时柱</th></tr></thead>
        <tbody>${combinations.map(({ year, month, day }) => `<tr><td>${e(year)}</td><td>${e(month)}</td><td>${e(day)}</td><td>待补</td></tr>`).join('')}</tbody>
      </table>
      ${combinations.length > 1 ? '<p>每行是一组可能结果。出生时刻落在换日或交节前后，柱组合会不同。</p>' : ''}
      <p>补上出生时分后，可保存完整命盘并查看起运和应期。</p>
    </section>`,
  });
}

export function renderProductBirthForm(root, {
  initialValue = {}, locationCatalog = {}, editing = false, error = '',
  onChange = () => {}, onSubmit = () => {}, onOverlayChange = () => {},
} = {}) {
  const state = { name: '', calendarType: 'solar', birthDate: '', birthTime: '', gender: '', birthProvince: '', birthplace: '', trueSolarTime: true, ...initialValue };
  state.selectedLocation ||= resolveProductBirthLocation(state, locationCatalog) || null;
  let picker = null, submitting = false, destroyed = false;

  const submitLabel = editing ? '另存为新命盘' : '开始排盘';
  root.innerHTML = `<form id="productBirthEntry" class="birth-form p-birth-native" novalidate>
    <section class="p-birth-section p-birth-section--entry" aria-label="出生资料">
      ${renderProductBirthDateTimeFields({ value: state })}
      <div class="p-birth-gender" data-birth-gender-row><span class="birth-control-label">性别</span>${renderUiSegmented({
        name: 'gender', label: '用于排盘的性别', value: state.gender,
        options: [['male', '男'], ['female', '女']].map(([value, label]) => ({ value, label, attributes: { 'data-birth-field': 'gender', 'aria-describedby': 'productBirthGenderError' } })),
      })}</div>
      <p class="p-birth-field-error" id="productBirthGenderError" data-birth-error="gender" role="status" hidden></p>
      <div class="p-birth-picker-field">${renderBirthLocationButton()}
        <p class="p-birth-field-error" id="productBirthLocationError" data-birth-error="birthplace" role="status" hidden></p>
      </div>
      <div data-birth-name-row>${renderUiField({ name: 'name', label: '称呼（选填）', value: state.name, placeholder: '方便在档案中查找', attributes: { maxlength: 100, autocomplete: 'off', enterkeyhint: 'done' } })}</div>
    </section>
    ${renderUiDisclosure({
      className: 'p-birth-options',
      summaryHtml: '<span>排盘选项</span><small id="productBirthSolarStatus"></small>',
      contentHtml: renderUiSwitch({ name: 'trueSolarTime', label: '使用真太阳时校正', checked: state.trueSolarTime, description: '根据出生地校正钟表时间，结果中会列出两种时刻。' }),
    })}
    <p class="p-error" id="productBirthSubmitError" role="alert" ${error ? '' : 'hidden'}>${e(error)}</p>
    <div class="p-birth-submit">${renderUiButton({ type: 'submit', variant: 'primary', block: true, label: submitLabel, className: 'p-primary p-full' })}</div>
  </form>`;

  const form = root.querySelector('form');
  const query = selector => form.querySelector(selector);
  const mainError = query('#productBirthSubmitError');
  const dateFields = query('[data-birth-datetime-fields]');
  const submit = query('[type="submit"]');
  const submitText = submit.querySelector('.up-button__label');

  function notifyChange() {
    mainError.hidden = true;
    onChange({ ...state });
  }

  const dateTimeFields = mountProductBirthDateTimeFields(dateFields, {
    value: state,
    onOverlayChange,
    onChange({ draft }) {
      const changedPrecision = draft.timeUnknown !== Boolean(state.birthDateTimeDraft?.timeUnknown);
      state.birthDateTimeDraft = draft;
      if (changedPrecision) updatePrecision();
      notifyChange();
    },
  });

  function updatePrecision() {
    const unknown = state.birthDateTimeDraft?.timeUnknown === true;
    query('[data-birth-gender-row]').hidden = unknown;
    query('[data-birth-name-row]').hidden = unknown;
    if (unknown) {
      showFieldError('gender', '');
      showFieldError('birthplace', '');
    }
    submitText.textContent = unknown ? '预览三柱' : submitLabel;
    updateSelections();
  }

  function updateSelections() {
    const location = query('#productBirthLocationValue');
    const placePlaceholder = state.birthDateTimeDraft?.timeUnknown === true ? '选填，用于真太阳时复核' : '选择城市或区县';
    location.textContent = state.selectedLocation ? locationLabel(state.selectedLocation) : placePlaceholder;
    location.classList.toggle('is-empty', !state.selectedLocation);
    query('#productBirthSolarStatus').textContent = state.trueSolarTime ? '真太阳时已开启' : '使用标准时间';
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
    updateSelections();
    notifyChange();
  }

  function closePicker() {
    picker = null;
    onOverlayChange(null);
  }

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

  form.elements.name.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    event.currentTarget.blur();
  });

  form.addEventListener('input', event => {
    if (dateFields.contains(event.target)) return;
    capture();
    if (event.target.name === 'gender') showFieldError('gender', '');
    updateSelections();
    notifyChange();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitting || picker) return;
    capture();

    const { value: dateTime, timeUnknown } = dateTimeFields.read({ showErrors: true, focus: true });
    if (timeUnknown) {
      if (!dateTime) return;
      try {
        picker = openUnknownTimePreview(dateTime, state.selectedLocation, state.trueSolarTime, closePicker);
        onOverlayChange(() => picker?.close());
      } catch (failure) {
        mainError.textContent = productMessage(failure);
        mainError.hidden = false;
        mainError.scrollIntoView({ block: 'center' });
      }
      return;
    }

    const messages = {
      gender: ['male', 'female'].includes(state.gender) ? '' : '请选择用于排盘的性别。',
      birthplace: state.selectedLocation ? '' : '请选择出生地。',
    };
    for (const [field, message] of Object.entries(messages)) showFieldError(field, message);

    if (!dateTime) return;

    const firstError = Object.keys(messages).find(field => messages[field]);
    if (firstError) {
      const control = query(`[data-birth-field="${firstError}"]`);
      control.focus({ preventScroll: true });
      control.scrollIntoView({ block: 'center', behavior: 'auto' });
      return;
    }

    const controls = [...form.querySelectorAll('input,button')];
    const disabledStates = controls.map(control => control.disabled);
    try {
      const payload = buildProductBirthInput({ ...state, ...dateTime }, locationCatalog);
      submitting = true;
      controls.forEach(control => { control.disabled = true; });
      submit.setAttribute('aria-busy', 'true');
      submitText.textContent = '正在排盘…';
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
        controls.forEach((control, index) => { control.disabled = disabledStates[index]; });
        submit.removeAttribute('aria-busy');
        submitText.textContent = submitLabel;
      }
    }
  });

  const unmount = mountUiCompositions(root);
  updatePrecision();
  return { destroy() { destroyed = true; dateTimeFields.destroy(); unmount(); picker?.close(); closePicker(); } };
}

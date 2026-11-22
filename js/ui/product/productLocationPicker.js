import { e } from './productViewHelpers.js';

const MAX_RESULTS = 60;
const placeholderCities = new Set(['市辖区', '县', '省直辖县级行政区划', '自治区直辖县级行政区划']);
let activePicker = null;
let pickerSequence = 0;

const value = input => typeof input === 'string' ? input.trim() : '';
const normalize = input => value(input).toLocaleLowerCase().replace(/[\s·•,，/\-_]+/g, '');
const records = catalog => (Array.isArray(catalog?.cities) ? catalog.cities : [])
  .filter(item => item && value(item.province) && [item.name, item.displayName, item.city, item.area].some(part => value(part)));

/** A readable label includes the surrounding province/city for same-named counties. */
export function locationLabel(location = {}) {
  const parts = [];
  for (const part of [location.province, placeholderCities.has(value(location.city)) ? '' : location.city, location.area]) {
    const name = value(part);
    if (name && !parts.some(previous => previous === name || normalize(previous).includes(normalize(name)))) parts.push(name);
  }
  if (parts.length < 2 && !value(location.area)) {
    const name = value(location.displayName) || value(location.name);
    if (name && !parts.some(part => normalize(part).includes(normalize(name)))) parts.push(name);
  }
  return parts.join(' · ') || value(location.fullName) || value(location.name);
}

/** Identity stays independent of search wording and preserves duplicate county names. */
export function locationKey(location = {}) {
  return JSON.stringify([location.province, location.city, location.area, location.name, location.longitude, location.latitude].map(part => part ?? null));
}

function indexLocations(catalog) {
  return records(catalog).map((location, index) => {
    const names = [location.name, location.displayName, location.fullName, location.city, location.area].map(normalize).filter(Boolean);
    const aliases = (Array.isArray(location.aliases) ? location.aliases : []).map(normalize).filter(Boolean);
    const fields = [...names, ...aliases, normalize(location.province), normalize(locationLabel(location))];
    return { location, index, names, aliases, fields };
  });
}

function searchIndex(index, { query = '', province = '', limit = MAX_RESULTS } = {}) {
  const rawQuery = value(query).slice(0, 100);
  const needle = normalize(rawQuery);
  const tokens = rawQuery.split(/\s+/).map(normalize).filter(Boolean);
  const cap = Number.isFinite(Number(limit)) ? Math.max(1, Math.min(MAX_RESULTS, Math.trunc(Number(limit)))) : MAX_RESULTS;
  const matches = [];
  for (const item of index) {
    if (province && item.location.province !== province) continue;
    if (tokens.length && !tokens.every(token => item.fields.some(field => field.includes(token)))) continue;
    const score = !needle ? 0 : item.names.includes(needle) ? 300 : item.aliases.includes(needle) ? 280 : item.names.some(name => name.startsWith(needle)) ? 200 : 100;
    matches.push({ ...item, score });
  }
  if (needle) matches.sort((a, b) => b.score - a.score || a.index - b.index);
  return { matches: matches.slice(0, cap), total: matches.length, truncated: matches.length > cap };
}

export function searchProductLocations(catalog, options = {}) {
  const result = searchIndex(indexLocations(catalog), options);
  return { locations: result.matches.map(item => item.location), total: result.total, truncated: result.truncated };
}

/** All selections come from this local catalog. Cancelling does not call onSelect. */
export function openProductLocationPicker({ catalog = {}, selected = {}, onSelect = () => {}, onClose = () => {} } = {}) {
  activePicker?.close('replace');
  const index = indexLocations(catalog);
  const provinces = [...new Set(index.map(item => item.location.province))];
  const selectedRecord = selected.selectedLocation || selected.record;
  const fallbackSelection = index.filter(({ location }) => {
    if (location.province !== selected.birthProvince || !selected.birthplace) return false;
    const names = [location.name, location.displayName, location.fullName, locationLabel(location)].map(normalize).filter(Boolean);
    if (!names.includes(normalize(selected.birthplace))) return false;
    if (selected.birthLongitude != null && Number.isFinite(Number(selected.birthLongitude)) && Number(location.longitude) !== Number(selected.birthLongitude)) return false;
    if (selected.birthLatitude != null && Number.isFinite(Number(selected.birthLatitude)) && Number(location.latitude) !== Number(selected.birthLatitude)) return false;
    return true;
  });
  const selectedKey = selectedRecord ? locationKey(selectedRecord) : typeof selected.key === 'string' ? selected.key
    : fallbackSelection.length === 1 ? locationKey(fallbackSelection[0].location) : '';
  let province = provinces.includes(selected.birthProvince) ? selected.birthProvince : '';
  let closed = false, composing = false;
  const previousFocus = document.activeElement;
  const previousOverflow = document.body.style.overflow;
  const hadSheetClass = document.body.classList.contains('p-birth-sheet-open');
  const id = `productLocationPicker${++pickerSequence}`;
  const backdrop = document.createElement('div');
  backdrop.className = 'p-birth-sheet-backdrop';
  backdrop.innerHTML = `<section class="p-birth-sheet p-location-sheet" data-product-location-picker role="dialog" aria-modal="true" aria-labelledby="${id}Title">
    <header class="p-birth-sheet-header"><div><p class="p-kicker">本机地点库</p><h2 id="${id}Title" tabindex="-1">选择出生地</h2></div><button type="button" data-location-action="cancel">取消</button></header>
    <p class="p-location-hint">填写出生地点，选中后返回资料页。</p>
    <label class="p-location-search"><span class="p-visually-hidden">搜索城市、区县或省份</span><input type="search" data-location-search maxlength="100" placeholder="搜索城市、区县或省份" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" /></label>
    <div class="p-location-breadcrumb" data-location-breadcrumb></div>
    <p class="p-location-status" data-location-status role="status" aria-live="polite"></p>
    <div class="p-location-results" data-location-results></div>
  </section>`;
  const sheet = backdrop.querySelector('[data-product-location-picker]');
  const search = backdrop.querySelector('[data-location-search]');
  const breadcrumb = backdrop.querySelector('[data-location-breadcrumb]');
  const status = backdrop.querySelector('[data-location-status]');
  const results = backdrop.querySelector('[data-location-results]');
  const background = [...document.body.children].map(node => ({ node, inert: node.hasAttribute('inert'), ariaHidden: node.getAttribute('aria-hidden') }));

  const isSelected = location => Boolean(selectedKey) && locationKey(location) === selectedKey;

  function render() {
    const query = search.value.trim();
    const browsingProvince = !query && province;
    breadcrumb.innerHTML = query ? '<span>全国搜索</span>' : province
      ? `<button type="button" data-location-action="provinces">全部省份</button><span aria-hidden="true">›</span><b>${e(province)}</b>`
      : '<span>按省份浏览</span>';
    if (!index.length) {
      status.textContent = '本机地点库暂时没有可用地点。请取消后重新打开应用。';
      results.innerHTML = '';
      return;
    }
    if (!query && !province) {
      status.textContent = '也可以直接搜索城市或区县。';
      results.innerHTML = `<div class="p-location-provinces">${provinces.map((name, i) => `<button type="button" data-location-province-index="${i}">${e(name)}</button>`).join('')}</div>`;
      return;
    }
    const result = searchIndex(index, { query, province: browsingProvince || '' });
    status.textContent = result.total ? result.truncated
      ? `找到 ${result.total} 个地点，先显示前 ${MAX_RESULTS} 项；输入城市或区县可缩小范围。`
      : `找到 ${result.total} 个地点，请核对省市区后选择。`
      : '没有匹配的地点，试试省份、城市或区县名称。';
    results.innerHTML = result.matches.map(item => `<button type="button" class="p-location-option" data-location-index="${item.index}" aria-pressed="${isSelected(item.location)}" aria-label="${e(locationLabel(item.location))}"><span><b>${e(value(item.location.displayName) || value(item.location.area) || value(item.location.name))}</b><small>${e(locationLabel(item.location))}</small></span><span class="p-location-check" aria-hidden="true">${isSelected(item.location) ? '✓' : '›'}</span></button>`).join('');
  }

  function close(reason = 'cancel', location) {
    if (closed) return;
    closed = true;
    backdrop.remove();
    document.body.style.overflow = previousOverflow;
    if (!hadSheetClass) document.body.classList.remove('p-birth-sheet-open');
    for (const item of background) {
      if (!item.node.isConnected) continue;
      if (!item.inert) item.node.removeAttribute('inert');
      if (item.ariaHidden == null) item.node.removeAttribute('aria-hidden');
      else item.node.setAttribute('aria-hidden', item.ariaHidden);
    }
    if (activePicker === controller) activePicker = null;
    try { if (location && typeof onSelect === 'function') onSelect(location); }
    finally {
      if (previousFocus?.isConnected) previousFocus.focus?.({ preventScroll: true });
      if (typeof onClose === 'function') onClose(reason);
    }
  }
  const controller = { close: reason => close(reason || 'cancel') };
  backdrop.addEventListener('click', event => {
    if (event.target === backdrop) { close('backdrop'); return; }
    const control = event.target.closest('button');
    if (!control || !sheet.contains(control)) return;
    if (control.dataset.locationAction === 'cancel') close('cancel');
    else if (control.dataset.locationAction === 'provinces') { province = ''; render(); results.scrollTop = 0; }
    else if (control.hasAttribute('data-location-province-index')) {
      const next = provinces[Number(control.dataset.locationProvinceIndex)];
      if (next) { province = next; search.value = ''; render(); results.scrollTop = 0; }
    } else if (control.hasAttribute('data-location-index')) {
      const match = index[Number(control.dataset.locationIndex)];
      if (match && Number.isInteger(Number(control.dataset.locationIndex))) close('select', match.location);
    }
  });
  search.addEventListener('compositionstart', () => { composing = true; });
  search.addEventListener('compositionend', () => { composing = false; render(); results.scrollTop = 0; });
  search.addEventListener('input', () => { if (!composing) { render(); results.scrollTop = 0; } });
  backdrop.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close('escape'); return; }
    if (event.key !== 'Tab') return;
    const controls = [...sheet.querySelectorAll('button:not([disabled]), input:not([disabled])')].filter(node => node.getClientRects().length);
    if (!controls.length) { event.preventDefault(); return; }
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !controls.includes(document.activeElement))) { event.preventDefault(); first.focus(); }
  });
  document.body.style.overflow = 'hidden';
  document.body.classList.add('p-birth-sheet-open');
  for (const item of background) { item.node.setAttribute('inert', ''); item.node.setAttribute('aria-hidden', 'true'); }
  document.body.append(backdrop);
  activePicker = controller;
  render();
  sheet.querySelector('h2').focus({ preventScroll: true });
  return controller;
}

import { e } from './productViewHelpers.js';
import { openUiSheet } from './components/overlay.js';
import { mountUiCompositions } from './components/compositions.js';

const MAX_RESULTS = 60;
const placeholderCities = new Set(['市辖区', '县', '省直辖县级行政区划', '自治区直辖县级行政区划']);
let activePicker = null;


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
  let pendingLocation = null, unmount = () => {};
  const overlay = openUiSheet({ title: '选择出生地', description: '本机地点库 · 搜索城市或区县',
    contentHtml: `<div class="p-location-sheet" data-product-location-picker>
    <label class="p-location-search"><span class="up-sr-only">搜索城市、区县或省份</span><input class="up-input" type="search" data-location-search maxlength="100" placeholder="搜索城市、区县或省份" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" /></label>
    <div class="p-location-breadcrumb" data-location-breadcrumb></div>
    <p class="p-location-status" data-location-status role="status" aria-live="polite"></p>
    <div class="p-location-results" data-location-results></div></div>`,
    onClose(reason) { closed = true; unmount(); if (activePicker === controller) activePicker = null; try { if (pendingLocation) onSelect(pendingLocation); } finally { onClose(reason); } }
  });
  const backdrop = overlay.element, sheet = overlay.body;
  const search = sheet.querySelector('[data-location-search]');
  const breadcrumb = sheet.querySelector('[data-location-breadcrumb]');
  const status = sheet.querySelector('[data-location-status]');
  const results = sheet.querySelector('[data-location-results]');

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

  function close(reason = 'cancel', location) { if (closed) return; pendingLocation = location || null; overlay.close(reason); }
  const controller = { close: reason => close(reason || 'cancel'), destroy: () => close('destroy') };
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
  activePicker = controller;
  render();
  unmount = mountUiCompositions(sheet);
  return controller;
}

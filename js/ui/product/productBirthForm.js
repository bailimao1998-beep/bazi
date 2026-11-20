import { formatLunarDay, getLunarMonthOptions, lunarToSolar, solarToLunar } from "../../domain/bazi/calendar/lunarCalendar.js";
import { resolveTransitSelection } from "../../domain/transit/currentTransitSelection.js";
import { findLocation, getCitiesByProvince, getProvinceOptions } from "../../shared/locationCatalog.js";
import { escapeHtml } from "../../shared/html.js";

const e = value => escapeHtml(String(value ?? "")).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const option = (value, label, selected) => `<option value="${e(value)}" ${String(value) === String(selected) ? "selected" : ""}>${e(label)}</option>`;

// 产品输入只负责采集资料，换算、地点和岁运默认继续使用原有内核函数。
export function buildProductBirthInput(values, locationCatalog = {}) {
  let birthDate = String(values.birthDate || "");
  let lunar;
  if (values.calendarType === "lunar") {
    if (!values.lunarYear || !values.lunarMonth || !values.lunarDay) throw new Error("请完整填写农历出生日期。");
    birthDate = lunarToSolar({ year: Number(values.lunarYear), month: Number(values.lunarMonth), day: Number(values.lunarDay), isLeapMonth: values.lunarLeapMonth === true });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) throw new Error("请选择实际出生日期。");
  lunar = solarToLunar(birthDate);
  const birthTime = String(values.birthTime || "");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(birthTime)) throw new Error("请填写实际出生时间。");
  const location = findLocation(locationCatalog, values);
  if (!location || !values.birthProvince || !values.birthplace) throw new Error("请选择出生省份与城市。");
  return {
    name: String(values.name || "").trim(), calendarType: values.calendarType === "lunar" ? "lunar" : "solar",
    birthDate, birthTime, gender: values.gender === "female" ? "female" : "male",
    lunarYear: lunar.year, lunarMonth: lunar.month, lunarDay: lunar.day, lunarLeapMonth: lunar.isLeapMonth,
    birthProvince: values.birthProvince, birthplace: location.name,
    birthLongitude: location.longitude ?? null, birthLatitude: location.latitude ?? null, standardMeridian: location.standardMeridian ?? 120,
    ...resolveTransitSelection(values), trueSolarTime: values.trueSolarTime !== false, preInterpretNatalAi: false,
  };
}

export function renderProductBirthForm(root, { initialValue = {}, locationCatalog = {}, editing = false, onChange = () => {}, onSubmit = () => {} } = {}) {
  let state = { name: "", calendarType: "solar", birthDate: "", birthTime: "", gender: "male", birthProvince: "", birthplace: "", trueSolarTime: true, ...initialValue };
  if (state.birthDate && !state.lunarYear) {
    try { const lunar = solarToLunar(state.birthDate); Object.assign(state, { lunarYear: lunar.year, lunarMonth: lunar.month, lunarDay: lunar.day, lunarLeapMonth: lunar.isLeapMonth }); } catch { /* 输入错误在提交时展示。 */ }
  }
  function monthOptions(year) {
    try { return Number.isInteger(Number(year)) && Number(year) >= 1900 && Number(year) <= 2100 ? getLunarMonthOptions(Number(year)) : []; } catch { return []; }
  }
  function capture() {
    const form = root.querySelector("form"), data = new FormData(form);
    const calendarType = String(data.get("calendarType"));
    const [lunarMonth, leap] = String(data.get("lunarMonth") || "").split("|");
    const next = { ...state, name: String(data.get("name") || ""), calendarType, birthTime: String(data.get("birthTime") || ""), gender: String(data.get("gender")), birthProvince: String(data.get("birthProvince") || ""), birthplace: String(data.get("birthplace") || ""), trueSolarTime: data.has("trueSolarTime") };
    if (form.elements.birthDate) {
      next.birthDate = String(data.get("birthDate") || "");
      if (next.birthDate) {
        try { const l = solarToLunar(next.birthDate); Object.assign(next, { lunarYear: l.year, lunarMonth: l.month, lunarDay: l.day, lunarLeapMonth: l.isLeapMonth }); } catch { next.birthDate = ""; }
      } else { next.lunarYear = next.lunarMonth = next.lunarDay = undefined; next.lunarLeapMonth = false; }
    } else {
      next.lunarYear = data.get("lunarYear") ? Number(data.get("lunarYear")) : undefined;
      next.lunarMonth = lunarMonth ? Number(lunarMonth) : undefined;
      next.lunarDay = data.get("lunarDay") ? Number(data.get("lunarDay")) : undefined;
      next.lunarLeapMonth = leap === "1";
      next.birthDate = "";
      if (next.lunarYear && next.lunarMonth && next.lunarDay) {
        try { next.birthDate = lunarToSolar({ year: next.lunarYear, month: next.lunarMonth, day: next.lunarDay, isLeapMonth: next.lunarLeapMonth }); } catch { /* 保留尚未完成的农历输入。 */ }
      }
    }
    state = next;
    onChange({ ...state });
    return state;
  }
  function updateLunarOptions() {
    const form = root.querySelector("form");
    const months = monthOptions(form.elements.lunarYear.value);
    const selectedMonth = form.elements.lunarMonth.value;
    form.elements.lunarMonth.innerHTML = option("", "选择月份", "") + months.map(m => option(`${m.value}|${m.isLeapMonth ? 1 : 0}`, m.label, selectedMonth)).join("");
    const month = months.find(m => `${m.value}|${m.isLeapMonth ? 1 : 0}` === form.elements.lunarMonth.value);
    const selectedDay = form.elements.lunarDay.value;
    form.elements.lunarDay.innerHTML = option("", "选择日期", "") + Array.from({ length: month?.days || 0 }, (_, i) => option(i + 1, formatLunarDay(i + 1), selectedDay)).join("");
  }
  function draw() {
    const months = monthOptions(state.lunarYear), monthKey = state.lunarMonth ? `${state.lunarMonth}|${state.lunarLeapMonth ? 1 : 0}` : "";
    const month = months.find(m => `${m.value}|${m.isLeapMonth ? 1 : 0}` === monthKey);
    const cities = getCitiesByProvince(locationCatalog, state.birthProvince);
    root.innerHTML = `<form class="birth-form p-birth-native">
      <label><span>称呼 <small>可用昵称</small></span><input name="name" value="${e(state.name)}" maxlength="100" placeholder="给这份档案起个名字" autocomplete="off" /></label>
      <div class="p-birth-grid"><div class="birth-control-field"><span class="birth-control-label">性别</span><div class="calendar-tabs" role="radiogroup" aria-label="选择性别">${[["male", "男"], ["female", "女"]].map(([value, label]) => `<label class="${state.gender === value ? "is-active" : ""}"><input type="radio" name="gender" value="${value}" ${state.gender === value ? "checked" : ""} /><span>${label}</span></label>`).join("")}</div></div><div class="birth-control-field"><span class="birth-control-label">出生历法</span><div class="calendar-tabs" role="radiogroup" aria-label="选择历法">${[["solar", "公历"], ["lunar", "农历"]].map(([value, label]) => `<label class="${state.calendarType === value ? "is-active" : ""}"><input type="radio" name="calendarType" value="${value}" ${state.calendarType === value ? "checked" : ""} /><span>${label}</span></label>`).join("")}</div></div></div>
      ${state.calendarType === "lunar" ? `<div class="birth-field-date"><label><span>农历年份</span><input type="number" name="lunarYear" value="${e(state.lunarYear)}" min="1900" max="2100" placeholder="出生年份" required inputmode="numeric" /></label><label><span>月份</span><select name="lunarMonth" required>${option("", "选择月份", "")}${months.map(m => option(`${m.value}|${m.isLeapMonth ? 1 : 0}`, m.label, monthKey)).join("")}</select></label><label><span>日期</span><select name="lunarDay" required>${option("", "选择日期", "")}${Array.from({ length: month?.days || 0 }, (_, i) => option(i + 1, formatLunarDay(i + 1), state.lunarDay)).join("")}</select></label></div>` : `<label><span>出生日期</span><input type="date" name="birthDate" value="${e(state.birthDate)}" min="1900-01-01" max="2100-12-31" required aria-label="出生日期" /></label>`}
      <label><span>出生时间 <small>请按实际时分填写</small></span><input type="time" name="birthTime" value="${e(state.birthTime)}" required step="60" aria-label="出生时间" /></label>
      <div class="p-birth-grid"><label><span>出生省份</span><select name="birthProvince" required>${option("", "选择省份", "")}${getProvinceOptions(locationCatalog).map(p => option(p, p, state.birthProvince)).join("")}</select></label><label><span>城市 / 区县</span><select name="birthplace" required>${option("", "选择城市", "")}${cities.map(c => option(c.name, c.displayName || c.fullName || c.name, state.birthplace)).join("")}</select></label></div>
      <label class="compact-switch-row"><input name="trueSolarTime" type="checkbox" ${state.trueSolarTime ? "checked" : ""} /><span>使用真太阳时校正</span></label>
      <details class="p-details p-birth-note"><summary>日期与时间校正说明</summary><p>农历换算支持 1900—2100 年。真太阳时按所选地点参与校正，晚子时和节气沿用排盘内核。出生时间不清楚时，请先核实资料。</p></details>
      <p class="p-error" role="alert" hidden></p><div class="p-birth-submit"><button type="submit" class="p-primary p-full">${editing ? "另存为新档案并排盘" : "保存档案并排盘"}</button><p class="p-muted">资料保存在本机，排盘不会调用 AI。</p></div></form>`;
    const form = root.querySelector("form");
    form.addEventListener("input", () => { capture(); root.querySelector('[role="alert"]').hidden = true; });
    form.addEventListener("change", event => {
      const name = event.target.name;
      if (name === "calendarType") { capture(); draw(); return; }
      if (name === "birthProvince") {
        form.elements.birthplace.innerHTML = option("", "选择城市", "") + getCitiesByProvince(locationCatalog, event.target.value).map(c => option(c.name, c.displayName || c.fullName || c.name, "")).join("");
      }
      if (name === "lunarYear" || name === "lunarMonth") updateLunarOptions();
      capture();
      if (name === "gender") form.querySelectorAll('[name="gender"]').forEach(r => r.closest("label").classList.toggle("is-active", r.checked));
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      try { onSubmit(buildProductBirthInput(capture(), locationCatalog)); }
      catch (error) { const node = root.querySelector('[role="alert"]'); node.textContent = error.message; node.hidden = false; }
    });
  }
  draw();
}

import test from "node:test";
import assert from "node:assert/strict";
import { buildProductBirthInput } from "../../js/ui/product/productBirthForm.js";
import { solarToLunar } from "../../js/domain/bazi/calendar/lunarCalendar.js";

const catalog = { cities: [{ name: "北京", province: "北京市", longitude: 116.4074, latitude: 39.9042, standardMeridian: 120 }] };
const base = { name: "输入示例", calendarType: "solar", birthDate: "1998-09-11", birthTime: "00:30", gender: "male", birthProvince: "北京市", birthplace: "北京", trueSolarTime: true, targetYear: 2026, selectedMonth: 11 };

test("手机正式建档不能把空白日期、时间或地点当默认资料提交", () => {
  for (const field of ["birthDate", "birthTime", "birthProvince", "birthplace"]) assert.throws(() => buildProductBirthInput({ ...base, [field]: "" }, catalog));
});

test("手机公历输入复用原换算、坐标和岁运选择", () => {
  const value = buildProductBirthInput(base, catalog);
  const lunar = solarToLunar(base.birthDate);
  assert.equal(value.birthDate, base.birthDate);
  assert.equal(value.birthTime, "00:30");
  assert.equal(value.lunarYear, lunar.year);
  assert.equal(value.lunarDay, lunar.day);
  assert.equal(value.birthLongitude, 116.4074);
  assert.equal(value.targetYear, 2026);
  assert.equal(value.selectedMonth, 11);
  assert.equal(value.preInterpretNatalAi, false);
});

test("手机农历与对应公历得到同一天，闰月标记沿用内核", () => {
  for (const birthDate of ["1998-09-11", "2023-03-22"]) {
    const lunar = solarToLunar(birthDate);
    const value = buildProductBirthInput({ ...base, calendarType: "lunar", birthDate: "", lunarYear: lunar.year, lunarMonth: lunar.month, lunarDay: lunar.day, lunarLeapMonth: lunar.isLeapMonth }, catalog);
    assert.equal(value.birthDate, birthDate);
    assert.equal(value.lunarLeapMonth, lunar.isLeapMonth);
  }
});

test("手机农历输入缺失时不悄悄补成某月某日", () => {
  assert.throws(() => buildProductBirthInput({ ...base, calendarType: "lunar", lunarYear: 1998, lunarMonth: 8 }, catalog), /完整填写/);
});

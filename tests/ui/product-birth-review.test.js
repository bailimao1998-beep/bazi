import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProductBirthInput, productBirthDateReview, productBirthTimeReview, resolveProductBirthLocation } from '../../js/ui/product/productBirthForm.js';

const a = { name: '城区', displayName: '城区', province: '合成省', city: '甲市', area: '城区', longitude: 113, latitude: 34, standardMeridian: 120 };
const b = { ...a, city: '乙市', longitude: 114, latitude: 35 };
const catalog = { cities: [a, b] };
const base = { name: '', calendarType: 'solar', birthDate: '1998-09-11', birthTime: '00:30', gender: 'male', birthProvince: '合成省', birthplace: '城区', trueSolarTime: true };

test('未选择性别不能悄悄按男性计算，昵称仍为选填', () => {
  for (const gender of ['', undefined, 'unknown']) assert.throws(() => buildProductBirthInput({ ...base, gender }, catalog), /请选择.*性别/);
  assert.equal(buildProductBirthInput(base, catalog).name, '');
});

test('年月日核对只接受完整有效的日期，不沿用旧日期或自动把无效日压到月末', () => {
  assert.equal(productBirthDateReview({ ...base, solarYear: '1998', solarMonth: 9 }), null);
  assert.equal(productBirthDateReview({ ...base, solarYear: '19', solarMonth: 9, solarDay: 11 }), null);
  assert.equal(productBirthDateReview({ ...base, solarYear: '1e03', solarMonth: 9, solarDay: 11 }), null);
  assert.throws(() => productBirthDateReview({ calendarType: 'solar', solarYear: '2023', solarMonth: 2, solarDay: 29 }), /日期不存在/);
  assert.throws(() => productBirthDateReview({ calendarType: 'solar', solarYear: '2024', solarMonth: 4, solarDay: 31 }), /日期不存在/);
  assert.equal(productBirthDateReview({ calendarType: 'solar', solarYear: '2024', solarMonth: 2, solarDay: 29 }).birthDate, '2024-02-29');
});

test('农历闰月与公历核对沿用原换算，同一天的对应关系保留', () => {
  const lunar = productBirthDateReview({ calendarType: 'lunar', lunarYear: 2023, lunarMonth: 2, lunarDay: 1, lunarLeapMonth: true });
  const solar = productBirthDateReview({ calendarType: 'solar', solarYear: '2023', solarMonth: 3, solarDay: 22 });
  assert.equal(lunar.birthDate, '2023-03-22');
  assert.deepEqual(solar.lunar, lunar.lunar);
  assert.match(lunar.lunarLabel, /闰二月初一/);
  assert.equal(productBirthDateReview({ calendarType: 'lunar', lunarYear: 2023, lunarMonth: 2, lunarLeapMonth: true }), null);
});

test('24小时制显示凌晨、中午和晚子时，空白或非法时间不补时刻', () => {
  assert.equal(productBirthTimeReview('00:30'), '00:30 · 凌晨');
  assert.equal(productBirthTimeReview('12:30'), '12:30 · 中午');
  assert.equal(productBirthTimeReview('13:30'), '13:30 · 下午');
  assert.equal(productBirthTimeReview('23:30'), '23:30 · 晚间（晚子时）');
  for (const value of ['', '24:00', '12:60', '9:30']) assert.equal(productBirthTimeReview(value), '');
});

test('同省同名区县选中、保存、重新读取时保持准确的地点与坐标', () => {
  const payload = buildProductBirthInput({ ...base, selectedLocation: b }, catalog);
  assert.equal(payload.birthplace, b.name, '持久字段保存原目录名称，展示标签不代替身份');
  assert.equal(payload.birthLongitude, b.longitude);
  assert.equal(payload.birthLatitude, b.latitude);
  assert.equal(resolveProductBirthLocation(payload, catalog), b);
  const savedAgain = buildProductBirthInput(payload, catalog);
  assert.equal(savedAgain.birthLongitude, b.longitude);
  assert.equal(savedAgain.birthLatitude, b.latitude);
  assert.equal('selectedLocation' in payload, false, 'UI状态不写入档案');
  assert.throws(() => buildProductBirthInput({ ...base, selectedLocation: { ...b, longitude: 999 } }, catalog), /完整的出生地/);
});

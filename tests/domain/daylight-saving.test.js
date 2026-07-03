import test from "node:test";
import assert from "node:assert/strict";

import {
  buildNatalPillars,
  getChinaDstOffsetMinutes,
  parseBirth,
} from "../../js/domain/bazi/pillarMath.js";

function pillars(input) {
  return buildNatalPillars(parseBirth(input));
}

test("夏令时区间内出生自动回拨1小时", () => {
  const birth = parseBirth({ birthDate: "1990-07-15", birthTime: "13:30" });
  assert.equal(birth.daylightSaving.applied, true);
  assert.equal(birth.daylightSaving.offsetMinutes, -60);
  assert.equal(birth.hour, 12);
  assert.equal(birth.minute, 30);
  // 钟表时间原样保留供展示
  assert.equal(birth.original.hour, 13);
});

test("夏令时回拨改变时柱：13:30钟表时间按午时排", () => {
  const dst = pillars({ birthDate: "1990-07-15", birthTime: "13:30" });
  const manual = pillars({ birthDate: "1990-07-15", birthTime: "12:30", daylightSaving: false });
  assert.equal(dst.hour.label, manual.hour.label);
  assert.equal(dst.day.label, manual.day.label);
});

test("非夏令时年份与冬季不受影响", () => {
  const b1992 = parseBirth({ birthDate: "1992-07-15", birthTime: "13:30" });
  assert.equal(b1992.daylightSaving.applied, false);
  assert.equal(b1992.hour, 13);

  const winter = parseBirth({ birthDate: "1990-01-15", birthTime: "13:30" });
  assert.equal(winter.daylightSaving.applied, false);
  assert.equal(winter.hour, 13);
});

test("夏令时起止边界按凌晨2点切换", () => {
  // 1986年5月4日02:00起夏令时
  assert.equal(getChinaDstOffsetMinutes({ year: 1986, month: 5, day: 4, hour: 1, minute: 30 }), 0);
  assert.equal(getChinaDstOffsetMinutes({ year: 1986, month: 5, day: 4, hour: 3, minute: 30 }), -60);
  // 1986年9月14日02:00结束
  assert.equal(getChinaDstOffsetMinutes({ year: 1986, month: 9, day: 14, hour: 1, minute: 30 }), -60);
  assert.equal(getChinaDstOffsetMinutes({ year: 1986, month: 9, day: 14, hour: 2, minute: 30 }), 0);
  // 六个年份起始日抽查
  assert.equal(getChinaDstOffsetMinutes({ year: 1988, month: 4, day: 10, hour: 12 }), -60);
  assert.equal(getChinaDstOffsetMinutes({ year: 1991, month: 4, day: 14, hour: 12 }), -60);
  assert.equal(getChinaDstOffsetMinutes({ year: 1991, month: 9, day: 15, hour: 12 }), 0);
});

test("daylightSaving:false 关闭自动校正", () => {
  const birth = parseBirth({ birthDate: "1990-07-15", birthTime: "13:30", daylightSaving: false });
  assert.equal(birth.daylightSaving.applied, false);
  assert.equal(birth.hour, 13);
});

test("回拨跨日：夏令时00:30按前一日23:30晚子时处理", () => {
  const birth = parseBirth({ birthDate: "1990-07-15", birthTime: "00:30" });
  assert.equal(birth.day, 14);
  assert.equal(birth.hour, 23);
  const p = pillars({ birthDate: "1990-07-15", birthTime: "00:30" });
  const manual = pillars({ birthDate: "1990-07-14", birthTime: "23:30", daylightSaving: false });
  assert.equal(p.day.label, manual.day.label);
  assert.equal(p.hour.label, manual.hour.label);
});

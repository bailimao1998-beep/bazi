import test from "node:test";
import assert from "node:assert/strict";

import { previewUnknownBirthTime } from "../../js/domain/bazi/previewUndatedHour.js";

test("时辰不详时按全天检查日柱，保留晚子时换日的候选", () => {
  const result = previewUnknownBirthTime({ birthDate: "1998-09-11", birthTime: "12:00" });
  assert.deepEqual(result, {
    year: ["戊寅"],
    month: ["辛酉"],
    day: ["辛酉", "壬戌"],
    combinations: [
      { year: "戊寅", month: "辛酉", day: "辛酉" },
      { year: "戊寅", month: "辛酉", day: "壬戌" },
    ],
  });
});

test("立春叠加真太阳时跨日时，保留同一时刻出现过的三柱组合", () => {
  const result = previewUnknownBirthTime({
    birthDate: "2026-02-04",
    birthLongitude: 87.5,
    standardMeridian: 120,
    trueSolarTime: true,
  });
  assert.deepEqual(result, {
    year: ["乙巳", "丙午"],
    month: ["己丑", "庚寅"],
    day: ["戊申", "己酉"],
    combinations: [
      { year: "乙巳", month: "己丑", day: "戊申" },
      { year: "乙巳", month: "己丑", day: "己酉" },
      { year: "丙午", month: "庚寅", day: "己酉" },
    ],
  });
});

test("按设置处理夏令时切换当天的日柱候选", () => {
  const input = {
    birthDate: "1990-04-15",
    birthLongitude: 106,
    standardMeridian: 120,
    trueSolarTime: true,
  };
  assert.deepEqual(previewUnknownBirthTime(input).day, ["庚戌"]);
  assert.deepEqual(previewUnknownBirthTime({ ...input, daylightSaving: false }).day, ["庚戌", "辛亥"]);
});

test("同一天的公历与农历闰月录入得到相同候选", () => {
  const solar = previewUnknownBirthTime({ birthDate: "2023-03-22" });
  const lunar = previewUnknownBirthTime({
    calendarType: "lunar",
    lunarYear: 2023,
    lunarMonth: 2,
    lunarDay: 1,
    lunarLeapMonth: true,
  });
  assert.deepEqual(lunar, solar);
  assert.deepEqual(lunar.combinations, [
    { year: "癸卯", month: "乙卯", day: "己卯" },
    { year: "癸卯", month: "乙卯", day: "庚辰" },
  ]);
});

test("缺少或填错出生日期时停止预览", () => {
  assert.throws(() => previewUnknownBirthTime(), /请选择实际出生日期/);
  assert.throws(() => previewUnknownBirthTime({ birthTime: "12:00" }), /请选择实际出生日期/);
  assert.throws(() => previewUnknownBirthTime({ birthDate: "2023-02-29" }), /公历日期不存在/);
  assert.throws(() => previewUnknownBirthTime({
    calendarType: "lunar",
    lunarYear: 2024,
    lunarMonth: 2,
    lunarDay: 1,
    lunarLeapMonth: true,
  }), /农历日期不存在/);
});

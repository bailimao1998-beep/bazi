import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { createPillarFromYear, createMonthPillar, getFlowMonthRange } from "../../js/domain/bazi/pillarMath.js";
import { solarToLunar, lunarToSolar } from "../../js/domain/bazi/calendar/lunarCalendar.js";

/*
 * 排盘金标准测试集。
 * 所有期望值在建立时经过外部口径核对：
 * - 日柱以公认的 1949-10-01 甲子日独立推算交叉验证；
 * - 节气时刻对照紫金山天文台公开的北京时间；
 * - 春节日期为公开历史事实；
 * - 夏令时区间与 tzdata Asia/Shanghai 一致。
 * 改动历法、节气、日柱相关代码时，本文件是安全网，期望值不可随代码"顺手"修改。
 */

function labels(chart) {
  return ["year", "month", "day", "hour"].map((key) => chart.pillars[key].label).join(" ");
}

function minutesBetween(actualText, expectedText) {
  const parse = (text) => {
    const [datePart, timePart] = text.split(" ");
    const [y, m, d] = datePart.split("-").map(Number);
    const [hh, mm] = timePart.split(":").map(Number);
    return Date.UTC(y, m - 1, d, hh, mm);
  };
  return Math.abs(parse(actualText) - parse(expectedText)) / 60000;
}

// ---------- 日柱锚点 ----------

test("金标准：日柱与公认甲子日锚点一致", () => {
  // 1949-10-01 为公认甲子日；1984-02-02 应为丙寅（间隔 12542 天，12542 % 60 = 2）。
  const chart = calculateBazi({ birthDate: "1984-02-02", birthTime: "12:00", gender: "male" });
  assert.equal(chart.pillars.day.label, "丙寅");
});

// ---------- 农历转换 ----------

test("金标准：历年春节均为正月初一", () => {
  for (const date of ["1990-01-27", "1992-02-04", "2000-02-05", "2024-02-10", "2025-01-29"]) {
    const lunar = solarToLunar(date);
    assert.equal(lunar.month, 1, `${date} 应为正月`);
    assert.equal(lunar.day, 1, `${date} 应为初一`);
    assert.equal(lunar.isLeapMonth, false);
  }
});

test("金标准：闰月正查与往返一致（2023闰二月初十）", () => {
  const solar = lunarToSolar({ year: 2023, month: 2, day: 10, isLeapMonth: true });
  assert.equal(solar, "2023-03-31");
  assert.deepEqual(solarToLunar(solar), { year: 2023, month: 2, day: 10, isLeapMonth: true });
});

test("支持范围的末年仍可按农历往返，且不接受范围外的日期", () => {
  const inRangeDate = "2100-02-09";
  assert.equal(lunarToSolar(solarToLunar(inRangeDate)), inRangeDate);
  const lastDay = solarToLunar("2100-12-31");
  assert.equal(lunarToSolar(lastDay), "2100-12-31");
  assert.throws(() => lunarToSolar({ ...lastDay, day: lastDay.day + 1 }), RangeError);
});

// ---------- 节气时刻（对照紫金山天文台公开北京时间，容差2分钟） ----------

test("金标准：节气时刻精度在2分钟以内", () => {
  const cases = [
    { year: 2024, month: 1, expected: "2024-02-04 16:26", name: "立春2024" },
    { year: 2024, month: 7, expected: "2024-08-07 08:09", name: "立秋2024" },
    { year: 2025, month: 1, expected: "2025-02-03 22:10", name: "立春2025" },
    { year: 2000, month: 1, expected: "2000-02-04 20:40", name: "立春2000" },
    { year: 2023, month: 12, expected: "2024-01-06 04:49", name: "小寒2024" },
    { year: 2024, month: 3, expected: "2024-04-04 15:02", name: "清明2024" },
    { year: 2024, month: 10, expected: "2024-11-07 06:20", name: "立冬2024" },
  ];
  for (const item of cases) {
    const range = getFlowMonthRange(item.year, item.month);
    const diff = minutesBetween(range.startAt, item.expected);
    assert.ok(diff <= 2, `${item.name} 期望 ${item.expected}，计算 ${range.startAt}，偏差 ${diff} 分钟`);
  }
});

// ---------- 完整命例 ----------

test("金标准：1990-01-15 12:30 男（丑月庚金）", () => {
  const chart = calculateBazi({ birthDate: "1990-01-15", birthTime: "12:30", gender: "male" });
  assert.equal(labels(chart), "己巳 丁丑 庚辰 壬午");
  assert.equal(chart.luckCycles.direction, "reverse");
  assert.equal(chart.luckCycles.pillars[0].label, "丙子");
  assert.equal(chart.luckCycles.startCalculation.ageYears, 3);
  assert.equal(chart.luckCycles.startCalculation.ageMonths, 2);
});

test("金标准：立春分钟级边界换年换月（2000-02-04 立春20:40）", () => {
  const before = calculateBazi({ birthDate: "2000-02-04", birthTime: "20:00", gender: "male" });
  assert.equal(before.pillars.year.label, "己卯", "立春前应仍属己卯年");
  assert.equal(before.pillars.month.label, "丁丑", "立春前应仍属丑月");

  const after = calculateBazi({ birthDate: "2000-02-04", birthTime: "21:00", gender: "male" });
  assert.equal(after.pillars.year.label, "庚辰", "立春后应换庚辰年");
  assert.equal(after.pillars.month.label, "戊寅", "立春后应换寅月");
});

test("金标准：1988年夏令时自动回拨（tzdata口径）", () => {
  const chart = calculateBazi({ birthDate: "1988-06-15", birthTime: "15:00", gender: "male" });
  assert.equal(chart.calendar.daylightSaving.applied, true);
  assert.equal(chart.calendar.time, "14:00");
  assert.equal(labels(chart), "戊辰 戊午 辛丑 乙未");
});

test("金标准：晚子时换日口径（23:00-23:59按次日日柱）", () => {
  const late = calculateBazi({ birthDate: "1995-03-10", birthTime: "23:30", gender: "male" });
  const early = calculateBazi({ birthDate: "1995-03-11", birthTime: "00:30", gender: "male" });
  assert.equal(late.pillars.day.meta.pillarDate, "1995-03-11");
  assert.equal(labels(late), labels(early));
  assert.equal(late.pillars.hour.label, "戊子");
});

test("金标准：真太阳时经度校正（乌鲁木齐约-130分钟）", () => {
  const chart = calculateBazi({
    birthDate: "1995-06-15",
    birthTime: "14:00",
    gender: "male",
    birthplace: "乌鲁木齐",
    trueSolarTime: true,
  });
  const correction = chart.calendar.trueSolarTime.correctionMinutes;
  assert.ok(correction <= -125 && correction >= -135, `校正应约-130分钟，实际${correction}`);
  assert.equal(chart.pillars.hour.label, "丙午");
});

// ---------- 流年流月 ----------

test("金标准：流年干支", () => {
  assert.equal(createPillarFromYear(2024).label, "甲辰");
  assert.equal(createPillarFromYear(2026).label, "丙午");
  assert.equal(createPillarFromYear(1984).label, "甲子");
});

test("金标准：流月干支（丙午年第5流月为甲午）", () => {
  assert.equal(createMonthPillar(2026, 5).label, "甲午");
});

// ---------- 关系与断命基础 ----------

test("金标准：子卯相刑识别", () => {
  const chart = calculateBazi({ birthDate: "1996-03-08", birthTime: "00:30", gender: "male" });
  const punishments = chart.relations.filter((item) => item.type === "地支相刑");
  assert.ok(punishments.length >= 1, "子卯同现应报相刑");
  assert.deepEqual([...punishments[0].members].sort(), ["卯", "子"].sort());
});

test("金标准：半合识别且三合成局时不重复报", () => {
  const half = calculateBazi({ birthDate: "1992-08-18", birthTime: "23:30", gender: "male" });
  assert.ok(half.relations.some((item) => item.type === "地支半合"), "申子应报半合");

  const full = calculateBazi({ birthDate: "2018-06-15", birthTime: "10:00", gender: "male" });
  const hasFullFire = full.relations.some((item) => item.type === "地支三合" && item.effect === "火局条件");
  const hasFireHalf = full.relations.some((item) => item.type === "地支半合" && item.effect === "火局半合条件");
  assert.equal(hasFullFire, true, "寅午戌应报三合");
  assert.equal(hasFireHalf, false, "三合成局时不应再报半合");
});

test("金标准：六害不再与穿重复计数", () => {
  const chart = calculateBazi({ birthDate: "1991-07-10", birthTime: "02:00", gender: "male" });
  const types = chart.relations.map((item) => item.type);
  assert.ok(!types.includes("地支穿"), "穿已合并入六害，不应再单独出现");
});

test("金标准：火土同宫得令与从格候选", () => {
  const chart = calculateBazi({ birthDate: "2018-06-15", birthTime: "10:00", gender: "male" });
  const structure = chart.structureAnalysis;
  assert.equal(structure.monthCommand.isDayMasterInSeason, true, "戊土生午月按火土同宫应得令");
  assert.equal(structure.strength.specialPattern?.candidate, "专旺/从强候选");
  assert.equal(structure.usefulGodHint.favorableElements.length, 0, "从格候选不应给扶抑元素倾向");
});

test("金标准：地支暗合识别（午亥）", () => {
  const chart = calculateBazi({ birthDate: "1995-06-15", birthTime: "22:00", gender: "male" });
  const hidden = chart.relations.filter((item) => item.type === "地支暗合");
  assert.ok(hidden.length >= 1, "午亥同现应报暗合");
  assert.deepEqual([...hidden[0].members].sort(), ["亥", "午"].sort());
});

test("金标准：天干自合识别（壬午柱）", () => {
  const chart = calculateBazi({ birthDate: "1995-06-15", birthTime: "22:00", gender: "male" });
  const selfCombine = chart.relations.filter((item) => item.type === "天干自合");
  assert.ok(selfCombine.some((item) => item.members.includes("壬午")), "壬午柱应报天干自合");
});

test("金标准：三合局干扰星标注（亥卯未见申）", () => {
  const chart = calculateBazi({ birthDate: "1980-03-11", birthTime: "22:00", gender: "male" });
  const triple = chart.relations.find((item) => item.type === "地支三合");
  assert.ok(triple, "亥卯未应成三合");
  assert.equal(triple.meta?.disturbanceBranch, "申");
  assert.equal(triple.meta?.disturbancePresent, true, "原局见申应标注干扰星在局");
});

test("金标准：半合区分生地与墓地", () => {
  const chart = calculateBazi({ birthDate: "1992-08-18", birthTime: "23:30", gender: "male" });
  const half = chart.relations.find((item) => item.type === "地支半合" && item.members.includes("申"));
  assert.ok(half, "申子应报半合");
  assert.ok(half.effect.includes("生地"), "申子应标注为生地半合");
});

test("金标准：月令生日主按得生（相）加分", () => {
  const chart = calculateBazi({ birthDate: "2020-09-16", birthTime: "10:00", gender: "male" });
  const monthCommand = chart.structureAnalysis.monthCommand;
  assert.equal(monthCommand.isDayMasterInSeason, false);
  assert.equal(monthCommand.isDayMasterGeneratedBySeason, true, "壬水生酉月应判得生");
});

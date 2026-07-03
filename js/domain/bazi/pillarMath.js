import { branchElements, stemElements } from "./fiveElements.js";
import { branches, stems } from "./tenGods.js";
import { formatLunarDate, lunarToSolar, solarToLunar } from "./calendar/lunarCalendar.js";

export const stemYinYang = {
  甲: "yang",
  乙: "yin",
  丙: "yang",
  丁: "yin",
  戊: "yang",
  己: "yin",
  庚: "yang",
  辛: "yin",
  壬: "yang",
  癸: "yin",
};

const localTimezoneOffsetMinutes = 480;
const dayPillarAnchor = { year: 1984, month: 2, day: 2, index: 2, label: "丙寅" };
const monthBranches = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑"];
const monthBoundaryTerms = [
  { name: "小寒", month: 1, day: 6, longitude: 285, branch: "丑" },
  { name: "立春", month: 2, day: 4, longitude: 315, branch: "寅" },
  { name: "惊蛰", month: 3, day: 6, longitude: 345, branch: "卯" },
  { name: "清明", month: 4, day: 5, longitude: 15, branch: "辰" },
  { name: "立夏", month: 5, day: 6, longitude: 45, branch: "巳" },
  { name: "芒种", month: 6, day: 6, longitude: 75, branch: "午" },
  { name: "小暑", month: 7, day: 7, longitude: 105, branch: "未" },
  { name: "立秋", month: 8, day: 8, longitude: 135, branch: "申" },
  { name: "白露", month: 9, day: 8, longitude: 165, branch: "酉" },
  { name: "寒露", month: 10, day: 8, longitude: 195, branch: "戌" },
  { name: "立冬", month: 11, day: 7, longitude: 225, branch: "亥" },
  { name: "大雪", month: 12, day: 7, longitude: 255, branch: "子" },
];
const flowMonthBoundaryNames = [
  "立春",
  "惊蛰",
  "清明",
  "立夏",
  "芒种",
  "小暑",
  "立秋",
  "白露",
  "寒露",
  "立冬",
  "大雪",
  "小寒",
];
const solarTermCache = new Map();
const defaultLocations = [
  { name: "北京", aliases: ["北京市"], longitude: 116.4074, latitude: 39.9042, timezone: "Asia/Shanghai", standardMeridian: 120 },
  { name: "上海", aliases: ["上海市"], longitude: 121.4737, latitude: 31.2304, timezone: "Asia/Shanghai", standardMeridian: 120 },
  { name: "广州", aliases: ["广州市"], longitude: 113.2644, latitude: 23.1291, timezone: "Asia/Shanghai", standardMeridian: 120 },
  { name: "深圳", aliases: ["深圳市"], longitude: 114.0579, latitude: 22.5431, timezone: "Asia/Shanghai", standardMeridian: 120 },
  { name: "成都", aliases: ["成都市"], longitude: 104.0665, latitude: 30.5728, timezone: "Asia/Shanghai", standardMeridian: 120 },
  { name: "乌鲁木齐", aliases: ["乌市", "乌鲁木齐市"], longitude: 87.6168, latitude: 43.8256, timezone: "Asia/Shanghai", standardMeridian: 120 },
  { name: "定州", aliases: ["定州市"], longitude: 114.9902, latitude: 38.5162, timezone: "Asia/Shanghai", standardMeridian: 120 },
];

// 中国夏令时（1986-1991）：起止日凌晨2点切换，期间钟表拨快1小时。
// 依据国务院历年通知与 tzdata Asia/Shanghai。
const chinaDstRanges = {
  1986: { start: [5, 4], end: [9, 14] },
  1987: { start: [4, 12], end: [9, 13] },
  1988: { start: [4, 10], end: [9, 11] },
  1989: { start: [4, 16], end: [9, 17] },
  1990: { start: [4, 15], end: [9, 16] },
  1991: { start: [4, 14], end: [9, 15] },
};

export function getChinaDstOffsetMinutes(birth = {}) {
  const range = chinaDstRanges[Number(birth.year)];
  if (!range) return 0;
  const clock = Date.UTC(birth.year, birth.month - 1, birth.day, birth.hour ?? 0, birth.minute ?? 0);
  const start = Date.UTC(birth.year, range.start[0] - 1, range.start[1], 2);
  const end = Date.UTC(birth.year, range.end[0] - 1, range.end[1], 2);
  return clock >= start && clock < end ? -60 : 0;
}

function shiftBirthByMinutes(birth, minutes) {
  const shifted = new Date(
    Date.UTC(birth.year, birth.month - 1, birth.day, birth.hour ?? 0, birth.minute ?? 0) + minutes * 60000,
  );
  return {
    ...birth,
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
  };
}

export function parseBirth(input = {}, datasets = {}) {
  const calendar = normalizeBirthCalendar(input);
  const dateText = calendar.solarDate;
  const timeText = input.birthTime ?? input.time ?? "12:00";
  const [year, month, day] = dateText.split("-").map(Number);
  const [hour, minute] = timeText.split(":").map(Number);
  const rawBirth = {
    year,
    month,
    day,
    hour,
    minute: minute || 0,
    calendar,
  };
  const location = resolveBirthLocation(input, datasets);

  // 1986-1991 夏令时：默认自动回拨1小时；传 daylightSaving:false 可关闭（用户已自行换算时）。
  const dstOffsetMinutes = input.daylightSaving === false ? 0 : getChinaDstOffsetMinutes(rawBirth);
  const standardBirth = dstOffsetMinutes ? shiftBirthByMinutes(rawBirth, dstOffsetMinutes) : rawBirth;

  const parsed = applyTrueSolarTime(standardBirth, location, input.trueSolarTime);
  parsed.original = { ...rawBirth };
  parsed.daylightSaving = {
    applied: dstOffsetMinutes !== 0,
    offsetMinutes: dstOffsetMinutes,
    note: dstOffsetMinutes
      ? `出生时间处于${rawBirth.year}年中国夏令时区间（钟表拨快1小时），已自动回拨1小时按标准北京时间排盘。`
      : "",
  };
  return parsed;
}

function normalizeBirthCalendar(input) {
  const inputCalendarType = input.calendarType === "lunar" ? "lunar" : "solar";
  const solarDate = inputCalendarType === "lunar"
    ? lunarToSolar({
        year: input.lunarYear,
        month: input.lunarMonth,
        day: input.lunarDay,
        isLeapMonth: input.lunarLeapMonth,
      })
    : input.birthDate ?? input.date ?? "1992-08-18";
  const lunar = solarToLunar(solarDate);
  return {
    inputCalendarType,
    solarDate,
    lunar,
    lunarDate: formatLunarDate(lunar),
  };
}

export function buildNatalPillars(birth) {
  const year = createPillarFromYear(adjustedSolarYear(birth), "年柱");
  const month = createBirthMonthPillar(birth, year.stem, "月柱");
  const dayPillarBirth = getDayPillarBirth(birth);
  const day = createDayPillar(dayPillarBirth, "日柱");
  const hour = createHourPillar(birth.hour, day.stem, "时柱");
  return { year, month, day, hour };
}

export function createPillarFromYear(year, role = "流年") {
  return createPillarByIndex(Number(year) - 1984, role, { year: Number(year) });
}

export function createMonthPillar(
  year,
  month,
  role = "流月",
) {
  const flowMonthRange =
    getFlowMonthRange(
      year,
      month,
    );

  const yearStem =
    createPillarFromYear(
      flowMonthRange.targetYear,
      "流年",
    ).stem;

  return createFlowMonthPillar(
    yearStem,
    flowMonthRange.flowMonthIndex,
    role,
    {
      year:
        flowMonthRange.targetYear,

      month:
        flowMonthRange.flowMonthIndex,

      flowMonthRange,

      dateRangeLabel:
        flowMonthRange.dateRangeLabel,

      dateTimeRangeLabel:
        flowMonthRange.dateTimeRangeLabel,

      startAt:
        flowMonthRange.startAt,

      endAt:
        flowMonthRange.endAt,

      startSolarTerm:
        flowMonthRange.startSolarTerm,

      endSolarTerm:
        flowMonthRange.endSolarTerm,
    },
  );
}

export function getFlowMonthRange(
  year,
  month,
) {
  const parsedYear =
    Number(year);

  const targetYear =
    Number.isFinite(parsedYear)
      ? Math.trunc(parsedYear)
      : new Date()
          .getFullYear();

  const flowMonthIndex =
    Math.min(
      12,
      Math.max(
        1,
        Math.trunc(
          Number(month) || 1,
        ),
      ),
    );

  const monthIndex =
    flowMonthIndex - 1;

  const startSolarTerm =
    flowMonthBoundaryNames[
      monthIndex
    ];

  const endSolarTerm =
    flowMonthBoundaryNames[
      (monthIndex + 1) % 12
    ];

  /*
   * 第11流月：
   * 大雪（目标年）→ 小寒（次年）
   *
   * 第12流月：
   * 小寒（次年）→ 立春（次年）
   */
  const startYear =
    monthIndex === 11
      ? targetYear + 1
      : targetYear;

  const endYear =
    monthIndex >= 10
      ? targetYear + 1
      : targetYear;

  const startBoundary =
    getSolarTermBoundary(
      startYear,
      startSolarTerm,
    );

  const endBoundary =
    getSolarTermBoundary(
      endYear,
      endSolarTerm,
    );

  return {
    targetYear,

    flowMonthIndex,

    branch:
      monthBranches[
        monthIndex
      ],

    startSolarTerm,

    endSolarTerm,

    startAt:
      formatLocalDateTime(
        startBoundary,
      ),

    endAt:
      formatLocalDateTime(
        endBoundary,
      ),

    dateRangeLabel:
      `${formatBoundaryMonthDay(
        startBoundary,
      )}–${formatBoundaryMonthDay(
        endBoundary,
      )}`,

    dateTimeRangeLabel:
      `${formatLocalDateTime(
        startBoundary,
      )}—${formatLocalDateTime(
        endBoundary,
      )}`,

    endExclusive:
      true,
  };
}

function createFlowMonthPillar(yearStem, month, role = "流月", meta = {}) {
  const monthIndex = Math.min(12, Math.max(1, Math.trunc(Number(month) || 1))) - 1;
  const branch = monthBranches[monthIndex];
  const branchOrderFromYin = monthBranches.indexOf(branch);
  const yearStemIndex = stems.indexOf(yearStem);
  const stem = stems[((yearStemIndex % 5) * 2 + 2 + branchOrderFromYin) % 10];

  return makePillar(stem, branch, role, {
    ...meta,
    flowMonthIndex: monthIndex + 1,
    method: "流月按目标流年内部的十二节气月排布：第1月为寅月，之后卯、辰、巳、午、未、申、酉、戌、亥、子、丑。",
  });
}

export function createBirthMonthPillar(birth, yearStem, role = "月柱") {
  const monthContext = getSolarMonthContext(birth);
  const branch = monthContext.current.branch;
  const branchOrderFromYin = monthBranches.indexOf(branch);
  const yearStemIndex = stems.indexOf(yearStem);
  const stem = stems[((yearStemIndex % 5) * 2 + 2 + branchOrderFromYin) % 10];
  return makePillar(stem, branch, role, {
    month: birth.month,
    solarTerm: monthContext.current.name,
    nextSolarTerm: monthContext.next.name,
    solarTermAt: formatLocalDateTime(monthContext.current),
    nextSolarTermAt: formatLocalDateTime(monthContext.next),
    method: "月柱按节气排月，以太阳黄经计算的节气时刻为月令边界。",
  });
}

export function createPillarByIndex(index, role = "", meta = {}) {
  const normalized = ((Number(index) % 60) + 60) % 60;
  return makePillar(stems[normalized % 10], branches[normalized % 12], role, meta);
}

export function getGanzhiIndex(stem, branch) {
  for (let index = 0; index < 60; index += 1) {
    if (stems[index % 10] === stem && branches[index % 12] === branch) return index;
  }
  return 0;
}

export function getSolarMonthContext(birth) {
  const localMs = getLocalBirthMs(birth);
  const boundaries = [birth.year - 1, birth.year, birth.year + 1]
    .flatMap((year) => monthBoundaryTerms.map((term) => getSolarTermBoundary(year, term.name)))
    .sort((left, right) => left.localMs - right.localMs);
  const currentIndex = Math.max(0, boundaries.findLastIndex((boundary) => localMs >= boundary.localMs));
  return {
    current: boundaries[currentIndex],
    next: boundaries[currentIndex + 1] ?? boundaries[currentIndex],
  };
}

export function formatBirthDate(birth) {
  return `${birth.year}-${String(birth.month).padStart(2, "0")}-${String(birth.day).padStart(2, "0")}`;
}

export function formatBirthTime(birth) {
  return `${String(birth.hour).padStart(2, "0")}:${String(birth.minute).padStart(2, "0")}`;
}

export function getLocalBirthMs(birth) {
  return Date.UTC(birth.year, birth.month - 1, birth.day, birth.hour ?? 0, birth.minute ?? 0);
}

export function formatLocalDateTime(boundary) {
  return `${boundary.localYear}-${String(boundary.localMonth).padStart(2, "0")}-${String(boundary.localDay).padStart(2, "0")} ${String(boundary.localHour).padStart(2, "0")}:${String(boundary.localMinute).padStart(2, "0")}`;
}

function formatBoundaryMonthDay(
  boundary,
) {
  return [
    String(
      boundary.localMonth,
    ).padStart(
      2,
      "0",
    ),

    String(
      boundary.localDay,
    ).padStart(
      2,
      "0",
    ),
  ].join("/");
}

function resolveBirthLocation(inputOrBirthplace, datasets) {
  const defaultLocation = {
    name: "北京",
    longitude: 116.4074,
    latitude: 39.9042,
    timezone: "Asia/Shanghai",
    standardMeridian: 120,
    source: "default",
  };

  const input = typeof inputOrBirthplace === "object" && inputOrBirthplace !== null
    ? inputOrBirthplace
    : { birthplace: inputOrBirthplace };

  const manualLongitude = Number(input.birthLongitude);
  const manualLatitude = Number(input.birthLatitude);
  const manualStandardMeridian = Number(input.standardMeridian);

  if (Number.isFinite(manualLongitude)) {
    return {
      ...defaultLocation,
      name: input.birthplace || "出生地",
      longitude: manualLongitude,
      latitude: Number.isFinite(manualLatitude) ? manualLatitude : null,
      standardMeridian: Number.isFinite(manualStandardMeridian) ? manualStandardMeridian : 120,
      source: "form",
    };
  }

  const query = String(input.birthplace ?? "").trim();
  const province = String(input.birthProvince ?? "").trim();
  const cities = datasets?.locations?.cities?.length
    ? datasets.locations.cities
    : defaultLocations;

  if (!query) return defaultLocation;

  const scopedCities = province
    ? cities.filter((city) => city.province === province)
    : cities;

  const matched = findBestLocationMatch(scopedCities, query);

  return matched
    ? { ...defaultLocation, ...matched, source: "dataset" }
    : {
        name: query,
        longitude: null,
        latitude: null,
        timezone: defaultLocation.timezone,
        standardMeridian: defaultLocation.standardMeridian,
        source: "unmatched",
      };
}

function findBestLocationMatch(cities = [], queryText) {
  const query = normalizeLocationText(queryText);
  const candidates = cities
    .map((city) => ({ city, score: scoreLocationMatch(city, query) }))
    .filter((candidate) => candidate.score > 0)
    .sort((left, right) => right.score - left.score);

  return candidates[0]?.city || null;
}

function scoreLocationMatch(city = {}, query) {
  const names = [
    city.name,
    city.displayName,
    city.fullName,
    city.city,
    city.area,
    ...(city.aliases ?? []),
  ]
    .filter(Boolean)
    .map(normalizeLocationText);

  if (names.some((name) => query === name)) return 100;
  if (names.some((name) => name.endsWith("市") && query === name.slice(0, -1))) return 90;
  if (names.some((name) => name.includes(query))) return 50;
  if (names.some((name) => query.includes(name))) return 10;
  return 0;
}

function normalizeLocationText(value) {
  return String(value || "")
    .replace(/\s+/g, "")
    .replace(/[·\-_/]/g, "")
    .trim();
}

function applyTrueSolarTime(rawBirth, location, enabled = false) {
  const applied = Boolean(enabled && hasUsableLocation(location));
  const correctionMinutes = applied ? calculateTrueSolarCorrection(rawBirth, location) : 0;
  const utc = Date.UTC(rawBirth.year, rawBirth.month - 1, rawBirth.day, rawBirth.hour, rawBirth.minute) + correctionMinutes * 60000;
  const adjusted = new Date(utc);
  return {
    year: adjusted.getUTCFullYear(),
    month: adjusted.getUTCMonth() + 1,
    day: adjusted.getUTCDate(),
    hour: adjusted.getUTCHours(),
    minute: adjusted.getUTCMinutes(),
    original: { ...rawBirth },
    calendar: rawBirth.calendar,
    trueSolarTime: {
      enabled: Boolean(enabled),
      applied,
      correctionMinutes: Math.round(correctionMinutes),
      longitudeCorrectionMinutes: applied ? Math.round((Number(location.longitude) - Number(location.standardMeridian ?? 120)) * 4) : 0,
      equationOfTimeMinutes: applied ? Math.round(calculateEquationOfTime(rawBirth)) : 0,
      note: enabled && !applied ? "出生地未匹配经纬度，未应用真太阳时校正。" : "",
      location,
    },
  };
}

function hasUsableLocation(location) {
  return location?.longitude !== null &&
    location?.longitude !== undefined &&
    location?.longitude !== "" &&
    Number.isFinite(Number(location.longitude)) &&
    Number.isFinite(Number(location.standardMeridian));
}

function calculateTrueSolarCorrection(birth, location) {
  const longitudeCorrection = (Number(location.longitude) - Number(location.standardMeridian ?? 120)) * 4;
  return longitudeCorrection + calculateEquationOfTime(birth);
}

function calculateEquationOfTime(birth) {
  const dayOfYear = getDayOfYear(birth);
  const b = (2 * Math.PI * (dayOfYear - 81)) / 364;
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
}

function getDayOfYear(birth) {
  const start = Date.UTC(birth.year, 0, 0);
  const current = Date.UTC(birth.year, birth.month - 1, birth.day);
  return Math.floor((current - start) / 86400000);
}

function adjustedSolarYear(birth) {
  const lichun = getSolarTermBoundary(birth.year, "立春");
  return getLocalBirthMs(birth) < lichun.localMs ? birth.year - 1 : birth.year;
}

function createDayPillar(birth, role) {
  const diffDays = gregorianToJdn(birth.year, birth.month, birth.day) -
    gregorianToJdn(dayPillarAnchor.year, dayPillarAnchor.month, dayPillarAnchor.day);
  return createPillarByIndex(diffDays + dayPillarAnchor.index, role, {
    method: `日柱以${formatBirthDate(dayPillarAnchor)}${dayPillarAnchor.label}为锚点，用Gregorian JDN推算。`,
    pillarDate: formatBirthDate(birth),
    lateZiApplied: Boolean(birth.lateZiApplied),
  });
}

function createHourPillar(hour, dayStem, role) {
  const branchIndex = hour === 23 ? 0 : Math.floor((hour + 1) / 2) % 12;
  const dayStemIndex = stems.indexOf(dayStem);
  const baseStemIndex = [0, 2, 4, 6, 8][dayStemIndex % 5];
  return makePillar(stems[(baseStemIndex + branchIndex) % 10], branches[branchIndex], role);
}

function makePillar(stem, branch, role, meta = {}) {
  return {
    stem,
    branch,
    label: `${stem}${branch}`,
    role,
    stemElement: stemElements[stem],
    branchElement: branchElements[branch],
    yinYang: stemYinYang[stem],
    meta,
  };
}

function getDayPillarBirth(birth) {
  if (birth.hour < 23) return { ...birth, lateZiApplied: false };
  const shifted = shiftBirthDate(birth, 1);
  return { ...shifted, hour: birth.hour, minute: birth.minute, lateZiApplied: true };
}

function shiftBirthDate(birth, days) {
  const shifted = new Date(Date.UTC(birth.year, birth.month - 1, birth.day + days, birth.hour ?? 0, birth.minute ?? 0));
  return {
    ...birth,
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
  };
}

function getSolarTermBoundary(year, name) {
  const term = monthBoundaryTerms.find((item) => item.name === name);
  if (!term) throw new Error(`Unsupported solar term: ${name}`);
  const cacheKey = `${year}-${name}`;
  if (solarTermCache.has(cacheKey)) return solarTermCache.get(cacheKey);
  const utcMs = findSolarTermUtcMs(year, term);
  const localMs = utcMs + localTimezoneOffsetMinutes * 60000;
  const local = new Date(localMs);
  const boundary = {
    ...term,
    year,
    localMs,
    localYear: local.getUTCFullYear(),
    localMonth: local.getUTCMonth() + 1,
    localDay: local.getUTCDate(),
    localHour: local.getUTCHours(),
    localMinute: local.getUTCMinutes(),
  };
  solarTermCache.set(cacheKey, boundary);
  return boundary;
}

function findSolarTermUtcMs(year, term) {
  let low = Date.UTC(year, term.month - 1, term.day, 4) - 5 * 86400000;
  let high = Date.UTC(year, term.month - 1, term.day, 4) + 5 * 86400000;
  while (hasReachedSolarLongitude(low, term.longitude)) low -= 86400000;
  while (!hasReachedSolarLongitude(high, term.longitude)) high += 86400000;
  for (let index = 0; index < 48; index += 1) {
    const mid = (low + high) / 2;
    if (hasReachedSolarLongitude(mid, term.longitude)) high = mid;
    else low = mid;
  }
  return high;
}

function hasReachedSolarLongitude(utcMs, longitude) {
  return normalizeDegrees(apparentSolarLongitude(utcMs) - longitude) < 180;
}

// ΔT（TT-UT，秒）：Espenak-Meeus 分段多项式，1900-2100 年适用。
// 天文公式以 TT 时标为准，缺少 ΔT 会使节气时刻偏差约1-2分钟。
function estimateDeltaTSeconds(utcMs) {
  const year = new Date(utcMs).getUTCFullYear() + (new Date(utcMs).getUTCMonth() + 0.5) / 12;
  if (year < 1920) {
    const t = year - 1900;
    return -2.79 + 1.494119 * t - 0.0598939 * t * t + 0.0061966 * t ** 3 - 0.000197 * t ** 4;
  }
  if (year < 1941) {
    const t = year - 1920;
    return 21.20 + 0.84493 * t - 0.0761 * t * t + 0.0020936 * t ** 3;
  }
  if (year < 1961) {
    const t = year - 1950;
    return 29.07 + 0.407 * t - t * t / 233 + t ** 3 / 2547;
  }
  if (year < 1986) {
    const t = year - 1975;
    return 45.45 + 1.067 * t - t * t / 260 - t ** 3 / 718;
  }
  if (year < 2005) {
    const t = year - 2000;
    return 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5;
  }
  if (year < 2050) {
    const t = year - 2000;
    return 62.92 + 0.32217 * t + 0.005589 * t * t;
  }
  return -20 + 32 * ((year - 1820) / 100) ** 2 - 0.5628 * (2150 - year);
}

// 截断 VSOP87D 地球日心黄经序列（Meeus《天文算法》附录III），
// 配合章动与光行差修正，节气时刻精度约在1分钟以内。
const VSOP87_L0 = [
  [175347046, 0, 0], [3341656, 4.6692568, 6283.07585], [34894, 4.6261, 12566.1517],
  [3497, 2.7441, 5753.3849], [3418, 2.8289, 3.5231], [3136, 3.6277, 77713.7715],
  [2676, 4.4181, 7860.4194], [2343, 6.1352, 3930.2097], [1324, 0.7425, 11506.7698],
  [1273, 2.0371, 529.691], [1199, 1.1096, 1577.3435], [990, 5.233, 5884.927],
  [902, 2.045, 26.298], [857, 3.508, 398.149], [780, 1.179, 5223.694],
  [753, 2.533, 5507.553], [505, 4.583, 18849.228], [492, 4.205, 775.523],
  [357, 2.92, 0.067], [317, 5.849, 11790.629], [284, 1.899, 796.298],
  [271, 0.315, 10977.079], [243, 0.345, 5486.778], [206, 4.806, 2544.314],
  [205, 1.869, 5573.143], [202, 2.458, 6069.777], [156, 0.833, 213.299],
  [132, 3.411, 2942.463], [126, 1.083, 20.775], [115, 0.645, 0.98],
  [103, 0.636, 4694.003], [102, 0.976, 15720.839], [102, 4.267, 7.114],
  [99, 6.21, 2146.17], [98, 0.68, 155.42], [86, 5.98, 161000.69],
  [85, 1.3, 6275.96], [85, 3.67, 71430.7], [80, 1.81, 17260.15],
  [79, 3.04, 12036.46], [75, 1.76, 5088.63], [74, 3.5, 3154.69],
  [74, 4.68, 801.82], [70, 0.83, 9437.76], [62, 3.98, 8827.39],
  [61, 1.82, 7084.9], [57, 2.78, 6286.6], [56, 4.39, 14143.5],
  [56, 3.47, 6279.55], [52, 0.19, 12139.55], [52, 1.33, 1748.02],
  [51, 0.28, 5856.48], [49, 0.49, 1194.45], [41, 5.37, 8429.24],
  [41, 2.4, 19651.05], [39, 6.17, 10447.39], [37, 6.04, 10213.29],
  [37, 2.57, 1059.38], [36, 1.71, 2352.87], [36, 1.78, 6812.77],
  [33, 0.59, 17789.85], [30, 0.44, 83996.85], [30, 2.74, 1349.87],
  [25, 3.16, 4690.48],
];
const VSOP87_L1 = [
  [628331966747, 0, 0], [206059, 2.678235, 6283.07585], [4303, 2.6351, 12566.1517],
  [425, 1.59, 3.523], [119, 5.796, 26.298], [109, 2.966, 1577.344],
  [93, 2.59, 18849.23], [72, 1.14, 529.69], [68, 1.87, 398.15],
  [67, 4.41, 5507.55], [59, 2.89, 5223.69], [56, 2.17, 155.42],
  [45, 0.4, 796.3], [36, 0.47, 775.52], [29, 2.65, 7.11],
  [21, 5.34, 0.98], [19, 1.85, 5486.78], [19, 4.97, 213.3],
  [17, 2.99, 6275.96], [16, 0.03, 2544.31], [16, 1.43, 2146.17],
  [15, 1.21, 10977.08], [12, 2.83, 1748.02], [12, 3.26, 5088.63],
  [12, 5.27, 1194.45], [12, 2.08, 4694], [11, 0.77, 553.57],
  [10, 1.3, 6286.6], [10, 4.24, 1349.87], [9, 2.7, 242.73],
];
const VSOP87_L2 = [
  [52919, 0, 0], [8720, 1.0721, 6283.0758], [309, 0.867, 12566.152],
  [27, 0.05, 3.52], [16, 5.19, 26.3], [16, 3.68, 155.42],
  [10, 0.76, 18849.23], [9, 2.06, 77713.77], [7, 0.83, 775.52],
  [5, 4.66, 1577.34], [4, 1.03, 7.11], [4, 3.44, 5573.14],
];
const VSOP87_L3 = [[289, 5.844, 6283.076], [35, 0, 0], [17, 5.49, 12566.15], [3, 5.2, 155.42], [1, 4.72, 3.52]];
const VSOP87_L4 = [[114, 3.142, 0], [8, 4.13, 6283.08], [1, 3.84, 12566.15]];
const VSOP87_L5 = [[1, 3.14, 0]];
const VSOP87_R0 = [
  [100013989, 0, 0], [1670700, 3.0984635, 6283.07585], [13956, 3.05525, 12566.1517],
  [3084, 5.1985, 77713.7715], [1628, 1.1739, 5753.3849], [1576, 2.8469, 7860.4194],
  [925, 5.453, 11506.77], [542, 4.564, 3930.21], [472, 3.661, 5884.927],
  [346, 0.964, 5507.553], [329, 5.9, 5223.694], [307, 0.299, 5573.143],
  [243, 4.273, 11790.629], [212, 5.847, 1577.344], [186, 5.022, 10977.079],
  [175, 3.012, 18849.228], [110, 5.055, 5486.778], [98, 0.89, 6069.78],
  [86, 5.69, 15720.84], [86, 1.27, 161000.69], [65, 0.27, 17260.15],
  [63, 0.92, 529.69],
];
const VSOP87_R1 = [
  [103019, 1.10749, 6283.07585], [1721, 1.0644, 12566.1517], [702, 3.142, 0],
  [32, 1.02, 18849.23], [31, 2.84, 5507.55], [25, 1.32, 5223.69],
];
const VSOP87_R2 = [[4359, 5.7846, 6283.0758], [124, 5.579, 12566.152], [12, 3.14, 0], [9, 3.63, 77713.77]];

function sumVsopSeries(series, tau) {
  let total = 0;
  for (const [a, b, c] of series) total += a * Math.cos(b + c * tau);
  return total;
}

function apparentSolarLongitude(utcMs) {
  const ttMs = utcMs + estimateDeltaTSeconds(utcMs) * 1000;
  const jd = ttMs / 86400000 + 2440587.5;
  const tau = (jd - 2451545.0) / 365250;

  // 地球日心黄经（弧度）
  const l = (sumVsopSeries(VSOP87_L0, tau)
    + sumVsopSeries(VSOP87_L1, tau) * tau
    + sumVsopSeries(VSOP87_L2, tau) * tau ** 2
    + sumVsopSeries(VSOP87_L3, tau) * tau ** 3
    + sumVsopSeries(VSOP87_L4, tau) * tau ** 4
    + sumVsopSeries(VSOP87_L5, tau) * tau ** 5) / 1e8;

  // 日地距离（AU），用于光行差
  const r = (sumVsopSeries(VSOP87_R0, tau)
    + sumVsopSeries(VSOP87_R1, tau) * tau
    + sumVsopSeries(VSOP87_R2, tau) * tau ** 2) / 1e8;

  // 地心视黄经 = 日心黄经 + 180°，加章动与光行差
  let longitude = l * 180 / Math.PI + 180;
  longitude -= 0.09033 / 3600; // FK5 系统修正

  // 章动（主要两项）
  const t = tau * 10;
  const omega = 125.04452 - 1934.136261 * t;
  const meanSunLongitude = 280.4665 + 36000.7698 * t;
  const meanMoonLongitude = 218.3165 + 481267.8813 * t;
  const nutation = (-17.2 * sinDeg(omega) - 1.32 * sinDeg(2 * meanSunLongitude)
    - 0.23 * sinDeg(2 * meanMoonLongitude) + 0.21 * sinDeg(2 * omega)) / 3600;

  // 光行差
  const aberration = -20.4898 / 3600 / r;

  return normalizeDegrees(longitude + nutation + aberration);
}

function gregorianToJdn(year, month, day) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function sinDeg(degrees) {
  return Math.sin(degrees * Math.PI / 180);
}

function normalizeDegrees(degrees) {
  return ((degrees % 360) + 360) % 360;
}

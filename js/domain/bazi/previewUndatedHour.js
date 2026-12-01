import { buildNatalPillars, getChinaDstOffsetMinutes, parseBirth } from "./pillarMath.js";

const minutesPerDay = 24 * 60;
const keys = ["year", "month", "day"];

function clockTime(minute) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

// The correction is constant while both the DST offset and standard-time date stay the same.
function correctionSegment(minute, date, useDst) {
  if (!useDst) return "";
  const offset = getChinaDstOffsetMinutes({
    ...date,
    hour: Math.floor(minute / 60),
    minute: minute % 60,
  });
  return `${offset}:${Math.floor((minute + offset) / minutesPerDay)}`;
}

export function previewUnknownBirthTime(input = {}, datasets = {}) {
  // parseBirth supplies an example date for legacy callers, which a preview must never use.
  if (input.calendarType !== "lunar" && !/^\d{4}-\d{2}-\d{2}$/.test(input.birthDate ?? input.date ?? "")) {
    throw new Error("请选择实际出生日期。");
  }
  const initial = parseBirth({ ...input, birthTime: "00:00" }, datasets);
  const { year, month, day } = initial.original;
  const date = { year, month, day };
  const useDst = input.daylightSaving !== false;
  const samples = new Map();
  const combinations = new Map();

  function sample(minute) {
    if (!samples.has(minute)) {
      const birth = minute === 0 ? initial : parseBirth({ ...input, birthTime: clockTime(minute) }, datasets);
      const pillars = buildNatalPillars(birth);
      const labels = keys.map(key => pillars[key].label);
      const combination = Object.fromEntries(keys.map((key, index) => [key, labels[index]]));
      samples.set(minute, { signature: labels.join(""), combination });
    }
    return samples.get(minute);
  }

  function collect(start, end) {
    const last = sample(end);
    while (start <= end) {
      const first = sample(start);
      combinations.set(first.signature, first.combination);
      if (first.signature === last.signature) break;

      // Within one continuous segment of a day, none of these pillars can change and then
      // repeat its earlier value. Locate the first differing minute with the engine itself.
      let low = start + 1;
      let high = end;
      while (low < high) {
        const middle = Math.floor((low + high) / 2);
        if (sample(middle).signature === first.signature) low = middle + 1;
        else high = middle;
      }
      start = low;
    }
  }

  let start = 0;
  let segment = correctionSegment(start, date, useDst);
  for (let minute = 1; minute < minutesPerDay; minute += 1) {
    const next = correctionSegment(minute, date, useDst);
    if (next === segment) continue;
    collect(start, minute - 1);
    start = minute;
    segment = next;
  }
  collect(start, minutesPerDay - 1);

  const candidates = [...combinations.values()];
  return {
    ...Object.fromEntries(keys.map(key => [key, [...new Set(candidates.map(combination => combination[key]))]])),
    combinations: candidates,
  };
}

export function parseProductYearReportContext(context) {
  const match = /^year:(\d{4})(?::([1-9]|1[0-2]))?$/.exec(String(context ?? ""));
  if (!match) return null;
  const year = Number(match[1]);
  if (year < 1900 || year > 2299) return null;
  return { year, month: match[2] === undefined ? undefined : Number(match[2]) };
}

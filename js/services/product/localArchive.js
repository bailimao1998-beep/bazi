const STORAGE_KEY = "product.archive.v1";
const VERSION = 1;
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_PROFILES = 100;
const MAX_TEXT = 120000;
const MAX_ARRAY = 5000;
const MAX_DEPTH = 24;
const MAX_NODES = 100000;
const SECRET_TOKEN = /\bsk-[a-z0-9_-]{12,}\b/gi;
const UNSAFE_KEYS = new Set(["__proto__", "prototype", "constructor"]);
const OMIT_KEYS = new Set([
  "apikey", "password", "passwd", "authorization", "accesstoken", "refreshtoken", "token",
  "secret", "secretkey", "appsecret", "clientsecret", "privatekey", "credential", "credentials",
  "settings", "aisettings", "runtimeaisettings", "deepseek", "localstorage", "store", "workspace",
  "chart", "basebaziviewmodel", "natalimagereport", "luckimagereport", "yearimagereport",
  "monthimagereport", "yearimagereports", "monthimagereports", "debug", "nataldebug",
  "rawresponse", "trustedpack", "rawfactpack", "candidatepack", "prompt", "promptpayload",
  "featurevector", "atomicfacts", "factmatrix",
]);
const INPUT_STRINGS = new Set(["name", "calendarType", "birthDate", "birthTime", "gender", "birthProvince", "birthplace"]);
const INPUT_BOOLEANS = new Set(["lunarLeapMonth", "trueSolarTime"]);
const INPUT_NUMBERS = {
  lunarYear: [1899, 2100, true], lunarMonth: [1, 12, true], lunarDay: [1, 30, true],
  birthLongitude: [-180, 180], birthLatitude: [-90, 90], standardMeridian: [-180, 180],
  targetYear: [1900, 2299, true], selectedMonth: [1, 12, true],
};

function fail(message, code = "ARCHIVE_INVALID") {
  return Object.assign(new Error(message), { name: "ArchiveError", code });
}
function bytes(text) {
  let count = 0;
  for (const char of text) {
    const point = char.codePointAt(0);
    count += point < 0x80 ? 1 : point < 0x800 ? 2 : point < 0x10000 ? 3 : 4;
  }
  return count;
}
function redact(text) { return text.replace(SECRET_TOKEN, "[已隐藏密钥]"); }
function string(value, label, max = MAX_TEXT) {
  if (typeof value !== "string") throw fail(`${label}必须是文本。`);
  if (value.length > max) throw fail(`${label}内容过长，请减少内容后再保存。`, "ARCHIVE_LIMIT");
  return redact(value);
}
function entries(value, label, allowArray = false) {
  if (!value || typeof value !== "object") throw fail(`${label}格式不正确。`);
  const proto = Object.getPrototypeOf(value);
  if (!(allowArray && Array.isArray(value) && proto === Array.prototype) && proto !== Object.prototype && proto !== null) {
    throw fail(`${label}包含不支持的对象。`);
  }
  const descriptors = Object.getOwnPropertyDescriptors(value);
  if (Object.getOwnPropertySymbols(value).length) throw fail(`${label}包含不支持的字段。`);
  const result = [];
  for (const [key, descriptor] of Object.entries(descriptors)) {
    if (UNSAFE_KEYS.has(key)) throw fail(`${label}包含不安全的原型字段。`);
    if (descriptor.get || descriptor.set) throw fail(`${label}不能包含访问器。`);
    if (descriptor.enumerable) result.push([key, descriptor.value]);
  }
  return result;
}
function normalizeInput(value) {
  const result = {};
  for (const [key, item] of entries(value, "出生资料")) {
    if (INPUT_STRINGS.has(key)) result[key] = string(item, "出生资料", 256).trim();
    else if (INPUT_BOOLEANS.has(key)) {
      if (typeof item !== "boolean") throw fail("出生资料中的开关格式不正确。");
      result[key] = item;
    } else if (Object.prototype.hasOwnProperty.call(INPUT_NUMBERS, key)) {
      if (item === null && ["birthLongitude", "birthLatitude"].includes(key)) { result[key] = null; continue; }
      const [min, max, integer] = INPUT_NUMBERS[key];
      if (typeof item !== "number" || !Number.isFinite(item) || item < min || item > max || (integer && !Number.isInteger(item))) {
        throw fail("出生资料中的数值超出范围。");
      }
      result[key] = item;
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(result.birthDate || "")) throw fail("档案需要有效的出生日期。");
  const [year, month, day] = result.birthDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (year < 1900 || year > 2100 || date.getUTCFullYear() !== year || date.getUTCMonth() + 1 !== month || date.getUTCDate() !== day) throw fail("出生日期超出范围或不存在。");
  // Early Gregorian 1900 dates can have a derived lunar year of 1899.
  if (result.lunarYear === 1899 && (year !== 1900 || result.calendarType === "lunar")) throw fail("农历年份超出范围。");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(result.birthTime || "")) throw fail("档案需要有效的出生时间。");
  if (result.gender && !["male", "female"].includes(result.gender)) throw fail("性别选项不正确。");
  if (result.calendarType && !["solar", "lunar"].includes(result.calendarType)) throw fail("历法选项不正确。");
  result.preInterpretNatalAi = false;
  return result;
}
function safeStructured(value) {
  if (value == null) return null;
  if (Array.isArray(value)) throw fail("报告结构必须是对象。");
  const seen = new Set();
  let nodes = 0;
  function walk(item, depth) {
    if (++nodes > MAX_NODES || depth > MAX_DEPTH) throw fail("报告结构过于复杂，请减少内容后再保存。", "ARCHIVE_LIMIT");
    if (item == null || item === undefined) return item ?? null;
    if (typeof item === "string") return string(item, "报告正文");
    if (typeof item === "boolean") return item;
    if (typeof item === "number" && Number.isFinite(item)) return item;
    if (typeof item !== "object") throw fail("报告包含不支持的内容。");
    if (seen.has(item)) throw fail("报告不能包含循环引用。");
    seen.add(item);
    const fields = entries(item, "报告", true);
    let result;
    if (Array.isArray(item)) {
      if (item.length > MAX_ARRAY) throw fail("报告条目过多。", "ARCHIVE_LIMIT");
      const items = new Map(fields);
      result = Array.from({ length: item.length }, (_, i) => walk(items.get(String(i)), depth + 1));
    } else {
      if (fields.length > 1000) throw fail("报告字段过多。", "ARCHIVE_LIMIT");
      result = {};
      for (const [key, child] of fields) {
        const normalized = key.toLowerCase().replace(/[^a-z0-9]/g, "");
        if (OMIT_KEYS.has(normalized) || /^(?:__)?last.*debug$/i.test(normalized) || redact(key) !== key || child === undefined) continue;
        if (key.length > 256) throw fail("报告字段名称过长。", "ARCHIVE_LIMIT");
        result[key] = walk(child, depth + 1);
      }
    }
    seen.delete(item);
    return result;
  }
  const result = walk(value, 0);
  if (!result || typeof result !== "object" || Array.isArray(result)) throw fail("报告结构必须是对象。");
  return result;
}
function timestamp(value, fallback) {
  if (value === undefined) return fallback;
  if (typeof value !== "string" || value.length > 40 || !/^\d{4}-\d{2}-\d{2}T/.test(value) || !Number.isFinite(Date.parse(value))) throw fail("记录时间格式不正确。");
  return new Date(value).toISOString();
}
function idValue(value) {
  if (typeof value !== "string" || !/^[-a-z0-9_.:]{1,128}$/i.test(value) || UNSAFE_KEYS.has(value) || redact(value) !== value) throw fail("档案或历史记录编号不正确。");
  return value;
}
function fieldMap(value, label) { return Object.fromEntries(entries(value, label)); }
function array(value, label, max = MAX_ARRAY) {
  if (!Array.isArray(value) || value.length > max) throw fail(`${label}格式不正确或条目过多。`, "ARCHIVE_LIMIT");
  const fields = entries(value, label, true);
  if (fields.some(([key]) => !/^(0|[1-9]\d*)$/.test(key) || Number(key) >= value.length)) throw fail(`${label}不能包含额外属性。`);
  for (let i = 0; i < value.length; i++) {
    if (!Object.prototype.hasOwnProperty.call(value, i)) throw fail(`${label}不能包含空项。`);
  }
  return value;
}
function normalizeReport(value, now, generateId) {
  const item = fieldMap(value, "报告");
  if (!["natal", "luck", "year"].includes(item.scope)) throw fail("只支持原局、大运和流年报告。");
  const text = string(item.text ?? "", "报告正文");
  const structured = safeStructured(item.structured);
  if (!text.trim() && (!structured || !Object.keys(structured).length)) throw fail("报告没有可以保存的正文。");
  const warnings = array(item.warnings ?? [], "报告提醒", 100);
  return {
    id: item.id === undefined ? generateId() : idValue(item.id), scope: item.scope,
    context: string(item.context ?? "", "报告范围", 256), text, structured,
    warnings: warnings.map(w => string(w, "报告提醒", 4000)), createdAt: timestamp(item.createdAt, now),
  };
}
function normalizeMessage(value, now, generateId) {
  const item = fieldMap(value, "问答");
  const question = string(item.question, "问题");
  const answer = string(item.answer, "回答");
  if (!question.trim() || !answer.trim()) throw fail("只能保存已经完成的问题和回答。");
  return { id: item.id === undefined ? generateId() : idValue(item.id), question, answer, createdAt: timestamp(item.createdAt, now) };
}
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function sizeChecked(value) {
  const raw = JSON.stringify(value);
  if (bytes(raw) > MAX_BYTES) throw fail("本机资料库已超过 2 MiB，请导出备份并整理历史后再保存。", "ARCHIVE_LIMIT");
  return raw;
}

export function createLocalArchive({ storage, now = () => new Date(), makeId = () => globalThis.crypto?.randomUUID?.() || `record-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}` } = {}) {
  if (!storage || !["getItem", "setItem", "removeItem"].every(method => typeof storage[method] === "function")) throw fail("本机资料库缺少存储接口。");
  let state = { version: VERSION, profiles: [] };
  let currentRaw = null;
  let loadError = null;
  const time = () => {
    const date = new Date(now());
    if (!Number.isFinite(date.getTime())) throw fail("当前时间不可用。");
    return date.toISOString();
  };
  function nextId(used = new Set()) {
    for (let i = 0; i < 100; i++) {
      const id = idValue(makeId());
      if (!used.has(id)) { used.add(id); return id; }
    }
    throw fail("无法生成新的档案编号，请稍后重试。", "ARCHIVE_ID");
  }
  function normalizeBackup(data) {
    if (typeof data === "string") {
      if (bytes(data) > MAX_BYTES) throw fail("备份超过 2 MiB 上限。", "ARCHIVE_LIMIT");
      try { data = JSON.parse(data); } catch { throw fail("备份不是有效的 JSON。"); }
    }
    const backup = fieldMap(data, "备份");
    if (backup.version !== VERSION || !Array.isArray(backup.profiles)) throw fail("备份版本或档案列表不受支持。");
    array(backup.profiles, "档案列表", MAX_PROFILES);
    const usedProfiles = new Set();
    const profiles = backup.profiles.map(value => {
      const item = fieldMap(value, "档案");
      const id = idValue(item.id);
      if (usedProfiles.has(id)) throw fail("备份包含重复的档案编号。");
      usedProfiles.add(id);
      array(item.reports, "报告列表"); array(item.messages, "问答列表");
      const createdAt = timestamp(item.createdAt);
      const updatedAt = timestamp(item.updatedAt);
      if (!createdAt || !updatedAt) throw fail("备份缺少档案记录时间。");
      const ids = new Set();
      function unique(record) {
        if (ids.has(record.id)) throw fail("备份包含重复的历史记录编号。");
        ids.add(record.id); return record;
      }
      return {
        id, input: normalizeInput(item.input), createdAt, updatedAt,
        reports: item.reports.map(report => unique(normalizeReport(report, createdAt, () => nextId(new Set(ids))))),
        messages: item.messages.map(message => unique(normalizeMessage(message, createdAt, () => nextId(new Set(ids))))),
      };
    });
    const result = { version: VERSION, profiles };
    sizeChecked(result);
    return result;
  }
  try {
    currentRaw = storage.getItem(STORAGE_KEY) ?? null;
    if (currentRaw !== null) state = normalizeBackup(currentRaw);
  } catch (error) {
    loadError = fail("本机资料库无法读取或已损坏，未覆盖原资料。请先保留原数据；只有明确清空后才能重新保存。", "ARCHIVE_CORRUPT");
  }
  function ready() { if (loadError) throw loadError; }
  function readRaw() {
    try { return storage.getItem(STORAGE_KEY) ?? null; }
    catch { throw fail("无法读取本机资料，原资料未改动。", "ARCHIVE_STORAGE"); }
  }
  function commit(next, remove = false) {
    const raw = remove ? null : sizeChecked(next);
    const before = readRaw();
    if (!remove && before !== currentRaw) throw fail("本机资料已在其他窗口中变化，请重新打开资料库后再保存。", "ARCHIVE_CONFLICT");
    try {
      const result = remove ? storage.removeItem(STORAGE_KEY) : storage.setItem(STORAGE_KEY, raw);
      if (result === false || readRaw() !== raw) throw new Error("存储未确认完成");
    } catch {
      try {
        if (readRaw() !== before) {
          if (before === null) storage.removeItem(STORAGE_KEY); else storage.setItem(STORAGE_KEY, before);
          if (readRaw() !== before) throw new Error("恢复失败");
        }
      } catch {
        loadError = fail("本机存储写入失败，已停止后续写入。请保留原数据并重新打开资料库。", "ARCHIVE_STORAGE");
      }
      throw fail("保存失败，未更新档案。请检查本机存储空间后重试。", "ARCHIVE_STORAGE");
    }
    state = next; currentRaw = raw; loadError = null;
  }
  function find(next, id) {
    idValue(id);
    const profile = next.profiles.find(item => item.id === id);
    if (!profile) throw fail("未找到这份本机档案。", "ARCHIVE_NOT_FOUND");
    return profile;
  }
  function mutateProfile(id, change) {
    ready();
    const next = clone(state);
    const profile = find(next, id);
    change(profile);
    profile.updatedAt = time();
    commit(next);
    return clone(profile);
  }
  return {
    list() {
      ready();
      return state.profiles.map(profile => ({ id: profile.id, title: profile.input.name || "未命名档案", input: clone(profile.input), createdAt: profile.createdAt, updatedAt: profile.updatedAt, reportCount: profile.reports.length, messageCount: profile.messages.length }));
    },
    get(id) { ready(); return clone(find(state, id)); },
    upsertProfile({ id, input } = {}) {
      ready();
      const safeInput = normalizeInput(input);
      const next = clone(state);
      if (id !== undefined) idValue(id);
      let profile = id === undefined ? null : next.profiles.find(item => item.id === id);
      const date = time();
      if (!profile) {
        if (next.profiles.length >= MAX_PROFILES) throw fail("档案数量不能超过 100 个，请先整理现有档案。", "ARCHIVE_LIMIT");
        profile = { id: id ?? nextId(new Set(next.profiles.map(item => item.id))), input: safeInput, createdAt: date, updatedAt: date, reports: [], messages: [] };
        next.profiles.push(profile);
      } else { profile.input = safeInput; profile.updatedAt = date; }
      commit(next);
      return clone(profile);
    },
    saveReport(id, value) {
      return mutateProfile(id, profile => {
        if (profile.reports.length >= MAX_ARRAY) throw fail("报告数量过多，请先导出备份并整理。", "ARCHIVE_LIMIT");
        const used = new Set([...profile.reports, ...profile.messages].map(item => item.id));
        // 调用方提供的 id 不覆盖历史；每次保存都追加一个独立记录。
        const item = fieldMap(value, "报告"); delete item.id;
        profile.reports.push(normalizeReport(item, time(), () => nextId(used)));
      });
    },
    appendMessage(id, value) {
      return mutateProfile(id, profile => {
        if (profile.messages.length >= MAX_ARRAY) throw fail("问答数量过多，请先导出备份并整理。", "ARCHIVE_LIMIT");
        const used = new Set([...profile.reports, ...profile.messages].map(item => item.id));
        const item = fieldMap(value, "问答"); delete item.id;
        profile.messages.push(normalizeMessage(item, time(), () => nextId(used)));
      });
    },
    deleteProfile(id) {
      ready(); find(state, id);
      const next = { version: VERSION, profiles: state.profiles.filter(profile => profile.id !== id) };
      commit(next); return true;
    },
    exportData() { ready(); return clone(state); },
    importData(data) {
      ready();
      const imported = normalizeBackup(data);
      if (state.profiles.length + imported.profiles.length > MAX_PROFILES) throw fail("合并后档案数量超过 100 个，原资料未改动。", "ARCHIVE_LIMIT");
      const next = clone(state);
      const used = new Set(next.profiles.map(profile => profile.id));
      const idMap = {};
      for (const profile of imported.profiles) {
        const previous = profile.id;
        if (used.has(previous)) profile.id = nextId(used); else used.add(previous);
        idMap[previous] = profile.id;
        next.profiles.push(profile);
      }
      commit(next);
      return { importedCount: imported.profiles.length, idMap };
    },
    clear() {
      const empty = { version: VERSION, profiles: [] };
      if (loadError) {
        let unreadable = false;
        try { readRaw(); } catch { unreadable = true; }
        if (unreadable) {
          // 原生存储可能在解析损坏文件时直接抛错，无法先读出旧值。
          // 只有明确清空允许删除；删除后仍需确认不存在，才解除故障状态。
          try {
            const result = storage.removeItem(STORAGE_KEY);
            if (result === false || readRaw() !== null) throw new Error("删除未确认完成");
          } catch {
            throw fail("清空失败或无法确认清空结果，资料库仍保持故障状态，请稍后重试。", "ARCHIVE_STORAGE");
          }
          state = empty; currentRaw = null; loadError = null;
          return true;
        }
      }
      commit(empty, true);
      return true;
    },
  };
}

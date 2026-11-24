import test from "node:test";
import assert from "node:assert/strict";
import { createLocalArchive } from "../../js/services/product/localArchive.js";

const KEY = "product.archive.v1";
const DATE = "2026-11-19T09:00:00.000Z";
const input = (name = "档案甲") => ({ name, birthDate: "1998-09-11", birthTime: "00:30", gender: "male", birthProvince: "北京市", birthplace: "北京", calendarType: "solar", trueSolarTime: false, targetYear: 2026, selectedMonth: 10, preInterpretNatalAi: true });

function memoryStorage(initial) {
  const data = new Map(initial === undefined ? [] : [[KEY, initial]]);
  let failWrite = false;
  let failRemove = false;
  let partialFailure = false;
  const storage = {
    getItem: key => data.get(key) ?? null,
    setItem(key, value) {
      if (failWrite) throw new Error("存储容量不足");
      data.set(key, String(value));
      if (partialFailure) { partialFailure = false; throw new Error("模拟部分写入失败"); }
    },
    removeItem(key) { if (failRemove) throw new Error("删除失败"); data.delete(key); },
  };
  return { storage, data, failWrite: value => { failWrite = value; }, failRemove: value => { failRemove = value; }, partialFailure: () => { partialFailure = true; } };
}
function fixture(initial) {
  const memory = memoryStorage(initial);
  let sequence = 0;
  let date = DATE;
  const archive = createLocalArchive({ storage: memory.storage, now: () => date, makeId: () => `record-${++sequence}` });
  return { ...memory, archive, date: value => { date = value; } };
}
const report = (text = "原有报告正文") => ({ scope: "natal", context: "出生原局", text, structured: { overview: { headline: "主断倾向", summary: "核对证据与实际经历。" }, sections: [{ key: "career", title: "事业", summary: "保留真实正文。", evidenceRefs: ["fact:1"] }] }, warnings: ["需人工复核"] });

test("保存公历范围起点时保留前一年的农历换算值", () => {
  const f = fixture();
  const boundary = { ...input(), birthDate: "1900-01-01", lunarYear: 1899 };
  const saved = f.archive.upsertProfile({ input: boundary });
  const reopened = createLocalArchive({ storage: f.storage });
  assert.equal(reopened.get(saved.id).input.lunarYear, 1899);
  assert.throws(() => f.archive.upsertProfile({ input: { ...boundary, calendarType: "lunar" } }), /农历年份超出范围/);
});

test("本机档案隔离保存报告和完整问答历史，重启后能恢复", () => {
  const f = fixture();
  const a = f.archive.upsertProfile({ input: input() });
  const b = f.archive.upsertProfile({ input: input("档案乙") });
  assert.equal(a.input.preInterpretNatalAi, false);
  assert.equal(a.createdAt, DATE);
  f.archive.saveReport(a.id, report());
  f.archive.saveReport(a.id, { ...report("第二份报告正文"), scope: "year", context: "2026年" });
  for (let i = 0; i < 12; i++) f.archive.appendMessage(a.id, { question: `问题 ${i}`, answer: `回答 ${i}` });
  assert.equal(f.archive.get(a.id).reports.length, 2, "新报告追加，不覆盖旧报告");
  assert.equal(f.archive.get(a.id).messages.length, 12, "资料库不受聊天面板8轮窗口限制");
  assert.equal(f.archive.get(b.id).reports.length, 0);
  assert.equal(f.archive.get(b.id).messages.length, 0);
  assert.equal(f.archive.list().find(p => p.id === a.id).reportCount, 2);
  assert.equal(f.archive.list().find(p => p.id === a.id).messageCount, 12);
  const reopened = createLocalArchive({ storage: f.storage });
  assert.deepEqual(reopened.get(a.id), f.archive.get(a.id));
  const detached = reopened.get(a.id);
  detached.input.name = "外部修改"; detached.messages.length = 0;
  assert.equal(reopened.get(a.id).input.name, "档案甲");
  assert.equal(reopened.get(a.id).messages.length, 12);
});

test("编辑档案保留旧历史和创建时间，删除只影响目标档案", () => {
  const f = fixture();
  const a = f.archive.upsertProfile({ input: input() });
  const b = f.archive.upsertProfile({ input: input("档案乙") });
  f.archive.saveReport(a.id, report());
  f.date("2026-11-19T11:00:00.000Z");
  const changed = f.archive.upsertProfile({ id: a.id, input: input("改名后的档案") });
  assert.equal(changed.createdAt, DATE);
  assert.equal(changed.updatedAt, "2026-11-19T11:00:00.000Z");
  assert.equal(changed.reports.length, 1);
  assert.equal(f.archive.list()[0].title, "改名后的档案");
  assert.equal(f.archive.deleteProfile(a.id), true);
  assert.throws(() => f.archive.get(a.id), { code: "ARCHIVE_NOT_FOUND" });
  assert.equal(f.archive.get(b.id).input.name, "档案乙");
  assert.equal(JSON.parse(f.storage.getItem(KEY)).profiles.length, 1);
});

test("输入和报告按白名单精简，密钥不进入档案、导出或复制数据对象", () => {
  const f = fixture();
  const key = "sk-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
  f.data.set("fortune-ai-settings", JSON.stringify({ deepseek: { apiKey: key } }));
  const a = f.archive.upsertProfile({ input: { ...input(`测试 ${key}`), apiKey: key, password: "不应出现的密码", workspace: { huge: "不应出现的工作区" }, store: { settings: { apiKey: key } }, debug: { response: "不应出现的调试包" } } });
  f.archive.saveReport(a.id, {
    ...report(`报告正文里误贴了 ${key}`),
    structured: {
      ...report().structured, api_key: key, password: "不应出现的密码", Authorization: `Bearer ${key}`,
      details: [{ content: `保留正文并隐藏 ${key}`, settings: { apiKey: key }, nested: { apiKey: key, summary: "保留嵌套正文" } }],
      rawFactPack: { text: "不应出现的事实大包" }, candidatePack: { text: "不应出现的候选大包" },
      __lastNatalAiDebug: { response: "不应出现的调试包" },
    },
  });
  f.archive.appendMessage(a.id, { question: `我的 Key ${key}`, answer: "回答正文" });
  const exported = JSON.stringify(f.archive.exportData());
  for (const forbidden of [key, "不应出现的密码", "不应出现的工作区", "不应出现的事实大包", "不应出现的候选大包", "不应出现的调试包", "apiKey", "Authorization"]) assert.ok(!exported.includes(forbidden), forbidden);
  for (const kept of ["保留真实正文", "保留嵌套正文", "fact:1", "[已隐藏密钥]", "回答正文"]) assert.ok(exported.includes(kept), kept);
  assert.ok(f.storage.getItem("fortune-ai-settings").includes(key), "档案库不能修改用户独立的AI设置");
  assert.equal(f.archive.get(a.id).input.preInterpretNatalAi, false);
});

test("保存或删除失败不更新旧内存和旧存储，部分写入也会恢复旧值", () => {
  const f = fixture();
  const a = f.archive.upsertProfile({ input: input() });
  f.archive.saveReport(a.id, report());
  const previous = f.storage.getItem(KEY);
  const before = f.archive.exportData();
  f.failWrite(true);
  for (const operation of [
    () => f.archive.upsertProfile({ id: a.id, input: input("失败的改名") }),
    () => f.archive.saveReport(a.id, report("失败的报告")),
    () => f.archive.appendMessage(a.id, { question: "失败的问题", answer: "失败的回答" }),
    () => f.archive.deleteProfile(a.id),
    () => f.archive.importData(before),
  ]) {
    assert.throws(operation, { code: "ARCHIVE_STORAGE" });
    assert.equal(f.storage.getItem(KEY), previous);
    assert.deepEqual(f.archive.exportData(), before);
  }
  f.failWrite(false); f.partialFailure();
  assert.throws(() => f.archive.appendMessage(a.id, { question: "部分写入问题", answer: "部分写入回答" }), { code: "ARCHIVE_STORAGE" });
  assert.equal(f.storage.getItem(KEY), previous);
  assert.deepEqual(f.archive.exportData(), before);
  f.failRemove(true);
  assert.throws(() => f.archive.clear(), { code: "ARCHIVE_STORAGE" });
  assert.equal(f.storage.getItem(KEY), previous);
  assert.deepEqual(f.archive.exportData(), before);
});

test("导入备份合并保留本机原档案，ID冲突使用新编号", () => {
  const f = fixture();
  const a = f.archive.upsertProfile({ input: input() });
  f.archive.saveReport(a.id, report());
  f.archive.appendMessage(a.id, { question: "旧问题", answer: "旧回答" });
  const backup = f.archive.exportData();
  const imported = f.archive.importData(JSON.stringify(backup));
  assert.equal(imported.importedCount, 1);
  assert.notEqual(imported.idMap[a.id], a.id);
  assert.equal(f.archive.list().length, 2);
  assert.equal(f.archive.get(a.id).reports.length, 1);
  assert.equal(f.archive.get(imported.idMap[a.id]).messages[0].answer, "旧回答");
  assert.equal(f.archive.get(imported.idMap[a.id]).reports[0].structured.sections[0].summary, "保留真实正文。");
  backup.profiles[0].input.name = "修改外部备份对象";
  assert.equal(f.archive.get(a.id).input.name, "档案甲");
});

test("拒绝原型污染、访问器、异常对象、循环或超深报告，原库不变", () => {
  const f = fixture();
  const a = f.archive.upsertProfile({ input: input() });
  const previous = f.storage.getItem(KEY);
  const malicious = [
    JSON.parse('{"version":1,"profiles":[],"__proto__":{"polluted":true}}'),
    Object.assign(Object.create({ inherited: true }), { version: 1, profiles: [] }),
  ];
  const withPrototype = f.archive.exportData();
  withPrototype.profiles[0].input = JSON.parse('{"birthDate":"1998-09-11","birthTime":"00:30","constructor":{"prototype":{"polluted":true}}}');
  malicious.push(withPrototype);
  for (const data of malicious) assert.throws(() => f.archive.importData(data), { code: "ARCHIVE_INVALID" });
  let methodCalled = false;
  const extraMethod = f.archive.exportData();
  extraMethod.profiles.map = () => { methodCalled = true; return []; };
  assert.throws(() => f.archive.importData(extraMethod), /额外属性/);
  assert.equal(methodCalled, false);
  let getterCalled = false;
  const getterReport = { overview: {} };
  Object.defineProperty(getterReport, "summary", { enumerable: true, get() { getterCalled = true; return "getter"; } });
  assert.throws(() => f.archive.saveReport(a.id, { ...report(), structured: getterReport }), /访问器/);
  assert.equal(getterCalled, false);
  const circular = {}; circular.body = circular;
  assert.throws(() => f.archive.saveReport(a.id, { ...report(), structured: circular }), /循环/);
  let deep = { summary: "正文" }; for (let i = 0; i < 30; i++) deep = { body: deep };
  assert.throws(() => f.archive.saveReport(a.id, { ...report(), structured: deep }), { code: "ARCHIVE_LIMIT" });
  assert.throws(() => f.archive.saveReport(a.id, { ...report(), structured: { bad: () => "unsupported" } }), /不支持/);
  assert.equal(f.storage.getItem(KEY), previous);
  assert.equal({}.polluted, undefined);
});

test("拒绝过长正文、过多档案和超过2MiB的追加，旧报告不静默删除", () => {
  const f = fixture();
  const a = f.archive.upsertProfile({ input: input() });
  assert.throws(() => f.archive.saveReport(a.id, report("文".repeat(120001))), { code: "ARCHIVE_LIMIT" });
  let successful = 0;
  let exceeded = false;
  for (let i = 0; i < 20; i++) {
    const before = f.storage.getItem(KEY);
    try { f.archive.saveReport(a.id, report("文".repeat(110000))); successful++; }
    catch (error) {
      assert.equal(error.code, "ARCHIVE_LIMIT"); assert.equal(f.storage.getItem(KEY), before); exceeded = true; break;
    }
  }
  assert.ok(exceeded);
  assert.ok(successful > 0);
  assert.equal(f.archive.get(a.id).reports.length, successful);
  assert.ok(Buffer.byteLength(f.storage.getItem(KEY), "utf8") <= 2 * 1024 * 1024);
  const f2 = fixture();
  for (let i = 0; i < 100; i++) f2.archive.upsertProfile({ input: input(`档案${i}`) });
  const before = f2.storage.getItem(KEY);
  assert.throws(() => f2.archive.upsertProfile({ input: input("第101份") }), { code: "ARCHIVE_LIMIT" });
  assert.throws(() => f2.archive.importData(f.archive.exportData()), { code: "ARCHIVE_LIMIT" });
  assert.equal(f2.archive.list().length, 100);
  assert.equal(f2.storage.getItem(KEY), before);
});

test("导入超额、不完整、重复编号和不支持版本时不会破坏旧库", () => {
  const f = fixture();
  const a = f.archive.upsertProfile({ input: input() });
  const previous = f.storage.getItem(KEY);
  const malformed = [
    { version: 2, profiles: [] }, { version: 1, profiles: [null] },
    { version: 1, profiles: Array.from({ length: 101 }, () => f.archive.get(a.id)) },
    { version: 1, profiles: [f.archive.get(a.id), f.archive.get(a.id)] },
    " ".repeat(2 * 1024 * 1024 + 1), "{broken",
  ];
  const invalidDate = f.archive.exportData(); invalidDate.profiles[0].input.birthDate = "1998-02-30";
  malformed.push(invalidDate);
  const malformedHistory = f.archive.exportData(); malformedHistory.profiles[0].messages = new Array(1);
  malformed.push(malformedHistory);
  for (const backup of malformed) {
    assert.throws(() => f.archive.importData(backup));
    assert.equal(f.storage.getItem(KEY), previous);
    assert.equal(f.archive.list().length, 1);
  }
});

test("坏库不会被静默重建，只有显式clear成功后才能创建新档案", () => {
  const corrupt = '{"version":1,"profiles":';
  const f = fixture(corrupt);
  for (const operation of [() => f.archive.list(), () => f.archive.exportData(), () => f.archive.upsertProfile({ input: input() }), () => f.archive.importData({ version: 1, profiles: [] })]) assert.throws(operation, { code: "ARCHIVE_CORRUPT" });
  assert.equal(f.storage.getItem(KEY), corrupt);
  f.failRemove(true);
  assert.throws(() => f.archive.clear(), { code: "ARCHIVE_STORAGE" });
  assert.equal(f.storage.getItem(KEY), corrupt);
  f.failRemove(false);
  assert.equal(f.archive.clear(), true);
  assert.equal(f.storage.getItem(KEY), null);
  assert.deepEqual(f.archive.list(), []);
  assert.ok(f.archive.upsertProfile({ input: input() }).id);
});

test("另一个窗口更新存储后拒绝覆盖，避免丢失新档案", () => {
  const f = fixture();
  const a = f.archive.upsertProfile({ input: input() });
  const other = createLocalArchive({ storage: f.storage, makeId: () => "other-id" });
  other.upsertProfile({ input: input("另一个窗口的档案") });
  const current = f.storage.getItem(KEY);
  assert.throws(() => f.archive.upsertProfile({ id: a.id, input: input("过期窗口的修改") }), { code: "ARCHIVE_CONFLICT" });
  assert.equal(f.storage.getItem(KEY), current);
});

test("底层读取一直抛错时，明确clear删除成功并确认不存在后可重新保存", () => {
  let unreadable = true;
  let raw = "损坏的原生存储文件";
  let removes = 0;
  let writes = 0;
  const storage = {
    getItem() { if (unreadable) throw new Error("原生存储无法读取"); return raw; },
    setItem(key, value) { writes++; raw = value; },
    removeItem() { removes++; raw = null; unreadable = false; },
  };
  const archive = createLocalArchive({ storage });
  assert.throws(() => archive.upsertProfile({ input: input() }), { code: "ARCHIVE_CORRUPT" });
  assert.throws(() => archive.importData({ version: 1, profiles: [] }), { code: "ARCHIVE_CORRUPT" });
  assert.equal(writes, 0);
  assert.equal(removes, 0);
  assert.equal(archive.clear(), true);
  assert.equal(removes, 1);
  assert.equal(raw, null);
  assert.deepEqual(archive.list(), []);
  assert.ok(archive.upsertProfile({ input: input() }).id);
  assert.equal(writes, 1);
});

test("底层读取抛错且明确clear删除失败时，保持故障且不写入新库", () => {
  let raw = "需要保留的损坏文件";
  let allowRemoval = false;
  let unreadable = true;
  let writes = 0;
  const storage = {
    getItem() { if (unreadable) throw new Error("原生存储无法读取"); return raw; },
    setItem(key, value) { writes++; raw = value; },
    removeItem() {
      if (!allowRemoval) throw new Error("原生存储无法删除");
      raw = null; unreadable = false;
    },
  };
  const archive = createLocalArchive({ storage });
  assert.throws(() => archive.clear(), { code: "ARCHIVE_STORAGE" });
  assert.equal(raw, "需要保留的损坏文件");
  assert.throws(() => archive.list(), { code: "ARCHIVE_CORRUPT" });
  assert.throws(() => archive.upsertProfile({ input: input() }), { code: "ARCHIVE_CORRUPT" });
  assert.throws(() => archive.importData({ version: 1, profiles: [] }), { code: "ARCHIVE_CORRUPT" });
  assert.equal(writes, 0);
  allowRemoval = true;
  assert.equal(archive.clear(), true);
  assert.deepEqual(archive.list(), []);
});

test("底层删除返回成功但仍无法读取确认时，不提前解除资料库故障", () => {
  let removed = false;
  const archive = createLocalArchive({ storage: {
    getItem() { throw new Error("读取持续故障"); },
    setItem() { throw new Error("不应写入"); },
    removeItem() { removed = true; },
  } });
  assert.throws(() => archive.clear(), { code: "ARCHIVE_STORAGE" });
  assert.equal(removed, true);
  assert.throws(() => archive.list(), { code: "ARCHIVE_CORRUPT" });
  assert.throws(() => archive.upsertProfile({ input: input() }), { code: "ARCHIVE_CORRUPT" });
});

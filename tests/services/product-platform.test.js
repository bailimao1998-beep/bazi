import test from "node:test";
import assert from "node:assert/strict";
import { createProductPlatform } from "../../js/services/product/platform.js";

class Events extends EventTarget {
  listeners = new Set();
  addEventListener(name, listener) { super.addEventListener(name, listener); this.listeners.add(listener); }
  removeEventListener(name, listener) { super.removeEventListener(name, listener); this.listeners.delete(listener); }
  emit(name, detail) { const event = new Event(name); event.detail = detail; this.dispatchEvent(event); }
}
const memory = () => {
  const data = new Map();
  return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, String(value)), removeItem: key => data.delete(key) };
};
const platform = options => createProductPlatform({ bridge: null, windowObject: new Events(), navigatorObject: {}, documentObject: null, fallbackStorage: memory(), iosAdapter: null, ...options });

test("Android 导出等收到成功结果才完成，取消与启动失败清除监听", async () => {
  const events = new Events();
  let starts = true;
  const app = platform({ windowObject: events, bridge: { exportText: () => starts } });
  assert.equal(app.kind, "android");
  let completed = false;
  const saved = app.exportText("档案.json", "{}").then(value => { completed = true; return value; });
  await Promise.resolve();
  assert.equal(completed, false);
  await assert.rejects(app.importText(), /完成当前文件操作/);
  events.emit("bazi-export-result", { success: true, fileName: "档案.json" });
  assert.deepEqual(await saved, { success: true, cancelled: false, fileName: "档案.json" });
  assert.equal(events.listeners.size, 0);
  const cancelled = app.exportText("档案.json", "{}");
  events.emit("bazi-export-result", { success: false, cancelled: true });
  assert.deepEqual(await cancelled, { success: false, cancelled: true });
  starts = false;
  await assert.rejects(app.exportText("档案.json", "{}"), /窗口未能打开/);
  assert.equal(events.listeners.size, 0);
});

test("Android 导入保留文本、取消和读取失败的区别", async () => {
  const events = new Events();
  let starts = true;
  const app = platform({ windowObject: events, bridge: { importText: () => starts } });
  const imported = app.importText();
  events.emit("bazi-import-result", { success: true, text: "{\"档案\":1}" });
  assert.equal(await imported, "{\"档案\":1}");
  const cancelled = app.importText();
  events.emit("bazi-import-result", { success: false, cancelled: true });
  assert.equal(await cancelled, null);
  const failed = app.importText();
  events.emit("bazi-import-result", { success: false, error: "读取失败" });
  await assert.rejects(failed, /读取失败/);
  starts = false;
  await assert.rejects(app.importText(), /窗口未能打开/);
  assert.equal(events.listeners.size, 0);
});

test("Android 失败事件、启动异常和复制失败不会误报成功", async () => {
  const events = new Events();
  const bridge = { exportText: () => true, copyText: () => false };
  const app = platform({ windowObject: events, bridge });
  const pending = app.exportText("报告.txt", "报告");
  events.emit("bazi-export-result", { success: false, error: "空间不足" });
  await assert.rejects(pending, /空间不足/);
  bridge.exportText = () => { throw new Error("启动异常"); };
  await assert.rejects(app.exportText("报告.txt", "报告"), /启动异常/);
  await assert.rejects(app.copyText("报告"), /复制未完成/);
  assert.equal(events.listeners.size, 0);
});

test("Android 资料读写沿用加密原生存储，浏览器预览明确不加密", async () => {
  const values = memory();
  const app = platform({ bridge: { readPrivateValue: values.getItem, writePrivateValue: (key, value) => { values.setItem(key, value); return true; }, removePrivateValue: key => { values.removeItem(key); return true; } } });
  const secure = await app.getStorage();
  assert.equal(secure.encrypted, true);
  secure.setItem("product.test", "测试");
  assert.equal(secure.getItem("product.test"), "测试");
  secure.removeItem("product.test");
  assert.equal(secure.getItem("product.test"), null);
  const browser = platform();
  assert.equal(browser.kind, "browser");
  assert.equal((await browser.getStorage()).encrypted, false);
  await assert.rejects(platform({ bridge: { copyText() {} } }).getStorage(), /资料库尚未就绪/);
});

test("iOS 仅有消息桥时拒绝降为浏览器明文存储", async () => {
  for (const windowObject of [{ webkit: { messageHandlers: { baziProduct: {} } } }, { webkit: { messageHandlers: { baziProductBridge: {} } } }, { baziProductBridge: {} }]) {
    const app = platform({ windowObject });
    assert.equal(app.kind, "ios");
    await assert.rejects(app.getStorage(), /不能使用明文资料库代替/);
  }
  for (const store of [{ ...memory(), encrypted: false }, { encrypted: true }, { ...memory(), encrypted: true, setItem: async () => {} }]) {
    await assert.rejects(platform({ iosAdapter: { openPrivateStorage: async () => store } }).getStorage(), /安全资料库尚未就绪/);
  }
});

test("iOS 适配器异步打开一次资料库，随后使用同步档案与文件合同", async () => {
  const store = { ...memory(), encrypted: true };
  let opens = 0;
  let copied;
  const app = platform({ iosAdapter: {
    openPrivateStorage: async () => { opens++; return store; },
    copyText: async text => { copied = text; },
    exportText: async () => ({ success: false, cancelled: true }),
    importText: async () => "导入内容",
  } });
  const storage = await app.getStorage();
  assert.equal(storage, await app.getStorage());
  assert.equal(opens, 1);
  storage.setItem("product.test", "已存储");
  assert.equal(storage.getItem("product.test"), "已存储");
  await app.copyText("报告");
  assert.equal(copied, "报告");
  assert.deepEqual(await app.exportText("报告.txt", "报告"), { success: false, cancelled: true });
  assert.equal(await app.importText(), "导入内容");
  store.getItem = () => Promise.resolve("延迟数据");
  assert.throws(() => storage.getItem("product.test"), /同步且已完成保存/);
});

test("返回处理兼容旧 Android 回调并在清理时恢复，iOS 同时注销监听", () => {
  const hadPrevious = Object.hasOwn(globalThis, "baziProductBack");
  const previous = globalThis.baziProductBack;
  try {
    const oldHandler = () => false;
    const handler = () => true;
    globalThis.baziProductBack = oldHandler;
    let registered;
    let cleaned = 0;
    const app = platform({ iosAdapter: { registerBackHandler(fn) { registered = fn; return () => { cleaned++; }; } } });
    const stop = app.installBackHandler(handler);
    assert.equal(globalThis.baziProductBack(), true);
    assert.equal(registered, handler);
    stop(); stop();
    assert.equal(globalThis.baziProductBack, oldHandler);
    assert.equal(cleaned, 1);
  } finally {
    if (hadPrevious) globalThis.baziProductBack = previous;
    else delete globalThis.baziProductBack;
  }
});

test("浏览器复制、下载、选择文件和取消通过浏览器能力完成", async () => {
  const elements = [];
  let copied;
  let revoked;
  const app = platform({
    windowObject: { URL: { createObjectURL: () => "blob:report", revokeObjectURL: url => { revoked = url; } }, Blob },
    navigatorObject: { clipboard: { writeText: async text => { copied = text; } } },
    documentObject: { body: { appendChild() {} }, createElement(tag) { const element = new Events(); Object.assign(element, { tag, click() { this.clicked = true; }, remove() { this.removed = true; } }); elements.push(element); return element; } },
  });
  await app.copyText("报告");
  assert.equal(copied, "报告");
  assert.deepEqual(await app.exportText("报告.txt", "报告"), { success: true, cancelled: false, fileName: "报告.txt" });
  assert.equal(elements[0].download, "报告.txt");
  assert.equal(elements[0].removed, true);
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(revoked, "blob:report");
  const imported = app.importText();
  elements[1].files = [{ text: async () => "备份内容" }];
  elements[1].emit("change");
  assert.equal(await imported, "备份内容");
  const cancelled = app.importText();
  elements[2].emit("cancel");
  assert.equal(await cancelled, null);
  assert.equal(elements[2].removed, true);
});

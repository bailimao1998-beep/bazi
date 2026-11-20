import { createPrivateStorage } from "./privateStorage.js";

const syncMethods = ["getItem", "setItem", "removeItem"];
const isPromise = value => value != null && typeof value.then === "function";

// iOS contract: openPrivateStorage() resolves to an encrypted, synchronous store.
// The host must finish durable native writes before setItem/removeItem returns;
// a JavaScript cache with a later Keychain/file write does not satisfy this contract.
function iosStorage(store) {
  if (store?.encrypted !== true || syncMethods.some(key => typeof store[key] !== "function" || store[key].constructor?.name === "AsyncFunction")) {
    throw new Error("iOS 安全资料库尚未就绪，不能保存本机资料。");
  }
  return Object.fromEntries([
    ["encrypted", true],
    ...syncMethods.map(key => [key, (...args) => {
      const value = store[key](...args);
      if (isPromise(value)) {
        Promise.resolve(value).catch(() => {});
        throw new Error("iOS 资料库必须提供同步且已完成保存的档案接口。");
      }
      return value;
    }]),
  ]);
}

export function createProductPlatform({
  bridge = globalThis.baziMachine,
  windowObject = globalThis.window,
  navigatorObject = globalThis.navigator,
  documentObject = globalThis.document,
  fallbackStorage = globalThis.localStorage,
  iosAdapter = globalThis.baziProductIOS,
} = {}) {
  const handlers = windowObject?.webkit?.messageHandlers;
  const ios = Boolean(iosAdapter || handlers?.baziProduct || handlers?.baziProductBridge || windowObject?.baziProductBridge || globalThis.baziProductBridge);
  const android = !ios && ["readPrivateValue", "writePrivateValue", "copyText", "exportText", "importText"].some(key => typeof bridge?.[key] === "function");
  const kind = ios ? "ios" : android ? "android" : "browser";
  let storagePromise;
  let documentBusy = false;

  function nativeDocument(eventName, start, readResult) {
    if (documentBusy) return Promise.reject(new Error("请先完成当前文件操作。"));
    if (!windowObject?.addEventListener) return Promise.reject(new Error("当前环境不能接收系统文件操作结果。"));
    documentBusy = true;
    return new Promise((resolve, reject) => {
      const finish = (error, value) => {
        windowObject.removeEventListener(eventName, onResult);
        documentBusy = false;
        if (error) reject(error); else resolve(value);
      };
      const onResult = event => {
        try { finish(null, readResult(event.detail)); }
        catch (error) { finish(error); }
      };
      windowObject.addEventListener(eventName, onResult);
      try {
        // Opening a chooser is not a successful save/read: await its result event.
        if (start() !== true) finish(new Error("系统文件窗口未能打开，请稍后重试。"));
      } catch (error) { finish(error); }
    });
  }

  async function withDocument(operation) {
    if (documentBusy) throw new Error("请先完成当前文件操作。");
    documentBusy = true;
    try { return await operation(); }
    finally { documentBusy = false; }
  }

  const exportResult = result => {
    if (result?.cancelled === true) return { success: false, cancelled: true };
    if (result?.success !== true) throw new Error(result?.error || "文件未能保存。");
    return { success: true, cancelled: false, ...(result.fileName ? { fileName: result.fileName } : {}) };
  };

  return {
    kind,
    getStorage() {
      return storagePromise ??= Promise.resolve().then(async () => {
        if (ios) {
          if (typeof iosAdapter?.openPrivateStorage !== "function") throw new Error("iOS 安全资料库尚未接入，不能使用明文资料库代替。");
          return iosStorage(await iosAdapter.openPrivateStorage());
        }
        if (android && !["readPrivateValue", "writePrivateValue", "removePrivateValue"].every(key => typeof bridge?.[key] === "function")) {
          throw new Error("本机安全资料库尚未就绪。");
        }
        return createPrivateStorage({ bridge: android ? bridge : null, fallback: fallbackStorage });
      });
    },
    async copyText(text) {
      if (ios) {
        if (typeof iosAdapter?.copyText !== "function") throw new Error("iOS 复制功能尚未接入。");
        if (await iosAdapter.copyText(String(text)) === false) throw new Error("复制未完成，请稍后重试。");
      } else if (android) {
        if (typeof bridge.copyText !== "function" || bridge.copyText(String(text)) !== true) throw new Error("复制未完成，请稍后重试。");
      } else {
        if (typeof navigatorObject?.clipboard?.writeText !== "function") throw new Error("当前环境不支持复制，请手动选择文字。");
        await navigatorObject.clipboard.writeText(String(text));
      }
    },
    exportText(name, text, mime = "text/plain") {
      if (ios) return withDocument(async () => {
        if (typeof iosAdapter?.exportText !== "function") throw new Error("iOS 文件导出尚未接入。");
        return exportResult(await iosAdapter.exportText(name, text, mime));
      });
      if (android) return nativeDocument("bazi-export-result", () => bridge.exportText?.(name, text, mime), exportResult);
      return withDocument(() => {
        const URLObject = windowObject?.URL ?? globalThis.URL;
        const BlobObject = windowObject?.Blob ?? globalThis.Blob;
        if (!documentObject?.createElement || !URLObject?.createObjectURL || !BlobObject) throw new Error("当前环境不能导出文件。");
        const url = URLObject.createObjectURL(new BlobObject([text], { type: mime }));
        const anchor = documentObject.createElement("a");
        try {
          anchor.href = url;
          anchor.download = name;
          documentObject.body?.appendChild(anchor);
          anchor.click();
          // Browsers expose download initiation, not the user's final save result.
          return { success: true, cancelled: false, fileName: name };
        } finally {
          anchor.remove();
          setTimeout(() => URLObject.revokeObjectURL(url), 0);
        }
      });
    },
    importText() {
      if (ios) return withDocument(async () => {
        if (typeof iosAdapter?.importText !== "function") throw new Error("iOS 文件导入尚未接入。");
        const text = await iosAdapter.importText();
        if (text !== null && typeof text !== "string") throw new Error("未能读取有效文件内容。");
        return text;
      });
      if (android) return nativeDocument("bazi-import-result", () => bridge.importText?.(), result => {
        if (result?.cancelled === true) return null;
        if (result?.success !== true || typeof result.text !== "string") throw new Error(result?.error || "文件未能读取。");
        return result.text;
      });
      return withDocument(() => new Promise((resolve, reject) => {
        if (!documentObject?.createElement) { reject(new Error("当前环境不能选择文件。")); return; }
        const input = documentObject.createElement("input");
        input.type = "file";
        input.accept = ".json,.txt,application/json,text/plain";
        input.hidden = true;
        const clean = () => { input.removeEventListener("change", change); input.removeEventListener("cancel", cancel); input.remove(); };
        const cancel = () => { clean(); resolve(null); };
        const change = async () => {
          const file = input.files?.[0];
          try { resolve(file ? await file.text() : null); }
          catch (error) { reject(error); }
          finally { clean(); }
        };
        input.addEventListener("change", change);
        input.addEventListener("cancel", cancel);
        try { documentObject.body?.appendChild(input); input.click(); }
        catch (error) { clean(); reject(error); }
      }));
    },
    installBackHandler(fn) {
      if (typeof fn !== "function") throw new TypeError("返回处理器必须是函数。");
      const hadPrevious = Object.hasOwn(globalThis, "baziProductBack");
      const previous = globalThis.baziProductBack;
      globalThis.baziProductBack = fn;
      let unregister;
      const restore = () => {
        if (globalThis.baziProductBack !== fn) return;
        if (hadPrevious) globalThis.baziProductBack = previous;
        else delete globalThis.baziProductBack;
      };
      try { if (ios && typeof iosAdapter?.registerBackHandler === "function") unregister = iosAdapter.registerBackHandler(fn); }
      catch (error) { restore(); throw error; }
      let cleaned = false;
      return () => {
        if (cleaned) return;
        cleaned = true;
        try { if (typeof unregister === "function") unregister(); }
        finally { restore(); }
      };
    },
  };
}

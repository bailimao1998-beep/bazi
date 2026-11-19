const allowed = key => key === "fortune-ai-settings" || key.startsWith("product.");

export function createPrivateStorage({ bridge = globalThis.baziMachine, fallback = globalThis.localStorage } = {}) {
  const native = typeof bridge?.readPrivateValue === "function" && typeof bridge?.writePrivateValue === "function";
  const check = key => { if (!allowed(String(key))) throw new Error("此资料项不能写入产品资料库。"); };
  return {
    encrypted: native,
    getItem(key) {
      check(key);
      if (!native) return fallback?.getItem(key) ?? null;
      const value = bridge.readPrivateValue(key);
      const error = bridge.getPrivateStorageError?.();
      if (error) throw new Error("本机资料未能解密，请先保留原数据并联系支持，暂时不要清除应用。");
      return value == null ? null : String(value);
    },
    setItem(key, value) {
      check(key);
      if (native) {
        if (!bridge.writePrivateValue(key, String(value))) throw new Error("本机资料保存失败，旧数据仍保留。请检查剩余空间并导出备份。");
      } else {
        if (!fallback) throw new Error("当前环境不能保存本机资料。");
        fallback.setItem(key, String(value));
      }
    },
    removeItem(key) {
      check(key);
      if (native) {
        if (!bridge.removePrivateValue(key)) throw new Error("未能删除本机资料，请稍后重试。");
      } else fallback?.removeItem(key);
    },
  };
}

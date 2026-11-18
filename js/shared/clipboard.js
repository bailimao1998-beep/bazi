export async function copyText(text) {
  const value = String(text ?? "");
  if (typeof globalThis.baziMachine?.copyText === "function") {
    if (!globalThis.baziMachine.copyText(value)) throw new Error("复制未完成，请长按文字复制。");
    return;
  }
  if (typeof globalThis.navigator?.clipboard?.writeText === "function") {
    await globalThis.navigator.clipboard.writeText(value);
    return;
  }
  throw new Error("当前环境不支持自动复制，请长按文字复制。");
}

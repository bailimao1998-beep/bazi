/*
 * 激活申请码：把机器码封装成一段不透明字符串。
 * 使用者在激活界面一键复制申请码发给主控者，主控者在签发面板粘贴后
 * 自动识别机器码并生成绑定激活码——双方都不需要理解"机器码"概念。
 */
const REQUEST_CODE_PREFIX = "BAZI-REQ-";
const MACHINE_CODE_PATTERN = /^[0-9A-F]{4}(-[0-9A-F]{4}){3}$/;

function toBase64Url(text) {
  return btoa(text).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function fromBase64Url(text) {
  const normalized = String(text).replaceAll("-", "+").replaceAll("_", "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  return atob(padded);
}

export function buildActivationRequestCode(machineCode) {
  const normalized = String(machineCode ?? "").trim().toUpperCase();
  if (!MACHINE_CODE_PATTERN.test(normalized)) return null;
  return `${REQUEST_CODE_PREFIX}${toBase64Url(JSON.stringify({ v: 1, m: normalized }))}`;
}

/*
 * 解析主控者粘贴的内容：兼容申请码与裸机器码两种输入。
 * 返回 { machineId } 或 null。
 */
export function parseActivationRequestCode(input) {
  const trimmed = String(input ?? "").replace(/\s+/g, "");
  if (!trimmed) return null;

  const asMachine = trimmed.toUpperCase();
  if (MACHINE_CODE_PATTERN.test(asMachine)) return { machineId: asMachine };

  const prefixIndex = trimmed.toUpperCase().indexOf(REQUEST_CODE_PREFIX);
  if (prefixIndex < 0) return null;
  try {
    const encoded = trimmed.slice(prefixIndex + REQUEST_CODE_PREFIX.length);
    const payload = JSON.parse(fromBase64Url(encoded));
    const machineId = String(payload?.m ?? "").trim().toUpperCase();
    if (!MACHINE_CODE_PATTERN.test(machineId)) return null;
    return { machineId };
  } catch {
    return null;
  }
}

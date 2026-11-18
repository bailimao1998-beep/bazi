export const DEFAULT_DEEPSEEK_ENDPOINT = "https://api.deepseek.com/chat/completions";
export const DEFAULT_DEEPSEEK_MODEL = "deepseek-flash";

export function isOfficialDeepSeekEndpoint(endpoint) {
  try {
    const url = new URL(endpoint);
    return url.protocol === "https:" && url.hostname === "api.deepseek.com";
  } catch {
    return false;
  }
}

export function resolveDeepSeekModel(model, endpoint = DEFAULT_DEEPSEEK_ENDPOINT) {
  const configured = String(model ?? "").trim() || DEFAULT_DEEPSEEK_MODEL;
  // 只迁移官方接口已停用的旧聊天模型，保留兼容服务自定义的模型名。
  return configured === "deepseek-chat" && isOfficialDeepSeekEndpoint(endpoint)
    ? DEFAULT_DEEPSEEK_MODEL
    : configured;
}

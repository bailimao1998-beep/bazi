import { getCachedSharedAiKey, hasSharedAiKeyGrant } from "../../activation/sharedApiKey.js";
import { isOpenAccess } from "../../activation/licenseState.js";
import { DEFAULT_DEEPSEEK_ENDPOINT, DEFAULT_DEEPSEEK_MODEL, isOfficialDeepSeekEndpoint, resolveDeepSeekModel } from "./deepseekDefaults.js";

const storageKey = "fortune-ai-settings";
const defaultSettings = {
  provider: "mock",
  enabled: false,
  deepseek: {
    apiKey: "",
    endpoint: DEFAULT_DEEPSEEK_ENDPOINT,
    model: DEFAULT_DEEPSEEK_MODEL,
    jsonMode: true,
    stream: true,
  },
};
let runtimeAiSettings = null;

export async function loadRuntimeAiSettings() {
  try {
    const response = await fetch("/config/ai-config.json", { cache: "no-store" });
    if (!response.ok) return null;
    const config = await response.json();
    // 配置文件不再要求携带Key：无Key时仅提供 endpoint/model 缺省（Key走自备或共享授权）。
    const apiKey = String(config?.deepseek?.apiKey ?? config?.apiKey ?? "").trim();
    runtimeAiSettings = normalizeSettings({
      enabled: Boolean(apiKey),
      provider: "deepseek",
      deepseek: {
        apiKey,
        endpoint: config.deepseek?.endpoint ?? config.endpoint ?? defaultSettings.deepseek.endpoint,
        model: config.deepseek?.model ?? config.model ?? defaultSettings.deepseek.model,
        jsonMode: config.deepseek?.jsonMode,
        stream: config.deepseek?.stream,
      },
    });
    return runtimeAiSettings;
  } catch {
    return null;
  }
}

/*
 * Key 解析优先级：配置文件Key（遗留兼容） > 用户自备Key（本地存储） > 共享Key（激活码sk授权）。
 */
function resolveBaseSettings() {
  const stored = normalizeSettings(readStoredSettings());
  if (isOpenAccess() || !runtimeAiSettings || stored.provider === "compatible") {
    return { settings: stored, source: stored.deepseek.apiKey ? "own" : "none" };
  }
  if (runtimeAiSettings.deepseek.apiKey) {
    return { settings: runtimeAiSettings, source: "config" };
  }
  if (stored.deepseek.apiKey) {
    // 自备Key绑定自己的请求地址；遗留配置不能把它悄悄带到另一个接口。
    if (stored.deepseek.endpoint !== runtimeAiSettings.deepseek.endpoint) {
      return { settings: stored, source: "own" };
    }
    // 运行时配置只提供endpoint/model缺省，Key来自用户本地存储
    return {
      settings: normalizeSettings({
        provider: "deepseek",
        enabled: true,
        deepseek: {
          apiKey: stored.deepseek.apiKey,
          endpoint: runtimeAiSettings.deepseek.endpoint,
          model: runtimeAiSettings.deepseek.model,
          jsonMode: stored.deepseek.jsonMode,
          stream: stored.deepseek.stream,
        },
      }),
      source: "own",
    };
  }
  return { settings: runtimeAiSettings, source: "none" };
}

export function readAiSettings({ includeSecret = false } = {}) {
  const { settings, source } = resolveBaseSettings();
  let resolved = settings;
  let keySource = source;

  if (!isOpenAccess() && resolved.provider !== "compatible" && !resolved.deepseek.apiKey &&
      isOfficialDeepSeekEndpoint(resolved.deepseek.endpoint)) {
    const sharedKey = getCachedSharedAiKey();
    if (sharedKey) {
      resolved = normalizeSettings({
        provider: "deepseek",
        enabled: true,
        deepseek: { ...settings.deepseek, apiKey: sharedKey },
      });
      keySource = "shared";
    }
  }

  const result = includeSecret ? resolved : publicSettings(resolved);
  return { ...result, keySource, sharedGrant: !isOpenAccess() && hasSharedAiKeyGrant() };
}

export function saveAiSettings(input = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("AI 设置格式无效，请重新填写。");
  if (input.provider !== undefined && !["mock", "deepseek", "compatible"].includes(input.provider)) {
    throw new Error("请选择 DeepSeek 或 OpenAI 兼容接口。");
  }
  const existing = readAiSettings({ includeSecret: true });
  const settings = normalizeSettings(input, existing);
  settings.deepseek.endpoint = validateAiEndpoint(settings.deepseek.endpoint);
  if (settings.provider === "compatible" && !settings.deepseek.model) {
    throw new Error("请填写服务商提供的准确模型名称。");
  }
  if (settings.deepseek.apiKey && /\s/.test(settings.deepseek.apiKey)) {
    throw new Error("Key 中不能包含空格或换行，请重新复制完整 Key。");
  }
  getStorage()?.setItem(storageKey, JSON.stringify(settings));
  return publicSettings(settings);
}

export function clearAiSettings() {
  getStorage()?.removeItem(storageKey);
  return publicSettings(defaultSettings);
}

export function maskApiKey(apiKey = "") {
  const value = String(apiKey || "").trim();
  if (!value) return "";
  const suffix = value.slice(-4);
  const prefix = value.startsWith("sk-") ? "sk-" : "";
  return `${prefix}****${suffix}`;
}

function readStoredSettings() {
  const storage = getStorage();
  if (!storage) return defaultSettings;
  try {
    const raw = storage.getItem(storageKey);
    return raw ? JSON.parse(raw) : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export function validateAiEndpoint(endpoint) {
  const value = String(endpoint ?? "").trim();
  let url;
  try { url = new URL(value); }
  catch { throw new Error("请填写完整的 HTTPS 请求地址，例如 https://服务商地址/v1/chat/completions。"); }
  if (url.protocol !== "https:" || !url.hostname || /[\s\u0000-\u001f\u007f]/.test(value)) {
    throw new Error("AI 接口必须使用有效的 HTTPS 地址。");
  }
  if (url.username || url.password || /^https:\/\/[^/]*@/i.test(value) || value.includes("#")) {
    throw new Error("AI 接口地址不能包含用户名、密码或 # 片段。");
  }
  if (!url.pathname || url.pathname === "/") {
    throw new Error("请填写完整请求路径，例如 /v1/chat/completions，而非只有服务商域名。");
  }
  const secretParams = new Set(["apikey", "key", "token", "accesstoken", "apitoken", "auth", "authorization", "secret", "clientsecret", "password", "sessionkey", "bearer"]);
  for (const name of url.searchParams.keys()) {
    const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (secretParams.has(normalized) || normalized.endsWith("apikey") || /(?:^|[_-])(?:key|token|secret|password)(?:$|[_-])/i.test(name)) {
      throw new Error("接口地址不能携带 Key 或 Token 参数，请只在 Key 输入框填写密钥。");
    }
  }
  return url.href;
}

function endpointIdentity(value) {
  try { return new URL(value).href; } catch { return String(value ?? ""); }
}

function normalizeSettings(input = {}, existing = defaultSettings) {
  if (!input || typeof input !== "object" || Array.isArray(input)) input = {};
  const providers = ["mock", "deepseek", "compatible"];
  const provider = providers.includes(input.provider) ? input.provider : providers.includes(existing.provider) ? existing.provider : "mock";
  const deepseekInput = input.deepseek ?? {};
  const existingDeepseek = existing.deepseek ?? {};
  const sameProvider = provider === existing.provider;
  const base = sameProvider ? existingDeepseek : {};
  const fallbackEndpoint = provider === "compatible" ? "" : DEFAULT_DEEPSEEK_ENDPOINT;
  const endpointValue = String(deepseekInput.endpoint ?? base.endpoint ?? fallbackEndpoint).trim() || fallbackEndpoint;
  const endpoint = endpointIdentity(endpointValue);
  const sameEndpoint = sameProvider && endpoint === endpointIdentity(existingDeepseek.endpoint);
  const apiKey = String(deepseekInput.apiKey ?? "").trim() || (sameEndpoint ? String(existingDeepseek.apiKey ?? "") : "");
  const modelInput = deepseekInput.model ?? (sameEndpoint ? base.model : undefined);
  // 通用接口必须显式指定模型，不套用DeepSeek默认值或旧模型迁移。
  const model = provider === "compatible"
    ? String(modelInput ?? "").trim()
    : resolveDeepSeekModel(modelInput, endpoint);
  return {
    provider,
    enabled: Boolean(input.enabled ?? existing.enabled) && Boolean(apiKey),
    deepseek: {
      apiKey,
      endpoint,
      model,
      jsonMode: typeof deepseekInput.jsonMode === "boolean" ? deepseekInput.jsonMode : sameEndpoint ? base.jsonMode !== false : true,
      stream: typeof deepseekInput.stream === "boolean" ? deepseekInput.stream : sameEndpoint ? base.stream !== false : true,
    },
  };
}

function publicSettings(settings) {
  const normalized = normalizeSettings(settings);
  return {
    provider: normalized.provider,
    enabled: normalized.enabled,
    deepseek: {
      hasApiKey: Boolean(normalized.deepseek.apiKey),
      maskedApiKey: maskApiKey(normalized.deepseek.apiKey),
      endpoint: normalized.deepseek.endpoint,
      model: normalized.deepseek.model,
      jsonMode: normalized.deepseek.jsonMode,
      stream: normalized.deepseek.stream,
    },
  };
}

function getStorage() {
  try {
    return globalThis.baziPrivateStorage ?? globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

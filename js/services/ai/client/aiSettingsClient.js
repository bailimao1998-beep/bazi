import { getCachedSharedAiKey, hasSharedAiKeyGrant } from "../../activation/sharedApiKey.js";
import { isOpenAccess } from "../../activation/licenseState.js";
import { DEFAULT_DEEPSEEK_ENDPOINT, DEFAULT_DEEPSEEK_MODEL, resolveDeepSeekModel } from "./deepseekDefaults.js";

const storageKey = "fortune-ai-settings";
const defaultSettings = {
  provider: "mock",
  enabled: false,
  deepseek: {
    apiKey: "",
    endpoint: DEFAULT_DEEPSEEK_ENDPOINT,
    model: DEFAULT_DEEPSEEK_MODEL,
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
  if (isOpenAccess() || !runtimeAiSettings) {
    return { settings: stored, source: stored.deepseek.apiKey ? "own" : "none" };
  }
  if (runtimeAiSettings.deepseek.apiKey) {
    return { settings: runtimeAiSettings, source: "config" };
  }
  if (stored.deepseek.apiKey) {
    // 运行时配置只提供endpoint/model缺省，Key来自用户本地存储
    return {
      settings: normalizeSettings({
        provider: "deepseek",
        enabled: true,
        deepseek: {
          apiKey: stored.deepseek.apiKey,
          endpoint: runtimeAiSettings.deepseek.endpoint,
          model: runtimeAiSettings.deepseek.model,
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

  if (!isOpenAccess() && !resolved.deepseek.apiKey) {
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
  const existing = readAiSettings({ includeSecret: true });
  const settings = normalizeSettings(input, existing);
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

function normalizeSettings(input = {}, existing = defaultSettings) {
  const provider = ["mock", "deepseek"].includes(input.provider) ? input.provider : existing.provider ?? "mock";
  const deepseekInput = input.deepseek ?? {};
  const existingDeepseek = existing.deepseek ?? {};
  const apiKey = String(deepseekInput.apiKey ?? "").trim() || existingDeepseek.apiKey || "";
  const endpoint = String(deepseekInput.endpoint ?? existingDeepseek.endpoint ?? defaultSettings.deepseek.endpoint).trim() || defaultSettings.deepseek.endpoint;
  return {
    provider,
    enabled: Boolean(input.enabled),
    deepseek: {
      apiKey,
      endpoint,
      model: resolveDeepSeekModel(deepseekInput.model ?? existingDeepseek.model, endpoint),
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

/*
 * 识图AI客户端（OpenAI兼容 chat/completions，支持 image_url 内容段）。
 * 用于头像工作台"AI分析"视觉轨：配置了识图模型（如 qwen-vl、glm-4v 等
 * OpenAI兼容端点）则带图请求；未配置时调用方自动降级为 DeepSeek 文字轨。
 * 设置优先使用用户在界面保存的 localStorage；开发机还可用被 Git 忽略的
 * config/ai-config.json 中的 vision 配置预置。配置文件不可提交；发布安装包
 * 时应改用共享 Key 加密流程或让用户自行填写，不能分发明文 Key。
 */

const STORAGE_KEY = "wenmao.visionAi.settings";
const CONFIG_URL = "/config/ai-config.json";

/* 缺省走智谱 GLM-4.6V-Flash（免费模型列表中的新版视觉模型，OpenAI兼容）：用户只需填Key。
 * 文档：https://docs.bigmodel.cn/api-reference/模型-api/对话补全 */
export const DEFAULT_VISION_ENDPOINT = "https://open.bigmodel.cn/api/paas/v4/chat/completions";
export const DEFAULT_VISION_MODEL = "glm-4.6v-flash";

/* 旧默认自动升级：仅当用户存的还是旧默认值时替换，手动改过的不动 */
const LEGACY_DEFAULT_MODELS = new Set(["glm-4v-flash"]);
let runtimeVisionSettings = null;

function getStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

function normalizeVisionSettings(input = {}) {
  const savedModel = String(input.model ?? "").trim();
  return {
    endpoint: String(input.endpoint ?? "").trim() || DEFAULT_VISION_ENDPOINT,
    model: !savedModel || LEGACY_DEFAULT_MODELS.has(savedModel) ? DEFAULT_VISION_MODEL : savedModel,
    apiKey: String(input.apiKey ?? "").trim(),
  };
}

function readStoredVisionSettings() {
  try {
    const raw = getStorage()?.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/* 开发机本地配置。config/ai-config.json 已被 .gitignore 排除，不可将Key写进 example。 */
export async function loadRuntimeVisionSettings() {
  try {
    const response = await fetch(CONFIG_URL, { cache: "no-store" });
    if (!response.ok) return null;
    const config = await response.json();
    const vision = config?.vision ?? {};
    runtimeVisionSettings = normalizeVisionSettings({
      endpoint: vision.endpoint,
      model: vision.model,
      apiKey: vision.apiKey,
    });
    return runtimeVisionSettings;
  } catch {
    return null;
  }
}

export function readVisionSettings() {
  const stored = normalizeVisionSettings(readStoredVisionSettings());
  /* 用户明确保存过 Key 时优先，便于在界面切换供应商；否则采用本机运行配置。 */
  if (stored.apiKey) return stored;
  if (runtimeVisionSettings?.apiKey) return runtimeVisionSettings;
  return stored;
}

export function saveVisionSettings({ endpoint = "", model = "", apiKey = "" } = {}) {
  const settings = {
    endpoint: String(endpoint).trim(),
    model: String(model).trim(),
    apiKey: String(apiKey).trim(),
  };
  getStorage()?.setItem(STORAGE_KEY, JSON.stringify(settings));
  return settings;
}

export function hasVisionSettings(settings = readVisionSettings()) {
  return Boolean(settings.endpoint && settings.model && settings.apiKey);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function textFromContent(content) {
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => String(part?.text ?? part?.content ?? "").trim())
      .filter(Boolean)
      .join("\n");
  }
  return "";
}

async function requestVisionOnce({ settings, model, prompt, imageDataUrl }) {
  const body = {
    model,
    messages: [
      { role: "system", content: prompt.system ?? "" },
      {
        role: "user",
        content: [
          { type: "text", text: prompt.user ?? "" },
          ...(imageDataUrl
            ? [{ type: "image_url", image_url: { url: imageDataUrl } }]
            : []),
        ],
      },
    ],
    temperature: 0.5,
    /* 识图只需返回少量规则编号。关闭 GLM 思考模式，避免推理耗尽 token 后 content 为空。 */
    thinking: { type: "disabled" },
    max_tokens: 1024,
  };
  const response = await fetch(settings.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${settings.apiKey}`,
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    const error = new Error(`识图AI请求失败（${response.status}）：${detail.slice(0, 200)}`);
    /* 429/限流（智谱1305=访问量过大）标记为"忙"，供上层重试/降级 */
    error.isBusy = response.status === 429 || detail.includes("1305");
    throw error;
  }
  const data = await response.json();
  const choice = data?.choices?.[0];
  const text = textFromContent(choice?.message?.content);
  if (!text) {
    const finishReason = choice?.finish_reason ? `，结束原因：${choice.finish_reason}` : "";
    const requestId = data?.request_id || data?.id;
    const trace = requestId ? `，请求标识：${String(requestId).slice(-12)}` : "";
    throw new Error(`识图AI返回为空（模型 ${model}${finishReason}${trace}）`);
  }
  return { provider: "vision", model, text };
}

export async function generateWithVision({
  settings = readVisionSettings(),
  prompt = {},
  imageDataUrl = "",
} = {}) {
  if (!hasVisionSettings(settings)) throw new Error("未配置识图AI（端点/模型/Key）");
  /* 免费档高峰限流兜底：主模型重试一次→降级老款免费识图→仍败抛错（上层再转文字通道） */
  const modelChain = [settings.model];
  if (settings.model === DEFAULT_VISION_MODEL) modelChain.push("glm-4v-flash");
  let lastError = null;
  for (let i = 0; i < modelChain.length; i += 1) {
    const model = modelChain[i];
    for (let attempt = 0; attempt < (i === 0 ? 2 : 1); attempt += 1) {
      try {
        return await requestVisionOnce({ settings, model, prompt, imageDataUrl });
      } catch (error) {
        lastError = error;
        if (!error.isBusy) throw error;
        await sleep(1500);
      }
    }
  }
  if (lastError?.isBusy) {
    throw new Error("识图服务当前繁忙，已自动重试并切换备用模型仍未成功；请稍后重试，不需要重新上传图片");
  }
  throw lastError;
}

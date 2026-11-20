import { DEFAULT_DEEPSEEK_ENDPOINT, DEFAULT_DEEPSEEK_MODEL, isOfficialDeepSeekEndpoint, resolveDeepSeekModel } from "./deepseekDefaults.js";
import { validateAiEndpoint } from "./aiSettingsClient.js";

export async function generateWithDeepSeek({
  settings,
  prompt,
  /*
   * 流式回调（仅纯文本问答使用；JSON报告不流式）：
   * 每次收到增量时以"累计全文"回调，节流由调用方或本层保证。
   * 不改变返回结构：完成后仍返回 { text, finishReason, usage }。
   */
  onDelta,
} = {}) {
  const deepseek = { ...(settings?.deepseek ?? {}) };
  const provider = settings?.provider;

  if (
    !settings?.enabled ||
    !["deepseek", "compatible"].includes(provider)
  ) {
    throw new Error(
      provider === "compatible" ? "未检测到本地 DeepSeek Key 或可用的兼容服务设置，请先完成 AI 设置。" : "未检测到本地 DeepSeek Key",
    );
  }

  const apiKey = String(deepseek.apiKey ?? "").trim();
  deepseek.apiKey = apiKey;

  if (
    !apiKey
  ) {
    throw new Error(
      provider === "compatible" ? "未检测到本地 DeepSeek Key 或兼容服务 Key，请先完成 AI 设置。" : "未检测到本地 DeepSeek Key",
    );
  }

  let endpoint;
  let model;
  try {
    endpoint = validateAiEndpoint(provider === "compatible" ? deepseek.endpoint : (deepseek.endpoint || DEFAULT_DEEPSEEK_ENDPOINT));
    model = provider === "compatible" ? String(deepseek.model ?? "").trim() : resolveDeepSeekModel(deepseek.model, endpoint);
    if (!model) throw new Error("请填写服务商提供的准确模型名称。");
    if (/\s/.test(apiKey)) throw new Error("Key 中不能包含空格或换行，请重新复制完整 Key。");
  } catch (error) {
    // 原报告动作按此短语识别配置错误，保留以避免无效配置触发自动重试。
    throw new Error(`未检测到本地 DeepSeek Key 或有效的兼容服务配置。${error.message}`);
  }

  const wantsJson =
    prompt?.responseFormat ===
    "json_object";

  const useStream =
    typeof onDelta === "function" &&
    !wantsJson && deepseek.stream !== false;

  const requestBody = {
    model,

    messages: [
      {
        role:
          "system",

        content:
          prompt?.system ??
          "",
      },

      {
        role:
          "user",

        content:
          prompt?.user ??
          "",
      },
    ],

    temperature:
      wantsJson
        ? 0.1
        : 0.2,

    stream:
      useStream,
  };

  // 延续原有聊天模式；显式关闭默认思考，避免占满 JSON 输出额度。
  if (provider === "deepseek" && isOfficialDeepSeekEndpoint(endpoint) &&
      new URL(endpoint).origin === "https://api.deepseek.com" && model === DEFAULT_DEEPSEEK_MODEL) {
    requestBody.thinking = { type: "disabled" };
  }

  const requestedMaxTokens =
    Number(
      prompt?.maxTokens,
    );

  if (wantsJson) {
    if (deepseek.jsonMode !== false) requestBody.response_format = {
        type:
          "json_object",
      };

    requestBody
      .max_tokens =
      Number.isFinite(
        requestedMaxTokens,
      ) &&
      requestedMaxTokens > 0
        ? Math.trunc(
            requestedMaxTokens,
          )
        : 8192;
  } else if (
    Number.isFinite(
      requestedMaxTokens,
    ) &&
    requestedMaxTokens > 0
  ) {
    requestBody
      .max_tokens =
      Math.trunc(
        requestedMaxTokens,
      );
  }

  /*
   * 超时保护：网络挂起时不能让界面无限转圈。
   * JSON长报告给150秒，普通问答90秒。
   */
  const timeoutMs = wantsJson ? 150000 : 90000;
  const controller = new AbortController();
  const timeoutTimer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    let response;
    try {
      response = await withAbort(() => fetch(
      endpoint,
      {
        method:
          "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${deepseek.apiKey}`,
        },

        body:
          JSON.stringify(
            requestBody,
          ),

        signal: controller.signal,
        // 自定义接口不能利用重定向把凭据带到另一个请求地址。
        redirect: "error",
      },
      ), controller.signal);
    } catch (error) {
      if (error?.name === "AbortError") throw error;
      throw new Error("AI请求失败：网络连接异常，请检查网络后重试。");
    }

    if (!response.ok) {
      const data = await readResponseJson(response, controller.signal, { allowInvalid: true });
      const error = new Error(readErrorMessage(data, response.status, provider, apiKey));
      error.status = response.status;
      throw error;
    }

    if (useStream) {
      return await readStreamedCompletion({ response, model, onDelta, controller, provider, apiKey });
    }

    const data = await readResponseJson(response, controller.signal);

    const choice = data?.choices?.[0] ?? {};
    const text = readTextContent(choice?.message?.content ?? data?.message?.content ?? "");
    const finishReason = String(choice?.finish_reason ?? data?.finish_reason ?? "").trim();

    if (!text.trim()) {
      throw new Error(provider === "deepseek" ? "DeepSeek 返回为空。" : "兼容接口返回为空，请检查模型是否支持文本对话。");
    }

    return { provider, model, text: text.trim(), finishReason, usage: data?.usage ?? null };
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(`AI请求超时（${Math.round(timeoutMs / 1000)}秒内未完成），请检查网络后重试。`);
    }
    throw error;
  } finally {
    // The deadline includes reading the body, not just receiving HTTP headers.
    clearTimeout(timeoutTimer);
  }
}

/*
 * SSE流式读取：解析 data: {...} 行，拼接增量内容；
 * 以约120ms节流回调累计全文；返回结构与非流式完全一致。
 */
async function readStreamedCompletion({ response, model, onDelta, controller, provider = "deepseek", apiKey = "" }) {
  if (!response.body?.getReader) {
    throw new Error("当前接口不支持流式读取，请在 AI 设置关闭流式输出后重试。");
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";
  let finishReason = "";
  let usage = null;
  let lastEmit = 0;
  let completed = false;

  const consumeLine = line => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) return;
    const payload = trimmed.slice(5).trim();
    if (!payload) return;
    if (payload === "[DONE]") { completed = true; return; }
    let chunk;
    try { chunk = JSON.parse(payload); } catch {
      throw responseError("AI 流式响应格式不受支持，请关闭流式输出后重试。");
    }
    if (chunk?.error) throw responseError(readErrorMessage(chunk, chunk.error.status || 400, provider, apiKey));
    const choice = chunk?.choices?.[0] ?? {};
    const delta = readTextContent(choice?.delta?.content ?? "");
    if (delta) fullText += delta;
    if (choice?.finish_reason) finishReason = String(choice.finish_reason);
    if (chunk?.usage) usage = chunk.usage;
  };

  // 空闲保护：60秒收不到任何数据就中断，避免界面永久等待
  let idleTimer = null;
  const resetIdle = () => {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      try { controller?.abort?.(); } catch { /* noop */ }
    }, 60000);
  };
  resetIdle();

  try {
    while (!completed) {
      const { done, value } = await withAbort(() => reader.read(), controller.signal);
      resetIdle();
      if (done) {
        buffer += decoder.decode();
        if (buffer.trim()) consumeLine(buffer);
        break;
      }
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        consumeLine(line);
        if (completed) break;
      }

      const now = Date.now();
      if (fullText && now - lastEmit >= 120) {
        lastEmit = now;
        try {
          onDelta(fullText);
        } catch {
          // 展示层异常不中断生成
        }
      }
    }
  } catch (error) {
    if (error?.name === "AiResponseError") throw error;
    if (fullText) {
      // 流中断但已有内容：按截断处理返回，交由上层判断
      return { provider, model, text: fullText.trim(), finishReason: "length", usage };
    }
    if (error?.name === "AbortError") {
      throw new Error("AI请求超时，请检查网络后重试。");
    }
    throw new Error("AI流式响应中断，请重试。");
  } finally {
    if (idleTimer) clearTimeout(idleTimer);
    try { controller?.abort?.(); } catch { /* 释放连接 */ }
    try { Promise.resolve(reader.cancel()).catch(() => {}); } catch { /* 已关闭 */ }
    try { reader.releaseLock(); } catch { /* 等待读取已被中断 */ }
  }

  if (!fullText.trim()) {
    throw new Error(provider === "deepseek" ? "DeepSeek 返回为空。" : "兼容接口未返回流式正文，请检查模型或关闭流式输出后重试。");
  }
  try {
    onDelta(fullText);
  } catch {
    // 最终回调失败不影响返回
  }
  return {
    provider,
    model,
    text: fullText.trim(),
    finishReason,
    usage,
  };
}

async function readResponseJson(response, signal, { allowInvalid = false } = {}) {
  try {
    return await withAbort(() => response.json(), signal);
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    if (allowInvalid) return {};
    throw responseError("AI 服务未返回有效的文本响应，请检查接口与模型设置后重试。");
  }
}

function readErrorMessage(data, status, provider = "deepseek", apiKey = "") {
  const reasons = { 400: "请求未被接受，请检查接口与模型设置。", 401: "密钥无效，请检查 AI 设置。", 402: "账户余额或额度不足，请到服务商账户查看。", 403: "账户或模型权限不足，请检查服务商设置。", 404: "接口或模型不存在，请核对设置。", 408: "服务响应超时，请稍后重试。", 413: "请求内容过长，请减少问题或上下文后重试。", 422: "请求参数不受支持，请检查模型设置。", 429: "请求过于频繁或额度受限，请稍后重试。" };
  const fallback = reasons[status] || (status >= 500 ? "服务暂时不可用，请稍后重试。" : "请检查服务商配置、账户余额或稍后重试。");
  const raw = data?.error?.message || data?.message;
  let message = typeof raw === "string" ? raw : fallback;
  const hasReadableReason = /[\u3400-\u9fff]/.test(message);
  if (apiKey) message = message.split(apiKey).join("[Key 已隐藏]");
  message = message.replace(/\bsk-[A-Za-z0-9_-]{8,}\b/g, "[Key 已隐藏]").replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [已隐藏]");
  if (!hasReadableReason || /<\/?[a-z][^>]*>|```|\[object Object\]|\b(?:TypeError|ReferenceError|SyntaxError)\b|\b[a-z]+(?:_[a-z0-9]+){2,}\b|[\[{]\s*"|\bat\s+\S+\s*\([^\n]*:\d+:\d+\)/i.test(message)) message = fallback;
  message = message.replace(/https?:\/\/\S+/gi, "所配置的服务地址").replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 500);
  return `${provider === "deepseek" ? "DeepSeek" : "兼容接口"}请求失败（${status}）：${message}`;
}

function responseError(message) {
  const error = new Error(message);
  error.name = "AiResponseError";
  return error;
}

function readTextContent(value) {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.every(part => part?.type === "text" && typeof part.text === "string")) return value.map(part => part.text).join("");
  throw responseError("AI 返回的正文格式不受支持，请检查所选模型是否支持文本对话。");
}

async function withAbort(operation, signal) {
  if (signal?.aborted) throw new DOMException("Request aborted", "AbortError");
  let onAbort;
  const interrupted = new Promise((resolve, reject) => {
    onAbort = () => reject(new DOMException("Request aborted", "AbortError"));
    signal?.addEventListener("abort", onAbort, { once: true });
  });
  try {
    return await Promise.race([Promise.resolve().then(operation), interrupted]);
  } finally {
    signal?.removeEventListener("abort", onAbort);
  }
}

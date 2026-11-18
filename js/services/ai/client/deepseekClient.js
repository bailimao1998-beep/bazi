import { DEFAULT_DEEPSEEK_ENDPOINT, DEFAULT_DEEPSEEK_MODEL, isOfficialDeepSeekEndpoint, resolveDeepSeekModel } from "./deepseekDefaults.js";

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
  const deepseek =
    settings?.deepseek ??
    {};

  if (
    !settings?.enabled ||
    settings?.provider !==
      "deepseek"
  ) {
    throw new Error(
      "未检测到本地 DeepSeek Key",
    );
  }

  if (
    !String(
      deepseek.apiKey ??
      "",
    ).trim()
  ) {
    throw new Error(
      "未检测到本地 DeepSeek Key",
    );
  }

  const endpoint =
    String(
      deepseek.endpoint ??
      DEFAULT_DEEPSEEK_ENDPOINT,
    ).trim();

  const model = resolveDeepSeekModel(deepseek.model, endpoint);

  const wantsJson =
    prompt?.responseFormat ===
    "json_object";

  const useStream =
    typeof onDelta === "function" &&
    !wantsJson;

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
  if (isOfficialDeepSeekEndpoint(endpoint) && model === DEFAULT_DEEPSEEK_MODEL) {
    requestBody.thinking = { type: "disabled" };
  }

  const requestedMaxTokens =
    Number(
      prompt?.maxTokens,
    );

  if (wantsJson) {
    requestBody
      .response_format = {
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

  let response;
  try {
    response = await fetch(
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
      },
    );
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(`AI请求超时（${Math.round(timeoutMs / 1000)}秒无响应），请检查网络后重试。`);
    }
    throw new Error("AI请求失败：网络连接异常，请检查网络后重试。");
  } finally {
    clearTimeout(timeoutTimer);
  }

  if (!response.ok) {
    const data = await readResponseJson(response);
    throw new Error(
      readErrorMessage(
        data,
        response.status,
      ),
    );
  }

  if (useStream) {
    return readStreamedCompletion({
      response,
      model,
      onDelta,
      controller,
    });
  }

  const data =
    await readResponseJson(
      response,
    );

  const choice =
    data?.choices?.[0] ??
    {};

  const text =
    choice?.message?.content ??
    data?.message?.content ??
    "";

  const finishReason =
    String(
      choice?.finish_reason ??
      data?.finish_reason ??
      "",
    ).trim();

  if (
    !String(text).trim()
  ) {
    throw new Error(
      "DeepSeek 返回为空。",
    );
  }

  return {
    provider:
      "deepseek",

    model,

    text:
      String(text).trim(),

    finishReason,

    usage:
      data?.usage ??
      null,
  };
}

/*
 * SSE流式读取：解析 data: {...} 行，拼接增量内容；
 * 以约120ms节流回调累计全文；返回结构与非流式完全一致。
 */
async function readStreamedCompletion({ response, model, onDelta, controller }) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";
  let finishReason = "";
  let usage = null;
  let lastEmit = 0;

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
    for (;;) {
      const { done, value } = await reader.read();
      resetIdle();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const payload = trimmed.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        try {
          const chunk = JSON.parse(payload);
          const choice = chunk?.choices?.[0] ?? {};
          const delta = choice?.delta?.content ?? "";
          if (delta) fullText += delta;
          if (choice?.finish_reason) finishReason = String(choice.finish_reason);
          if (chunk?.usage) usage = chunk.usage;
        } catch {
          // 半行JSON等待下一批数据
        }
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
    if (fullText) {
      // 流中断但已有内容：按截断处理返回，交由上层判断
      return { provider: "deepseek", model, text: fullText.trim(), finishReason: "length", usage };
    }
    if (error?.name === "AbortError") {
      throw new Error("AI请求超时，请检查网络后重试。");
    }
    throw new Error("AI流式响应中断，请重试。");
  } finally {
    if (idleTimer) clearTimeout(idleTimer);
    try { controller?.abort?.(); } catch { /* 释放连接 */ }
  }

  if (!fullText.trim()) {
    throw new Error("DeepSeek 返回为空。");
  }
  try {
    onDelta(fullText);
  } catch {
    // 最终回调失败不影响返回
  }
  return {
    provider: "deepseek",
    model,
    text: fullText.trim(),
    finishReason,
    usage,
  };
}

async function readResponseJson(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function readErrorMessage(data, status) {
  return data?.error?.message || data?.message || `DeepSeek 请求失败：${status}`;
}

import {
  parseStageAiReport,
  renderStageAiReportMarkdown,
  validateStageAiReport,
} from "../contracts/stageAiReportContract.js";

export async function generateStageAiReport({
  settings,
  prompt,
  stage = "luck",
  generate,
} = {}) {
  if (typeof generate !== "function") {
    throw new TypeError("generateStageAiReport requires a generate function.");
  }

  const attempts = [];
  const preflightWarnings = [
    ...array(prompt?.preflight?.errors).map((item) => `前置校验：${item}`),
    ...array(prompt?.preflight?.warnings),
  ];

  let result;
  try {
    result = await generate({ settings, prompt });
  } catch (error) {
    attempts.push({
      attempt: 1,
      error: error?.message || "unknown_error",
      usable: false,
    });
    throw normalizeAiRequestError(error);
  }

  let rawText = String(result?.text || "").trim();
  attempts.push({
    attempt: 1,
    finishReason: result?.finishReason ?? null,
    textLength: rawText.length,
    usable: null,
  });

  if (!rawText) {
    throw new Error("AI未返回任何内容。");
  }

  /*
   * 首轮解析失败（多为截断或格式跑偏）时自动纠错重试一次，
   * 用户无感；重试仍失败才走友好兜底，不把原始JSON甩给用户。
   */
  let parsedReport = null;
  let parseError = null;
  let requestError = null;
  try {
    parsedReport = parseStageAiReport(rawText);
  } catch (error) {
    parseError = error;
  }

  if (!parsedReport || result?.finishReason === "length") {
    attempts[0] = {
      ...attempts[0],
      usable: false,
      error: result?.finishReason === "length" ? "模型输出被截断" : parseError?.message || "JSON无法解析",
    };
    let retryResult;
    try {
      retryResult = await generate({
        settings,
        prompt: buildRetryPrompt(prompt, [attempts[0].error], stage),
      });
    } catch (error) {
      requestError = normalizeAiRequestError(error);
      attempts.push({ attempt: 2, error: requestError.message, usable: false, autoRetry: true });
    }
    if (retryResult) {
      const retryText = String(retryResult?.text || "").trim();
      attempts.push({
        attempt: 2,
        finishReason: retryResult?.finishReason ?? null,
        textLength: retryText.length,
        usable: null,
        autoRetry: true,
      });
      rawText = retryText;
      result = retryResult;
      try {
        parsedReport = parseStageAiReport(retryText);
        parseError = null;
      } catch (retryError) {
        parsedReport = null;
        parseError = retryError;
      }
    }
  }

  try {
    if (!parsedReport) throw parseError ?? new Error("AI返回内容不是有效JSON对象。");
    const parsed = parsedReport;
    const validation = validateStageAiReport({
      report: parsed,
      stage,
      rawFactPack: prompt?.rawFactPack,
      candidatePack: prompt?.candidatePack,
    });
    const structured = validation?.structured || parsed;
    const incomplete = validation?.usable === false || result?.finishReason === "length" || Boolean(requestError);
    const errorMessage = requestError?.message || (result?.finishReason === "length"
      ? "本次 AI 报告未完成：模型输出被截断，请重新生成。"
      : validation?.usable === false
        ? "本次 AI 报告未通过事实与规则校验，保留的内容仅供查看，请核对提醒后重新生成。"
        : "");
    const warnings = uniqueText([
      ...preflightWarnings,
      ...array(validation?.warnings),
      ...array(validation?.issues),
      errorMessage,
    ]);

    const completedAttempt = attempts.length - 1;
    attempts[completedAttempt] = {
      ...attempts[completedAttempt],
      usable: !incomplete,
      issues: array(validation?.issues),
      warnings: array(validation?.warnings),
    };

    return {
      text: renderStageAiReportMarkdown(structured, stage),
      structured,
      status: incomplete ? "incomplete" : "complete",
      incomplete,
      error: errorMessage,
      fallbackUsed: incomplete,
      attempts,
      result,
      validation,
      warnings,
      warning: errorMessage,
      advisoryOnly: true,
    };
  } catch (error) {
    const errorMessage = requestError?.message || "本次 AI 报告未通过结构化校验，已保留可读内容供查看，请重新生成。";
    const warnings = uniqueText([
      ...preflightWarnings,
      `结构化解析提醒：${error?.message || "无法解析JSON"}`,
      errorMessage,
    ]);
    attempts[0] = {
      ...attempts[0],
      usable: false,
      error: error?.message || "structured_parse_failed",
    };

    /*
     * 模型返回的是无法解析的JSON（多为超长截断）时，不能把原始JSON直接甩给用户。
     * 给出可读的失败说明；自然语言原文保留供查看，但不能作为成功报告。
     */
    const looksLikeJson = /^\s*[{[]/.test(rawText) || /^```(?:json)?/i.test(rawText);
    const fallbackText = looksLikeJson
      ? [
          "### 本次AI报告生成不完整",
          "模型返回的结构化内容不完整（多见于输出超长被截断），系统已拦截原始数据。",
          "",
          "请点击重新生成；若连续出现，可减少当前问题范围或稍后再试。",
        ].join("\n")
      : rawText;

    return {
      text: fallbackText,
      structured: null,
      status: "incomplete",
      incomplete: true,
      error: errorMessage,
      fallbackUsed: true,
      attempts,
      result,
      validation: null,
      warnings,
      warning: errorMessage,
      advisoryOnly: true,
      rawResponseUsed: true,
    };
  }
}

// 请求失败不属于报告格式问题，不能通过追加格式提示词再次计费请求。
export function normalizeAiRequestError(error) {
  if (error?.name === "AiRequestError") return error;
  const original = String(error?.message || "AI 服务未能完成请求。").trim();
  const explicitStatus = Number(error?.status ?? error?.statusCode ?? error?.response?.status);
  const status = explicitStatus >= 400 && explicitStatus <= 599
    ? explicitStatus
    : Number(original.match(/\b([45]\d{2})\b/)?.[1] || 0);
  const advice = {
    400: "请求参数未被服务商接受，请检查模型与 AI 设置。",
    401: "Key 校验未通过，请检查是否复制完整、是否属于当前服务商。",
    402: "AI 服务余额或额度不足，请检查自己的 API 账户。",
    403: "AI 服务拒绝访问，请检查模型权限及服务商的使用限制。",
    404: "未找到接口或模型，请检查完整请求地址与模型名称。",
    408: "AI 服务请求超时，请稍后再试。",
    413: "请求内容超出服务商限制，请减少内容后再试。",
    422: "请求参数不符合模型要求，请检查 AI 设置。",
    429: "AI 服务请求过于频繁或额度受限，请检查账户额度并稍后再试。",
  };
  let message = original;
  if (status) {
    message = `${advice[status] || (status >= 500 ? "AI 服务暂时异常，请稍后再试。" : "AI 服务拒绝了本次请求，请检查账户与接口设置。")}（HTTP ${status}） 原因：${original}`;
  } else if (error?.name === "AbortError" || /超时|timeout|timed out/i.test(original)) {
    message = `AI 请求超时，请检查网络后重试。 原因：${original}`;
  } else if (/网络|network|fetch failed|failed to fetch|load failed|connection|cors|跨域/i.test(original)) {
    message = `AI 网络连接失败，请检查网络或接口连接设置。 原因：${original}`;
  }
  const normalized = new Error(message, { cause: error });
  normalized.name = "AiRequestError";
  normalized.code = status ? "http_error" : /超时|网络|network|fetch|connection|cors/i.test(message) ? "network_error" : "request_error";
  if (status) normalized.status = status;
  return normalized;
}

function buildRetryPrompt(prompt, issues = [], stage = "luck") {
  const correction = stage === "luck"
    ? [
        "大运JSON必须包含stemPhase、branchPhase、assessment、directions、actionAdvice、transition。",
        "stemPhase与branchPhase必须引用候选规则及其支持的事实。",
        "directions只允许careerDirection、relationship、healthState三个方向。",
        "感情或健康没有独立规则时，直接写未形成独立强象，evidenceIds和ruleIds可以为空。",
        "不要写祖产、祖业、长辈资源、具体器官疾病、具体年龄段或指定年份高峰。",
        "不得恢复selectedImages或旧的五领域大运结构。",
      ]
    : [
        "每个selectedImages条目必须引用candidatePack中的ruleId，并引用该规则支持的evidenceId。",
        "每个主象必须同时包含有利面、风险和对应建议。",
      ];

  return {
    ...prompt,
    system: [
      prompt?.system || "",
      "",
      "上一轮JSON没有通过结构、事实或规则校验。",
      ...array(issues).map((issue, index) => `${index + 1}. ${issue}`),
      ...correction,
      "本轮必须重新返回完整JSON对象。",
      "不得输出JSON之外的任何内容。",
    ].join("\n"),
  };
}

function buildLuckFlowSkeleton(rawFactPack = {}) {
  const facts = array(rawFactPack?.facts);
  const stemFact = facts.find((fact) => fact?.kind === "ten_god" && fact?.type === "stem_ten_god");
  const branchFact = facts.find((fact) => fact?.kind === "ten_god" && fact?.type === "branch_ten_god");
  const stemText = stemFact
    ? `大运天干${stemFact.char}为${stemFact.tenGod}，前段更偏外显主题与主动表现。`
    : "大运天干部分已完成基础排盘，具体取象等待重新生成。";
  const branchText = branchFact
    ? `大运地支${branchFact.char}主气为${branchFact.tenGod}，后段更偏环境承接与深层变化。`
    : "大运地支部分已完成基础排盘，具体取象等待重新生成。";

  return {
    stage: "luck",
    overallJudgment: "当前大运的基础事实已经通过校验。系统先保留八步分析流程，缺少独立规则支持的栏目不强行下结论。",
    stemPhase: {
      title: "天干前五年",
      phaseNote: "前段权重与外显主题，不代表后段完全失效。",
      summary: stemText,
      evidenceIds: stemFact?.id ? [stemFact.id] : [],
      ruleIds: [],
      positive: [],
      risks: [],
      advice: [],
    },
    branchPhase: {
      title: "地支后五年",
      phaseNote: "后段权重与深层承接，不代表前段完全不起作用。",
      summary: branchText,
      evidenceIds: branchFact?.id ? [branchFact.id] : [],
      ruleIds: [],
      positive: [],
      risks: [],
      advice: [],
    },
    assessment: {
      verdict: "mixed",
      label: "中性（调整）",
      summary: "当前只保留已确认的命盘与岁运事实，顺逆结论等待规则匹配完整后再细化。",
      evidenceIds: [],
      ruleIds: [],
      gains: ["保留可用结构，避免因局部缺证据否定整篇分析"],
      costs: ["部分栏目需要等待流年或更多规则触发后才能具体化"],
    },
    directions: {
      careerDirection: emptyDirection(),
      relationship: emptyDirection(),
      healthState: emptyDirection(),
    },
    actionAdvice: {
      advance: ["先沿已确认的大运主线推进可验证的现实事项"],
      control: ["避免把单一冲合直接扩写成具体事件"],
      avoidForNow: ["缺少独立证据的领域暂不下长期结论"],
    },
    transition: {
      summary: "换运前后以收尾、观察和准备为主，具体交接表现结合临近流年再看。",
      advice: [],
    },
    verificationQuestions: [],
  };
}

function emptyDirection() {
  return {
    summary: "本运在该方向暂未形成独立强象，先看原局底色，并等待流年进一步触发。",
    evidenceIds: [],
    ruleIds: [],
    positive: [],
    risks: [],
    advice: [],
  };
}

function renderPreflightFailure(prompt, stage) {
  const errors = array(prompt?.preflight?.errors);
  const warnings = array(prompt?.preflight?.warnings);
  return [
    "### 当前岁运事实校验未通过",
    "系统已经停止AI取象，避免在错误命盘或错误规则上继续生成结论。",
    "",
    ...errors.map((item) => `- 错误：${item}`),
    ...warnings.map((item) => `- 提醒：${item}`),
    "",
    renderFactOnlyFallback(prompt?.rawFactPack, stage),
  ].filter(Boolean).join("\n").trim();
}

function renderFactOnlyFallback(rawFactPack, stage) {
  if (!rawFactPack || typeof rawFactPack !== "object") return "";
  const stageLabel = rawFactPack?.stageLabel || { luck: "大运", year: "流年", month: "流月" }[stage] || "阶段";
  const target = rawFactPack?.target ?? {};
  const targetText = [
    target?.year ? `${target.year}年` : "",
    target?.flowMonthLabel,
    target?.ganZhi,
    target?.ageRange,
    target?.yearRange,
  ].filter(Boolean).join(" · ");
  const facts = array(rawFactPack?.facts).slice(0, 10);
  if (!facts.length && !targetText) return "";

  return [
    `### ${stageLabel}基础事实`,
    targetText || "当前阶段",
    "",
    ...facts.map((fact) => {
      if (fact.kind === "ten_god") {
        return `- ${fact.char}：${fact.tenGod}（${fact.relation}）`;
      }
      return `- ${fact.relation}：参与者 ${array(fact.participants).join("、") || "待复核"}，状态 ${fact.certainty === "conditional" ? "条件待定" : "直接成立"}`;
    }),
    "",
    "### 说明",
    "本次AI结构化取象没有通过事实与规则校验，因此没有生成推断性结论。请检查错误后重新生成。",
  ].join("\n").trim();
}

function isFatalConfigurationError(error) {
  const message = String(error?.message || "");
  return message.includes("未检测到本地 DeepSeek Key") || message.includes("401") || message.includes("Unauthorized");
}

function array(value) {
  return Array.isArray(value) ? value : value === undefined || value === null ? [] : [value];
}

function uniqueText(values) {
  return [...new Set(array(values).map((item) => String(item || "").trim()).filter(Boolean))];
}

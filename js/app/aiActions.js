import { readAiSettings } from "../services/ai/client/aiSettingsClient.js?v=20260613c";
import { buildLuckAiPrompt } from "../services/ai/transit/buildLuckAiPrompt.js";
import { buildMonthAiPrompt } from "../services/ai/transit/buildMonthAiPrompt.js";
import { buildYearAiPrompt } from "../services/ai/transit/buildYearAiPrompt.js";
import { buildNatalAiPrompt } from "../services/ai/natal/buildNatalAiPrompt.js";
import { generateWithDeepSeek } from "../services/ai/client/deepseekClient.js?v=20260613b";
import { generateStageAiReport, normalizeAiRequestError } from "../services/ai/transit/stageAiReportService.js";
import { repairTruncatedJson } from "../services/ai/contracts/stageAiReportContract.js";
import {
  guardNatalAiContent,
} from "../services/ai/natal/natalAiContentGuard.js";
import {
  normalizeNatalAiReport,
  validateNatalAiReport,
} from "../services/ai/natal/natalAiReportContract.js";
import { canUseAi } from "../services/activation/licenseState.js";

const AI_TIER_MESSAGE = "当前档位为基础版，不包含 AI 解读功能；如需开通请联系主控者升级为专业版。";

export function createAiActions({ store, renderBaseOnly }) {
  async function generateNatalAiNarrative() {
    // 防重闸门：已有请求在跑时拒绝再发，杜绝重复计费与状态互踩
    if (store.natalAiState?.loading) return;
    if (!canUseAi()) {
      store.natalAiState = { loading: false, text: "", error: AI_TIER_MESSAGE, status: "incomplete", incomplete: true };
      renderBaseOnly();
      return;
    }
    const previousStructured =
      store.natalAiState
        ?.structured ??
      null;

    const previousWarnings =
      Array.isArray(
        store.natalAiState
          ?.warnings,
      )
        ? store.natalAiState
            .warnings
        : [];

    store.natalAiState = {
      loading:
        true,

      text:
        "",

      error:
        "",

      structured:
        previousStructured,

      warnings:
        previousWarnings,
    };

    renderBaseOnly();

    try {
      const settings =
        readAiSettings({
          includeSecret:
            true,
        });

      const prompt =
        buildNatalAiPrompt({
          natalImageReport:
            store.state
              .natalImageReport,
        });

      globalThis
        .__lastNatalAiDebug = {
          trustedPack:
            prompt.trustedPack,

          evidenceIds:
            prompt.evidenceIds,

          attempts: [],

          rawResponse:
            "",

          normalizedResponse:
            null,
        };

      const outcome =
        await requestNatalAiReportWithRetry({
          settings,
          prompt,
        });

      globalThis
        .__lastNatalAiDebug = {
          ...globalThis
            .__lastNatalAiDebug,

          attempts:
            outcome.attempts,

          rawResponse:
            outcome.result
              .text,

          normalizedResponse:
            outcome.validated
              .structured,
        };

      store.natalAiState = {
        loading:
          false,

        status: "complete",
        incomplete: false,

        text:
          "",

        error:
          "",

        structured:
          outcome.validated
            .structured,

        warnings:
          uniqueText([
            ...outcome.validated
              .warnings,

            ...(
              outcome.retried
                ? [
                    "auto_retry_used",
                  ]
                : []
            ),
          ]),
      };
    } catch (error) {
      const message =
        error?.message ??
        "AI深度分析生成失败。";

      store.natalAiState = {
        loading:
          false,

        status: "incomplete",
        incomplete: true,

        text:
          "",

        error:
          previousStructured
            ? `${message} 已保留上一次成功报告。`
            : message,

        structured:
          previousStructured,

        warnings:
          previousWarnings,
      };
    }

    renderBaseOnly();
  }

async function generateLuckAiNarrative() {
    if (store.luckAiState?.loading) return;
    if (!canUseAi()) {
      store.luckAiState = { loading: false, text: "", error: AI_TIER_MESSAGE, status: "incomplete", incomplete: true };
      renderBaseOnly();
      return;
    }
    const previousStructured = store.luckAiState?.structured ?? null;
    store.luckAiState = {
      loading: true,
      text: "",
      error: "",
      structured: previousStructured,
    };
    renderBaseOnly();
    try {
      const settings = readAiSettings({ includeSecret: true });
      const prompt = buildLuckAiPrompt({
        baseBaziViewModel: store.state.baseBaziViewModel,
        natalImageReport: store.state.natalImageReport,
        luckImageReport: store.state.luckImageReport,
      });
      const outcome = await generateStageAiReport({
        settings,
        prompt,
        stage: "luck",
        generate: generateWithDeepSeek,
      });
      globalThis.__lastStageAiDebug = {
        stage: "luck",
        fallbackUsed: outcome.fallbackUsed,
        attempts: outcome.attempts,
        rawFactPack: prompt.rawFactPack,
        candidatePack: prompt.candidatePack,
        preflight: prompt.preflight,
        validation: outcome.validation ?? null,
        structured: outcome.structured ?? null,
        warnings: outcome.warnings || [],
      };
      store.luckAiState = {
        loading: false,
        text: outcome.text,
        error: outcome.error || "",
        status: outcome.status,
        incomplete: outcome.incomplete,
        structured: outcome.structured ?? null,
        warnings: outcome.warnings || [],
      };
    } catch (error) {
      store.luckAiState = {
        loading: false,
        text: "",
        error: error.message,
        status: "incomplete",
        incomplete: true,
        structured: previousStructured,
      };
    }
    renderBaseOnly();
  }

  /*
   * 命盘指纹：预解读去重的依据——同一张盘（出生信息+性别+地点+校正）
   * 已经生成过的报告不因重复点击"开始排盘"而重复请求。
   */
  function chartFingerprint() {
    const input = store.currentInput ?? {};
    return JSON.stringify([
      input.birthDate, input.birthTime, input.gender,
      input.calendarType, input.province, input.city, input.trueSolarTime,
    ]);
  }

  function maybeGeneratePreInterpretAi() {
    const scheduledState = store.state;
    const fingerprint = chartFingerprint();
    const shouldGenerateNatal = Boolean(
      store.currentInput.preInterpretNatalAi,
    );
    if (!shouldGenerateNatal) return;

    queueMicrotask(async () => {
      if (store.state !== scheduledState) return;

      // 指纹去重：同一张盘已有原局报告（或正在生成）时不重发
      const natalAlreadyDone =
        store.natalPreFingerprint === fingerprint &&
        (store.natalAiState?.structured || store.natalAiState?.loading);

      if (
        shouldGenerateNatal &&
        store.currentInput.preInterpretNatalAi &&
        !natalAlreadyDone
      ) {
        store.natalPreFingerprint = fingerprint;
        await generateNatalAiNarrative();
      }

    });
  }

  async function generateYearAiNarrative() {
    // 防重闸门：已有请求在跑时拒绝再发
    if (store.yearAiState?.loading) return;
    if (!canUseAi()) {
      store.yearAiState = { loading: false, text: "", error: AI_TIER_MESSAGE, status: "incomplete", incomplete: true };
      renderBaseOnly();
      return;
    }
    const generationId = ++store.yearAiGenerationId;
    const targetYear = store.state?.yearImageReport?.yearItem?.year;
    store.yearAiState = { loading: true, text: "", error: "", warnings: [] };
    renderBaseOnly();
    try {
      const settings = readAiSettings({ includeSecret: true });
      const prompt = buildYearAiPrompt({
        baseBaziViewModel: store.state.baseBaziViewModel,
        natalImageReport: store.state.natalImageReport,
        luckImageReport: store.state.luckImageReport,
        yearImageReport: store.state.yearImageReport,
      });
      const outcome = await generateStageAiReport({
        settings,
        prompt,
        stage: "year",
        generate: generateWithDeepSeek,
      });
      if (generationId !== store.yearAiGenerationId || targetYear !== store.state?.yearImageReport?.yearItem?.year) return;
      globalThis.__lastStageAiDebug = {
        stage: "year",
        fallbackUsed: outcome.fallbackUsed,
        attempts: outcome.attempts,
        rawFactPack: prompt.rawFactPack,
        candidatePack: prompt.candidatePack,
      };
      store.yearAiState = { loading: false, text: outcome.text, error: outcome.error || "", status: outcome.status, incomplete: outcome.incomplete, structured: outcome.structured ?? null, warnings: outcome.warnings || [] };
    } catch (error) {
      if (generationId !== store.yearAiGenerationId || targetYear !== store.state?.yearImageReport?.yearItem?.year) return;
      store.yearAiState = { loading: false, text: "", error: error.message, status: "incomplete", incomplete: true };
    }
    renderBaseOnly();
  }

  async function generateMonthAiNarrative() {
    if (store.monthAiState?.loading) return;
    if (!canUseAi()) {
      store.monthAiState = { loading: false, text: "", error: AI_TIER_MESSAGE, status: "incomplete", incomplete: true };
      renderBaseOnly();
      return;
    }
    store.monthAiState = { loading: true, text: "", error: "", warnings: [] };
    renderBaseOnly();
    try {
      const settings = readAiSettings({ includeSecret: true });
      const prompt = buildMonthAiPrompt({
        baseBaziViewModel: store.state.baseBaziViewModel,
        natalImageReport: store.state.natalImageReport,
        luckImageReport: store.state.luckImageReport,
        yearImageReport: store.state.yearImageReport,
        monthImageReport: store.state.monthImageReport,
      });
      const outcome = await generateStageAiReport({
        settings,
        prompt,
        stage: "month",
        generate: generateWithDeepSeek,
      });
      globalThis.__lastStageAiDebug = {
        stage: "month",
        fallbackUsed: outcome.fallbackUsed,
        attempts: outcome.attempts,
        rawFactPack: prompt.rawFactPack,
        candidatePack: prompt.candidatePack,
      };
      store.monthAiState = { loading: false, text: outcome.text, error: outcome.error || "", status: outcome.status, incomplete: outcome.incomplete, structured: outcome.structured ?? null, warnings: outcome.warnings || [] };
    } catch (error) {
      store.monthAiState = { loading: false, text: "", error: error.message, status: "incomplete", incomplete: true };
    }
    renderBaseOnly();
  }

  return {
    generateNatalAiNarrative,
    generateLuckAiNarrative,
    generateYearAiNarrative,
    maybeGeneratePreInterpretAi,
    generateMonthAiNarrative,
  };
}

/* ===== natal-ai-robust-json:start ===== */

async function requestNatalAiReportWithRetry({
  settings,
  prompt,
} = {}) {
  const attempts = [];
  let lastError = null;

  for (
    let attempt = 0;
    attempt < 2;
    attempt += 1
  ) {
    const attemptPrompt =
      attempt === 0
        ? prompt
        : buildNatalRetryPrompt(
            prompt,
          );

    let receivedResponse = false;
    try {
      const result =
        await generateWithDeepSeek({
          settings,

          prompt:
            attemptPrompt,
        });
      receivedResponse = true;

      attempts.push({
        attempt:
          attempt + 1,

        finishReason:
          result.finishReason,

        textLength:
          String(
            result.text ??
            "",
          ).length,

        usage:
          result.usage ??
          null,
      });

      if (
        result.finishReason ===
        "length"
      ) {
        lastError =
          new Error(
            "AI返回内容被截断。",
          );

        continue;
      }

      const validated =
        validateNatalAiResult({
          text:
            result.text,

          allowedEvidenceRefs:
            prompt.evidenceIds,

          guardEvidencePack:
            prompt.trustedPack,
        });

      if (
          validated.structured &&
          validated.valid
        ) {
        return {
          result,
          validated,
          attempts,

          retried:
            attempt > 0,
        };
      }

      lastError =
        new Error(
          "AI返回的JSON缺少完整正文。",
        );
    } catch (error) {
      lastError =
        error;

      attempts.push({
        attempt:
          attempt + 1,

        error:
          error?.message ??
          "unknown_error",
      });

      if (!receivedResponse) {
        throw normalizeAiRequestError(error);
      }

      if (
        isFatalAiConfigurationError(
          error,
        )
      ) {
        break;
      }
    }
  }

  if (
    isFatalAiConfigurationError(
      lastError,
    )
  ) {
    throw lastError;
  }

  throw new Error(
    "本次AI返回格式异常，系统已自动重试一次但仍未成功，请稍后再试。",
  );
}

function buildNatalRetryPrompt(
  prompt = {},
) {
  return {
    ...prompt,

    maxTokens:
      Math.max(
        Number(
          prompt.maxTokens,
        ) || 0,
        8192,
      ),

    system: [
      prompt.system,

      "",
      "JSON格式纠错要求：",
      "上一轮输出未形成可解析的完整JSON。",
      "这一次必须从左大括号开始，到右大括号结束。",
      "不得使用Markdown代码块，不得在JSON前后添加解释。",
      "必须完整提供overview和sections。",
      "sections必须包含overall、personality、learning、career、wealth、relationship、family、expression、wellbeing九个固定key。",
      "每个section必须包含title、summary、advantage、cost、advice和evidenceRefs。",
      "不得把完整报告重新塞入overview.summary。",
      "必须完整提供summaryAdvice和reviewQuestions。",
      "summaryAdvice必须包含headline、summary、正好3条priorities、caution和evidenceRefs。",
      "每条priority必须包含title、action、reason和evidenceRefs。",
      "reviewQuestions必须包含3至5条，每条具有domain、question、reviewFocus和evidenceRefs。",
    ].join("\n"),
  };
}

function hasRenderableNatalContent(
  report = {},
) {
  if (
    textValue(
      report.text,
    ) ||
    textValue(
      report.overview
        ?.summary,
    ) ||
    textValue(
      report.coreMechanism
        ?.synthesis,
    )
  ) {
    return true;
  }

  const themeHasText =
    Array.isArray(
      report.lifeThemes,
    ) &&
    report.lifeThemes.some(
      (theme) =>
        textValue(
          theme?.summary,
        ) ||
        textValue(
          theme?.content,
        ),
    );

  if (themeHasText) {
    return true;
  }

  return (
    Array.isArray(
      report.actions,
    ) &&
    report.actions.some(
      (item) =>
        textValue(
          item?.action,
        ) ||
        textValue(
          item?.content,
        ),
    )
  );
}

function isFatalAiConfigurationError(
  error,
) {
  const message =
    String(
      error?.message ??
      "",
    );

  return (
    message.includes(
      "未检测到本地 DeepSeek Key",
    ) ||
    message.includes(
      "401",
    ) ||
    message.includes(
      "Unauthorized",
    )
  );
}

/* ===== natal-ai-robust-json:end ===== */

function validateNatalAiResult({
  text = "",
  allowedEvidenceRefs = [],
  guardEvidencePack = {},
} = {}) {
  const warnings = [];

  const allowedRefs =
    new Set(
      Array.isArray(
        allowedEvidenceRefs,
      )
        ? allowedEvidenceRefs
        : [],
    );

  const parsed =
    parseJsonObject(text);

  if (!parsed) {
    return {
      structured: null,

      warnings: [
        "ai_result_not_structured_json",
      ],
    };
  }

  const sanitized =
    sanitizeAiResultNode(
      parsed,
      {
        allowedRefs,
        warnings,
        path: "root",
      },
    );

  const normalized =
    normalizeNatalAiReport(
      sanitized,
    );

  const guarded =
    guardNatalAiContent({
      report:
        normalized,

      evidencePack:
        guardEvidencePack,
    });

  const structured =
    guarded.report;

  const structureValidation =
    validateNatalAiReport(
      structured,
    );

  warnings.push(
    ...structureValidation
      .errors
      .map(
        (error) =>
          `invalid_natal_report:${error}`,
      ),
  );
  warnings.push(
    ...guarded.warnings,
  );

  return {
    structured,

    valid:
      structureValidation.ok,

    warnings:
      uniqueText([
        ...warnings,
        ...(
          structured
            .warnings ??
          []
        ),
      ]),
  };
}

function sanitizeAiResultNode(
  value,
  {
    allowedRefs,
    warnings,
    path,
  },
) {
  if (Array.isArray(value)) {
    return value
      .map(
        (item, index) =>
          sanitizeAiResultNode(
            item,
            {
              allowedRefs,
              warnings,
              path:
                `${path}[${index}]`,
            },
          ),
      )
      .filter(
        (item) =>
          item !== undefined &&
          item !== null,
      );
  }

  if (
    value &&
    typeof value ===
      "object"
  ) {
    return Object.fromEntries(
      Object.entries(value)
        .map(
          ([key, item]) => {
            if (
              key ===
              "evidenceRefs"
            ) {
              const requestedRefs =
                uniqueText(item);

              const validRefs =
                requestedRefs.filter(
                  (ref) =>
                    allowedRefs.has(
                      ref,
                    ),
                );

              if (
                requestedRefs.length &&
                !validRefs.length
              ) {
                warnings.push(
                  `invalid_evidence_refs:${path}`,
                );
              }

              return [
                key,
                validRefs,
              ];
            }

            return [
              key,
              sanitizeAiResultNode(
                item,
                {
                  allowedRefs,
                  warnings,
                  path:
                    `${path}.${key}`,
                },
              ),
            ];
          },
        ),
    );
  }

  if (
    typeof value ===
    "string"
  ) {
    return value.trim();
  }

  return value;
}

function normalizeNatalDeepAnalysisResult(
  result = {},
  warnings = [],
) {
  const overview =
    normalizeObjectSection(
      result.overview,
    );

  const coreMechanism =
    normalizeObjectSection(
      result.coreMechanism,
    );

  coreMechanism.steps =
    normalizeObjectRows(
      coreMechanism.steps,
    );

  const normalized = {
    version:
      textValue(
        result.version,
      ) ||
      "bazi-deep-analysis-result-v1",

    scope:
      "natal",

    title:
      textValue(
        result.title,
      ) ||
      "出生原局深度分析",

    confidence:
      normalizeAiConfidence(
        result.confidence,
      ),

    overview,

    coreMechanism,

    strengths:
      normalizeObjectRows(
        result.strengths,
      ),

    repeatingPatterns:
      normalizeObjectRows(
        result.repeatingPatterns,
      ),

    lifeThemes:
      normalizeObjectRows(
        result.lifeThemes,
      ).map(
        (theme) => ({
          ...theme,

          treatment:
            normalizeThemeTreatment(
              theme.treatment,
            ),

          positive:
            normalizeTextRows(
              theme.positive,
            ),

          pressure:
            normalizeTextRows(
              theme.pressure,
            ),
        }),
      ),

    conditionalInsights:
      normalizeObjectRows(
        result.conditionalInsights,
      ).map(
        (item) => ({
          ...item,

          conditions:
            normalizeTextRows(
              item.conditions,
            ),

          counterEvidence:
            normalizeTextRows(
              item.counterEvidence,
            ),
        }),
      ),

    realityChecks:
      normalizeObjectRows(
        result.realityChecks,
      ),

    actions:
      normalizeObjectRows(
        result.actions,
      ),

    boundaries:
      normalizeTextRows(
        result.boundaries,
      ),

    warnings:
      normalizeTextRows(
        result.warnings,
      ),
  };

  if (
    !textValue(
      overview.headline,
    ) &&
    !textValue(
      overview.summary,
    )
  ) {
    warnings.push(
      "ai_overview_missing",
    );
  }

  if (
    !coreMechanism
      .steps.length &&
    !textValue(
      coreMechanism.synthesis,
    )
  ) {
    warnings.push(
      "ai_core_mechanism_missing",
    );
  }

  if (
    !normalized
      .lifeThemes.length
  ) {
    warnings.push(
      "ai_life_themes_missing",
    );
  }

  return normalized;
}

function normalizeObjectSection(
  value,
) {
  if (
    typeof value ===
    "string"
  ) {
    return {
      summary:
        value.trim(),
    };
  }

  if (
    value &&
    typeof value ===
      "object" &&
    !Array.isArray(value)
  ) {
    return {
      ...value,

      evidenceRefs:
        normalizeTextRows(
          value.evidenceRefs,
        ),
    };
  }

  return {
    evidenceRefs: [],
  };
}

function normalizeObjectRows(
  value,
) {
  return (
    Array.isArray(value)
      ? value
      : []
  )
    .filter(
      (item) =>
        item &&
        typeof item ===
          "object" &&
        !Array.isArray(item),
    )
    .map(
      (item) => ({
        ...item,

        evidenceRefs:
          normalizeTextRows(
            item.evidenceRefs,
          ),
      }),
    );
}

function normalizeTextRows(
  value,
) {
  return uniqueText(
    Array.isArray(value)
      ? value
      : (
          value
            ? [value]
            : []
        ),
  );
}

function normalizeAiConfidence(
  value,
) {
  const normalized =
    textValue(value);

  return [
    "high",
    "medium",
    "low",
  ].includes(normalized)
    ? normalized
    : "medium";
}

function normalizeThemeTreatment(
  value,
) {
  const normalized =
    textValue(value);

  return [
    "standalone",
    "integrated",
    "brief",
  ].includes(normalized)
    ? normalized
    : "integrated";
}

function textValue(
  value,
) {
  return typeof value ===
    "string"
    ? value.trim()
    : "";
}

function parseJsonObject(
  text,
) {
  const raw =
    unwrapJsonCodeFence(
      text,
    )
      .replace(
        /^\uFEFF/,
        "",
      )
      .trim();

  const jsonStart = raw.indexOf("{");
  const candidates =
    uniqueText([
      raw,

      extractFirstJsonObject(
        raw,
      ),

      // 截断修复候选：输出被截断时丢弃残缺尾部并闭合括号
      (jsonStart >= 0 && repairTruncatedJson(raw.slice(jsonStart))) || "",
    ]);

  for (
    const candidate of
    candidates
  ) {
    if (
      !candidate.startsWith(
        "{",
      )
    ) {
      continue;
    }

    try {
      const parsed =
        JSON.parse(
          candidate,
        );

      if (
        parsed &&
        typeof parsed ===
          "object" &&
        !Array.isArray(
          parsed,
        )
      ) {
        return parsed;
      }
    } catch {
      /*
       * 当前候选不是完整JSON，
       * 继续尝试下一个候选。
       */
    }
  }

  return null;
}

function unwrapJsonCodeFence(
  text,
) {
  const raw =
    String(
      text ??
      "",
    ).trim();

  const match =
    /^```(?:json)?\s*([\s\S]*?)\s*```$/i
      .exec(raw);

  return match
    ? match[1].trim()
    : raw;
}

function extractFirstJsonObject(
  text = "",
) {
  const raw =
    String(text);

  const start =
    raw.indexOf(
      "{",
    );

  if (start < 0) {
    return "";
  }

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (
    let index = start;
    index < raw.length;
    index += 1
  ) {
    const char =
      raw[index];

    if (inString) {
      if (escaped) {
        escaped = false;
        continue;
      }

      if (char === "\\") {
        escaped = true;
        continue;
      }

      if (char === '"') {
        inString = false;
      }

      continue;
    }

    if (char === '"') {
      inString = true;
      continue;
    }

    if (char === "{") {
      depth += 1;
      continue;
    }

    if (char === "}") {
      depth -= 1;

      if (depth === 0) {
        return raw
          .slice(
            start,
            index + 1,
          )
          .trim();
      }
    }
  }

  return "";
}

function uniqueText(items) {
  return [
    ...new Set(
      (Array.isArray(items) ? items : [])
        .map((item) =>
          String(item ?? "").trim(),
        )
        .filter(Boolean),
    ),
  ].sort();
}

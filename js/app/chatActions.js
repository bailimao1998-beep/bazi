
import { readAiSettings } from "../services/ai/client/aiSettingsClient.js?v=20260613c";
import { buildChatPrompt } from "../services/ai/chat/buildChatPrompt.js";
import {
  buildChatRepairPrompt,
  sanitizeChatResponse,
  sanitizeUserFacingTerminology,
  validateChatResponse,
} from "../services/ai/guards/chatResponseGuard.js";
import {
  buildChatContextPlan,
} from "../services/ai/chat/buildChatContextPlan.js";
import {
  selectChatImagery,
} from "../services/ai/chat/selectChatImagery.js";
import {
  buildImageryRulePack,
} from "../domain/shared/imagery/buildImageryRulePack.js";
import { generateWithDeepSeek } from "../services/ai/client/deepseekClient.js?v=20260613b";
import { canUseAi, isMaster } from "../services/activation/licenseState.js";
import { loadMasterRules } from "../services/activation/masterContent.js";
import { buildLuckImageReport } from "../domain/transit/reports/buildLuckImageReport.js";
import { buildYearImageReport } from "../domain/transit/reports/buildYearImageReport.js";
import { buildMonthImageReport } from "../domain/transit/reports/buildMonthImageReport.js";
import { buildMarriageTimingReview, resolveMarriageReviewScope } from "../application/marriageTimingReview.js";
import { buildLifetimeTimingReview, readTimingBirthYear, resolveLifetimeTimingRequest, resolveLifetimeTimingScope } from "../application/lifetimeTimingReview.js";
import { getCurrentTransitSelection } from "../domain/transit/currentTransitSelection.js";
import {
  buildRequestedYearReports,
  buildYearSearchPlan,
  detectChatIntent,
} from "./yearQuestionUtils.js";

export function createChatActions({
  store,
  renderBaseOnly,
  renderChatOnly,
  renderChatStream,
}) {
  // 流式增量只重渲聊天面板，避免整页重绘造成卡顿
  const renderChat = renderChatOnly ?? renderBaseOnly;
  // 增量更新优先：只替换生成中的文字块，滚动不被打断
  const renderStream = renderChatStream ?? renderChat;

  // 流式预览：规则审计注释块（<!-- RULE_AUDIT ... -->）不给用户看
  function sanitizeStreamingPreview(text) {
    const raw = String(text ?? "");
    const auditStart = raw.indexOf("<!--");
    return sanitizeUserFacingTerminology(auditStart >= 0 ? raw.slice(0, auditStart) : raw).trimEnd();
  }

  async function askAiQuestion(
    question,
  ) {
    const trimmedQuestion =
      String(
        question ??
        "",
      ).trim();

    if (
      !trimmedQuestion
    ) {
      return;
    }

    // 防重闸门：上一个问题还在生成时不接受新请求
    if (store.chatState?.loading) {
      return;
    }

    if (!canUseAi()) {
      store.chatState = {
        ...store.chatState,
        question: trimmedQuestion,
        loading: false,
        error: "当前档位为基础版，不包含 AI 问答功能；如需开通请联系主控者升级为专业版。",
      };
      renderBaseOnly();
      return;
    }

    store.chatState = {
      ...store.chatState,
      question:
        trimmedQuestion,
      loading:
        true,
      error:
        "",
    };

    renderBaseOnly();

    function completeAnswer(answer) {
      store.chatState = {
        question: "",
        loading: false,
        error: "",
        messages: [...(store.chatState.messages ?? []), { question: trimmedQuestion, answer }].slice(-8),
      };
    }

    try {
      const marriageScope = resolveMarriageReviewScope(trimmedQuestion);
      const timingDomains = resolveLifetimeTimingRequest(trimmedQuestion);
      const marriageOnly = marriageScope && !timingDomains.some((domain) => domain !== "marriage" && domain !== "relationshipChange");
      if (marriageOnly || timingDomains.length) {
        const currentYear = getCurrentTransitSelection().targetYear;
        const birthYear = readTimingBirthYear(store.state);
        const plan = buildYearSearchPlan({
          question: trimmedQuestion,
          baseYear: currentYear,
          birthYear,
          maxExplicitYears: 201,
          maxExplicitYear: 2299,
        });
        const years = plan.mode === "explicit" ? plan.years : [];
        if (!years.length && /那年|这一年|目标年份/.test(trimmedQuestion) && Number.isInteger(store.currentInput?.targetYear)) {
          years.push(store.currentInput.targetYear);
        }
        const answer = marriageOnly
          ? buildMarriageTimingReview({ workspace: store.state, scope: marriageScope, currentYear, years })
          : buildLifetimeTimingReview({
            workspace: store.state,
            domains: timingDomains,
            question: trimmedQuestion,
            scope: resolveLifetimeTimingScope(trimmedQuestion),
            currentYear,
            years,
          });
        completeAnswer(answer);
        renderBaseOnly();
        return;
      }

      const settings =
        readAiSettings({
          includeSecret:
            true,
        });

      const chatIntent =
        detectChatIntent(
          trimmedQuestion,
        );

      const birthYear =
        firstFiniteNumber([
          store.state
            .chart
            ?.input
            ?.year,
          store.state
            .chart
            ?.input
            ?.birthYear,
          store.state
            .baseBaziViewModel
            ?.birthInfo
            ?.year,
        ]);

      const targetYear =
        firstFiniteNumber([
          store.currentInput
            ?.targetYear,
          store.state
            .chart
            ?.input
            ?.targetYear,
          new Date()
            .getFullYear(),
        ]);

      const selectedMonth =
        firstFiniteNumber([
          store.currentInput
            ?.selectedMonth,
          store.state
            .chart
            ?.input
            ?.selectedMonth,
          1,
        ]);

      const yearSearchPlan =
        buildYearSearchPlan({
          question:
            trimmedQuestion,

          baseYear:
            targetYear,

          birthYear,

          luckItems:
            store.state
              .luckImageReport
              ?.luckItems ??
            [],
        });

      const requestedYears =
        yearSearchPlan.years;

      const requestedYearReports =
        buildRequestedYearReports({
          years:
            requestedYears,
          state:
            store.state,
          buildLuckImageReport,
          buildYearImageReport,
        });

      const targetYearReport =
        resolveTargetYearReport({
          requestedYearReports,
          fallbackLuckImageReport:
            store.state
              .luckImageReport,
          fallbackYearImageReport:
            store.state
              .yearImageReport,
          targetYear,
        });

      let contextPlan =
        buildChatContextPlan({
          question:
            trimmedQuestion,

          chatIntent,

          requestedYears,

          yearSearchPlan,

          chartAvailable:
            Boolean(
              store.state
                .chart &&
              store.state
                .natalImageReport,
            ),

          monthReportsAvailable:
            hasTwelveMonthReports({
              reports:
                store.state
                  .monthImageReports,
              targetYear:
                targetYearReport
                  .year ??
                targetYear,
            }),

          targetYear:
            targetYearReport
              .year ??
            targetYear,

          selectedMonth,
        });

      const resolvedMonthReports =
        contextPlan
          ?.include
          ?.monthBasics
          ? buildMonthReportsOnDemand({
              state:
                store.state,

              targetYear:
                targetYearReport
                  .year ??
                targetYear,

              existingReports:
                store.state
                  .monthImageReports,

              fallbackLuckImageReport:
                targetYearReport
                  .luckImageReport,

              fallbackYearImageReport:
                targetYearReport
                  .yearImageReport,
            })
          : [];

      const resolvedMonthReport =
        resolveSelectedMonthReport({
          reports:
            resolvedMonthReports,

          fallback:
            store.state
              .monthImageReport,

          targetYear:
            targetYearReport
              .year ??
            targetYear,

          selectedMonth,
        });

      contextPlan = {
        ...contextPlan,

        availability: {
          ...contextPlan
            .availability,

          monthReports:
            hasTwelveMonthReports({
              reports:
                resolvedMonthReports,
              targetYear:
                targetYearReport
                  .year ??
                targetYear,
            }),
        },
      };

      const selectedImagery =
        selectChatImagery({
          plan:
            contextPlan,

          natalImageReport:
            store.state
              .natalImageReport,

          luckImageReport:
            targetYearReport
              .luckImageReport ??
            store.state
              .luckImageReport,

          yearImageReport:
            targetYearReport
              .yearImageReport ??
            store.state
              .yearImageReport,

          monthImageReport:
            resolvedMonthReport,

          monthImageReports:
            resolvedMonthReports,

          requestedYearReports,
        });

      const imageryRulePack =
        buildImageryRulePack({
          question:
            trimmedQuestion,

          plan:
            contextPlan,

          natalImageReport:
            store.state
              .natalImageReport,

          luckImageReport:
            targetYearReport
              .luckImageReport ??
            store.state
              .luckImageReport,

          yearImageReport:
            targetYearReport
              .yearImageReport ??
            store.state
              .yearImageReport,

          monthImageReport:
            resolvedMonthReport,

          monthImageReports:
            resolvedMonthReports,

          requestedYearReports,

          selectedImagery,

          // master 档：注入解密后的高风险受限规则，供AI谨慎引用。
          restrictedRules:
            isMaster()
              ? await loadMasterRules()
              : [],
        });

      const prompt =
        buildChatPrompt({
          question:
            trimmedQuestion,

          natalImageReport:
            store.state
              .natalImageReport,

          luckImageReport:
            targetYearReport
              .luckImageReport ??
            store.state
              .luckImageReport,

          yearImageReport:
            targetYearReport
              .yearImageReport ??
            store.state
              .yearImageReport,

          monthImageReport:
            resolvedMonthReport,

          monthImageReports:
            resolvedMonthReports,

          chatIntent,

          requestedYears,

          requestedYearReports,

          yearSearchPlan,

          contextPlan,

          selectedImagery,

          imageryRulePack,

          chatHistory:
            store.chatState
              .messages,

          chart:
            store.state
              .chart,

          baseBaziViewModel:
            store.state
              .baseBaziViewModel,

          currentInput:
            store.currentInput,
        });

      // 流式渲染节流：一帧内的多个增量合并成一次渲染，避免逐字重解析整段回答造成滚动卡顿。
      let pendingStreamText = null;
      let streamRenderScheduled = false;
      const scheduleStreamRender = () => {
        if (streamRenderScheduled) return;
        streamRenderScheduled = true;
        const raf =
          globalThis.requestAnimationFrame ??
          ((cb) => globalThis.setTimeout(cb, 16));
        raf(() => {
          streamRenderScheduled = false;
          if (pendingStreamText == null) return;
          store.chatState = {
            ...store.chatState,
            streamingAnswer:
              sanitizeStreamingPreview(pendingStreamText),
          };
          pendingStreamText = null;
          renderStream();
        });
      };

      const firstResult =
        await generateWithDeepSeek({
          settings,
          prompt,

          /*
           * 流式输出：边生成边显示（顺序不变，仍是直接回答先出）；
           * 完成后照常走校验与修复，最终成稿与非流式完全一致。
           */
          onDelta: (fullText) => {
            // 只记录最新全文，渲染交给下一帧统一处理（合并高频增量）。
            pendingStreamText = fullText;
            scheduleStreamRender();
          },
        });

      if (["length", "max_tokens", "content_filter"].includes(firstResult.finishReason)) {
        throw new Error("本次回答在完成前被中断，未保存到正常历史。请缩短问题后重新发送。");
      }
      const firstValidation =
        validateChatResponse({
          text:
            firstResult.text,
          prompt,
        });

      let finalText =
        firstResult.text;

      const attempts = [
        {
          attempt:
            1,

          violations:
            firstValidation
              .violations,

          finishReason:
            firstResult
              .finishReason ??
            null,

          ruleAuditClaimCount:
            Array.isArray(
              firstValidation
                .ruleAudit
                ?.claims,
            )
              ? firstValidation
                  .ruleAudit
                  .claims
                  .length
              : 0,
        },
      ];

      if (
        !firstValidation.valid
      ) {
        const repairPrompt =
          buildChatRepairPrompt({
            basePrompt:
              prompt,

            draft:
              firstResult.text,

            violations:
              firstValidation
                .violations,
          });

        const repairResult =
          await generateWithDeepSeek({
            settings,
            prompt:
              repairPrompt,
          });

        if (["length", "max_tokens", "content_filter"].includes(repairResult.finishReason)) {
          throw new Error("本次回答在完成前被中断，未保存到正常历史。请缩短问题后重新发送。");
        }
        const repairValidation =
          validateChatResponse({
            text:
              repairResult.text,
            prompt,
          });

        attempts.push({
          attempt:
            2,

          violations:
            repairValidation
              .violations,

          finishReason:
            repairResult
              .finishReason ??
            null,

          ruleAuditClaimCount:
            Array.isArray(
              repairValidation
                .ruleAudit
                ?.claims,
            )
              ? repairValidation
                  .ruleAudit
                  .claims
                  .length
              : 0,
        });

        finalText =
          repairValidation.valid
            ? repairResult.text
            : sanitizeChatResponse({
                text:
                  repairResult.text,
                prompt,
              });
      }

      finalText =
        sanitizeChatResponse({
          text:
            finalText,
          prompt,
        });

      globalThis
        .__lastChatAiDebug = {
          chatIntent,

          requestedYears,

          yearSearchPlan,

          contextPlan,

          selectedImagery,

          imageryRulePack: {
            version:
              imageryRulePack.version,

            matchedRuleIds:
              imageryRulePack
                .matchedRuleIds,

            sourceSummary:
              imageryRulePack
                .sourceSummary,
          },

          dataMode:
            "hybrid_facts_plus_selected_imagery_plus_rule_kb",

          ruleConstraintMode:
            imageryRulePack
              ?.ruleConstraint
              ?.mode ??
            "open",

          reasoningMode:
            "rule_guided_decisive",

          attempts,

          promptPayload:
            safeParseJson(
              prompt.user,
            ),
        };

      completeAnswer(finalText);
    } catch (
      error
    ) {
      store.chatState = {
        ...store.chatState,
        loading:
          false,
        streamingAnswer:
          "",
        error:
          error.message,
      };
    }

    renderBaseOnly();
  }

  return {
    askAiQuestion,
  };
}

function resolveTargetYearReport({
  requestedYearReports,
  fallbackLuckImageReport,
  fallbackYearImageReport,
  targetYear,
} = {}) {
  const reports =
    Array.isArray(
      requestedYearReports,
    )
      ? requestedYearReports
      : [];

  const exact =
    reports.find(
      (item) =>
        Number(
          item?.year,
        ) ===
        Number(
          targetYear,
        ),
    );

  const first =
    exact ??
    reports[0] ??
    null;

  return {
    year:
      first?.year ??
      fallbackYearImageReport
        ?.yearItem
        ?.year ??
      targetYear,

    luckImageReport:
      first
        ?.luckImageReport ??
      fallbackLuckImageReport,

    yearImageReport:
      first
        ?.yearImageReport ??
      fallbackYearImageReport,
  };
}

function buildMonthReportsOnDemand({
  state,
  targetYear,
  existingReports,
  fallbackLuckImageReport,
  fallbackYearImageReport,
} = {}) {
  if (
    hasTwelveMonthReports({
      reports:
        existingReports,
      targetYear,
    })
  ) {
    return existingReports
      .filter(
        (report) =>
          Number(
            report
              ?.monthItem
              ?.year,
          ) ===
          Number(
            targetYear,
          ),
      )
      .sort(
        compareMonthReports,
      );
  }

  if (
    !state?.chart ||
    !state
      ?.baseBaziViewModel ||
    !state
      ?.natalImageReport
  ) {
    return [];
  }

  const luckImageReport =
    fallbackLuckImageReport ??
    buildLuckImageReport({
      chart:
        state.chart,

      baseBaziViewModel:
        state
          .baseBaziViewModel,

      natalImageReport:
        state
          .natalImageReport,

      targetYear,
    });

  const yearImageReport =
    fallbackYearImageReport ??
    buildYearImageReport({
      chart:
        state.chart,

      baseBaziViewModel:
        state
          .baseBaziViewModel,

      natalImageReport:
        state
          .natalImageReport,

      luckImageReport,

      targetYear,
    });

  return Array.from(
    {
      length:
        12,
    },
    (
      _,
      index,
    ) =>
      buildMonthImageReport({
        chart:
          state.chart,

        baseBaziViewModel:
          state
            .baseBaziViewModel,

        natalImageReport:
          state
            .natalImageReport,

        luckImageReport,

        yearImageReport,

        targetYear,

        selectedMonth:
          index +
          1,
      }),
  ).sort(
    compareMonthReports,
  );
}

function resolveSelectedMonthReport({
  reports,
  fallback,
  targetYear,
  selectedMonth,
} = {}) {
  const matched =
    (
      Array.isArray(
        reports,
      )
        ? reports
        : []
    ).find(
      (report) =>
        Number(
          report
            ?.monthItem
            ?.year,
        ) ===
          Number(
            targetYear,
          ) &&
        Number(
          report
            ?.monthItem
            ?.month ??
          report
            ?.monthItem
            ?.flowMonthIndex,
        ) ===
          Number(
            selectedMonth,
          ),
    );

  if (
    matched
  ) {
    return matched;
  }

  const fallbackYear =
    Number(
      fallback
        ?.monthItem
        ?.year,
    );

  const fallbackMonth =
    Number(
      fallback
        ?.monthItem
        ?.month ??
      fallback
        ?.monthItem
        ?.flowMonthIndex,
    );

  if (
    fallback &&
    fallbackYear ===
      Number(
        targetYear,
      ) &&
    fallbackMonth ===
      Number(
        selectedMonth,
      )
  ) {
    return fallback;
  }

  return null;
}

function hasTwelveMonthReports({
  reports,
  targetYear,
} = {}) {
  const months =
    new Set(
      (
        Array.isArray(
          reports,
        )
          ? reports
          : []
      )
        .filter(
          (report) =>
            Number(
              report
                ?.monthItem
                ?.year,
            ) ===
            Number(
              targetYear,
            ),
        )
        .map(
          (report) =>
            Number(
              report
                ?.monthItem
                ?.month ??
              report
                ?.monthItem
                ?.flowMonthIndex,
            ),
        )
        .filter(
          (month) =>
            Number.isFinite(
              month,
            ) &&
            month >=
              1 &&
            month <=
              12,
        ),
    );

  return months.size ===
    12;
}

function compareMonthReports(
  left,
  right,
) {
  return Number(
    left
      ?.monthItem
      ?.month ??
    left
      ?.monthItem
      ?.flowMonthIndex ??
    0,
  ) -
  Number(
    right
      ?.monthItem
      ?.month ??
    right
      ?.monthItem
      ?.flowMonthIndex ??
    0,
  );
}

function firstFiniteNumber(
  items,
) {
  const matched =
    (
      Array.isArray(
        items,
      )
        ? items
        : []
    )
      .map(Number)
      .find(
        Number.isFinite,
      );

  return matched ??
    null;
}

function safeParseJson(
  value,
) {
  try {
    return JSON.parse(
      String(
        value ??
        "{}",
      ),
    );
  } catch {
    return null;
  }
}

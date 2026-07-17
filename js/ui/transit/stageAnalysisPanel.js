import { renderAiText } from "../shared/aiTextRenderer.js";
import { renderLuckFlowReport } from "./luckFlowRenderer.js";
import { renderMonthFlowReport, renderYearFlowReport } from "./yearMonthFlowRenderer.js";
import { buildStageAdvice as buildStageAdviceResult } from "../../domain/transit/advice/stageAdviceEngine.js";
import {
  buildLuckEvidencePack,
  buildMonthEvidencePack,
  buildYearEvidencePack,
} from "../../domain/shared/evidence/evidencePackBuilder.js";
import { buildLocalNarrative } from "../../domain/shared/evidence/narrativeBuilder.js";
import { escapeHtml } from "../../shared/html.js";
import { buildStagePresentationModel } from "../../domain/transit/buildStagePresentationModel.js";
import { buildStageRulePack } from "../../domain/transit/buildStageRulePack.js";

export function renderStageAnalysisPanel(root, {
  title,
  description,
  report,
  stage = "luck",
  aiState = {},
  aiTitle = "AI 分析",
  aiButton = "生成 AI 分析",
  selector,
  evidenceContext = {},
  masterHits = [],
  onGenerateAi,
  onSelectStageValue,
} = {}) {
  if (!root) return;
  const item = pickStageItem(report, stage);
  const hasReport = Boolean(item?.ganZhi || report);
  const selectorHtml = renderStageLocalSelector(selector);

  root.innerHTML = `
    <div class="stage-analysis-header">
      <div>
        <h2>${escapeHtml(title || "阶段分析")}</h2>
        <p>${escapeHtml(description || "围绕当前选中的阶段展开取象与 AI 分析。")}</p>
      </div>
      ${selectorHtml ? `<div class="stage-analysis-tools">${selectorHtml}</div>` : ""}
    </div>
    ${typeof onGenerateAi === "function" ? `<section class="stage-ai-collapse stage-ai-primary" aria-label="${escapeHtml(title || "阶段分析")} AI 解读">
      ${renderAiCollapse({
        stage,
        title: aiTitle,
        button: aiButton,
        state: aiState,
        hasReport,
      })}
    </section>` : ""}
    <section class="stage-image-content stage-image-content-${stage}">
      ${hasReport ? renderStageImageCards(report, item, stage, evidenceContext, masterHits) : `<p class="muted">等待基础排盘后生成取象内容。</p>`}
    </section>
  `;

  root.querySelector("[data-stage-ai-generate]")?.addEventListener("click", () => onGenerateAi?.());
  root.querySelector("[data-stage-selector]")?.addEventListener("change", (event) => {
    onSelectStageValue?.(event.currentTarget.value);
  });
}

const STAGE_SCOPE_LABEL = { luck: "本运", year: "本年", month: "本月" };
const CERTAINTY_LABEL = {
  structurally_supported: "结构支持",
  conditional: "条件成立",
  tendency: "倾向参考",
};

/*
 * master 档专属：当前岁运引动原局高风险结构时的内参提示。
 * 只出标题与表达上限，完整卡片见原局主控专区。
 */
function renderStageMasterHits(masterHits = [], stage = "luck") {
  const rules = Array.isArray(masterHits) ? masterHits : [];
  if (!rules.length) return "";
  const scopeLabel = STAGE_SCOPE_LABEL[stage] ?? "本阶段";

  return `
    <section class="stage-master-hits">
      <p class="master-risk-notice">${escapeHtml(scopeLabel)}引动以下高风险结构（师傅内参，非对客文案；完整卡片见原局主控专区）：</p>
      <ul>
        ${rules.map((rule) => {
          const bookLine = Array.isArray(rule.requires) && rule.requires.length
            ? String(rule.requires[0]).slice(0, 80)
            : "";
          return `
          <li>
            <strong>${escapeHtml(rule.title ?? "")}</strong>
            ${Array.isArray(rule.matchedBasis) && rule.matchedBasis.length
              ? `<p class="master-hit-basis">本盘命中：${escapeHtml(rule.matchedBasis.join("、"))}</p>` : ""}
            ${bookLine
              ? `<p class="master-hit-rule">书本口径：${escapeHtml(bookLine)}${String(rule.requires[0]).length > 80 ? "…" : ""}</p>` : ""}
            ${Array.isArray(rule.advice) && rule.advice.length
              ? `<p class="master-hit-cap">对客表达上限：${escapeHtml(rule.advice[0])}</p>` : ""}
          </li>
        `;
        }).join("")}
      </ul>
    </section>
  `;
}

function renderStageLocalSelector(selector = {}) {
  const options = Array.isArray(selector?.options) ? selector.options : [];
  if (!options.length) return "";

  const value = String(selector.value ?? "");
  const label = selector.label || "切换阶段";

  return `
    <label class="stage-local-selector">
      <span>${escapeHtml(label)}</span>
      <select data-stage-selector aria-label="${escapeHtml(label)}" ${selector.disabled ? "disabled" : ""}>
        ${options.map((option) => {
          const optionValue = String(option.value ?? "");
          return `
            <option value="${escapeHtml(optionValue)}" ${optionValue === value ? "selected" : ""}>
              ${escapeHtml(option.label || optionValue || "待查")}
            </option>
          `;
        }).join("")}
      </select>
    </label>
  `;
}

export function renderAiCollapse({
  title,
  button,
  helper,
  state = {},
  hasReport = false,
  stage = "luck",
} = {}) {
  const disabled = state.loading || !hasReport;
  const buttonText = state.loading ? "生成中..." : escapeHtml(button || "生成 AI 分析");
  const helperText = state.loading
    ? "正在生成 AI 分析..."
    : (helper || "基础数据与结构事实由前端确定，AI只能从规则库候选象中选择和分析。");
  const statusLabel = state.loading ? "生成中" : hasReport ? "AI 辅助" : "等待排盘";
  const stageLabel = {
    luck: "大运",
    year: "流年",
    month: "流月",
  }[stage] || "阶段";
  const hasStructured = state.structured
    && typeof state.structured === "object";
  const structuredLuck = stage === "luck" && hasStructured;
  const structuredYear = stage === "year" && hasStructured;
  const structuredMonth = stage === "month" && hasStructured;
  const hasOutput = Boolean(state.text || hasStructured);

  if (!hasOutput) {
    return `
      <article class="ai-feature-card ai-feature-empty ai-feature-${escapeHtml(stage)}" aria-busy="${state.loading ? "true" : "false"}">
        <div class="ai-feature-copy">
          <div class="ai-feature-heading">
            <span class="ai-feature-mark" aria-hidden="true">AI</span>
            <div>
              <span class="ai-feature-kicker">${escapeHtml(stageLabel)} · AI 解读中心</span>
              <h3>${escapeHtml(title || `${stageLabel} AI 分析`)}</h3>
            </div>
          </div>
          <p>${escapeHtml(helperText)}</p>
          <div class="ai-feature-meta" aria-label="AI 分析特点">
            <span>${hasReport ? `${escapeHtml(stageLabel)}数据已就绪` : "等待基础排盘"}</span>
            <span>规则事实先确定</span>
            <span>生成结果可折叠</span>
          </div>
        </div>
        <div class="ai-feature-action">
          <button type="button" class="primary ai-feature-button ${state.loading ? "is-loading" : ""}" data-stage-ai-generate ${disabled ? "disabled" : ""}>
            <span>${buttonText}</span>
            <small>${state.loading ? "正在组织阶段叙事" : "基于当前阶段数据"}</small>
          </button>
          <small class="ai-feature-hint">先看结构，再让 AI 串联成可复核的现实情节。</small>
        </div>
      </article>
      <div class="ai-feature-feedback">
        ${state.error ? `<p class="form-error">${escapeHtml(state.error)}</p>` : ""}
        ${renderAiWarnings(state.warnings)}
      </div>
    `;
  }

  const output = structuredLuck
    ? renderLuckFlowReport(state.structured)
    : structuredYear
      ? renderYearFlowReport(state.structured)
      : structuredMonth
        ? renderMonthFlowReport(state.structured)
        : renderAiText(state.text);

  return `
    <details class="ai-collapse-card stage-ai-result-details stage-ai-result-${escapeHtml(stage)} ai-feature-result" open>
      <summary class="stage-ai-result-summary">
        <span class="ai-result-summary-main">
          <span class="ai-feature-mark" aria-hidden="true">AI</span>
          <span>
            <small>${escapeHtml(stageLabel)} · AI 解读已生成</small>
            <strong>${escapeHtml(aiResultTitle(title))}</strong>
          </span>
        </span>
        <b class="ai-result-summary-action">展开 / 收起</b>
      </summary>
      <div class="ai-collapse-body">
        <div class="ai-feature-result-toolbar">
          <span class="ai-collapse-status">
            <b>${escapeHtml(statusLabel)}</b>
            <small>${escapeHtml(helperText)}</small>
          </span>
          <button type="button" class="secondary ai-collapse-button" data-stage-ai-generate ${disabled ? "disabled" : ""}>
            ${state.loading ? "重新生成中..." : `重新生成${escapeHtml(stageLabel)}分析`}
          </button>
        </div>
        ${state.loading ? `<p class="muted">正在生成 AI 分析...</p>` : ""}
        ${state.error ? `<p class="form-error">${escapeHtml(state.error)}</p>` : ""}
        ${renderAiWarnings(state.warnings)}
        <div class="ai-collapse-output">${output}</div>
      </div>
    </details>
  `;
}
function renderAiWarnings(values = []) {
  const warnings = [...new Set(
    (Array.isArray(values) ? values : [])
      .map((item) => String(item || "").trim())
      .filter(Boolean),
  )];
  if (!warnings.length) return "";
  return `
    <details class="ai-validation-notice">
      <summary>本次结果有 ${warnings.length} 项校验提醒，报告已照常展示</summary>
      <ul>
        ${warnings.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </details>
  `;
}

function renderStageImageCards(report = {}, item = {}, stage = "luck", evidenceContext = {}, masterHits = []) {
  const evidencePack = buildStageEvidencePack({
    report,
    stage,
    evidenceContext,
  });

  const localNarrative = buildLocalNarrative(evidencePack);

  const model = buildStagePresentationModel({
    stage,
    item,
    report,
    evidencePack,
    localNarrative,
  });

  // 知识库确定性命中（与AI引导同一匹配器）：升级速断结构行与证据区，而非另开板块。
  const rulePack = buildStageKnowledgePack(report, item, stage, evidenceContext);
  mergeKnowledgeIntoStageModel(model, rulePack);

  return `
    <div class="stage-card-grid stage-card-grid-v2">
      ${renderStageQuickSummary(model, item)}
      ${renderStageEvidenceDetails(model, evidencePack, rulePack, masterHits, stage)}
    </div>
  `;
}

// 同一份阶段报告只做一次规则匹配：AI状态变化等重渲染直接走缓存，避免界面卡顿。
const stageKnowledgePackCache = new WeakMap();

function buildStageKnowledgePack(report, item, stage, evidenceContext = {}) {
  if (report && typeof report === "object" && stageKnowledgePackCache.has(report)) {
    return stageKnowledgePackCache.get(report);
  }
  const pack = computeStageKnowledgePack(report, item, stage, evidenceContext);
  if (report && typeof report === "object") stageKnowledgePackCache.set(report, pack);
  return pack;
}

function computeStageKnowledgePack(report, item, stage, evidenceContext = {}) {
  try {
    /*
     * 层级隔离：本层面板的规则匹配只喂"原局＋本层及以上"的报告。
     * 否则当前选中的流年/流月干支会串进大运底文——
     * 丙寅大运面板命中"子午冲"（午来自流年丙午）即此病。
     */
    const luckImageReport =
      evidenceContext.luckImageReport ?? (stage === "luck" ? report : undefined);
    const yearImageReport = stage === "luck"
      ? undefined
      : evidenceContext.yearImageReport ?? (stage === "year" ? report : undefined);
    const monthImageReport = stage === "month"
      ? evidenceContext.monthImageReport ?? report
      : undefined;

    return buildStageRulePack({
      stage,
      item,
      natalImageReport: evidenceContext.natalImageReport,
      luckImageReport,
      yearImageReport,
      monthImageReport,
    });
  } catch {
    return null;
  }
}

/*
 * 把知识库命中并入阶段速断：
 * 主要结构行并入命中规则标题，现实落点并入规则领域，
 * 有利/压力行并入 safe/caution 规则的正负象。
 */
function mergeKnowledgeIntoStageModel(model, rulePack) {
  const rules = rulePack?.matchedRules ?? [];
  if (!rules.length || !model?.pageDigest) return;

  const digest = model.pageDigest;
  // 只取标题冒号前的短名并入"主要结构"，长句放在下方知识库依据里看全文
  const titles = rules
    .slice(0, 3)
    .map((rule) => String(rule.title ?? "").split(/[：:（(]/)[0].trim())
    .filter((title) => title && title.length <= 14);
  digest.structures = dedupeStrings([
    ...(Array.isArray(digest.structures) ? digest.structures : []),
    ...titles,
  ]).slice(0, 6);

  const advantages = rules
    .filter((rule) => rule.riskTier !== "caution")
    .flatMap((rule) => (Array.isArray(rule.imagery?.positive) ? rule.imagery.positive.slice(0, 1) : []));
  const pressures = rules
    .filter((rule) => rule.riskTier === "caution")
    .flatMap((rule) => (Array.isArray(rule.imagery?.negative) ? rule.imagery.negative.slice(0, 1) : []));

  digest.advantages = dedupeStrings([
    ...(Array.isArray(digest.advantages) ? digest.advantages : []),
    ...advantages,
  ]).slice(0, 6);
  digest.pressures = dedupeStrings([
    ...(Array.isArray(digest.pressures) ? digest.pressures : []),
    ...pressures,
  ]).slice(0, 6);
}

function dedupeStrings(values) {
  return [...new Set(values.map((value) => String(value ?? "").trim()).filter(Boolean))];
}

function renderStageQuickSummary(model = {}, item = {}) {
  const digest =
    model.pageDigest ?? {};

  const contextChain =
    Array.isArray(model.contextChain)
      ? model.contextChain
      : [];

  const theme =
    digest.theme ?? {};

  const structures =
    Array.isArray(digest.structures)
      ? digest.structures
      : [];

  const triggers =
    Array.isArray(digest.triggers)
      ? digest.triggers
      : [];

  const observations =
    Array.isArray(digest.observations)
      ? digest.observations
      : [];

  const advantages =
    Array.isArray(digest.advantages)
      ? digest.advantages
      : [];

  const pressures =
    Array.isArray(digest.pressures)
      ? digest.pressures
      : [];

  const targetText =
    [
      model.target?.label,
      model.target?.ganZhi,
    ]
      .filter(Boolean)
      .join(" · ") ||
    "待查";

  return `
    <article class="stage-image-card stage-quick-summary stage-quick-summary-compact">
      ${contextChain.length
        ? `
          <div class="stage-compact-context stage-context-top">
            ${contextChain
              .map(
                (entry) => `
                  <span>
                    <b>${escapeHtml(entry.label || "")}</b>
                    <small>${escapeHtml(entry.value || "待复核")}</small>
                  </span>
                `,
              )
              .join("")}
          </div>
        `
        : `
          <div class="stage-compact-context stage-context-top">
            <span><small>${escapeHtml(targetText)}</small></span>
          </div>
        `
      }

      <header class="stage-compact-head">
        <div>
          <span>阶段速断</span>
        </div>
      </header>

      ${Array.isArray(item.structureVerdicts) && item.structureVerdicts.length
        ? `
          <ul class="stage-verdict-list">
            ${item.structureVerdicts
              .map(
                (entry) => `
                  <li>${escapeHtml(entry.text || "")}</li>
                `,
              )
              .join("")}
          </ul>
        `
        : `
          <p class="stage-verdict-fallback">${escapeHtml(
            stripHierarchyJargon(
              model.headline ||
              "本阶段与原局暂无强引动，结构平顺，以原局基准为主。",
            ),
          )}</p>
        `
      }

    </article>
  `;
}

/* 层级黑话过滤：句中带"层级结构/平行观察"类表述的整句剔除 */
function stripHierarchyJargon(text = "") {
  return String(text)
    .split(/(?<=[。！？])/)
    .filter((sentence) => !/层级结构|平行观察|重复加力/.test(sentence))
    .join("")
    .trim() || String(text);
}


function renderStageThemeCard(entry, role = "primary") {
  if (!entry) {
    return "";
  }

  const isPrimary =
    role === "primary";

  const roleLabel =
    isPrimary
      ? "外显主线"
      : "现实承接";

  const title =
    entry.tenGod ||
    entry.label ||
    "待复核";

  const description =
    entry.summary ||
    entry.trigger ||
    entry.layerRole ||
    "";

  return `
    <article class="stage-theme-card ${
      isPrimary
        ? "is-primary"
        : "is-supporting"
    }">
      <span>${escapeHtml(roleLabel)}</span>
      <b>${escapeHtml(title)}</b>
      ${description
        ? `<small>${escapeHtml(description)}</small>`
        : ""
      }
    </article>
  `;
}

function renderStageTriggeredImages(triggeredImages = {}) {
  const threads = Array.isArray(triggeredImages?.threads)
    ? triggeredImages.threads
    : [];

  if (!threads.length) {
    return "";
  }

  const certaintyLabels = {
    direct: "直接触发",
    combined: "组合取象",
    conditional: "条件取象",
    background: "背景主题",
  };

  return `
    <section class="stage-triggered-images">
      <div class="stage-triggered-images-head">
        <div>
          <h4>触发取象</h4>
          <p>${escapeHtml(
            triggeredImages.headline ||
            "把当前结构转成可供现实复核和 AI 讲述的场景线索。",
          )}</p>
        </div>
        <span>${escapeHtml(triggeredImages.timeframe || "当前阶段")}</span>
      </div>

      <div class="stage-triggered-image-grid">
        ${threads.map((thread) => `
          <article class="stage-triggered-image-card">
            <div class="stage-triggered-image-title">
              <span>${escapeHtml(thread.domainLabel || "现实落点")}</span>
              <em class="is-${escapeHtml(thread.certainty || "background")}">
                ${escapeHtml(certaintyLabels[thread.certainty] || "背景主题")}
              </em>
            </div>

            <h5>${escapeHtml(thread.label || "触发取象")}</h5>
            <p>${escapeHtml(thread.summary || "")}</p>

            ${thread.possibleScenes?.length ? `
              <div class="stage-triggered-scene-list">
                ${thread.possibleScenes.map((scene) => `
                  <span>${escapeHtml(scene)}</span>
                `).join("")}
              </div>
            ` : ""}

            <small>${escapeHtml(thread.trigger || "")}</small>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}


function renderStageEvidenceDetails(
  model = {},
  evidencePack = {},
  rulePack = null,
  masterHits = [],
  stage = "luck",
) {
  const evidence =
    model.pageDigest?.evidence ?? {};

  const knowledgeRules =
    (rulePack?.matchedRules ?? []).slice(0, 8);

  const baseRows =
    Array.isArray(evidence.base)
      ? evidence.base
      : [];

  const structureRows =
    Array.isArray(evidence.structure)
      ? evidence.structure
      : [];

  const conditions =
    Array.isArray(evidence.conditions)
      ? evidence.conditions
      : [];

  const counterEvidence =
    Array.isArray(evidence.counterEvidence)
      ? evidence.counterEvidence
      : [];

  return `
    <details class="stage-evidence-details stage-evidence-details-compact">
      <summary>
        <span>
          <b>详细证据与复核</b>
          <small>
            十神与基础关系 ${baseRows.length} ·
            层级组合 ${structureRows.length} ·
            知识库规则 ${knowledgeRules.length} ·
            条件与反证 ${conditions.length + counterEvidence.length}${
              Array.isArray(masterHits) && masterHits.length
                ? ` · 高风险内参 ${masterHits.length}`
                : ""
            }
          </small>
        </span>
      </summary>

      <div class="stage-compact-evidence-body">
        ${Array.isArray(masterHits) && masterHits.length
          ? renderStageMasterHits(masterHits, stage)
          : ""}

        <section>
          <header>
            <h4>十神与基础关系</h4>
            <span>${baseRows.length}</span>
          </header>

          ${stageCompactEvidenceList(
            baseRows,
          )}
        </section>

        <section>
          <header>
            <h4>层级与组合</h4>
            <span>${structureRows.length}</span>
          </header>

          ${stageCompactEvidenceList(
            structureRows,
          )}
        </section>

        ${knowledgeRules.length ? `
        <section>
          <header>
            <h4>命中规则</h4>
            <span>${knowledgeRules.length}</span>
          </header>

          ${renderGroupedKnowledgeRules(knowledgeRules)}
        </section>` : ""}

        <section class="stage-compact-condition-grid">
          ${stageCompactTextList(
            "成立条件",
            conditions,
          )}

          ${stageCompactTextList(
            "反证",
            counterEvidence,
          )}
        </section>
      </div>
    </details>
  `;
}

function renderEvidenceMetric(
  label,
  count,
) {
  return `
    <span>
      ${escapeHtml(label)}
      <b>${Number(count) || 0}</b>
    </span>
  `;
}

function evidenceStatusLabel(status) {
  const labels = {
    direct: "直接",
    inferred: "组合",
    background: "背景",
    condition_only: "条件",
    arch_condition: "拱势",
    unresolved: "待复核",
  };

  return (
    labels[String(status || "")] ||
    "结构"
  );
}

function renderEvidenceTextGroup(
  title,
  items = [],
  {
    subtitle = "",
    tone = "neutral",
  } = {},
) {
  const visible =
    compactEvidenceTextItems(
      items,
      6,
    );

  return `
    <section class="stage-evidence-note is-${escapeHtml(tone)}">
      <header>
        <div>
          <h4>${escapeHtml(title)}</h4>
          ${subtitle
            ? `<small>${escapeHtml(subtitle)}</small>`
            : ""
          }
        </div>
        <b>${visible.length}</b>
      </header>

      ${visible.length
        ? `
          <ul>
            ${visible
              .map(
                (item) =>
                  `<li>${escapeHtml(item)}</li>`,
              )
              .join("")}
          </ul>
        `
        : `<p>暂无明确内容。</p>`
      }
    </section>
  `;
}

function compactEvidenceTextItems(
  items = [],
  limit = 6,
) {
  return [
    ...new Set(
      (
        Array.isArray(items)
          ? items
          : []
      )
        .map(
          (item) =>
            String(item || "")
              .replace(/\s+/g, " ")
              .trim(),
        )
        .filter(Boolean),
    ),
  ].slice(0, limit);
}



function buildStageEvidencePack({ report, stage, evidenceContext = {} }) {
  if (stage === "luck") return buildLuckEvidencePack({
    baseBaziViewModel: evidenceContext.baseBaziViewModel,
    luckImageReport: report,
  });
  if (stage === "year") return buildYearEvidencePack({
    baseBaziViewModel: evidenceContext.baseBaziViewModel,
    luckImageReport: evidenceContext.luckImageReport,
    yearImageReport: report,
  });
  if (stage === "month") return buildMonthEvidencePack({
    baseBaziViewModel: evidenceContext.baseBaziViewModel,
    luckImageReport: evidenceContext.luckImageReport,
    yearImageReport: evidenceContext.yearImageReport,
    monthImageReport: report,
  });
  return null;
}

function renderLocalNarrativeCard(localNarrative) {
  if (!localNarrative) return "";
  const sections = Array.isArray(localNarrative.sections) ? localNarrative.sections : [];
  const mainSection = findNarrativeSection(sections, "命理师讲盘");
  const evidenceSections = ["现实画面", "资料解释"]
    .map((title) => findNarrativeSection(sections, title))
    .filter(Boolean);
  const reviewSections = ["成立条件", "反证边界", "师傅复核点"]
    .map((title) => findNarrativeSection(sections, title))
    .filter(Boolean);
  return `
    <article class="stage-image-card stage-local-narrative-card">
      <div class="stage-local-narrative-head">
        <span>命理师讲盘</span>
        <h3>${escapeHtml(localNarrative.headline || "当前阶段呈现出系统命中的取象主题，现实反馈会围绕这些象展开。")}</h3>
      </div>
      ${localNarrative.basis?.length ? `
        <div class="stage-local-narrative-basis">
          ${localNarrative.basis.map((basis) => `<span>${escapeHtml(basis)}</span>`).join("")}
        </div>
      ` : ""}
      ${mainSection ? `
        <section class="stage-local-narrative-main">
          <h4>${escapeHtml(mainSection.title)}</h4>
          <p>${escapeHtml(mainSection.text)}</p>
        </section>
      ` : ""}
      ${evidenceSections.length ? `
        <div class="stage-local-evidence-chain">
          ${evidenceSections.map((section) => renderNarrativeMiniSection(section)).join("")}
        </div>
      ` : ""}
      ${reviewSections.length ? `
        <details class="stage-local-review-details">
          <summary>
            <span>专业复核</span>
            <b>成立条件 / 反证边界 / 师傅复核点</b>
          </summary>
          <div class="stage-local-review-grid">
            ${reviewSections.map((section) => renderNarrativeMiniSection(section)).join("")}
          </div>
        </details>
      ` : ""}
    </article>
  `;
}

function findNarrativeSection(sections = [], title) {
  return sections.find((section) => section?.title === title);
}

function renderNarrativeMiniSection(section = {}) {
  return `
    <section>
      <h4>${escapeHtml(section.title)}</h4>
      <p>${escapeHtml(section.text)}</p>
    </section>
  `;
}

function renderStageFacts(item = {}, stage = "luck") {
  const facts = buildStageFacts(item, stage);

  return `
    <div class="stage-fact-row">
      ${facts.map(([label, value]) => `<span><b>${escapeHtml(label)}</b>${escapeHtml(value)}</span>`).join("")}
    </div>
  `;
}

function renderAdviceCard({ stage = "luck", item = {}, report = {}, relationGroups = [] } = {}) {
  const relations = relationGroups.flatMap((group) => normalizeRelations(group.relations));
  const advice = buildStageAdviceResult({
    stage,
    item,
    relations,
    confidence: item.confidence,
  });
  const cards = Array.isArray(advice.cards) ? advice.cards : [];

  const mainCard = cards.find((card) => card?.title === "先看主线") ?? cards[0] ?? null;
  const realityCard = cards.find((card) => card?.title === "现实反馈") ?? cards[1] ?? null;
  const boundaryCard = cards.find((card) => card?.title === "复核边界") ?? cards[2] ?? null;
  const counterCard = cards.find((card) => card?.title === "反证提醒") ?? cards[3] ?? null;

  const compactCards = [
    {
      title: "观察重点",
      content: mainCard?.content,
    },
    {
      title: "现实验证",
      content: realityCard?.content,
    },
    {
      title: "复核提醒",
      content: boundaryCard?.content || counterCard?.content,
    },
  ].filter((card) => card.content && String(card.content).trim());

  return `
    <article class="stage-image-card stage-advice-card stage-advice-card-compact">
      <div class="stage-advice-head">
        <div>
          <span>师傅复核建议</span>
          <h3>${escapeHtml(advice.title || `${stageLabel(stage)}建议`)}</h3>
        </div>
        <strong>${escapeHtml(stageMarker(item, stage))}</strong>
      </div>

      ${advice.basis?.length ? `
        <div class="stage-advice-basis">
          ${advice.basis.map((basis) => `<span>${escapeHtml(basis)}</span>`).join("")}
        </div>
      ` : ""}

      <ul class="stage-advice-list stage-advice-list-compact">
        ${compactCards.map((card) => `
          <li>
            <b>${escapeHtml(card.title)}</b>
            <span>${escapeHtml(card.content)}</span>
          </li>
        `).join("")}
      </ul>
    </article>
  `;
}


function renderTransitEvidenceCard({
  title,
  marker,
  chips = [],
  summary,
  structure,
  reality,
  boundary,
  relations = [],
  signals = [],
} = {}) {
  const structureText = structure || summary;
  return `
    <article class="stage-image-card stage-evidence-list transit-image-detail transit-evidence-card">
      <div class="transit-card-compact-head">
        <div>
          <span>取象卡片</span>
          <h3>${escapeHtml(title || "阶段取象")}</h3>
        </div>
        <strong>${escapeHtml(marker || "待查")}</strong>
      </div>

      ${renderDetailChips(chips)}
      ${summary ? `<p class="transit-evidence-lead">${escapeHtml(summary)}</p>` : ""}

      <div class="transit-evidence-mini-grid">
        ${renderMiniEvidenceBlock("结构取象", structureText)}
        ${renderMiniEvidenceBlock("现实应象", reality)}
        ${renderMiniEvidenceBlock("成立边界", boundary)}
        ${renderMiniRelationBlock("关系触发", relations)}
      </div>

      ${renderSignalPills("关键证据", signals)}
    </article>
  `;
}

function renderDetailChips(chips = []) {
  const rows = chips.filter(([, value]) => value !== undefined && value !== null && String(value).trim());
  return rows.length
    ? `<div class="transit-detail-chips">${rows.map(([label, value]) => `<span><b>${escapeHtml(label)}</b>${escapeHtml(value)}</span>`).join("")}</div>`
    : "";
}

function renderMiniEvidenceBlock(title, text) {
  const lines = String(text || "暂无明确描述。")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return `
    <section class="transit-mini-block">
      <h4>${escapeHtml(title)}</h4>
      ${
        lines.length > 1
          ? `<ul>${lines.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`
          : `<p>${escapeHtml(lines[0] || "暂无明确描述。")}</p>`
      }
    </section>
  `;
}

function renderMiniRelationBlock(title, groups = []) {
  const relationTexts = groups
    .filter(([, relations]) => Array.isArray(relations) && relations.length)
    .flatMap(([groupTitle, relations]) => {
      const source = String(groupTitle || "关系触发")
        .replaceAll("关系触发", "")
        .replaceAll("触发", "")
        .trim() || "关系";

      return relations.map((relation) => {
        const label = formatRelationEvidence(relation);
        const effect = relation.effect ? `（${relation.effect}）` : "";
        return `${source}触发：${label}${effect}`;
      });
    })
    .filter(Boolean);

  return `
    <section class="transit-mini-block">
      <h4>${escapeHtml(title)}</h4>
      ${
        relationTexts.length
          ? `<ul>${relationTexts.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
          : `<p>暂未命中冲、合、刑、害、破。</p>`
      }
    </section>
  `;
}

function renderSignalPills(title, signals = []) {
  const visible = compact(signals);
  return `
    <section class="transit-signal-pills">
      <h4>${escapeHtml(title)}</h4>
      <div>
        ${
          visible.length
            ? visible.map((item) => `<span>${escapeHtml(item)}</span>`).join("")
            : `<span>暂无证据条目</span>`
        }
      </div>
    </section>
  `;
}

function pickStageItem(report = {}, stage = "luck") {
  if (stage === "luck") {
    return report.luckItems?.find((item) => item.isCurrent) ?? report.luckItems?.[0] ?? {};
  }
  if (stage === "year") return report.yearItem ?? {};
  if (stage === "month") return report.monthItem ?? {};
  return {};
}

function stageTitle(stage, item = {}) {
  if (stage === "luck") return `当前大运 ${item.ageRange || ""}`.trim();
  if (stage === "year") return `目标流年 ${item.year || ""}`.trim();
  if (stage === "month") return `目标流月 ${item.month || ""}月`.trim();
  return "阶段取象";
}

function stageLabel(stage = "luck") {
  if (stage === "luck") return "当前大运";
  if (stage === "year") return "目标流年";
  if (stage === "month") return "目标流月";
  return "阶段";
}

function stageMarker(item = {}, stage = "luck") {
  if (stage === "luck") return item.ganZhi || "待查";
  if (stage === "year") return `${item.year ?? ""} ${item.ganZhi ?? ""}`.trim() || "待查";
  return `${item.year ?? ""}年 ${item.flowMonthLabel || (item.month ? `${item.month}月` : "")} ${item.ganZhi ?? ""}`.trim() || "待查";
}

function aiResultTitle(title = "") {
  if (title.includes("深度")) return "AI 深度分析结果";
  if (title.includes("原局")) return "AI 原局分析结果";
  if (title.includes("大运")) return "AI 大运分析结果";
  if (title.includes("流年")) return "AI 流年分析结果";
  if (title.includes("流月")) return "AI 流月分析结果";
  return `${title || "AI 分析"}结果`;
}

function buildStageFacts(item = {}, stage = "luck") {
  if (stage === "luck") {
    return [
      ["阶段", "大运"],
      ["年龄范围", item.ageRange],
      ["年份范围", item.yearRange],
      ["大运干支", item.ganZhi],
      ["天干十神", item.tenGod || item.stemTenGod],
      ["地支主气", item.branchTenGod || item.branchMainTenGod || displayBranchTenGod(item)],
    ].filter(hasFactValue);
  }
  if (stage === "year") {
    return [
      ["年份", item.year],
      ["流年干支", item.ganZhi],
      ["年干十神", item.stemTenGod || item.tenGod],
      ["年支十神", item.branchTenGod || item.branchMainTenGod],
      ["所在大运", formatLuck(item.currentLuckItem)],
    ].filter(hasFactValue);
  }
  if (stage === "month") {
    return [
      ["月份", item.flowMonthLabel || (item.month ? `${item.month}月` : "")],
      ["流月干支", item.ganZhi],
      ["月干十神", item.stemTenGod || item.tenGod],
      ["月支十神", item.branchTenGod || item.branchMainTenGod],
      ["当前大运", formatLuck(item.currentLuckItem)],
      ["当前流年", formatYear(item.yearItem)],
    ].filter(hasFactValue);
  }
  return [];
}

function buildStageChips(item = {}, stage = "luck") {
  if (stage === "luck") {
    return [
      ["大运", item.ganZhi],
      ["年龄", item.ageRange],
      ["年份", item.yearRange],
      ["天干十神", item.tenGod || item.stemTenGod],
      ["地支主气", item.branchTenGod || item.branchMainTenGod || displayBranchTenGod(item)],
      ["置信度", confidenceLabel(item.confidence)],
    ];
  }
  if (stage === "year") {
    return [
      ["流年", `${item.year ?? ""} ${item.ganZhi ?? ""}`.trim()],
      ["年干十神", item.stemTenGod || item.tenGod],
      ["年支主气", item.branchTenGod || item.branchMainTenGod],
      ["当前大运", item.currentLuckItem?.ganZhi],
      ["置信度", confidenceLabel(item.confidence)],
    ];
  }
  if (stage === "month") {
    return [
      ["流月", `${item.year ?? ""}年 ${item.flowMonthLabel || (item.month ? `${item.month}月` : "")} ${item.ganZhi ?? ""}`.trim()],
      ["月干十神", item.stemTenGod || item.tenGod],
      ["月支主气", item.branchTenGod || item.branchMainTenGod],
      ["当前大运", item.currentLuckItem?.ganZhi],
      ["当前流年", item.yearItem?.ganZhi],
      ["置信度", confidenceLabel(item.confidence)],
    ];
  }
  return [];
}

function buildRelationGroups(item = {}, stage = "luck") {
  const groups = [
    { title: "原局触发", relations: normalizeRelations(item.relationToNatal) },
  ];
  if (stage === "year" || stage === "month") {
    groups.push({ title: "大运触发", relations: normalizeRelations(item.relationToLuck) });
  }
  if (stage === "month") {
    groups.push({ title: "流年触发", relations: normalizeRelations(item.relationToYear) });
  }
  return groups;
}

function buildEvidenceSignals(report = {}, item = {}, stage = "luck") {
  const lines = [];
  if (stage === "luck") {
    pushLine(lines, `大运阶段：${item.ageRange || "年龄待查"}，${item.yearRange || "年份待查"}。`);
    pushLine(lines, `大运干支：${item.ganZhi || "待查"}，天干十神 ${item.tenGod || item.stemTenGod || "待查"}，地支主气 ${item.branchTenGod || item.branchMainTenGod || displayBranchTenGod(item) || "待查"}。`);
  }
  if (stage === "year") {
    pushLine(lines, `目标流年：${item.year || "待查"} 年 ${item.ganZhi || "待查"}。`);
    pushLine(lines, `年干十神 ${item.stemTenGod || item.tenGod || "待查"}，年支十神 ${item.branchTenGod || item.branchMainTenGod || "待查"}。`);
    pushLine(lines, `所在大运：${formatLuck(item.currentLuckItem) || "待查"}。`);
  }
  if (stage === "month") {
    pushLine(lines, `目标流月：${item.flowMonthLabel || (item.month ? `${item.month}月` : "待查")} ${item.ganZhi || ""}`.trim());
    pushLine(lines, `月干十神 ${item.stemTenGod || item.tenGod || "待查"}，月支十神 ${item.branchTenGod || item.branchMainTenGod || "待查"}。`);
    pushLine(lines, `当前大运：${formatLuck(item.currentLuckItem) || "待查"}。`);
    pushLine(lines, `当前流年：${formatYear(item.yearItem) || "待查"}。`);
  }
  const relations = buildRelationGroups(item, stage)
    .flatMap((group) => group.relations.map((relation) => `${group.title}：${formatRelation(relation)}`));
  lines.push(...relations.slice(0, 6));
  const summaryLine = report.summary?.overview || report.summary?.focus;
  pushLine(lines, summaryLine);
  return lines;
}

function normalizeRelations(relations) {
  return (Array.isArray(relations) ? relations : []).filter(Boolean);
}

function formatRelation(relation = {}) {
  return relation.description
    || [relation.type || relation.relationType || relation.name, relation.members, relation.effect].filter(Boolean).join("，")
    || "关系触发";
}

function formatRelationEvidence(relation = {}) {
  const type = relation.type || relation.relationType || relation.name || "触发";
  const target =
    relation.natalPillar
    || (relation.luckGanZhi ? `当前大运${relation.luckGanZhi}` : "")
    || (relation.yearGanZhi ? `当前流年${relation.yearGanZhi}` : "")
    || relation.natalBranch
    || (relation.luckBranch ? `大运支${relation.luckBranch}` : "")
    || (relation.yearBranch ? `流年支${relation.yearBranch}` : "")
    || relation.members
    || "";

  return `${type}${target}`;
}

function formatLuck(item = {}) {
  return [item.ganZhi, item.ageRange, item.yearRange].filter(Boolean).join(" / ");
}

function formatYear(item = {}) {
  return [item.year, item.ganZhi].filter(Boolean).join(" / ");
}

function displayBranchTenGod(item = {}) {
  return item.branchTenGod
    || item.branchMainTenGod
    || String(item.structureImage ?? "").match(/地支主气十神为([^，。；]+)/)?.[1]
    || "";
}

function pushLine(lines, value) {
  if (value && String(value).trim()) lines.push(String(value).trim());
}

function compact(items = []) {
  return [...new Set(items.flat()
    .filter((item) => item !== undefined && item !== null && String(item).trim())
    .map((item) => String(item)))];
}

function confidenceLabel(value) {
  return { high: "重点", medium: "可参考", low: "待验证" }[value] ?? value ?? "可参考";
}

function hasFactValue(entry) {
  const [, value] = entry;
  return value !== undefined && value !== null && String(value).trim();
}


function stageCompactDigestRow(
  label,
  value,
  detail = "",
  { variant = "" } = {},
) {
  return `
    <div class="${variant === "list" ? "is-list-cell" : ""}">
      <b>${escapeHtml(label)}</b>
      <span>${escapeHtml(value || "待复核")}</span>
      ${detail
        ? `<small>${escapeHtml(detail)}</small>`
        : ""
      }
    </div>
  `;
}

function stageCompactEvidenceList(
  rows = [],
) {
  if (!rows.length) {
    return `
      <p class="stage-compact-empty">
        暂无明确证据。
      </p>
    `;
  }

  return `
    <ul class="stage-compact-evidence-list">
      ${rows
        .map(
          (row) => `
            <li>
              <div>
                <b>${escapeHtml(row.label || row.kind || "证据")}</b>
                <span>${escapeHtml(row.kind || row.status || "")}</span>
              </div>

              <p>${escapeHtml(row.text || "")}</p>

              ${row.source
                ? `<small>${escapeHtml(row.source)}</small>`
                : ""
              }
            </li>
          `,
        )
        .join("")}
    </ul>
  `;
}

function stageCompactTextList(
  title,
  items = [],
) {
  return `
    <div>
      <h5>${escapeHtml(title)}</h5>

      ${items.length
        ? `
          <ul>
            ${items
              .map(
                (item) =>
                  `<li>${escapeHtml(item)}</li>`,
              )
              .join("")}
          </ul>
        `
        : `<p>暂无明确内容。</p>`
      }
    </div>
  `;
}


/* 命中规则分类标签：库内 category → 客户可读类目 */
const RULE_CATEGORY_LABELS = {
  timing: "应期",
  transit: "岁运引动",
  relation: "干支关系",
  relationship: "婚恋感情",
  palace: "宫位",
  structure: "格局结构",
  pattern: "格局结构",
  work_method: "做工方法",
  career: "事业官禄",
  wealth: "财帛",
  kinship: "六亲",
  family: "六亲",
  health_state: "健康",
  "restricted-health": "健康内参",
  ten_god: "十神",
  "ten-god-detail": "十神",
  "ten-god-state": "十神",
  element: "五行",
  stem_branch: "干支",
  "branch-class": "干支",
  storage: "墓库",
  guest_host: "宾主",
  boundary: "边界口径",
  methodology: "方法论",
};

/*
 * 命中规则分组渲染：按类目归堆，每条只留 标题＋一句解释（象辞或成立条件），
 * 全文与建议在 AI 引导与问答里使用，此处是给人核对的清单。
 */
function renderGroupedKnowledgeRules(rules = []) {
  const groups = new Map();
  for (const rule of rules) {
    const label = RULE_CATEGORY_LABELS[rule.category] ?? "其他";
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(rule);
  }

  return [...groups.entries()]
    .map(([label, groupRules]) => `
      <div class="stage-rule-group">
        <h5>${escapeHtml(label)} <i>${groupRules.length}</i></h5>
        <ul>
          ${groupRules.map((rule) => {
            const explain =
              (Array.isArray(rule.imagery?.core) && rule.imagery.core[0]) ||
              (Array.isArray(rule.requires) && rule.requires[0]) ||
              "";
            return `
              <li class="${rule.riskTier === "caution" ? "is-caution" : ""}">
                <b>${escapeHtml(rule.title ?? "")}</b>
                <span>${escapeHtml(CERTAINTY_LABEL[rule.certainty] ?? "参考")}</span>
                ${explain ? `<p>${escapeHtml(explain)}</p>` : ""}
              </li>
            `;
          }).join("")}
        </ul>
      </div>
    `)
    .join("");
}

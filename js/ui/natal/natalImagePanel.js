import { buildNatalEvidencePack } from "../../domain/shared/evidence/evidencePackBuilder.js";
import { buildImageryRulePack } from "../../domain/shared/imagery/buildImageryRulePack.js";
import { buildNatalEvidenceIndex } from "../../domain/natal/reports/buildNatalEvidenceIndex.js";
import {
  buildNatalMasterSummary as buildLegacyNatalMasterSummary,
} from "../../domain/natal/summary/masterSummaryEngine.js";


const natalDomainLabels = {
  self: "命主自身",
  parents: "父母家庭",
  siblings: "兄弟同辈",
  spouse: "夫妻感情",
  children: "子女结果",
  wealth: "财帛财富",
  health: "疾厄健康",
  movement: "迁移环境",
  friends: "交友人脉",
  career: "官禄事业",
  property: "田宅资产",
  fortune: "福德精神",
};


const topicLabels = {
  personality: "性格底色",
  family: "家庭背景",
  study_skill: "学业技能",
  career: "事业方向",
  wealth: "财务方式",
  relationship: "感情模式",
  health: "健康体质",
  movement: "迁动环境",
  life_pattern: "人生主线",
};

const portraitLabels = {
  personality: "性格底色",
  family: "家庭与早年",
  sibling_friend: "兄弟朋友",
  study_skill: "学业技能",
  career: "事业方向",
  wealth: "财富方式",
  relationship: "感情婚姻",
  health: "健康体质",
  movement: "迁移环境",
  life_pattern: "人生主线",
};
const portraitOrder = [
  "personality",
  "family",
  "sibling_friend",
  "study_skill",
  "career",
  "wealth",
  "relationship",
  "health",
  "movement",
  "life_pattern",
];
const cardGroups = [
  {
    title: "人自身",
    desc: "性格、体质、人生底色",
    topics: ["personality", "health", "life_pattern"],
  },
  {
    title: "现实发展",
    desc: "学习、事业、财务方式",
    topics: ["study_skill", "career", "wealth"],
  },
  {
    title: "关系环境",
    desc: "家庭、感情、迁动环境",
    topics: ["family", "relationship", "movement"],
  },
];

const fallbackOverviewTopics = ["personality", "career", "wealth", "relationship", "life_pattern"];
const mainLinePriority = [
  "life_pattern",
  "personality",
  "career",
  "wealth",
  "relationship",
  "study_skill",
  "family",
  "movement",
  "health",
];
const mainLineTitles = {
  life_pattern: "人生主线",
  personality: "自我与性格",
  career: "事业与职责",
  wealth: "财务方式",
  relationship: "关系牵动",
  study_skill: "学习与技能",
  family: "家庭背景",
  movement: "迁动环境",
  health: "体质状态",
};
const topicKeywordFallbacks = {
  life_pattern: ["长期模式", "结构重心", "岁运复核"],
  personality: ["自我系统", "行为风格", "边界感"],
  career: ["事业方向", "岗位角色", "执行压力"],
  wealth: ["资源调度", "财务方式", "承载力"],
  relationship: ["关系模式", "牵连感", "边界调整"],
  study_skill: ["学习吸收", "技能输出", "证照资料"],
  family: ["家庭结构", "早年环境", "成长秩序"],
  movement: ["环境变化", "迁动转换", "节奏调整"],
  health: ["体质观察", "寒暖燥湿", "生活习惯"],
};
const confidenceLabels = {
  high: "重点",
  medium: "可参考",
  low: "待验证",
};
const strengthLabels = {
  weak: "偏弱",
  strong: "偏强",
  balanced: "平衡",
  medium: "中和",
  mixed: "需复核",
  none: "不显",
};

const hitTopicDomains = {
  personality: ["self", "fortune"],
  family: ["parents", "property"],
  study_skill: ["children", "career", "fortune"],
  career: ["career", "self"],
  wealth: ["wealth", "friends"],
  relationship: ["spouse", "friends"],
  health: ["health", "fortune"],
  movement: ["movement", "property"],
  life_pattern: ["self", "fortune", "career"],
};


export function renderNatalImagePanel(
  root,
  report,
  context = {},
) {
  if (!root) return;

  if (!report) {
    root.innerHTML = `
      <div class="plugin-header">
        </div>
      <p class="muted">
        等待基础排盘完成后生成原局取象。
      </p>
    `;
    return;
  }

  const showDebug =
    isNatalDebugEnabled();

  if (showDebug) {
    ensureNatalDebugStyles();
  }

  const hitListDisplay =
    resolveNatalHitListDisplay(
      report,
      showDebug,
    );

  /*
  * 页面统一为一套原局报告：
  * 一句话总览/主线 → 结构证据链 → 专业复核卡片。
  *
  * masterSummary继续负责全局聚合，
  * twelveDomains继续负责领域详解，
  * 展示层不再重复渲染两套正文。
  */
  root.innerHTML = `
    <div class="plugin-header">
      ${
        showDebug && report.engineVersion
          ? `
            <span class="natal-engine-badge">
              ${display(report.engineVersion)}
              ·
              ${display(
                report.domainEngineVersion ||
                "domain-v1",
              )}
            </span>
          `
          : ""
      }
    </div>
    ${renderNatalIntegratedReport(
      report,
      context,
    )}

    ${
      showDebug
        ? renderNatalRuleDebugSection(
            report,
          )
        : ""
    }
  `;

  if (typeof window !== "undefined") {
    window.__NATAL_DEBUG__ = {
      engineVersion:
        report.engineVersion,

      domainEngineVersion:
        report.domainEngineVersion,

      featureVector:
        report.featureVector,

      atomicFacts:
        report.atomicFacts,

      resolvedFacts:
        report.resolvedFacts ??
        report.atomicFacts?.facts ??
        [],

      suppressedFacts:
        report.suppressedFacts ??
        report.atomicFacts
          ?.suppressedFacts ??
        [],

      coreImages:
        report.coreImages,

      masterSummary:
        report.masterSummary,

      domainEvidence:
        report.domainEvidence,

      twelveDomains:
        report.twelveDomains,

      hitList:
        report.hitList,

      ruleEvaluation:
        report.atomicFacts
          ?.debug
          ?.ruleEvaluation ??
        [],

      factEngineDebug:
        report.atomicFacts?.debug ??
        {},

      contractCompositionShadow:
        report.natalDebug
          ?.contractCompositionShadow ??
        null,

      contractComposition:
        report.natalDebug
          ?.contractComposition ??
        null,

      contractCompositionComparison:
        report.natalDebug
          ?.contractCompositionComparison ??
        null,

      contractHitListPreview:
        report.natalDebug
          ?.contractHitListPreview ??
        null,

      legacyHitList:
        report.natalDebug
          ?.legacyHitList ??
        null,

      contractHitList:
        report.natalDebug
          ?.contractHitList ??
        null,

      contractTwelveDomains:
        report.natalDebug
          ?.contractTwelveDomains ??
        null,

      legacyTwelveDomains:
        report.natalDebug
          ?.legacyTwelveDomains ??
        null,

      contractMasterSummary:
        report.natalDebug
          ?.contractMasterSummary ??
        null,

      legacyMasterSummary:
        report.natalDebug
          ?.legacyMasterSummary ??
        null,

      natalAiEvidencePack:
        report.natalDebug
          ?.natalAiEvidencePack ??
        report.natalAiEvidencePack ??
        null,

      natalHitListMode:
        hitListDisplay.mode,

      displayedHitListSource:
        hitListDisplay.source,

      displayedHitListFallbackReason:
        hitListDisplay.fallbackReason ??
        null,

      displayedDomainSource:
        report.natalDebug
          ?.displayedDomainSource ??
        "contract",

      displayedMasterSummarySource:
        report.natalDebug
          ?.displayedMasterSummarySource ??
        "contract",

      fallbackReasons:
        report.natalDebug
          ?.fallbackReasons ??
        [],
    };
  }

  bindNatalEvidencePopup(root);
}

function renderNatalStructureSynopsis(
  report = {},
) {
  const synopsis =
    report.structureSynopsis ??
    null;

  if (
    !synopsis ||
    !(
      synopsis.summary ||
      synopsis.headline
    )
  ) {
    return "";
  }

  const elementLabelMap = {
    wood: "木",
    fire: "火",
    earth: "土",
    metal: "金",
    water: "水",
  };

  const favorableElements =
    compact(
      synopsis.balance
        ?.favorableElements,
    ).map(
      (element) =>
        elementLabelMap[
          element
        ] || element,
    );

  const cautionElements =
    compact(
      synopsis.balance
        ?.cautionElements,
    ).map(
      (element) =>
        elementLabelMap[
          element
        ] || element,
    );

  const balanceText =
    String(
      synopsis.balance?.text ??
      "",
    ).trim();

  return `
    <section
      class="natal-master-summary natal-structure-synopsis"
    >
      <div
        class="natal-master-head"
      >
        <div>
          <p class="eyebrow">
            证据链 · 原局结构
          </p>
        </div>

        <span
          class="natal-domain-confidence"
        >
          ${display(
            confidenceLabel(
              synopsis.confidence ||
              "low",
            ),
          )}
        </span>
      </div>

      ${
        synopsis.headline
          ? `
            <p
              class="natal-master-structure"
            >
              <b>
                结构定性
              </b>

              <span class="natal-headline-chips">${String(synopsis.headline)
                .split(/[，,]/)
                .map((part) => part.trim())
                .filter(Boolean)
                .map((part) => `<span class="natal-headline-chip">${display(part)}</span>`)
                .join("")}</span>
            </p>
          `
          : ""
      }

      ${
        synopsis.gongfang?.workLabel
          ? `
            <p
              class="natal-master-structure natal-gongfang-row"
            >
              <b>
                做工初判
              </b>

              <span class="natal-headline-chips">
                <span class="natal-headline-chip natal-gongfang-chip">${display(
                  synopsis.gongfang.workLabel,
                )}</span>${
                  synopsis.gongfang.ownershipLabel
                    ? `<span class="natal-headline-chip natal-gongfang-chip is-ownership">${display(
                        synopsis.gongfang.ownershipLabel,
                      )}</span>`
                    : ""
                }
              </span>
            </p>
          `
          : ""
      }

      ${
        synopsis.summary
          ? `
            <article
              class="natal-master-opening"
            >
              <p>
                ${display(
                  synopsis.summary,
                )}
              </p>
            </article>
          `
          : ""
      }

      ${
        synopsis.gongfang?.workLine ||
        synopsis.gongfang?.ownershipLine
          ? `
            <article
              class="natal-master-opening natal-gongfang-lines"
            >
              ${
                synopsis.gongfang.workLine
                  ? `<p>${display(`${synopsis.gongfang.workLine}。`)}</p>`
                  : ""
              }
              ${
                synopsis.gongfang.ownershipLine
                  ? `<p>${display(`${synopsis.gongfang.ownershipLine}。`)}</p>`
                  : ""
              }
            </article>
          `
          : ""
      }

      ${
        balanceText ||
        favorableElements.length ||
        cautionElements.length
          ? `
            <article
              class="natal-master-conclusion"
            >
              <b>
                平衡方向
              </b>

              <p>
                ${
                  balanceText
                    ? display(
                        /[。！？]$/.test(
                          balanceText,
                        )
                          ? balanceText
                          : `${balanceText}。`,
                      )
                    : `
                      ${
                        favorableElements.length
                          ? `从原局平衡角度，可优先观察${display(
                              favorableElements.join(
                                "、",
                              ),
                            )}的调节作用。`
                          : ""
                      }

                      ${
                        cautionElements.length
                          ? `${display(
                              cautionElements.join(
                                "、",
                              ),
                            )}不宜继续无条件堆叠。`
                          : ""
                      }
                    `
                }
              </p>
            </article>
          `
          : ""
      }

      ${
        synopsis.boundary
          ? `
            <p
              class="natal-master-boundary"
            >
              ${display(
                synopsis.boundary,
              )}
            </p>
          `
          : ""
      }
    </section>
  `;
}

function resolveNatalMasterSummary(
  report = {},
  context = {},
) {
  const hasV2Summary =
    report.masterSummary &&
    (
      report.masterSummary
        .conclusion ||
      report.masterSummary
        .opening ||
      Array.isArray(
        report.masterSummary
          .sections,
      )
    );

  if (hasV2Summary) {
    return report.masterSummary;
  }

  const domains =
    buildNatalDomainCards(
      report,
    );

  const hitList =
    buildNatalHitList(
      report,
    );

  return buildLegacyNatalMasterSummary({
    summary:
      report.summary,

    twelveDomains:
      domains,

    hitList:
      hitList.all ?? [],

    featureVector:
      report.featureVector,

    structureSynopsis:
      report.structureSynopsis ??
      null,

    professionalContext:
      report.professionalContext ??
      null,

    atomicFacts:
      report.atomicFacts,

    domainEvidence:
      report.domainEvidence,

    database:
      context
        .masterSummaryDatabase,
  });
}

function renderNatalIntegratedReport(
  report = {},
  context = {},
) {
  const domains =
    mergeMasterHitsIntoDomainCards(
      buildNatalDomainCards(report),
      context.masterHits,
    );

  // 把命书取象（象辞库·书证）按领域接进领域卡「查看依据」
  attachBookEvidenceToDomains(domains, report);

  const summary =
    resolveNatalMasterSummary(
      report,
      context,
    );

  const openingText =
    summary.opening ||
    summary.paragraph ||
    summary.structure ||
    summary.core ||
    "";

  const conclusionText =
    summary.conclusion ||
    "";

  const verdictText =
    cleanCardText(
      summary.verdictLine ??
      "",
      2,
    );

  const scrolls =
    normalizeMasterSummarySections(
      summary,
    );

  const scrollNumbers = [
    "卷一",
    "卷二",
    "卷三",
    "卷四",
    "卷五",
    "卷六",
    "卷七",
    "卷八",
    "卷九",
  ];

  return `
    <section
      class="
        natal-portrait-section
        natal-domain-section
        natal-integrated-report
      "
    >
      <article
        class="natal-integrated-overview"
      >
        <p class="eyebrow">
          一句话总览
        </p>

        ${
          verdictText
            ? `
              <p
                class="natal-zongpi-verdict"
              >
                ${display(
                  verdictText,
                )}
              </p>
            `
            : ""
        }

        ${
          openingText
            ? `
              <p
                class="
                  natal-integrated-opening
                "
              >
                ${display(
                  openingText,
                )}
              </p>
            `
            : `
              <p class="muted">
                当前以基础事实为主，
                暂未形成特别集中的高阶主线。
              </p>
            `
        }

        ${
          scrolls.length
            ? `
              <h3 class="natal-zongpi-section-title">
                断事主线
              </h3>
              <div
                class="natal-zongpi-grid"
              >
                ${scrolls
                  .map(
                    (scroll, index) => `
                      <section
                        class="natal-zongpi-scroll"
                      >
                        <b>
                          ${display(
                            `${scrollNumbers[index] ?? "又"} · ${scroll.title}`,
                          )}
                        </b>

                        <p>
                          ${display(
                            scroll.text,
                          )}
                        </p>
                      </section>
                    `,
                  )
                  .join("")}
              </div>
            `
            : ""
        }

        ${
          conclusionText &&
          !textRoughlySame(
            openingText,
            conclusionText,
          )
            ? `
              <p
                class="
                  natal-integrated-conclusion
                "
              >
                <b>
                  总评：
                </b>

                ${display(
                  conclusionText,
                )}
              </p>
            `
            : ""
        }

        ${
          summary.boundary
            ? `
              <p
                class="
                  natal-master-boundary
                "
              >
                ${display(
                  summary.boundary,
                )}
              </p>
            `
            : ""
        }
      </article>
    </section>

    ${renderNatalStructureSynopsis(report)}

    ${renderRelationshipWorkingLine(report)}

    <section
      class="
        natal-domain-section
        natal-integrated-report
        natal-domain-report
      "
    >
      <details
        class="natal-domain-details"
      >
        <summary
          class="natal-domain-subhead"
        >
          <div
            class="board-title"
          >
            <h3>
              专业复核卡片
            </h3>
          </div>

          <div
            class="natal-domain-summary-meta"
          >
            <span>
              ${safe(
                domains.length,
              )}
              个方面
            </span>

            <b
              class="natal-domain-toggle"
            >
              <span class="is-closed">
                展开查看
              </span>

              <span class="is-open">
                收起
              </span>
            </b>
          </div>
        </summary>

        <div
          class="natal-domain-details-body"
        >
          <div
            class="natal-domain-grid"
          >
            ${domains
              .map(
                (
                  domain,
                  index,
                ) =>
                  renderNatalDomainCard(
                    domain,
                    index,
                  ),
              )
              .join("")}
          </div>
        </div>
      </details>
    </section>
  `;
}

function renderRelationshipWorkingLine(report = {}) {
  const profile = report.featureVector?.relationshipRoleProfile;
  const person = profile?.personSignals?.[0];
  const interaction = profile?.interactionSignals?.[0];
  const palace = profile?.spousePalace?.branch;
  if (!person && !interaction && !palace) return "";
  const formatNode = (node) => {
    if (!node) return "待补";
    const position = [node.pillarLabel, node.ownershipLabel]
      .filter(Boolean)
      .join("·");
    const char = node.branch || node.stem || "待定位";
    return `${position ? `${position}` : "原局"}${char}${node.tenGod ? `（${node.tenGod}）` : ""}`;
  };
  const personText = formatNode(person);
  const interactionText = formatNode(interaction);
  const reasons = [
    "人物线看对象与配偶星信息。",
    "夫妻宫看关系实际落点。",
    "互动线看关系启动、相处与承接。",
  ];
  return `
    <section class="natal-relationship-methods" aria-label="婚恋案件取用">
      <div class="natal-relationship-methods-head">
        <div>
          <p class="eyebrow">证据链 · 婚恋角色</p>
          <h3>婚恋案件取用</h3>
        </div>
        <span>${person && palace && interaction ? "三层已定位" : "待补充复核"}</span>
      </div>
      <p class="natal-relationship-methods-note">人物线：${display(personText)}；夫妻宫：${display(palace || "待补")}；互动线：${display(interactionText)}。后续年份须同时核对这三层与大运背景，不能由单一线直接定婚期。</p>
      <p class="natal-relationship-reason">取用口径：${display(reasons.join("；"))}</p>
      <details class="natal-relationship-verify">
        <summary>查看依据</summary>
        <p>人物线、夫妻宫与互动线均来自原局十神与日支定位。</p>
        <p>后续按“恋爱出现、结婚、关系变化、再婚”分别裁决年度类别；现实对象与关系阶段未提供时，不从盘面反推民事状态。</p>
      </details>
    </section>
  `;
}

function normalizeMasterSummarySections(
  summary = {},
) {
  if (
    Array.isArray(summary.sections) &&
    summary.sections.length
  ) {
    return summary.sections
      .map((section) => {
        const items =
          compact(section.items);

        const text =
          section.text ||
          (
            items.length
              ? items.join("；")
              : ""
          );

        return {
          key:
            section.key ||
            "",

          title:
            section.label ||
            section.title ||
            "命局判断",

          text,
        };
      })
      .filter(
        (section) =>
          section.text,
      );
  }

  return [
    {
      key: "main",
      title: "命局主线",
      text:
        summary.paragraph ||
        summary.core ||
        "",
    },
    {
      key: "reality",
      title: "现实牵动",
      text:
        summary.realityLine ||
        summary.workLine ||
        "",
    },
  ].filter(
    (section) =>
      section.text,
  );
}

function renderNatalDomainCard(
  domain = {},
  index = 0,
) {
  /*
   * 三层取材（断命化）：
   * ① 结构断语层——关系×宫位×星位翻译出的事实性断语，置顶；
   * ② 书证断语层——本域命中书本规则的象辞原话；
   * ③ 档位模板层——原判断文字，降为兜底与补充。
   */
  const verdictTexts = (
    Array.isArray(domain.structureVerdicts)
      ? domain.structureVerdicts
      : []
  )
    .map((item) => cleanCardText(item?.text ?? "", 2))
    .filter(Boolean)
    .slice(0, 2);

  const baseJudgement =
    cleanCardText(
      domain.judgement ||
      domain.summary ||
      "当前领域以基础事实为主，尚未形成特别突出的高阶组合。",
      verdictTexts.length ? 2 : 3,
    );

  const mainText =
    cleanCardText(
      [...verdictTexts, baseJudgement]
        .filter(Boolean)
        .map((part) => (/[。！？]$/.test(part) ? part : `${part}。`))
        .filter(
          (part, index, parts) =>
            parts.findIndex((other) => textRoughlySame(other, part)) === index,
        )
        .join(""),
      4,
    );

  const checkText = (
    Array.isArray(domain.checkPoints)
      ? domain.checkPoints
      : []
  )
    .filter(Boolean)
    .slice(0, 2)
    .join("；");

  /*
   * 现实验证并卷：现实表现+可倚仗+须防范+书证断语，句级去重一段说全，
   * 末尾落"可核对"问句——断语给得出，客户对得上。
   */
  const manifestationParts = [
    cleanCardText(domain.manifestation || "", 2),
    cleanCardText(domain.strength || "", 1),
    cleanCardText(domain.pressure || "", 1),
  ]
    .filter(Boolean)
    .map((part) => (/[。！？]$/.test(part) ? part : `${part}。`))
    .filter(
      (part, index, parts) =>
        parts.findIndex((other) => textRoughlySame(other, part)) === index,
    )
    .filter((part) => !textRoughlySame(mainText, part));

  const manifestBody =
    cleanCardText(
      manifestationParts.join(""),
      4,
    );

  const manifestationText = [
    manifestBody
      ? (/[。！？]$/.test(manifestBody) ? manifestBody : `${manifestBody}。`)
      : "",
    checkText ? `可核对：${checkText}。` : "",
  ].filter(Boolean).join("");

  const showManifestation =
    Boolean(
      manifestationText &&
      !textRoughlySame(
        mainText,
        manifestationText,
      ),
    );

  const confidence =
    confidenceLabel(
      domain.confidence ||
      "low",
    );

  return `
    <article
      class="natal-domain-card natal-summary-card"
    >
      <header class="natal-domain-card-head">
        <div class="natal-domain-card-meta">
          <span>
            领域详解
          </span>

          <i class="natal-domain-index">
            ${String(index + 1)
              .padStart(2, "0")}
          </i>
        </div>

        <div class="natal-domain-card-title-row">
          <strong>
            ${display(domain.label)}
          </strong>

          <span class="natal-domain-confidence">
            ${display(confidence)}
          </span>
        </div>
      </header>

      <div class="natal-domain-card-body">
        <section class="natal-domain-summary-block">
          <span class="natal-domain-row-label">
            整体判断
          </span>

          <p>
            ${display(mainText)}
          </p>
        </section>

        ${
          showManifestation
            ? `
              <section
                class="
                  natal-domain-info-row
                  is-manifestation
                "
              >
                <span class="natal-domain-row-label">
                  现实验证
                </span>

                <p>
                  ${display(
                    manifestationText,
                  )}
                </p>
              </section>
            `
            : ""
        }

      </div>

      <button
        type="button"
        class="natal-evidence-open"
      >
        查看依据
      </button>

      <template
        class="natal-evidence-template"
      >
        ${renderDomainEvidenceDetail(
          domain,
        )}
      </template>
    </article>
  `;
}


function textRoughlySame(
  left,
  right,
) {
  const normalize = (value) =>
    String(value ?? "")
      .replace(
        /[，。；：、！？\s]/g,
        "",
      )
      .trim();

  const leftText =
    normalize(left);

  const rightText =
    normalize(right);

  if (
    !leftText ||
    !rightText
  ) {
    return false;
  }

  if (
    leftText.includes(rightText) ||
    rightText.includes(leftText)
  ) {
    return true;
  }

  const shorter =
    leftText.length <=
    rightText.length
      ? leftText
      : rightText;

  const longer =
    leftText.length >
    rightText.length
      ? leftText
      : rightText;

  let matched = 0;

  for (
    const character of
    new Set(shorter)
  ) {
    if (
      longer.includes(character)
    ) {
      matched += 1;
    }
  }

  return (
    matched /
    new Set(shorter).size
  ) >= 0.72;
}

function renderNatalHitListDisplay(
  report = {},
  display = {},
) {
  if (display.source === "legacy") {
    return renderNatalHitListSection(
      report,
      {
        hitList:
          display.legacyHitList,
        showEvidence: true,
      },
    );
  }

  if (display.mode === "compare") {
    return `
      ${renderNatalHitListSection(
        report,
        {
          title: "旧版取象索引",
          hitList:
            display.legacyHitList,
          showEvidence: true,
        },
      )}
      ${renderNatalHitListSection(
        report,
        {
          title: "新版取象索引预览",
          hitList:
            display.contractHitList,
          showEvidence: false,
        },
      )}
    `;
  }

  if (display.source === "contract") {
    return renderNatalHitListSection(
      report,
      {
        title: "取象索引",
        hitList:
          display.contractHitList,
        showEvidence: false,
      },
    );
  }

  return renderNatalHitListSection(report);
}

/*
 * 无 AI 场景主索引：按十二领域列出「取象 + 依据 + 命书出处 + 确认档」，
 * 只列象与规矩，不作解释、延伸和建议。齐全口径（象辞库不设上限）。
 */
function renderNatalHitListSection(
  report = {},
  options = {},
) {
  const hitList =
    options.hitList ??
    buildNatalHitList(report);

  /*
   * 旧版/调试模式允许单条取象显示专业依据；
   * 正常合同版仍保持简洁。
   */
  const showEvidence =
    options.showEvidence !== false;

  const allRows =
    Array.isArray(hitList.all)
      ? hitList.all.filter(Boolean)
      : [];

  const featuredRows =
    (
      Array.isArray(hitList.featured) &&
      hitList.featured.length
    )
      ? hitList.featured.filter(Boolean)
      : allRows.slice(
          0,
          Math.min(
            5,
            allRows.length,
          ),
        );

  /*
   * featured 和 all 可能不是同一对象引用，
   * 因此使用稳定字段识别，避免主要取象
   * 又重复进入辅助取象。
   */
  const rowIdentity = (
    row = {},
  ) =>
    [
      row.id,
      row.key,
      row.name,
      row.label,
      row.title,
      row.category,
      row.type,
      row.brief,
    ]
      .filter(Boolean)
      .join("::");

  const featuredIdentities =
    new Set(
      featuredRows.map(
        rowIdentity,
      ),
    );

  const auxiliaryRows =
    allRows.filter(
      (row) =>
        !featuredIdentities.has(
          rowIdentity(row),
        ),
    );

  const title =
    options.title ||
    "取象索引";

  return `
    <section class="natal-hit-index">
      <div class="board-title">
        <h3>
          ${display(title)}
        </h3>

        <span>
          主要
          ${safe(
            featuredRows.length,
          )}
          个
          · 完整命中
          ${safe(
            allRows.length,
          )}
          个
        </span>
      </div>

      <p class="natal-hit-intro">
        系统从四柱、十神、藏干、五行、关系和结构中提取出
        ${safe(allRows.length)}
        个取象，默认统一收起，需要时展开查看。
      </p>

      ${
        !allRows.length
          ? `
            <p class="muted">
              当前原局未形成可列出的明显取象。
            </p>
          `
          : `
            <details
              class="
                natal-hit-details
                natal-hit-all-details
              "
            >
              <summary>
                <span
                  class="
                    natal-hit-toggle-copy
                  "
                >
                  <span
                    class="
                      natal-hit-toggle-open
                    "
                  >
                    展开全部
                    ${safe(
                      allRows.length,
                    )}
                    个取象
                  </span>

                  <span
                    class="
                      natal-hit-toggle-close
                    "
                  >
                    收起全部取象
                  </span>
                </span>

                <small>
                  主要
                  ${safe(
                    featuredRows.length,
                  )}
                  个
                  ${
                    auxiliaryRows.length
                      ? `
                        · 辅助
                        ${safe(
                          auxiliaryRows.length,
                        )}
                        个
                      `
                      : ""
                  }
                </small>
              </summary>

              <div
                class="
                  natal-hit-details-body
                "
              >
                ${
                  featuredRows.length
                    ? `
                      <section
                        class="
                          natal-hit-group
                          is-primary
                        "
                      >
                        <div
                          class="
                            natal-hit-group-head
                          "
                        >
                          <h4>
                            主要取象
                          </h4>

                          <span>
                            ${safe(
                              featuredRows.length,
                            )}
                            个
                          </span>
                        </div>

                        <div
                          class="
                            natal-hit-compact-list
                          "
                        >
                          ${featuredRows
                            .map(
                              (row) =>
                                renderNatalHitCard(
                                  row,
                                  showEvidence,
                                ),
                            )
                            .join("")}
                        </div>
                      </section>
                    `
                    : ""
                }

                ${
                  auxiliaryRows.length
                    ? `
                      <section
                        class="
                          natal-hit-group
                          is-secondary
                        "
                      >
                        <div
                          class="
                            natal-hit-group-head
                          "
                        >
                          <h4>
                            辅助取象
                          </h4>

                          <span>
                            ${safe(
                              auxiliaryRows.length,
                            )}
                            个
                          </span>
                        </div>

                        <div
                          class="
                            natal-hit-compact-list
                          "
                        >
                          ${auxiliaryRows
                            .map(
                              (row) =>
                                renderNatalHitCard(
                                  row,
                                  showEvidence,
                                ),
                            )
                            .join("")}
                        </div>
                      </section>
                    `
                    : ""
                }
              </div>
            </details>
          `
      }
    </section>
  `;
}

function renderNatalHitCard(
  item = {},
  showEvidence = true,
) {
  const detailItems =
    compact(item.evidence)
      .slice(0, 8);

  const meaning =
    item.meaning ||
    item.brief ||
    compact(item.image).join("、") ||
    "该象用于说明出生原局中的结构倾向。";

  const manifestations =
    compact(item.manifestations)
      .slice(0, 2);

  const strengths =
    compact(item.strengths)
      .slice(0, 2);

  const risks =
    compact(item.risks)
      .slice(0, 2);

  const domains =
    compact(item.domains)
      .map((domain) =>
        natalDomainLabels[domain] ||
        domain,
      )
      .slice(0, 6);

  const hasSemantic =
    Boolean(
      item.hasSemantic &&
      (
        item.formation ||
        item.meaning ||
        manifestations.length ||
        strengths.length ||
        risks.length
      ),
    );

  return `
    <article
      class="natal-hit-row is-${safe(
        item.importance ||
        "medium",
      )}"
    >
      <div class="natal-hit-main">
        <span>
          ${display(
            item.narrativeClusterLabel ||
            item.category ||
            item.type ||
            "取象",
          )}
          ·
          ${display(
            statusLabel(
              item.status,
            ),
          )}
          ·
          ${display(
            confidenceLabel(
              item.importance ||
              item.confidence ||
              "medium",
            ),
          )}
        </span>

        <strong>
          ${display(item.name)}
        </strong>

        <p class="natal-hit-domains">
          <b>基本象义：</b>
          ${display(meaning)}
        </p>

        ${
          hasSemantic
            ? `
              <details class="natal-hit-detail">
                <summary
                  class="natal-hit-evidence-button"
                >
                  查看完整象义
                </summary>

                <div class="natal-hit-detail-body">
                  ${
                    item.formation
                      ? `
                        <p>
                          <b>成象依据</b>
                          <span>
                            ${display(
                              item.formation,
                            )}
                          </span>
                        </p>
                      `
                      : ""
                  }

                  ${
                    manifestations.length
                      ? `
                        <p>
                          <b>现实表现</b>
                        </p>

                        <ul>
                          ${manifestations
                            .map(
                              (text) => `
                                <li>
                                  ${display(text)}
                                </li>
                              `,
                            )
                            .join("")}
                        </ul>
                      `
                      : ""
                  }

                  ${
                    strengths.length
                      ? `
                        <p>
                          <b>有利一面</b>
                        </p>

                        <ul>
                          ${strengths
                            .map(
                              (text) => `
                                <li>
                                  ${display(text)}
                                </li>
                              `,
                            )
                            .join("")}
                        </ul>
                      `
                      : ""
                  }

                  ${
                    risks.length
                      ? `
                        <p>
                          <b>需要注意</b>
                        </p>

                        <ul>
                          ${risks
                            .map(
                              (text) => `
                                <li>
                                  ${display(text)}
                                </li>
                              `,
                            )
                            .join("")}
                        </ul>
                      `
                      : ""
                  }

                  ${
                    domains.length
                      ? `
                        <p>
                          <b>主要影响</b>
                          <span>
                            ${display(
                              domains.join("、"),
                            )}
                          </span>
                        </p>
                      `
                      : ""
                  }

                  ${
                    item.boundary
                      ? `
                        <p class="muted">
                          ${display(
                            item.boundary,
                          )}
                        </p>
                      `
                      : ""
                  }
                </div>
              </details>
            `
            : ""
        }
      </div>

      ${
        showEvidence
          ? `
            <details class="natal-hit-detail">
              <summary
                class="natal-hit-evidence-button"
              >
                查看专业依据
              </summary>

              <div class="natal-hit-detail-body">
                <p>
                  <b>来源</b>
                  <span>
                    ${display(
                      item.source ||
                      "原局结构",
                    )}
                  </span>
                </p>

                ${
                  detailItems.length
                    ? `
                      <ul>
                        ${detailItems
                          .map(
                            (detail) => `
                              <li>
                                ${display(
                                  evidenceText(
                                    detail,
                                  ),
                                )}
                              </li>
                            `,
                          )
                          .join("")}
                      </ul>
                    `
                    : `
                      <p class="muted">
                        详细证据可在内部证据包中追溯。
                      </p>
                    `
                }

                ${
                  compact(
                    item.conditions,
                  ).length
                    ? `
                      <p>
                        <b>成立条件</b>
                        <span>
                          ${display(
                            compact(
                              item.conditions,
                            ).join("；"),
                          )}
                        </span>
                      </p>
                    `
                    : ""
                }

                ${
                  compact(
                    item.counterEvidence,
                  ).length
                    ? `
                      <p>
                        <b>反证</b>
                        <span>
                          ${display(
                            compact(
                              item.counterEvidence,
                            ).join("；"),
                          )}
                        </span>
                      </p>
                    `
                    : ""
                }
              </div>
            </details>
          `
          : ""
      }
    </article>
  `;
}


function resolveNatalHitListDisplay(
  report = {},
  showDebug = false,
) {
  const requestedMode = showDebug
    ? readNatalHitListMode()
    : "contract";
  const contractHitList =
    report.natalDebug
      ?.contractHitList ??
    report.natalDebug
      ?.contractHitListPreview ??
    report.hitList;
  const legacyHitList =
    report.natalDebug
      ?.legacyHitList ??
    report.natalDebug
      ?.hitList ??
    null;
  const hasContractHitList =
    Boolean(contractHitList) &&
    Array.isArray(contractHitList.all);

  if (!hasContractHitList) {
    return {
      mode: requestedMode,
      source: "legacy",
      fallbackReason:
        "contract_hit_list_missing_or_invalid",
      contractHitList: null,
      legacyHitList,
    };
  }

  if (
    requestedMode === "contract" ||
    requestedMode === "compare"
  ) {
    return {
      mode: requestedMode,
      source: requestedMode,
      fallbackReason: null,
      contractHitList,
      legacyHitList,
    };
  }

  if (
    requestedMode === "legacy" &&
    showDebug
  ) {
    return {
      mode: "legacy",
      source: "legacy",
      fallbackReason: null,
      contractHitList,
      legacyHitList,
    };
  }

  return {
    mode: "contract",
    source: "contract",
    fallbackReason: null,
    contractHitList,
    legacyHitList,
  };
}

function readNatalHitListMode() {
  if (
    typeof window === "undefined"
  ) {
    return "legacy";
  }

  const params =
    new URLSearchParams(
      window.location.search,
    );
  const mode =
    params.get("natalHitListMode");

  if (
    mode === "contract" ||
    mode === "compare"
  ) {
    return mode;
  }

  if (mode === "legacy") {
    return "legacy";
  }

  return "contract";
}

function renderReasonChain(report = {}) {
  const rows = buildNatalReasonChain(report);
  return `
    <section class="natal-reason-chain">
      <div class="board-title">
        <h3>专业推理链</h3>
        <span>展开后供师傅复核</span>
      </div>
      <ol>
        ${rows.map((row) => `
          <li>
            <b>${display(row.title)}</b>
            <p>${display(row.text)}</p>
          </li>
        `).join("")}
      </ol>
    </section>
  `;
}

function buildNatalAiEvidencePack(report = {}) {
  return {
    summary: report.summary,
    twelveDomains: buildNatalDomainCards(report),
    hitList: buildNatalHitList(report),
    instruction: "AI 只能基于命局画像和命中取象清单扩展说明，不能重新排盘，不能脱离证据另起判断。",
  };
}

function buildNatalDomainCards(report = {}) {
  return Array.isArray(report.twelveDomains) && report.twelveDomains.length
    ? report.twelveDomains
    : buildNatalPortraitCards(report).map((card) => ({
      key: card.card?.topic || card.label,
      label: card.label,
      title: card.title,
      judgement: card.text,
      manifestation: card.reality,
      summary: card.text,
      reality: card.reality,
      keywords: card.keywords,
      tags: card.keywords,
      evidence: compact(card.card?.evidence),
      matchedCombinations: [],
      condition: compact([card.card?.boundary]),
      bookExplanation: "此维度从原局取象卡和命盘证据综合参考。",
      counterEvidence: compact([card.card?.boundary]),
      confidence: card.card?.confidence || "medium",
    }));
}

export function buildNatalHitList(report = {}) {
  return mergeKnowledgeIntoHitList(
    buildNatalHitListBase(report),
    buildNatalKnowledgeRules(report),
    report,
  );
}

/*
 * 取象索引升级：知识库确定性命中并入索引行，
 * 与旧引擎命中同表展示（类目：知识库取象）。
 */
function mergeKnowledgeIntoHitList(base, knowledgeRules = [], report = {}) {
  if (!knowledgeRules.length) return base;
  const existingIds = new Set(base.all.map((row) => row.id ?? row.title));

  const kbRows = knowledgeRules
    .filter((rule) => rule.claimSupportAllowed !== false)
    .filter((rule) => !existingIds.has(rule.id))
    .map((rule) => normalizeHitRow({
      id: rule.id,
      title: rule.title,
      type: rule.category || "结构象",
      category: "知识库取象",
      status: rule.certainty === "structurally_supported" ? "confirmed" : "conditional",
      importance: Number(rule.priority) >= 80 ? "high" : "medium",
      evidence: compact(rule.triggerEvidence),
      image: compact(rule.imagery?.core),
      domains: compact(rule.domains),
      supports: compact(rule.domains),
      confidence: rule.certainty === "structurally_supported" ? "high" : "medium",
      conditions: compact(rule.requires),
      counterEvidence: compact(rule.weakeningConditions),
    }, report));

  if (!kbRows.length) return base;

  return {
    ...base,
    all: [...base.all, ...kbRows],
    featured: [
      ...base.featured,
      ...kbRows.filter((row) => row.status === "confirmed").slice(0, 4),
    ],
    confirmed: [...base.confirmed, ...kbRows.filter((row) => row.status === "confirmed")],
    conditional: [...base.conditional, ...kbRows.filter((row) => row.status === "conditional")],
    byCategory: {
      ...base.byCategory,
      知识库取象: kbRows,
    },
  };
}

function buildNatalHitListBase(report = {}) {
  if (report.hitList?.all) {
    const all = report.hitList.all.map((item) => normalizeHitRow(item, report));
    return {
      all,
      featured: (report.hitList.featured ?? []).map((item) => normalizeHitRow(item, report)),
      confirmed: (report.hitList.confirmed ?? []).map((item) => normalizeHitRow(item, report)),
      conditional: (report.hitList.conditional ?? []).map((item) => normalizeHitRow(item, report)),
      weak: (report.hitList.weak ?? []).map((item) => normalizeHitRow(item, report)),
      byCategory: report.hitList.byCategory ?? {},
    };
  }
  if (Array.isArray(report.hitList) && report.hitList.length) {
    const all = report.hitList.map((item) => normalizeHitRow(item, report));
    return {
      all,
      featured: all.slice(0, 8),
      confirmed: all.filter((item) => item.status === "confirmed"),
      conditional: all.filter((item) => item.status === "conditional"),
      weak: all.filter((item) => item.status === "weak"),
      byCategory: groupHitRowsByCategory(all),
    };
  }
  return buildFallbackHitList(report);
}

function normalizeHitRow(item = {}, report = {}) {
  return {
    ...item,
    type: item.type || item.category,
    category: item.category || item.type || "结构象",
    status: item.status || "confirmed",
    importance: normalizeImportance(item.importance || item.confidence),
    evidence: compact(item.evidence),
    image: compact(item.image),
    domains: domainLabelsFromKeys(item.domains || item.supports, buildNatalDomainCards(report)),
    supports: compact(item.supports || item.domains),
    confidence: item.confidence || item.importance || "medium",
    conditions: compact(item.conditions),
    counterEvidence: compact(item.counterEvidence),
  };
}

function buildFallbackHitList(report = {}) {
  const domains = buildNatalDomainCards(report);
  const byKey = new Map(domains.map((domain) => [domain.key, domain]));
  const rows = [];

  for (const domain of domains) {
    for (const combination of domain.matchedCombinations || []) {
      const id = combination.id || combination.label;
      const existing = rows.find((row) => row.id === id);
      if (existing) {
        existing.supports = uniqueText([...existing.supports, domain.key]);
        existing.domains = uniqueText([...existing.domains, domain.label]);
        continue;
      }
      rows.push({
        id,
        name: combination.label,
        type: "组合",
        category: "组合象",
        importance: normalizeImportance(domain.confidence || "medium"),
        source: "领域组合规则",
        evidence: compact([combination.evidenceText, combination.judgement]),
        image: compact(combination.keywords).length ? compact(combination.keywords) : [combination.manifestation],
        brief: buildHitBrief({
          category: "组合象",
          name: combination.label,
          image: compact(combination.keywords),
          fallback: combination.manifestation,
        }),
        domains: compact([domain.label]),
        supports: compact([domain.key]),
        confidence: domain.confidence || "medium",
      });
    }
  }

  for (const card of compactCards(report.imageCards)) {
    const supports = hitTopicDomains[card.topic] || [];
    rows.push({
      id: `image-${card.topic || card.title}`,
      name: card.title || topicLabels[card.topic] || "原局取象",
      type: "原局取象",
      category: hitCategoryFromTopic(card.topic),
      importance: normalizeImportance(card.level || card.confidence || "medium"),
      source: topicLabels[card.topic] || "原局取象报告",
      evidence: compact(card.evidence).slice(0, 4),
      image: buildPortraitKeywords(card),
      brief: buildHitBrief({
        category: hitCategoryFromTopic(card.topic),
        name: card.title || topicLabels[card.topic] || "原局取象",
        image: buildPortraitKeywords(card),
        fallback: card.image || card.reality,
      }),
      domains: supports.map((key) => byKey.get(key)?.label).filter(Boolean),
      supports,
      confidence: card.confidence || card.level || "medium",
    });
  }

  for (const item of compact(report.keySignals).slice(0, 6)) {
    const domainsForSignal = domains
      .filter((domain) => compact([domain.title, domain.judgement, domain.manifestation, domain.evidence]).join(" ").includes(item.split("：")[0]))
      .slice(0, 3);
    rows.push({
      id: `signal-${item}`,
      name: item.split("：")[0] || "关键结构",
      type: "结构",
      category: hitCategoryFromText(item),
      importance: "medium",
      source: "关键取象",
      evidence: [item],
      image: [item],
      brief: buildHitBrief({
        category: hitCategoryFromText(item),
        name: item.split("：")[0] || "关键结构",
        image: [item],
        fallback: item,
      }),
      domains: domainsForSignal.length ? domainsForSignal.map((domain) => domain.label) : domains.slice(0, 2).map((domain) => domain.label),
      supports: domainsForSignal.map((domain) => domain.key),
      confidence: "medium",
    });
  }

  const all = dedupeHitRows(rows)
    .sort((a, b) => confidenceScore(b.confidence) - confidenceScore(a.confidence))
    .slice(0, 18);
  return {
    all,
    featured: all.slice(0, 8),
    confirmed: all.filter((item) => item.status === "confirmed"),
    conditional: all.filter((item) => item.status === "conditional"),
    weak: all.filter((item) => item.status === "weak"),
    byCategory: groupHitRowsByCategory(all),
  };
}

function groupHitRowsByCategory(rows = []) {
  const result = {};
  for (const row of rows) {
    if (!result[row.category]) result[row.category] = [];
    result[row.category].push(row);
  }
  return result;
}

function domainLabelsFromKeys(keys = [], domains = []) {
  const byKey = new Map(domains.map((domain) => [domain.key, domain.label]));
  return compact(keys).map((key) => byKey.get(key) || key);
}

function dedupeHitRows(rows = []) {
  const seen = new Map();
  for (const row of rows) {
    const key = row.id || row.name;
    if (!key) continue;
    const current = seen.get(key);
    if (!current) {
      seen.set(key, {
        ...row,
        evidence: compact(row.evidence),
        image: compact(row.image),
        domains: compact(row.domains),
        supports: compact(row.supports),
      });
      continue;
    }
    current.evidence = uniqueText([...current.evidence, ...compact(row.evidence)]).slice(0, 5);
    current.image = uniqueText([...current.image, ...compact(row.image)]).slice(0, 6);
    current.domains = uniqueText([...current.domains, ...compact(row.domains)]).slice(0, 6);
    current.supports = uniqueText([...current.supports, ...compact(row.supports)]).slice(0, 6);
      current.confidence = confidenceScore(row.confidence) > confidenceScore(current.confidence)
      ? row.confidence
      : current.confidence;
    current.importance = confidenceScore(row.importance) > confidenceScore(current.importance)
      ? row.importance
      : current.importance;
  }
  return [...seen.values()].filter((row) => row.name);
}

function normalizeImportance(value = "medium") {
  if (value === "high") return "high";
  if (value === "low") return "low";
  return "medium";
}

function hitCategoryFromTopic(topic = "") {
  if (topic === "relationship") return "关系象";
  if (topic === "movement") return "关系象";
  if (topic === "health") return "五行象";
  if (topic === "family") return "柱位象";
  if (topic === "life_pattern") return "柱位象";
  if (topic === "personality") return "十神象";
  return "十神象";
}

function hitCategoryFromText(text = "") {
  if (/(冲|合|刑|害|破|伏吟|反吟)/.test(text)) return "关系象";
  if (/(五行|寒|暖|燥|湿|木|火|土|金|水)/.test(text)) return "五行象";
  if (/(年柱|月柱|日柱|时柱)/.test(text)) return "柱位象";
  if (/(贵人|桃花|华盖|驿马|将星|羊刃)/.test(text)) return "神煞象";
  return "十神象";
}

function buildHitBrief({ category = "取象", image = [], fallback = "" } = {}) {
  const images = compact(image).slice(0, 4);
  if (images.length) return `${images.join("、")}这几类象较有存在感。`;
  if (fallback) return limitText(fallback, 52);
  if (category === "关系象") return "关系、牵连、边界和现实触发之间有联系。";
  if (category === "五行象") return "五行偏性会落到性格、体质或长期状态里。";
  if (category === "柱位象") return "柱位信息用于定位人生阶段、关系位置和现实落点。";
  return "该象用于支撑原局命局画像。";
}

function limitText(text = "", maxLength = 52) {
  const value = String(text).replace(/\s+/g, " ").trim();
  return value.length > maxLength ? `${value.slice(0, maxLength)}…` : value;
}

function firstSentence(text = "") {
  const value = String(text).replace(/\s+/g, " ").trim();
  return value.match(/[^。！？!?]+[。！？!?]?/)?.[0]?.trim() || value;
}

function cleanCardText(text = "", maxSentences = 2) {
  const value = String(text).replace(/\s+/g, " ").trim();
  if (!value) return "";
  const parts = value.match(/[^。！？!?]+[。！？!?]?/g) ?? [value];
  return parts.slice(0, maxSentences).join("").trim();
}

function confidenceScore(value) {
  return { high: 3, medium: 2, low: 1 }[value] ?? 2;
}

function buildNatalPortraitCards(report = {}) {
  const sourceCards = compactCards(report.imageCards);
  const byTopic = new Map(sourceCards.map((card) => [card.topic, card]));
  const siblingCard = buildSiblingFriendCard(report);
  const cards = portraitOrder
    .map((topic) => topic === "sibling_friend" ? siblingCard : byTopic.get(topic))
    .filter(Boolean)
    .map((card) => ({
      label: portraitLabels[card.topic] || topicLabels[card.topic] || card.title || "原局取象",
      title: card.title || portraitLabels[card.topic] || "原局取象",
      text: card.image || card.title || "",
      reality: card.reality || card.image || card.boundary || "",
      keywords: buildPortraitKeywords(card),
      card,
    }));
  return cards;
}

function buildSiblingFriendCard(report = {}) {
  const cards = compactCards(report.imageCards);
  const joined = compact([report.summary?.mainImage, report.summary?.mainStructure, cards.map((card) => [card.title, card.image, card.reality, card.evidence].flat().join(" "))]).join(" ");
  if (!/(比肩|劫财|比劫|同辈|竞争|合作|朋友|资源分配|资源分摊)/.test(joined)) return null;
  const baseCard = cards.find((card) => /(同辈|竞争|合作|自我|资源)/.test(compact([card.title, card.image, card.reality, card.evidence]).join(" ")))
    || cards.find((card) => card.topic === "personality")
    || cards.find((card) => card.topic === "relationship")
    || {};
  return {
    ...baseCard,
    topic: "sibling_friend",
    title: "同辈关系与合作竞争需要留意",
    image: "同辈、朋友、合作和资源分配容易成为现实里反复出现的主题。",
    reality: "现实中多表现为有自己的节奏，遇到合作、分工、朋友往来时，边界和利益分配需要说清楚。",
    evidence: compact(baseCard.evidence),
    boundary: baseCard.boundary || "同辈关系只是原局取象之一，仍要结合实际人际环境和岁运触发。",
  };
}

function buildNatalFocusItems(report = {}) {
  const cards = buildNatalDomainCards(report);
  const high = cards.find((card) => card.confidence === "high") || cards[0];
  const relation = cards.find((card) => /(关系|合作|牵连|迁动|变化|人脉|同辈)/.test(compact([card.title, card.summary, card.reality, card.evidence]).join(" "))) || cards[1];
  const verify = cards.find((card) => card.confidence === "low" || compact(card.counterEvidence).length > 1) || cards[2];
  return [
    {
      title: "最明显的结构",
      text: high ? `${high.label}较突出，${high.summary || high.reality}` : report.summary?.mainImage || "原局结构需要结合现实反馈确认轻重。",
    },
    {
      title: "最容易应事的地方",
      text: relation ? `${relation.label}容易被现实事件带出来，${relation.reality || relation.summary}` : "人事关系和环境变化可作为后续观察重点。",
    },
    {
      title: "最需要验证的地方",
      text: compact(verify?.counterEvidence)[0] || report.summary?.boundary || "原局只提供倾向，仍要结合实际背景和岁运触发复核。",
    },
  ];
}

function buildNatalMainLines(report = {}) {
  const cards = compactCards(report.imageCards);
  const sorted = cards
    .map((card) => ({
      card,
      score: mainLineScore(card, cards),
    }))
    .sort((a, b) => b.score - a.score)
    .map(({ card }) => card);
  return sorted.slice(0, 3).map((card) => ({
    title: mainLineTitles[card.topic] || topicLabels[card.topic] || card.title || "原局主线",
    signal: card.title || topicLabels[card.topic] || "结构主题",
    text: buildMainLineText(card),
    keywords: buildMainLineKeywords(card),
    evidence: compact(card.evidence),
    card,
  }));
}

function buildNatalReasonChain(report = {}) {
  const summary = report.summary || {};
  const mainLines = buildNatalMainLines(report);
  const relationCard = findRelationCard(report.imageCards || []);
  return [
    {
      title: "先看日主",
      text: summary.dayMaster
        ? `${summary.dayMaster}为观察入口，再看月令、透干和地支承接。`
        : summary.mainStructure || "日主信息待基础排盘生成后复核。",
    },
    {
      title: "再看结构重心",
      text: mainLines[0]?.text || summary.mainImage || "结构重心需结合五行、十神和月令复核。",
    },
    {
      title: "再看辅助力量",
      text: mainLines[1]?.text || summary.usefulHint || "辅助力量需看印比、食伤、财官是否能承接主线。",
    },
    {
      title: "再看关系牵动",
      text: relationCard
        ? buildMainLineText(relationCard)
        : "原局关系触发暂不突出，先保留为后续岁运复核线索。",
    },
    {
      title: "合成判断",
      text: summary.mainImage || compact(mainLines.map((line) => line.signal)).join("；") || "原局主线需结合现实反馈再定轻重。",
    },
  ];
}

function buildNatalImageEvidenceCards(evidencePack = {}) {
  const hitCards = (evidencePack.hits || []).map((hit) => ({
    label: hit.label,
    kind: hit.type === "pattern" ? "命中象" : "十神象",
    source: hit.source,
    basis: compact([hit.source]),
    condition: hit.condition,
    bookExplanation: compact([hit.bookExplanation]),
    realityImages: hit.realityImages,
    counterEvidence: hit.counterEvidence,
  }));
  const relationCards = groupNatalRelations(evidencePack.relations || []);

  return [...hitCards, ...relationCards].filter((item) => item.label);
}

function groupNatalRelations(relations = []) {
  const groups = new Map();
  relations.forEach((relation) => {
    const pair = extractRelationPair(relation.description);
    const key = pair || relation.label || "关系触发";
    const current = groups.get(key) || {
      label: pair || relation.label || "关系触发",
      kind: "关系象",
      source: relation.label ? `关系：${relation.label}` : relation.source,
      basis: [],
      relationTypes: [],
      condition: relation.condition,
      bookExplanation: compact([relation.bookExplanation]),
      realityImages: relation.realityImages,
      counterEvidence: relation.counterEvidence,
    };
    current.relationTypes.push(extractRelationType(relation.description) || relation.label);
    groups.set(key, current);
  });

  return [...groups.values()].map((group) => ({
    ...group,
    relationTypes: uniqueText(group.relationTypes),
  })).map((group) => ({
    ...group,
    basis: [buildRelationBasis(group.label, group.relationTypes, {
      label: group.label,
      image: group.realityImages,
      condition: group.condition,
      source: group.source,
    })],
  }));
}

function renderNatalImageEvidenceCard(item = {}) {
  return `
    <article class="natal-image-evidence-card">
      <header>
        <span>${display(item.kind || "取象")}</span>
        <h5>${display(item.label)}</h5>
        ${item.source ? `<b>${display(item.source)}</b>` : ""}
      </header>
      <div class="natal-image-card-evidence-grid">
        ${renderEvidenceCardBlock("命盘依据", item.basis, item.kind === "关系象" ? "命中位置" : "")}
        ${renderEvidenceCardBlock("成立条件", item.condition)}
        ${renderEvidenceCardBlock("书籍解释", item.bookExplanation)}
        ${renderEvidenceCardBlock("现实对应", item.realityImages)}
        ${renderEvidenceCardBlock("反证方式", item.counterEvidence)}
      </div>
    </article>
  `;
}

function renderEvidenceCardBlock(title, items = [], prefix = "") {
  const rows = compact(items);
  return `
    <section>
      <h6>${safe(title)}</h6>
      ${rows.length
        ? `<ul>${rows.map((item) => `<li>${prefix ? `<b>${safe(prefix)}</b>` : ""}${display(item)}</li>`).join("")}</ul>`
        : `<p class="muted">暂无明确内容。</p>`}
    </section>
  `;
}

function renderNatalRuleDebugSection(
  report = {},
) {
  const ruleEvaluation =
    report.atomicFacts
      ?.debug
      ?.ruleEvaluation ??
    [];

  const resolvedFacts =
    report.resolvedFacts ??
    report.atomicFacts?.facts ??
    [];

  const suppressedFacts =
    report.suppressedFacts ??
    report.atomicFacts
      ?.suppressedFacts ??
    [];

  const matchedRules =
    ruleEvaluation.filter(
      (rule) => rule.matched,
    );

  const unmatchedRules =
    ruleEvaluation.filter(
      (rule) => !rule.matched,
    );

  const ruleFactMap = new Map();

  for (const fact of resolvedFacts) {
    if (fact.sourceRuleId) {
      ruleFactMap.set(
        fact.sourceRuleId,
        fact,
      );
    }
  }

  return `
    <section class="natal-rule-debug">
      <details>
        <summary>
          <span>内部规则调试</span>
          <small>
            ${safe(
              matchedRules.length,
            )} 条命中 /
            ${safe(
              ruleEvaluation.length,
            )} 条规则 /
            ${safe(
              suppressedFacts.length,
            )} 条被抑制
          </small>
        </summary>

        <div class="natal-rule-debug-body">
          <div class="natal-rule-debug-stats">
            ${renderDebugStat(
              "最终事实",
              resolvedFacts.length,
            )}

            ${renderDebugStat(
              "命中规则",
              matchedRules.length,
            )}

            ${renderDebugStat(
              "未命中规则",
              unmatchedRules.length,
            )}

            ${renderDebugStat(
              "被抑制",
              suppressedFacts.length,
            )}
          </div>

          <h4>已命中的高阶规则</h4>

          ${
            matchedRules.length
              ? `
                <div class="natal-debug-table-wrap">
                  <table class="natal-debug-table">
                    <thead>
                      <tr>
                        <th>规则ID</th>
                        <th>规则名称</th>
                        <th>得分</th>
                        <th>作用维度</th>
                        <th>命中依据</th>
                      </tr>
                    </thead>

                    <tbody>
                      ${matchedRules
                        .map((rule) =>
                          renderMatchedRuleRow(
                            rule,
                            ruleFactMap.get(
                              rule.ruleId,
                            ),
                          ),
                        )
                        .join("")}
                    </tbody>
                  </table>
                </div>
              `
              : `
                <p class="muted">
                  当前命盘没有命中高阶组合规则。
                </p>
              `
          }

          ${
            suppressedFacts.length
              ? `
                <details class="natal-debug-subdetails">
                  <summary>
                    查看被合并或抑制的事实
                  </summary>

                  <div class="natal-debug-suppressed-list">
                    ${suppressedFacts
                      .map(
                        (fact) => `
                          <article>
                            <strong>
                              ${display(
                                fact.name ||
                                fact.label ||
                                fact.id,
                              )}
                            </strong>

                            <span>
                              ${display(
                                fact.suppressedReason ||
                                "与更强事实重复或冲突",
                              )}
                            </span>

                            ${
                              fact.suppressedBy
                                ? `
                                  <small>
                                    保留：
                                    ${display(
                                      fact.suppressedBy,
                                    )}
                                  </small>
                                `
                                : ""
                            }
                          </article>
                        `,
                      )
                      .join("")}
                  </div>
                </details>
              `
              : ""
          }

          ${
            unmatchedRules.length
              ? `
                <details class="natal-debug-subdetails">
                  <summary>
                    查看未命中规则
                  </summary>

                  <div class="natal-debug-unmatched-list">
                    ${unmatchedRules
                      .map(
                        renderUnmatchedRule,
                      )
                      .join("")}
                  </div>
                </details>
              `
              : ""
          }
        </div>
      </details>
    </section>
  `;
}

function renderMatchedRuleRow(
  rule,
  fact = {},
) {
  const matchedConditions =
    collectRuleConditions(
      rule,
      true,
    );

  return `
    <tr>
      <td>
        <code>
          ${display(
            rule.ruleId,
          )}
        </code>
      </td>

      <td>
        <strong>
          ${display(
            fact.name ||
            rule.ruleName ||
            rule.ruleId,
          )}
        </strong>

        ${
          fact.brief
            ? `
              <small>
                ${display(
                  fact.brief,
                )}
              </small>
            `
            : ""
        }
      </td>

      <td>
        ${safe(
          fact.score ?? "-",
        )}
      </td>

      <td>
        ${display(
          compact(
            fact.domains,
          ).join("、") ||
          "-",
        )}
      </td>

      <td>
        ${display(
          matchedConditions.join("；") ||
          compact(
            fact.evidence,
          )
            .map(evidenceText)
            .join("；") ||
          "规则条件成立",
        )}
      </td>
    </tr>
  `;
}

function renderUnmatchedRule(
  rule = {},
) {
  const failedConditions =
    collectRuleConditions(
      rule,
      false,
    );

  return `
    <article>
      <strong>
        ${display(
          rule.ruleName ||
          rule.ruleId,
        )}
      </strong>

      <code>
        ${display(
          rule.ruleId,
        )}
      </code>

      <p>
        ${display(
          failedConditions.join("；") ||
          "未通过自定义条件或组合条件",
        )}
      </p>
    </article>
  `;
}

function collectRuleConditions(
  rule = {},
  matched,
) {
  const conditions = [
    ...compact(rule.all),
    ...compact(rule.any),
    ...compact(rule.none),
    rule.custom,
  ].filter(Boolean);

  return conditions
    .filter(
      (condition) =>
        Boolean(
          condition.matched,
        ) === matched,
    )
    .map(
      (condition) => {
        const label =
          condition.label ||
          condition.path ||
          "条件";

        const actual =
          debugValue(
            condition.actual,
          );

        const expected =
          debugValue(
            condition.expected,
          );

        if (
          actual &&
          expected &&
          actual !== expected
        ) {
          return `${label}：实际 ${actual}，要求 ${expected}`;
        }

        if (actual) {
          return `${label}：${actual}`;
        }

        return matched
          ? `${label}成立`
          : `${label}未成立`;
      },
    );
}

function renderDebugStat(
  label,
  value,
) {
  return `
    <article>
      <strong>
        ${safe(value)}
      </strong>
      <span>
        ${display(label)}
      </span>
    </article>
  `;
}

function debugValue(value) {
  if (
    value === undefined ||
    value === null ||
    value === ""
  ) {
    return "";
  }

  if (Array.isArray(value)) {
    return value
      .map(debugValue)
      .filter(Boolean)
      .join("、");
  }

  if (
    typeof value === "object"
  ) {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }

  return String(value);
}

function isNatalDebugEnabled() {
  if (
    typeof window === "undefined"
  ) {
    return false;
  }

  const params =
    new URLSearchParams(
      window.location.search,
    );

  return (
    params.get("natalDebug") === "1" ||
    window.localStorage
      ?.getItem("natalDebug") === "1" ||
    window.__SHOW_NATAL_DEBUG__ === true
  );
}

function ensureNatalDebugStyles() {
  if (
    typeof document === "undefined" ||
    document.getElementById(
      "natal-debug-v2-styles",
    )
  ) {
    return;
  }

  const style =
    document.createElement("style");

  style.id =
    "natal-debug-v2-styles";

  style.textContent = `
    .natal-engine-badge,
    .natal-v2-source {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      padding: 4px 9px;
      border: 1px solid rgba(120, 95, 60, .24);
      border-radius: 999px;
      font-size: 12px;
      color: #766247;
      background: rgba(250, 246, 237, .75);
    }

    .natal-v2-source.is-legacy {
      opacity: .65;
    }

    .natal-master-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }

    .natal-master-section {
      padding: 12px 0;
      border-bottom: 1px dashed rgba(120, 95, 60, .2);
    }

    .natal-master-section:last-child {
      border-bottom: 0;
    }

    .natal-master-section p,
    .natal-master-conclusion p {
      margin: 6px 0 0;
      line-height: 1.8;
    }

    .natal-master-structure,
    .natal-master-boundary,
    .natal-master-condition-note {
      line-height: 1.75;
    }

    .natal-rule-debug {
      margin-top: 24px;
      border: 1px solid rgba(120, 95, 60, .25);
      border-radius: 14px;
      background: rgba(248, 245, 238, .72);
      overflow: hidden;
    }

    .natal-rule-debug > details > summary {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 16px 18px;
      cursor: pointer;
      font-weight: 700;
    }

    .natal-rule-debug-body {
      padding: 0 18px 18px;
    }

    .natal-rule-debug-stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
      margin: 4px 0 18px;
    }

    .natal-rule-debug-stats article {
      padding: 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, .72);
      text-align: center;
    }

    .natal-rule-debug-stats strong,
    .natal-rule-debug-stats span {
      display: block;
    }

    .natal-rule-debug-stats strong {
      font-size: 20px;
    }

    .natal-debug-table-wrap {
      overflow-x: auto;
    }

    .natal-debug-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }

    .natal-debug-table th,
    .natal-debug-table td {
      padding: 10px;
      border-bottom: 1px solid rgba(120, 95, 60, .16);
      text-align: left;
      vertical-align: top;
    }

    .natal-debug-table td small {
      display: block;
      margin-top: 5px;
      opacity: .72;
      line-height: 1.5;
    }

    .natal-debug-subdetails {
      margin-top: 16px;
    }

    .natal-debug-subdetails > summary {
      cursor: pointer;
      font-weight: 700;
    }

    .natal-debug-suppressed-list,
    .natal-debug-unmatched-list {
      display: grid;
      gap: 8px;
      margin-top: 10px;
    }

    .natal-debug-suppressed-list article,
    .natal-debug-unmatched-list article {
      padding: 10px 12px;
      border-radius: 9px;
      background: rgba(255, 255, 255, .64);
    }

    .natal-debug-suppressed-list span,
    .natal-debug-suppressed-list small,
    .natal-debug-unmatched-list p {
      display: block;
      margin-top: 4px;
      line-height: 1.55;
    }

    @media (max-width: 720px) {
      .natal-rule-debug-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .natal-master-head {
        flex-direction: column;
      }
    }
  `;

  document.head.appendChild(style);
}

function bindNatalEvidencePopup(
  root,
) {
  root
    .querySelectorAll(
      ".natal-evidence-open",
    )
    .forEach(
      (button) => {
        button.addEventListener(
          "click",
          () => {
            const card =
              button.closest(
                ".natal-summary-card",
              );

            /*
             * 十二领域标题现在是strong，
             * 旧版取象卡标题可能仍是h3/h4。
             */
            const titleNode =
              card?.querySelector(
                [
                  ".natal-domain-card-title-row strong",
                  "header h3",
                  "header h4",
                  "header h5",
                  "header strong",
                ].join(","),
              );

            const topicNode =
              card?.querySelector(
                [
                  ".natal-domain-card-meta span",
                  "header .eyebrow",
                  "header > span",
                  "header span",
                ].join(","),
              );

            const template =
              card?.querySelector(
                ".natal-evidence-template",
              );

            openNatalEvidencePopup({
              title:
                titleNode
                  ?.textContent
                  ?.trim() ||
                "取象依据",

              topic:
                topicNode
                  ?.textContent
                  ?.trim() ||
                "原局取象",

              content:
                template
                  ?.innerHTML ||
                "<p>暂无依据。</p>",
            });
          },
        );
      },
    );
}

function openNatalEvidencePopup({
  title,
  topic,
  content,
} = {}) {
  const existing =
    document.querySelector(
      ".natal-evidence-popup-backdrop",
    );

  if (existing) {
    document.body.style.overflow =
      existing.dataset
        .restoreOverflow ||
      "";

    existing.remove();
  }

  const previousOverflow =
    document.body.style.overflow;

  const backdrop =
    document.createElement(
      "div",
    );

  backdrop.className =
    "natal-evidence-popup-backdrop";

  backdrop.dataset.restoreOverflow =
    previousOverflow;

  backdrop.innerHTML = `
    <div
      class="natal-evidence-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="natal-evidence-popup-title"
    >
      <div
        class="natal-evidence-popup-head"
      >
        <div>
          <p class="eyebrow">
            ${safe(
              topic ||
              "原局取象",
            )}
          </p>

          <h3
            id="natal-evidence-popup-title"
          >
            ${safe(
              title ||
              "取象依据",
            )}
          </h3>
        </div>

        <button
          type="button"
          class="
            natal-evidence-popup-close
          "
          aria-label="关闭"
        >
          ×
        </button>
      </div>

      <div
        class="natal-evidence-popup-body"
      >
        ${content}
      </div>
    </div>
  `;

  const closeButton =
    backdrop.querySelector(
      ".natal-evidence-popup-close",
    );

  const closePopup = () => {
    document.removeEventListener(
      "keydown",
      onKeyDown,
    );

    document.body.style.overflow =
      backdrop.dataset
        .restoreOverflow ||
      "";

    backdrop.remove();
  };

  const onKeyDown = (
    event,
  ) => {
    if (
      event.key ===
      "Escape"
    ) {
      closePopup();
    }
  };

  backdrop.addEventListener(
    "click",
    (event) => {
      if (
        event.target ===
        backdrop
      ) {
        closePopup();
      }
    },
  );

  closeButton?.addEventListener(
    "click",
    closePopup,
  );

  document.addEventListener(
    "keydown",
    onKeyDown,
  );

  document.body.appendChild(
    backdrop,
  );

  document.body.style.overflow =
    "hidden";

  requestAnimationFrame(
    () => {
      closeButton?.focus();
    },
  );
}
function renderOverview(report = {}) {
  const summary = report.summary ?? {};
  const cards = report.imageCards ?? [];
  const overview = buildOverviewItems(summary, cards, report.needVerify);

  const mainText = overview.find(([label]) => label === "一句话总览")?.[1] || "待复核。";
  const advantageText = overview.find(([label]) => label === "核心优势")?.[1] || "待复核。";
  const pressureText = overview.find(([label]) => label === "主要压力")?.[1] || "待复核。";
  const realityText = overview.find(([label]) => label === "现实验证点")?.[1] || "待复核。";

  return `
    <section class="natal-overview-card natal-overview-hero">
      <div class="board-title">
        <h3>原局总论</h3>
        <span>${safe(confidenceLabel(summary.confidence))}</span>
      </div>

      <article class="natal-main-conclusion">
        <span>原局一句话</span>
        <p>${display(mainText)}</p>
      </article>

      <div class="natal-overview-points">
        <article>
          <b>核心优势</b>
          <p>${display(advantageText)}</p>
        </article>
        <article>
          <b>主要压力</b>
          <p>${display(pressureText)}</p>
        </article>
        <article>
          <b>现实验证</b>
          <p>${display(realityText)}</p>
        </article>
      </div>
    </section>
  `;
}

function buildOverviewItems(summary = {}, cards = [], needVerify = []) {
  const fallbackCards = fallbackOverviewTopics
    .map((topic) => cards.find((card) => card.topic === topic))
    .filter(Boolean);
  const highCards = cards.filter((card) => card.level === "high");
  const firstHighCard = highCards[0] ?? fallbackCards[0] ?? cards[0] ?? {};
  const pressureCard = cards.find((card) => card.confidence === "low")
    ?? cards.find((card) => card.boundary)
    ?? fallbackCards[1]
    ?? cards[1]
    ?? {};
  const realityCard = fallbackCards.find((card) => card.reality)
    ?? cards.find((card) => card.reality)
    ?? {};

  return [
    ["一句话总览", summary.mainImage || fallbackCards.map((card) => card.image).filter(Boolean).slice(0, 2).join("；")],
    ["核心优势", firstHighCard.image || firstHighCard.title || summary.mainStructure],
    ["主要压力", summary.usefulHint || pressureCard.boundary || pressureCard.title],
    ["现实验证点", realityCard.reality || compact(needVerify)[0] || summary.boundary],
  ];
}

function renderKeywordSummary(cards = []) {
  const chips = cards
    .map((card) => ({
      label: card.tags?.[0] || card.title || topicLabels[card.topic] || card.topic,
      level: card.level || card.confidence || "medium",
      confidence: card.confidence || "medium",
    }))
    .filter((item) => item.label)
    .slice(0, 6);
  return `
    <section class="natal-keyword-section">
      <div class="board-title">
        <h3>关键取象摘要</h3>
        <span>${safe(chips.length)} 个关键词</span>
      </div>
      <div class="natal-keyword-chips">
        ${chips.map((item) => `<span class="natal-keyword-chip is-${safe(item.level)}">${display(item.label)}<small>${safe(confidenceLabel(item.confidence))}</small></span>`).join("")}
      </div>
    </section>
  `;
}

function renderGroupedCards(cards = []) {
  return `
    <details class="natal-grouped-cards natal-grouped-details">
      <summary>
        <span>
          <strong>原局九项取象明细</strong>
          <small>性格、家庭、学业、事业、财务、感情等维度，供展开复核。</small>
        </span>
        <b>3 类 · ${safe(cards.length)} 个维度</b>
      </summary>
      <div class="natal-grouped-details-body">
        ${cardGroups.map((group) => renderCardGroup(group, cards)).join("")}
      </div>
    </details>
  `;
}

function renderCardGroup(group, cards = []) {
  const rows = group.topics
    .map((topic) => cards.find((card) => card.topic === topic))
    .filter(Boolean);

  return `
    <details class="natal-card-group natal-card-group-entry">
      <summary>
        <span>
          <strong>${safe(group.title)}</strong>
          <small>${safe(group.desc || "点击查看该组取象")}</small>
        </span>
        <b>${safe(rows.length)} 张</b>
      </summary>
      <div class="natal-compact-grid">
        ${rows.map(renderImageCard).join("")}
      </div>
    </details>
  `;
}

function renderImageCard(card = {}) {
  return `
    <article class="natal-image-card natal-compact-card natal-summary-card">
      <header>
        <span>${safe(topicLabels[card.topic] ?? card.topic)}</span>
        <h3>${display(card.title)}</h3>
      </header>

      <p>${display(card.image)}</p>

      ${card.reality ? `<small class="natal-card-reality">${display(card.reality)}</small>` : ""}

      <footer class="natal-card-footer">
        <span class="confidence-chip">${safe(confidenceLabel(card.confidence))}</span>
        <button type="button" class="natal-evidence-open">查看依据</button>
      </footer>

      <template class="natal-evidence-template">
        ${renderCardEvidenceDetail(card)}
      </template>
    </article>
  `;
}

function renderCardEvidenceDetail(card = {}) {
  const evidenceRows = compact(card.evidence);

  return `
    <div class="natal-card-detail natal-evidence-detail">
      <section class="natal-evidence-block">
        <h4>命盘依据</h4>
        ${evidenceRows.length
          ? `<div class="natal-evidence-list">
              ${evidenceRows.map((item, index) => `
                <p>
                  <b>${safe(index + 1)}</b>
                  <span>${display(item)}</span>
                </p>
              `).join("")}
            </div>`
          : `<p class="muted">暂无明确证据，需结合整体结构复核。</p>`}
      </section>

      <div class="natal-evidence-two-col">
        ${card.reality ? `
          <section class="natal-evidence-block is-reality">
            <h4>现实应象</h4>
            <p>${display(card.reality)}</p>
          </section>
        ` : ""}

        ${card.boundary ? `
          <section class="natal-evidence-block is-boundary">
            <h4>成立边界</h4>
            <p>${display(card.boundary)}</p>
          </section>
        ` : ""}
      </div>
    </div>
  `;
}

/*
 * 把命书取象（象辞库命中，带崔文举/杨清娟等出处）按领域挂到 domain.bookImages。
 * 这是把用户整理的书本取象接进原局报告的关键：领域卡「查看依据」据此展示书证。
 */
function attachBookEvidenceToDomains(domains = [], report = {}) {
  let index;
  try {
    index = buildNatalEvidenceIndex({
      report,
      knowledgeRules: buildNatalKnowledgeRulesFull(report),
    });
  } catch {
    index = { domains: [] };
  }
  const byKey = new Map(
    (index.domains || []).map((d) => [d.key, d.rows || []]),
  );
  const chartBasis = buildNatalChartBasisRows(report);
  const gender = report?.featureVector?.meta?.gender || "";
  const usedBookNames = new Set();
  for (const domain of domains) {
    // 命盘依据按领域筛出相关事实（相关十神/宫位/关系），使依据与十二领域挂钩
    domain.chartBasis = filterChartBasisForDomain(chartBasis, domain.key, gender).map((r) => r.text);
    const rows = byKey.get(domain.key) || [];
    const comboTokens = combinationKeywords(domain);
    // 只取带命书出处的书证取象；与本域「命中组合」同主题的排前，让命中组合能在书证里找到
    const candidates = rows
      .filter((r) => r.source && r.kind === "知识库")
      .map((r) => ({ ...r, _align: sharedTokenCount(r.name, comboTokens) }))
      .sort(
        (a, b) =>
          b._align - a._align ||
          (a.tierRank ?? 2) - (b.tierRank ?? 2) ||
          (b.priority ?? 0) - (a.priority ?? 0),
      );
    // 同一条书证只在最先匹配到的领域展示一次，避免十二张卡反复出现同一句总纲。
    // 各领域自己的具体规则仍按对齐度、档位和优先级取前八条。
    domain.bookImages = candidates
      .filter((row) => !usedBookNames.has(row.name))
      .slice(0, 8);
    for (const row of domain.bookImages) usedBookNames.add(row.name);
  }
  return domains;
}

// 命盘依据：从 featureVector 生成真实结构事实（四柱十神落点 + 日主强弱 + 关系），
// 取代原来"X柱 柱位信息"占位符与总批散文，保证命盘依据是硬结构。
const PILLAR_LABEL_CN = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" };
const STRENGTH_LABEL_CN = { strong: "偏强", weak: "偏弱", balanced: "中和", mixed: "强弱混杂", none: "待引动" };

function buildNatalChartBasisRows(report = {}) {
  const fv = report.featureVector || {};
  const pillars = fv.pillars || {};
  const rows = [];
  for (const key of ["year", "month", "day", "hour"]) {
    const p = pillars[key];
    if (!p) continue;
    const gz = `${p.stem ?? ""}${p.branch ?? ""}`;
    const parts = [];
    const gods = [];
    if (p.stemTenGod && p.stemTenGod !== "日主") { parts.push(`${p.stemTenGod}透干`); gods.push(p.stemTenGod); }
    else if (p.stemTenGod === "日主") parts.push("日主");
    if (p.branchMainTenGod) { parts.push(`${p.branchMainTenGod}居支`); gods.push(p.branchMainTenGod); }
    const hidden = Array.isArray(p.hiddenStems)
      ? p.hiddenStems.filter((h) => h?.role !== "主气" && h?.tenGod).map((h) => h.tenGod)
      : [];
    if (hidden.length) { parts.push(`藏${[...new Set(hidden)].join("、")}`); gods.push(...hidden); }
    rows.push({ kind: "pillar", pillar: PILLAR_LABEL_CN[key], gods, text: `${PILLAR_LABEL_CN[key]}${gz}：${parts.join("、")}` });
  }
  const dm = fv.dayMaster || {};
  if (dm.stem) {
    const strength = STRENGTH_LABEL_CN[dm.strengthLevel] ?? dm.strengthLevel ?? "";
    const root = dm.rootLevel === "strong" ? "、根气较旺" : dm.rootLevel === "weak" ? "、根气偏弱" : "";
    rows.push({ kind: "dayMaster", pillar: "日柱", gods: ["日主"], text: `日主${dm.stem}${dm.element ?? ""}，${strength}${root}${dm.inSeason ? "、月令得气" : ""}` });
  }
  const relations = fv.relationMatrix?.relations || fv.relations || [];
  for (const r of relations.slice(0, 8)) {
    const type = String(r.type || r.name || "").replace(/^地支|^天干/, "");
    const pilArr = Array.isArray(r.pillars) ? r.pillars : [];
    const mem = Array.isArray(r.members) ? r.members.join("") : "";
    if (type && (pilArr.length || mem)) {
      rows.push({ kind: "relation", pillar: pilArr.join(""), pillarList: pilArr, gods: [], text: `${pilArr.join("")}见${mem}${type}` });
    }
  }
  return rows;
}

// 每个领域相关的十神与宫位（命盘依据据此筛出与本域有关的事实）
const DOMAIN_BASIS_RELEVANCE = {
  self: { gods: ["日主", "比肩", "劫财"], pillars: ["日柱", "月柱"], dayMaster: true },
  parents: { gods: ["正印", "偏印", "正财", "偏财"], pillars: ["年柱", "月柱"] },
  siblings: { gods: ["比肩", "劫财"], pillars: ["月柱"] },
  spouse: { gods: ["正财", "偏财", "正官", "七杀"], pillars: ["日柱"] },
  children: { gods: ["食神", "伤官", "正官", "七杀"], pillars: ["时柱"] },
  wealth: { gods: ["正财", "偏财"], pillars: [] },
  health: { gods: ["日主"], pillars: ["日柱"], dayMaster: true },
  career: { gods: ["正官", "七杀", "食神", "伤官"], pillars: ["月柱"] },
  movement: { gods: [], pillars: ["年柱", "时柱"], relations: true },
  friends: { gods: ["比肩", "劫财"], pillars: [] },
  property: { gods: ["正印", "偏印"], pillars: ["时柱"] },
  fortune: { gods: ["正印", "偏印", "食神", "伤官", "日主"], pillars: [], dayMaster: true },
};

// 把全盘命盘依据筛成"与本领域相关"的子集：命中相关十神、或落在相关宫位、或关系触及相关柱。
// 夫妻/子女按性别取用神：男命妻=财、子=官杀；女命夫=官杀、子=食伤。
function filterChartBasisForDomain(rows = [], domainKey = "", gender = "") {
  const rel = DOMAIN_BASIS_RELEVANCE[domainKey];
  if (!rel) return rows;
  const isMale = /^m|男/i.test(String(gender));
  let gods = rel.gods;
  if (domainKey === "spouse") gods = isMale ? ["正财", "偏财"] : ["正官", "七杀"];
  if (domainKey === "children") gods = isMale ? ["正官", "七杀"] : ["食神", "伤官"];
  const godSet = new Set(gods);
  const pillarSet = new Set(rel.pillars);
  const kept = rows.filter((row) => {
    if (row.kind === "dayMaster") return Boolean(rel.dayMaster);
    if (row.kind === "relation") {
      if (rel.relations) return true;
      return (row.pillarList || []).some((p) => pillarSet.has(p));
    }
    // pillar 行：命中相关十神，或本身是相关宫位
    if (pillarSet.has(row.pillar)) return true;
    return (row.gods || []).some((g) => godSet.has(g));
  });
  return kept.length ? kept : rows;
}

// 从领域「命中组合」标签里抽结构关键词（坏/破归一），用于对齐书证取象
function combinationKeywords(domain = {}) {
  const labels = (Array.isArray(domain.matchedCombinations) ? domain.matchedCombinations : [])
    .map((c) => String(c?.label ?? ""))
    .join(" ")
    .replace(/坏/g, "破");
  const tokens = labels.match(/正财|偏财|正官|七杀|正印|偏印|食神|伤官|比肩|劫财|财官|财星|官杀|印星|比劫|食伤|承接|破印|夺财|分财|冲|合|刑|穿|墓/g) || [];
  return new Set(tokens);
}

function sharedTokenCount(name = "", tokenSet) {
  if (!tokenSet || !tokenSet.size) return 0;
  const text = String(name).replace(/坏/g, "破");
  let n = 0;
  for (const tok of tokenSet) {
    if (text.includes(tok)) n += 1;
  }
  return n;
}

// 命盘依据只保留结构性证据（含干支/十神落点/关系/宫位/五行），
// 剔除裸十神名与总批式散文句，避免"取象跟命盘匹配不上"的观感。
const EVIDENCE_STRUCTURAL_TOKEN =
  /柱|地支|天干|[年月日时][支干]|根|透|藏干|藏|冲|合|刑|穿|破|晦|耗|墓|库|宫|月令|五行|羊刃|禄|通根|落点|入库|成势|连体|旺|弱|党|星/;
const EVIDENCE_BARE_TENGOD =
  /^(比肩|劫财|食神|伤官|正财|偏财|正官|七杀|正印|偏印|日主|比劫)$/;

function filterStructuralEvidenceRows(rows = []) {
  const list = Array.isArray(rows) ? rows : [];
  const kept = list.filter((row) => {
    const text = String(row || "").trim();
    if (!text) return false;
    if (EVIDENCE_BARE_TENGOD.test(text)) return false;
    return EVIDENCE_STRUCTURAL_TOKEN.test(text);
  });
  return kept.length ? kept : list;
}

function renderDomainEvidenceDetail(
  domain = {},
) {
  // 命盘依据优先用 featureVector 的真实结构事实；缺失时回退到过滤后的领域证据
  const evidenceRows =
    Array.isArray(domain.chartBasis) && domain.chartBasis.length
      ? domain.chartBasis
      : filterStructuralEvidenceRows(
          normalizeDomainEvidenceRows(
            domain.evidence,
          ),
        );

  const combinationRows =
    Array.isArray(
      domain.matchedCombinations,
    )
      ? domain.matchedCombinations
          .filter(Boolean)
      : [];

  const bookRows =
    Array.isArray(domain.bookImages)
      ? domain.bookImages.filter(Boolean)
      : [];

  // 查看依据只保留「命盘依据 + 命中组合 + 书证取象」，不再展示资料解释与复核栏
  const explanationText = "";

  const conditionRows =
    normalizeDomainEvidenceRows(
      domain.condition ||
      domain.conditions ||
      [],
      {
        dropPlaceholders:
          false,
      },
    );

  const counterRows =
    normalizeDomainEvidenceRows(
      domain.counterEvidence ||
      domain.boundary ||
      [],
      {
        dropPlaceholders:
          false,
      },
    );

  /*
   * 现实对应只读取真正的现实表现字段。
   * 没有内容时不再制造空白卡片，
   * 也不拿整体判断强行重复填充。
   */
  const realityText =
    normalizeEvidenceNarrative(
      domain.manifestation ||
      domain.reality ||
      "",
    );

  const hasContext =
    combinationRows.length > 0 ||
    Boolean(explanationText);

  // 复核栏（成立条件/现实对应/反证与边界）不再展示
  const hasReview = false;

  return `
    <div
      class="
        natal-card-detail
        natal-evidence-detail
      "
    >
      <section
        class="
          natal-evidence-block
          natal-evidence-primary
        "
      >
        <h4>
          命盘依据
          <span class="natal-ev-subnote">这一域相关的命盘客观结构 · 十神落点 / 强弱 / 关系</span>
        </h4>

        ${renderEvidenceParagraphList(
          evidenceRows,
        )}
      </section>

      ${
        hasReview
          ? `
            <div
              class="
                natal-evidence-review-grid
              "
            >
              ${
                conditionRows.length
                  ? `
                    <section
                      class="
                        natal-evidence-block
                        is-condition
                      "
                    >
                      <h4>
                        成立条件
                      </h4>

                      ${renderEvidenceParagraphList(
                        conditionRows,
                      )}
                    </section>
                  `
                  : ""
              }

              ${
                realityText
                  ? `
                    <section
                      class="
                        natal-evidence-block
                        is-reality
                      "
                    >
                      <h4>
                        现实对应
                      </h4>

                      <p>
                        ${display(
                          realityText,
                        )}
                      </p>
                    </section>
                  `
                  : ""
              }

              ${
                counterRows.length
                  ? `
                    <section
                      class="
                        natal-evidence-block
                        is-boundary
                      "
                    >
                      <h4>
                        反证与边界
                      </h4>

                      ${renderEvidenceParagraphList(
                        counterRows,
                      )}
                    </section>
                  `
                  : ""
              }
            </div>
          `
          : ""
      }

      ${
        bookRows.length
          ? `
            <div class="natal-ev-connector"><span>据此取象</span></div>
            <section
              class="
                natal-evidence-block
                natal-book-evidence
              "
            >
              <h4>
                命中组合
                <span class="natal-ev-subnote">据上列结构命中的书本取象</span>
              </h4>

              <ul class="natal-book-list">
                ${bookRows
                  .map(
                    (row) => `
                      <li class="natal-book-row is-${row.tier === "明确" ? "clear" : row.tier === "参考" ? "reference" : "conditional"}">
                        <span class="natal-book-tier">${display(row.tier)}</span>
                        <b class="natal-book-name">${display(row.name)}</b>
                        ${row.trigger ? `<span class="natal-book-basis">${display(row.trigger)}</span>` : ""}
                      </li>
                    `,
                  )
                  .join("")}
              </ul>
            </section>
          `
          : ""
      }

      ${renderDomainMasterHits(domain)}

    </div>
  `;
}

function normalizeDomainEvidenceRows(
  items = [],
  options = {},
) {
  const dropPlaceholders =
    options.dropPlaceholders !==
    false;

  /*
   * 这里不能使用compact(items)。
   * compact会把证据对象提前转成字符串，
   * 导致对象字段丢失或变成[object Object]。
   */
  const sourceItems =
    (
      Array.isArray(items)
        ? items
        : [items]
    )
      .flat(Infinity)
      .filter(
        (item) => {
          if (
            item === undefined ||
            item === null
          ) {
            return false;
          }

          if (
            typeof item ===
            "string"
          ) {
            return Boolean(
              item.trim(),
            );
          }

          return true;
        },
      );

  const rows =
    uniqueText(
      sourceItems
        .map(
          (item) =>
            humanizeDomainEvidenceText(
              evidenceText(item),
            ),
        )
        .filter(Boolean),
    );

  if (!dropPlaceholders) {
    return rows;
  }

  /*
   * 只删除完全没有有效内容的占位项。
   * “年柱藏干己”等具体证据必须保留。
   */
  return rows.filter(
    (text) => {
      const normalized =
        String(text ?? "")
          .replace(
            /^[；：,\s]+|[；：,\s]+$/g,
            "",
          )
          .trim();

      if (!normalized) {
        return false;
      }

      if (
        /^(年柱|月柱|日柱|时柱)$/.test(
          normalized,
        )
      ) {
        return false;
      }

      if (
        /^(年柱|月柱|日柱|时柱)[：:\s]*柱位信息$/.test(
          normalized,
        )
      ) {
        return false;
      }

      if (
        /^[；：,\s]+$/.test(
          normalized,
        )
      ) {
        return false;
      }

      return (
        normalized !==
        "[object Object]"
      );
    },
  );
}

function normalizeEvidenceNarrative(
  value,
) {
  return humanizeDomainEvidenceText(
    String(value ?? "")
      .replace(
        /\s+/g,
        " ",
      )
      .trim(),
  );
}

function humanizeDomainEvidenceText(
  value,
) {
  let text =
    humanizeText(
      String(value ?? ""),
    )
      .replace(
        /\[object Object\]/g,
        "",
      )
      .replace(
        /\r?\n/g,
        " ",
      )
      .replace(
        /_/g,
        " ",
      )
      .trim();

  if (!text) {
    return "";
  }

  const replacements = [
    [
      /\bvisiblePositions\b/gi,
      "透显位置",
    ],
    [
      /\bhiddenPositions\b/gi,
      "藏支位置",
    ],
    [
      /\bmainQiPositions\b/gi,
      "本气位置",
    ],
    [
      /\brootPositions\b/gi,
      "根气位置",
    ],
    [
      /\brootedPositions\b/gi,
      "得根位置",
    ],
    [
      /\bstrengthLevel\b/gi,
      "力量层级",
    ],
    [
      /\brelationIds\b/gi,
      "关系证据",
    ],
    [
      /\bsourceIds\b/gi,
      "来源证据",
    ],
    [
      /\bactivationLevel\b/gi,
      "激活层级",
    ],
    [
      /\bworkStatus\b/gi,
      "做功状态",
    ],
    [
      /\brootLevel\b/gi,
      "根气层级",
    ],
    [
      /\binSeason\b/gi,
      "得令状态",
    ],
    [
      /\btotalCount\b/gi,
      "综合数量",
    ],
    [
      /\btenGod\b/gi,
      "十神",
    ],
    [
      /\bhiddenStem\b/gi,
      "藏干",
    ],
    [
      /\bmainQi\b/gi,
      "本气",
    ],
    [
      /\byear\b/gi,
      "年柱",
    ],
    [
      /\bmonth\b/gi,
      "月柱",
    ],
    [
      /\bday\b/gi,
      "日柱",
    ],
    [
      /\bhour\b/gi,
      "时柱",
    ],
    [
      /\bstem\b/gi,
      "天干",
    ],
    [
      /\bbranch\b/gi,
      "地支",
    ],
    [
      /\bcombine\b/gi,
      "合",
    ],
    [
      /\bclash\b/gi,
      "冲",
    ],
    [
      /\bpunishment\b/gi,
      "刑",
    ],
    [
      /\bharm\b/gi,
      "害",
    ],
    [
      /\bbreak\b/gi,
      "破",
    ],
    [
      /\bcontrol\b/gi,
      "克",
    ],
    [
      /\bgenerate\b/gi,
      "生",
    ],
  ];

  for (
    const [
      pattern,
      replacement,
    ] of replacements
  ) {
    text = text.replace(
      pattern,
      replacement,
    );
  }

  /*
   * 删除仍未识别的程序字段名，
   * 但先不删除中文和干支取值。
   */
  text = text.replace(
    /\b[A-Za-z][A-Za-z0-9_]*\b/g,
    "",
  );

  /*
   * 按逗号、分号拆成片段，
   * 删除空字段和仅剩冒号的片段。
   */
  const emptyFieldLabels =
    new Set([
      "透显位置",
      "藏支位置",
      "本气位置",
      "根气位置",
      "得根位置",
      "关系证据",
      "来源证据",
    ]);

  const parts =
    text
      .split(
        /[;,，；|]+/,
      )
      .map(
        (part) =>
          part
            .replace(
              /^[\s:：]+|[\s:：]+$/g,
              "",
            )
            .replace(
              /\s*[:：]\s*/g,
              "：",
            )
            .replace(
              /\s+/g,
              " ",
            )
            .trim(),
      )
      .filter(Boolean)
      .filter(
        (part) =>
          !emptyFieldLabels.has(
            part,
          ),
      );

  text =
    parts.join("；");

  const tenGodPattern =
    "(比肩|劫财|食神|伤官|正财|偏财|正官|七杀|正印|偏印)";

  /*
   * 把：
   * 年柱；辛；正官
   *
   * 合并为：
   * 年柱天干辛，十神为正官
   */
  text = text.replace(
    new RegExp(
      `(年柱|月柱|日柱|时柱)；([甲乙丙丁戊己庚辛壬癸])；${tenGodPattern}`,
      "g",
    ),
    "$1天干$2，十神为$3",
  );

  /*
   * 把：
   * 年柱；酉；正官
   *
   * 合并为：
   * 年柱地支酉，本气十神为正官
   */
  text = text.replace(
    new RegExp(
      `(年柱|月柱|日柱|时柱)；([子丑寅卯辰巳午未申酉戌亥])；${tenGodPattern}`,
      "g",
    ),
    "$1地支$2，本气十神为$3",
  );

  text = text
    .replace(
      /；{2,}/g,
      "；",
    )
    .replace(
      /：{2,}/g,
      "：",
    )
    .replace(
      /；：/g,
      "；",
    )
    .replace(
      /：；/g,
      "；",
    )
    .replace(
      /^[；：,\s]+|[；：,\s]+$/g,
      "",
    )
    .trim();

  /*
   * 单独只剩十神名称时，
   * 转成完整可读句子。
   */
  if (
    /^(比肩|劫财|食神|伤官|正财|偏财|正官|七杀|正印|偏印)$/.test(
      text,
    )
  ) {
    return `${text}在原局有落点`;
  }

  return text;
}

function renderCombinationList(items = []) {
  const rows = Array.isArray(items) ? items : [];
  return rows.length
    ? `<div class="natal-evidence-list">
        ${rows.map((item, index) => `
          <p>
            <b>${safe(index + 1)}</b>
            <span>${display(compact([item.label, item.judgement, item.evidenceText]).join("："))}</span>
          </p>
        `).join("")}
      </div>`
    : `<p class="muted">本项以单项命盘证据为主，组合命中不算突出。</p>`;
}

function renderEvidenceParagraphList(items = []) {
  const rows = compact(items);
  return rows.length
    ? `<div class="natal-evidence-list">
        ${rows.map((item, index) => {
          const text = String(item ?? "");
          const cut = text.indexOf("：");
          const lead = cut > 0 && cut <= 8 ? text.slice(0, cut) : "";
          const rest = lead ? text.slice(cut + 1) : text;
          return `
          <p>
            <b>${safe(index + 1)}</b>
            <span>${lead ? `<i class="ev-lead">${display(lead)}</i>` : ""}${display(rest)}</span>
          </p>`;
        }).join("")}
      </div>`
    : `<p class="muted">暂无明确证据，需结合整体结构复核。</p>`;
}

function compactCards(cards = []) {
  return (Array.isArray(cards) ? cards : []).filter((card) => card && (card.title || card.image || card.topic));
}

function mainLineScore(card = {}, cards = []) {
  const priorityIndex = mainLinePriority.indexOf(card.topic);
  const priorityScore = priorityIndex >= 0 ? (mainLinePriority.length - priorityIndex) * 10 : 0;
  const levelScore = card.level === "high" ? 60 : card.level === "medium" ? 30 : 0;
  const confidenceScore = card.confidence === "high" ? 24 : card.confidence === "medium" ? 12 : 0;
  const relationBoost = card.topic === "relationship" && hasRelationSignal(card) ? 55 : 0;
  const evidenceScore = Math.min(compact(card.evidence).length, 5);
  const highCount = cards.filter((item) => item.level === "high").length;
  return priorityScore + levelScore + confidenceScore + relationBoost + evidenceScore + (highCount ? 0 : priorityScore);
}

function buildMainLineText(card = {}) {
  const signal = card.title || topicLabels[card.topic] || "这个取象";
  const image = card.image || card.reality || card.boundary || "需要结合命盘证据和现实反馈复核。";
  return `${signal}，${image}`;
}

function buildMainLineKeywords(card = {}) {
  const fromText = compact([card.image, card.reality])
    .join("，")
    .split(/[，、；。:：,]/)
    .map((item) => item.trim())
    .filter((item) => item.length >= 2 && item.length <= 8)
    .slice(0, 3);
  return uniqueText([...fromText, ...(topicKeywordFallbacks[card.topic] || [])]).slice(0, 4);
}

function buildPortraitKeywords(card = {}) {
  const fromTags = compact(card.tags);
  const fromText = compact([card.image, card.reality, card.title])
    .join("，")
    .split(/[，、；。:：,]/)
    .map((item) => item.trim())
    .filter((item) => item.length >= 2 && item.length <= 8);
  return uniqueText([...fromTags, ...fromText, ...(topicKeywordFallbacks[card.topic] || [])]).slice(0, 4);
}

function findRelationCard(cards = []) {
  return compactCards(cards).find((card) => card.topic === "relationship" || hasRelationSignal(card));
}

function hasRelationSignal(card = {}) {
  return compact([card.title, card.image, card.reality, card.boundary, card.evidence])
    .join(" ")
    .includes("关系");
}

function extractRelationPair(text = "") {
  const match = String(text).match(/([^：:]+?)\s*与\s*([^：:]+?)[:：]/);
  return match ? `${match[1].trim()} ↔ ${match[2].trim()}` : "";
}

function extractRelationType(text = "") {
  const match = String(text).match(/见([^，；。]+)/);
  return match?.[1]?.trim() || "";
}

function buildRelationBasis(pair, relationTypes = [], relation = {}) {
  const types = uniqueText(relationTypes).join("、") || relation.label || "关系触发";
  const images = compact(relation.image).slice(0, 3).join("、");
  const review = compact(relation.condition).slice(0, 2).join("；");
  return compact([
    pair || relation.description || relation.source,
    types ? `命中：${types}` : "",
    images ? `取象：${images}` : "",
    review ? `复核：${review}` : "",
  ]).join("；");
}

function renderList(title, items = []) {
  const rows = compact(items);
  return rows.length ? `<section><h4>${safe(title)}</h4><ul>${rows.map((item) => `<li>${display(item)}</li>`).join("")}</ul></section>` : "";
}

function renderParagraph(title, text) {
  return text ? `<section><h4>${safe(title)}</h4><p>${display(text)}</p></section>` : "";
}

function compact(items = []) {
  return (Array.isArray(items) ? items : [items])
    .flat()
    .filter((item) => item !== undefined && item !== null && String(item).trim())
    .map((item) => String(item));
}

function uniqueText(items = []) {
  return [...new Set(compact(items))];
}

function safe(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function naturalizePublicNatalText(value = "") {
  return String(value ?? "")
    .replace(/并不一定|不一定/g, "未必")
    .replace(/有一定/g, "有一些")
    .replace(/保持一定/g, "保持相应")
    .replace(/一定要/g, "需要")
    .replace(/一定单干/g, "更偏向单干")
    .replace(/一定/g, "通常")
    .replace(/日柱为绝对主位|绝对主位/g, "日柱为核心主位")
    .replace(/不作绝对|避免绝对/g, "避免过度确定")
    .replace(/绝对/g, "固定")
    .replace(/不必然/g, "并非直接成立")
    .replace(/必然发生/g, "确定发生")
    .replace(/必然/g, "确定性")
    .replace(/必定/g, "固定")
    .replace(
      /原局只支持寒暖燥湿、压力和生活节奏层面的提醒[，,]?\s*不足以判断具体器官或疾病[。.]?/g,
      "这一方面更多体现为寒暖燥湿、压力承受和生活节奏的变化，重点观察恢复力与长期紧绷感。",
    )
    .replace(
      /不足以判断具体器官或疾病/g,
      "更适合观察压力、恢复力与生活节奏的变化",
    )
    .replace(
      /没有专门(?:健康)?规则支持时?[，,：:]?/g,
      "",
    )
    .replace(
      /证据不足[，,。]?/g,
      "当前主线不算突出，",
    )
    .replace(
      /未形成独立强象[，,。]?\s*(?:等待|需等)流年进一步触发[。.]?/g,
      "当前不是最强主线，具体变化更看后续岁运触发。",
    )
    .replace(
      /未形成独立强象/g,
      "当前不是最强主线",
    )
    .replace(
      /等待流年进一步触发/g,
      "具体变化更看后续岁运触发",
    )
    .replace(/\s+/g, " ")
    .trim();
}

function display(value) {
  return safe(
    naturalizePublicNatalText(
      humanizeText(value),
    ),
  );
}

// KB规则domain → 十二领域key 映射（KB与领域引擎的领域词表不完全一致）
const KB_DOMAIN_TO_TWELVE = {
  self: ["self"],
  career: ["career"],
  wealth: ["wealth"],
  children: ["children"],
  parents: ["parents"],
  family: ["parents", "siblings"],
  siblings: ["siblings"],
  relationship: ["spouse"],
  spouse: ["spouse"],
  health: ["health"],
  learning: ["self"],
  friends: ["friends"],
};

const natalKnowledgeRulesCache = new WeakMap();

/*
 * 原局知识库确定性命中（与AI/聊天同一匹配器），
 * 供总批要点、十二领域详解与取象索引融合使用；按报告实例缓存。
 */
function buildNatalKnowledgeRules(report) {
  if (!report || typeof report !== "object") return [];
  if (natalKnowledgeRulesCache.has(report)) return natalKnowledgeRulesCache.get(report);

  let rules = [];
  try {
    const pack = buildImageryRulePack({
      question: "原局综合取象命中",
      plan: {
        isBaziQuestion: true,
        timeScope: "natal",
        answerDepth: "deep",
        domainKeys: [
          "self", "career", "wealth", "spouse",
          "children", "parents", "health", "learning",
        ],
        limits: { imageryRules: 16, methodologyRules: 8 },
      },
      natalImageReport: report,
      selectedImagery: { role: "reference_only", natal: [] },
    });
    rules = (pack?.matchedRules ?? []).filter((rule) => rule.claimSupportAllowed !== false);
  } catch {
    rules = [];
  }
  natalKnowledgeRulesCache.set(report, rules);
  return rules;
}

// 完整命中版：供领域卡「查看依据·书证取象」用（把命书取象接进原局报告）。
// 聊天继续使用限量 selected；这里读取全部有结构触发证据的 claimSupportedRules，
// 再交给领域索引做去噪和排序，避免真实结构被前24条通用规则挤掉。
const natalKnowledgeRulesFullCache = new WeakMap();
const FULL_QUERY_DOMAINS = [
  "self", "career", "wealth", "spouse", "children", "parents",
  "health", "learning", "siblings", "friends", "property", "fortune",
];
function buildNatalKnowledgeRulesFull(report) {
  if (!report || typeof report !== "object") return [];
  if (natalKnowledgeRulesFullCache.has(report)) return natalKnowledgeRulesFullCache.get(report);
  const byId = new Map();
  for (const domainKey of FULL_QUERY_DOMAINS) {
    try {
      const pack = buildImageryRulePack({
        question: "原局综合取象命中",
        plan: {
          isBaziQuestion: true,
          timeScope: "natal",
          answerDepth: "deep",
          domainKeys: [domainKey],
          limits: { imageryRules: 24, methodologyRules: 8 },
          includeClaimSupportedRules: true,
        },
        natalImageReport: report,
        selectedImagery: { role: "reference_only", natal: [] },
      });
      for (const rule of pack?.claimSupportedRules ?? pack?.matchedRules ?? []) {
        const id = rule.id || rule.title;
        if (id && !byId.has(id)) byId.set(id, rule);
      }
    } catch {
      /* skip domain */
    }
  }
  const rules = [...byId.values()];
  natalKnowledgeRulesFullCache.set(report, rules);
  return rules;
}

function kbRuleTwelveKeys(rule) {
  const keys = new Set();
  for (const domain of Array.isArray(rule?.domains) ? rule.domains : []) {
    for (const key of KB_DOMAIN_TO_TWELVE[domain] ?? []) keys.add(key);
  }
  return keys;
}

/*
 * 把 master 高风险命中按领域并入十二领域卡；普通书证由完整命中索引统一提供。
 */
function mergeMasterHitsIntoDomainCards(domains, masterHits = []) {
  for (const domain of domains) {
    const key = domain.key;
    domain.masterKbHits = (Array.isArray(masterHits) ? masterHits : [])
      .filter((rule) => kbRuleTwelveKeys(rule).has(key))
      .slice(0, 2);
  }
  return domains;
}

function renderDomainMasterHits(domain = {}) {
  const masterHits = Array.isArray(domain.masterKbHits) ? domain.masterKbHits : [];
  if (!masterHits.length) return "";

  return `
    <section class="natal-domain-info-row is-master-kb-hits">
      <span class="natal-domain-row-label">高风险内参</span>
      <ul class="natal-domain-kb-list is-master">
        ${masterHits.map((rule) => `
          <li>
            <b>${display(rule.title ?? "")}</b>
            ${Array.isArray(rule.matchedBasis) && rule.matchedBasis.length
              ? `<p class="master-hit-basis">本盘命中：${display(rule.matchedBasis.join("、"))}</p>` : ""}
            ${Array.isArray(rule.advice) && rule.advice.length
              ? `<p class="master-hit-cap">对客表达上限：${display(rule.advice[0])}</p>` : ""}
          </li>
        `).join("")}
      </ul>
    </section>
  `;
}

function confidenceLabel(value) {
  return confidenceLabels[value] ?? value ?? "可参考";
}

function statusLabel(value = "") {
  return { confirmed: "明确", conditional: "条件", weak: "辅助" }[value] || "明确";
}

function evidenceText(
  item,
) {
  if (
    item === undefined ||
    item === null
  ) {
    return "";
  }

  if (
    typeof item ===
    "string"
  ) {
    return item;
  }

  if (
    typeof item !==
    "object"
  ) {
    return String(item);
  }

  const directText =
    item.text ||
    item.label ||
    item.description ||
    item.evidenceText ||
    item.name ||
    item.brief ||
    "";

  if (directText) {
    return String(
      directText,
    );
  }

  const position =
    item.position ||
    item.path ||
    item.subject?.key ||
    "";

  const rawValue =
    item.value ??
    item.actual ??
    item.result ??
    "";

  const value =
    Array.isArray(rawValue)
      ? rawValue.join("、")
      : (
          typeof rawValue ===
            "object" &&
          rawValue !== null
            ? (
                rawValue.text ||
                rawValue.label ||
                rawValue.name ||
                rawValue.key ||
                ""
              )
            : String(
                rawValue ?? "",
              )
        );

  return [
    position,
    value,
  ]
    .filter(Boolean)
    .join("：");
}

function humanizeText(value) {
  return String(value ?? "")
    .replace(/当前强弱初判为(weak|strong|balanced|medium|mixed|none)/g, (_, level) => `当前强弱初判${strengthLabels[level] ?? level}`)
    .replace(/强弱初判为(weak|strong|balanced|medium|mixed|none)/g, (_, level) => `强弱初判${strengthLabels[level] ?? level}`)
    .replace(/强弱初判：(weak|strong|balanced|medium|mixed|none)，?分值?\d*/g, (_, level) => `强弱初判：${strengthLabels[level] ?? level}，仅作为后续取象方向提示`)
    .replace(/，?分值\d+/g, "")
    .replace(/通根综合为none/g, "通根综合为不显")
    .replace(/\bnone\b/g, "不显")
    .replace(/\bweak\b/g, "偏弱")
    .replace(/\bstrong\b/g, "偏强")
    .replace(/\bbalanced\b/g, "平衡")
    .replace(/\bmixed\b/g, "需复核")
    .replace(/\bhigh\b/g, "重点")
    .replace(/\bmedium\b/g, "可参考")
    .replace(/\blow\b/g, "待验证")
    .replace(/\bconfidence\b/gi, "参考级别")
    .replace(/\bmodel\b/gi, "模型")
    .replace(/\bscore\b/gi, "分值");
}

import {
  stripRuleAudit,
  validateRuleAudit,
} from "../chat/ruleAudit.js";

export {
  stripRuleAudit,
} from "../chat/ruleAudit.js";

const CONDITIONAL_MARKERS = [
  "不一定", "未必", "不能确认", "尚不能", "尚未", "是否", "条件",
  "可能", "倾向", "有待", "需结合", "若", "如果", "才可", "初步",
];

const FORMAL_PATTERNS = [
  "食神制杀", "伤官配印", "杀印相生", "食神生财", "伤官生财",
  "财官印相生", "官印相生", "从财格", "从官格", "从杀格", "从儿格",
  "专旺格", "建禄格", "羊刃格",
];

// 健康部位词：出现时不再拦截或改写，只用于自动追加免责提示。
const MEDICAL_TERMS = [
  "心血管", "神经系统", "生殖系统", "心脏", "血压", "肝胆", "肝脏",
  "胆囊", "脾胃", "肠胃", "肾脏", "肺部", "癌症", "肿瘤", "病变",
  "炎症", "口腔溃疡", "心跳加速", "呼吸道", "泌尿", "筋骨", "肠道",
];
// 极端健康断言：仍然硬性拦截。
const EXTREME_HEALTH_CLAIMS = [
  "寿命", "活不过", "死于", "死期", "夭折", "绝症", "必死", "命不久",
];
const HEALTH_DISCLAIMER =
  "健康相关内容为传统命理取象，仅供参考，不构成医学诊断；如有持续不适，请以就医检查为准。";

const STANDARD_REQUIRED_HEADINGS = [
  "## 直接回答",
  "## 核心取象",
  "## 命理依据",
  "## 展开分析",
  "## 可能表现",
  "## 行动建议",
  "## 注意边界",
];

const CONCISE_REQUIRED_HEADINGS = [
  "## 直接回答",
  "## 核心取象",
  "## 行动建议",
  "## 注意边界",
];

// 任何"小写字母/数字 + 至少一个下划线"的 snake_case 记号一律视为内部规则ID／字段名，
// 统一替换掉。命理中文正文里不会出现这种英文标识符，改成通用匹配可避免新增规则类别再次泄漏
// （旧写法只白名单了 tg/pattern/rel 等前缀，health_/wealth_/spouse_ 之类会漏网）。
const INTERNAL_RULE_ID_PATTERN =
  /\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/gi;

const STEM_ELEMENT = {
  甲: "木",
  乙: "木",
  丙: "火",
  丁: "火",
  戊: "土",
  己: "土",
  庚: "金",
  辛: "金",
  壬: "水",
  癸: "水",
};

const ELEMENT_CONTROLS = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木",
};

const STEM_CONTROL_PATTERN =
  /([甲乙丙丁戊己庚辛壬癸])(?:[木火土金水])?\s*(?:克制|克)\s*([甲乙丙丁戊己庚辛壬癸])(?:[木火土金水])?/g;

const STEM_COMBINATION_PARTNER = {
  甲: "己",
  己: "甲",
  乙: "庚",
  庚: "乙",
  丙: "辛",
  辛: "丙",
  丁: "壬",
  壬: "丁",
  戊: "癸",
  癸: "戊",
};

const COMPACT_STEM_COMBINATION_PATTERN =
  /([甲乙丙丁戊己庚辛壬癸])([甲乙丙丁戊己庚辛壬癸])合/g;

const VERBOSE_STEM_COMBINATION_PATTERNS = [
  /([甲乙丙丁戊己庚辛壬癸])(?:[木火土金水])?\s*(?:与|和|同)\s*([甲乙丙丁戊己庚辛壬癸])(?:[木火土金水])?.{0,10}(?:天干五合|五合|相合|合着|合住|合向)/g,
  /([甲乙丙丁戊己庚辛壬癸])(?:[木火土金水])?.{0,8}(?:也)?(?:天干五合|五合|相合|合着|合住|合向).{0,8}([甲乙丙丁戊己庚辛壬癸])(?:[木火土金水])?/g,
];

const TEN_GOD_NAMES = [
  "比肩",
  "劫财",
  "正印",
  "偏印",
  "食神",
  "伤官",
  "正财",
  "偏财",
  "正官",
  "七杀",
];

const STEM_TEN_GOD_PATTERN =
  /([甲乙丙丁戊己庚辛壬癸])(?:[木火土金水])?(比肩|劫财|正印|偏印|食神|伤官|正财|偏财|正官|七杀)/g;

/*
 * 违规分档：只有"硬违规"才判定不合格、触发一次付费修复重生成；
 * 其余"软违规"仍会记录并交给 sanitizeChatResponse 本地清洗，不再额外调用模型，
 * 以免因为缺标题、应期证据不足、化气措辞等问题白白多付一次 token 费用。
 */
const HARD_VIOLATION_PREFIXES = [
  "empty_response",
  "male_official_spouse_mismatch",
  "female_wealth_spouse_mismatch",
  "extreme_health_claim",
  "unsafe_advice",
];

function isHardViolation(violation) {
  const value = String(violation ?? "");
  return HARD_VIOLATION_PREFIXES.some(
    (prefix) => value === prefix || value.startsWith(`${prefix}:`),
  );
}

export function validateChatResponse({ text = "", prompt = {} } = {}) {
  const rawResponse =
    String(
      text ??
      "",
    ).trim();
  const response =
    stripRuleAudit(
      rawResponse,
    ).trim();
  const payload =
    parsePromptPayload(
      prompt?.user,
    );
  const violations = [];

  if (!response) return { valid: false, violations: ["empty_response"], payload, ruleAudit: null };

  const intent = String(payload?.chatIntent ?? "");
  const isBaziQuestion =
    Boolean(
      payload
        ?.contextPlan
        ?.isBaziQuestion,
    ) ||
    (
      intent &&
      intent !==
        "free"
    );

  const ruleAuditValidation =
    validateRuleAudit({
      text:
        rawResponse,
      payload,
      isBaziQuestion,
    });

  ruleAuditValidation
    .violations
    .forEach(
      (violation) =>
        violations.push(
          violation,
        ),
    );

  validateFormalPatternsAgainstMatchedRules({
    response,
    payload,
  }).forEach(
    (violation) =>
      violations.push(
        violation,
      ),
  );

  if (isBaziQuestion) {
    requiredHeadingsFor(payload).forEach((heading) => {
      if (!response.includes(heading)) violations.push(`missing_heading:${heading}`);
    });
  }

  splitSentences(response).forEach((sentence) => {
    if (/化[木火土金水]/.test(sentence) && !hasConditionalMarker(sentence)) {
      violations.push(`unconfirmed_transformation:${sentence}`);
    }
    if (/合住/.test(sentence) && !hasConditionalMarker(sentence)) {
      violations.push(`overstated_combination:${sentence}`);
    }
    // 旺衰等级与正式格局允许直接下结论；证据绑定由规则审计(formal_pattern_outside_matched_rules、rule_audit)负责，
    // 不再强制要求条件措辞。
  });

  const gender = String(payload?.natalHardFacts?.gender ?? "");
  if (gender === "男" && /(正官|七杀|官杀|官星).{0,20}(男友|丈夫)/.test(response)) {
    violations.push("male_official_spouse_mismatch");
  }
  if (gender === "女" && /(正财|偏财|财星).{0,20}(女友|妻子)/.test(response)) {
    violations.push("female_wealth_spouse_mismatch");
  }

  const age = Number(
    payload
      ?.subjectContext
      ?.referenceAge ??
    payload
      ?.subjectContext
      ?.age,
  );
  if (Number.isFinite(age)) {
    if (age >= 60 && /(升学|选专业|转专业|实习|初入职场|校园)/.test(response)) {
      violations.push("life_stage_scene_mismatch");
    }
    if (age < 16 && /(退休|养老|子女婚嫁|孙辈)/.test(response)) {
      violations.push("life_stage_scene_mismatch");
    }
  }

  validateNamedRelations({
    response,
    payload,
  }).forEach(
    (violation) =>
      violations.push(
        violation,
      ),
  );

  validateStemControlDirections(
    response,
  ).forEach(
    (violation) =>
      violations.push(
        violation,
      ),
  );

  validateStemCombinations(
    response,
  ).forEach(
    (violation) =>
      violations.push(
        violation,
      ),
  );

  validateExplicitTenGodLabels({
    response,
    dayMaster:
      payload
        ?.natalHardFacts
        ?.dayMaster,
  }).forEach(
    (violation) =>
      violations.push(
        violation,
      ),
  );

  validateLuckStatusClaims({
    response,
    payload,
  }).forEach(
    (violation) =>
      violations.push(
        violation,
      ),
  );

  validateScannedYears({
    response,
    payload,
  }).forEach(
    (violation) =>
      violations.push(
        violation,
      ),
  );

  if (
    payload?.luckHardFacts
      ?.luckCycles
      ?.length >
      0 &&
    /(?:未获得|未提供|缺少).{0,12}大运/.test(
      response,
    )
  ) {
    violations.push(
      "false_missing_luck_data",
    );
  }

  if (
    payload?.natalHardFacts
      ?.pillars &&
    /(?:如获知|请提供|尚缺|未提供).{0,16}(?:出生时间|出生日期|四柱)/.test(
      response,
    )
  ) {
    violations.push(
      "false_missing_birth_data",
    );
  }

  if (
    hasCompleteNatalHardFacts(
      payload
        ?.natalHardFacts,
    ) &&
    /(?:缺少|未获得|未提供|没有).{0,18}(?:出生年月日时|八字原局|原局|四柱|日主)|无法进行任何个人化|无法生成人生画像/.test(
      response,
    )
  ) {
    violations.push(
      "false_missing_natal_data",
    );
  }

  if (
    payload?.chatIntent ===
      "multiYear" &&
    (
      !Array.isArray(
        payload
          ?.requestedYearFacts,
      ) ||
      payload
        .requestedYearFacts
        .length ===
        0
    )
  ) {
    violations.push(
      "multi_year_without_year_facts",
    );
  }

  if (payload?.luckTimelineForTargetYear?.isTransitionYear) {
    const hasExplicitSegmentation =
      /分段/.test(response) ||
      (/交运前/.test(response) && /交运后/.test(response));

    if (!hasExplicitSegmentation) {
      violations.push("transition_year_not_segmented");
    }
  }

  if (hasUnsupportedSpecificTiming(response, payload)) {
    violations.push("specific_timing_without_evidence");
  }

  validateCaseResultOverreach({ response, payload }).forEach((violation) => {
    violations.push(violation);
  });

  // 健康允许按传统取象指明具体部位与系统（免责提示由 sanitize 阶段自动追加）；
  // 只拦截寿命、绝症类极端断言。
  const extremeHealthHits = EXTREME_HEALTH_CLAIMS.filter((term) => response.includes(term));
  if (extremeHealthHits.length > 0) {
    violations.push(`extreme_health_claim:${extremeHealthHits.join(",")}`);
  }

  const imagerySection =
    extractSection(
      response,
      "## 核心取象",
    );

  if (
    isBaziQuestion &&
    !/(主象|核心象)/.test(
      imagerySection,
    )
  ) {
    violations.push(
      "missing_primary_imagery",
    );
  }

  const eventSection =
    extractSection(
      response,
      "## 可能表现",
    );

  const eventItems =
    splitEventItems(
      eventSection,
    );

  const maxEventItems =
    payload
      ?.contextPlan
      ?.answerDepth ===
      "deep"
      ? 8
      : 3;

  if (
    eventItems.length >
      maxEventItems
  ) {
    violations.push(
      "too_many_event_possibilities",
    );
  }

  if (
    isBaziQuestion &&
    eventSection.trim() &&
    !/(依据|因为|来自|原局|大运|流年|流月)/.test(
      eventSection,
    )
  ) {
    violations.push(
      "event_section_missing_evidence",
    );
  }

  if (
    isBaziQuestion &&
    eventSection.trim() &&
    !/(成立条件|条件|前提|若|如果|现实中)/.test(
      eventSection,
    )
  ) {
    violations.push(
      "event_section_missing_condition",
    );
  }

  const adviceSection =
    extractSection(
      response,
      "## 行动建议",
    );

  if (
    isBaziQuestion &&
    !adviceSection.trim()
  ) {
    violations.push(
      "missing_action_advice",
    );
  }
  if (/包治|转运必成|保证发财|稳赚|替代就医|停止用药/.test(adviceSection)) {
    violations.push("unsafe_advice");
  }

  const uniqueViolations = unique(violations);

  return {
    valid:
      !uniqueViolations.some(
        isHardViolation,
      ),
    violations:
      uniqueViolations,
    hardViolations:
      uniqueViolations.filter(
        isHardViolation,
      ),
    payload,
    ruleAudit:
      ruleAuditValidation
        .audit,
  };
}

export function buildChatRepairPrompt({ basePrompt = {}, draft = "", violations = [] } = {}) {
  return {
    ...basePrompt,
    system: [
      basePrompt.system,
      "",
      "上一轮回答未通过全局专业校验，请完整重写，不要只修一句。",
      "必须修复：",
      ...violations.map((item) => `- ${localizeViolation(item)}`),
      "",
      "重写要求：",
      "- 交运年按交运前后分段，并按实际覆盖时间确定全年主次；年末换运时旧运加流年仍是全年主背景。",
      "- 天干五行生克方向必须正确；不确定时改写为双方存在作用，不要写反。",
      "- 天干五合只允许甲己、乙庚、丙辛、丁壬、戊癸；例如丙癸不合。",
      "- 十神名称必须与日主和天干的确定关系一致。",
      "- 大运是否结束、是否为最后一年，只以实际交运年月为准，不依据展示年份范围猜测。",
      "- 没有流月基础数据时，删除具体月份、季节或上下半年判断，不要用含糊占位词替换。",
      "- 正式格局、喜用和合化必须写完整成立依据；条件不全时降级为倾向。",
      "- 核心取象段必须至少明确主象，再写辅象、矛盾象、条件象和反证象；段落次序保持原始要求（白话情况在前、专业推理在后），不得把取象段提前。",
      "- 窄问题的可能表现最多三项；全面问题可以分领域展开，但必须有依据、条件和削弱因素。",
      "- 匹配规则优先；规则不足时可依据硬事实和取象总纲保守补充，但不得自创具名关系、正式格局或特殊口诀。",
      "- 不要在正文中输出英文规则ID或内部字段。",
      "- 本地候选取象只作参考，必须用硬事实复核，不能照抄为确定事件。",
      "- 建议必须与可能表现对应，现实可执行、低风险。",
      "- 不输出纠错说明，只输出最终答案。",
    ].join("\n"),
    user: JSON.stringify({ originalRequest: parsePromptPayload(basePrompt.user), draftToRewrite: String(draft ?? "") }, null, 2),
  };
}

export function sanitizeChatResponse({ text = "", prompt = {} } = {}) {
  const rawOutput =
    stripRuleAudit(
      String(
        text ??
        "",
      ),
    );
  let output = rawOutput;
  const payload = parsePromptPayload(prompt?.user);
  const useEvidenceBoundCaseFallback = shouldUseEvidenceBoundCaseFallback({
    raw: rawOutput,
    payload,
  });

  output = stripInternalRuleIds(
    output,
  );

  output = sanitizeUserFacingTerminology(
    output,
  );

  output = sanitizeInvalidStemControls(
    output,
  );

  output = sanitizeInvalidStemCombinations(
    output,
  );

  output = sanitizeExplicitTenGodLabels({
    value:
      output,
    dayMaster:
      payload
        ?.natalHardFacts
        ?.dayMaster,
  });

  output = sanitizeInvalidLuckStatusClaims({
    value:
      output,
    payload,
  });

  output = sanitizeCaseResultOverreach({ value: output, payload });
  output = sanitizeUnsupportedCaseTiming({ value: output, payload });

  const shouldRecoverStrippedCaseResponse = hasCaseResults(payload) && !hasSubstantiveCaseContent(output);
  if (useEvidenceBoundCaseFallback || shouldRecoverStrippedCaseResponse) {
    output = buildEvidenceBoundCaseFallback(payload);
  }

  if (!useEvidenceBoundCaseFallback && !shouldRecoverStrippedCaseResponse) {
    output = splitSentences(output).map((sentence) => {
      let next = sentence;
      if (/化[木火土金水]/.test(next) && !hasConditionalMarker(next)) {
        next = next.replace(/化([木火土金水])/g, "具备向$1气牵连的条件，但尚不能确认化$1");
      }
      // 合住不再改写：感情断命高度依赖"合"（配偶星被合走=第三者夺爱），软化会把第三者之象冲淡。
      // 如需恢复，取消下面注释即可。
      // if (/合住/.test(next) && !hasConditionalMarker(next)) {
      //   next = next.replace(/合住/g, "构成五合条件并产生牵连");
      // }
      return next;
    }).join("");
  }

  // 应期不再整句删除：删掉会让流式里"某年感情有变"这类应期在成品中凭空消失。
  // 面向执业者保留应期，证据是否充分交由执业者判断（specific_timing_without_evidence 仍作软违规记录）。
  // 如需恢复删除，取消下面注释即可。
  // if (hasUnsupportedSpecificTiming(output, payload)) {
  //   output = removeUnsupportedTiming(output, payload);
  // }

  output = appendHealthDisclaimer(output);

  return sanitizeUserFacingTerminology(
    stripInternalRuleIds(
      output,
    ),
  ).trim();
}

/*
 * 模型偶尔会照抄提示载荷里的字段名。它们只用于程序内部，不能出现在
 * 面向师傅的命理依据中；这里同时供流式预览与最终结果使用。
 */
export function sanitizeUserFacingTerminology(value = "") {
  return String(value ?? "")
    .replace(/spouseEvidence\.monthlyCandidates\s*[:：]?/gi, "婚恋流月候选：")
    .replace(/timingCandidates\s*(?:婚姻|婚恋)?候选表\s*[:：]?/gi, "婚恋候选年表：")
    .replace(/配偶星定位\s*[（(]\s*spouseEvidence\s*[）)]\s*[:：]?/gi, "配偶星定位：")
    .replace(/spouseEvidence/gi, "配偶星与夫妻宫依据")
    .replace(/timingCandidates/gi, "候选年表")
    .replace(/monthlyCandidates/gi, "流月候选")
    .replace(/natalHardFacts/gi, "原局基础事实")
    .replace(/natalAuxiliaryFacts/gi, "原局辅助信息")
    .replace(/luckHardFacts/gi, "大运基础事实")
    .replace(/yearHardFacts/gi, "流年基础事实")
    .replace(/monthHardFacts(?:List)?/gi, "流月基础事实")
    .replace(/requestedYearFacts/gi, "指定年份事实")
    .replace(/relationshipStatus/gi, "关系状态")
    .replace(/matchedRules|methodologyRules|ruleConstraint|ruleAudit/gi, "相关取象规则")
    .replace(/sourceRefs|ruleId|chatIntent|chatHistory|contextPlan|selectedImagery|imageryRulePack|dataMode|mechanicalRelations|mechanicalStructureFacts/gi, "相关命理信息")
    .replace(/配偶星定位\s*[（(]\s*配偶星与夫妻宫依据\s*[）)]/g, "配偶星定位")
    .replace(/相关取象规则\s*规则/g, "相关取象规则")
    .replace(/\b[a-z]+(?:[A-Z][A-Za-z0-9]+)+\b/g, "相关命理信息");
}

function requiredHeadingsFor(
  payload,
) {
  return payload
    ?.contextPlan
    ?.answerDepth ===
      "concise"
    ? CONCISE_REQUIRED_HEADINGS
    : STANDARD_REQUIRED_HEADINGS;
}

function stripInternalRuleIds(
  value,
) {
  return String(
    value ??
    "",
  )
    .replace(
      INTERNAL_RULE_ID_PATTERN,
      "相关取象规则",
    )
    .replace(
      /(?:规则|依据)\s*[（(]\s*相关取象规则\s*[）)]/g,
      "相关取象规则",
    )
    .replace(
      /相关取象规则\s*规则/g,
      "相关取象规则",
    )
    .replace(
      /[（(]\s*相关取象规则\s*[）)]/g,
      "",
    );
}

function validateFormalPatternsAgainstMatchedRules({
  response,
  payload,
} = {}) {
  const constraint =
    payload
      ?.imageryRulePack
      ?.ruleConstraint;

  if (
    constraint?.mode !==
      "closed_world"
  ) {
    return [];
  }

  const allowedRuleText =
    JSON.stringify(
      payload
        ?.imageryRulePack
        ?.matchedRules ??
      [],
    );

  return FORMAL_PATTERNS
    .filter(
      (pattern) =>
        String(
          response ??
          "",
        ).includes(
          pattern,
        ) &&
        !allowedRuleText.includes(
          pattern,
        ),
    )
    .map(
      (pattern) =>
        `formal_pattern_outside_matched_rules:${pattern}`,
    );
}

const RELATION_CLAIM_PATTERN =
  /([子丑寅卯辰巳午未申酉戌亥])(?:与|和|同)?([子丑寅卯辰巳午未申酉戌亥])(?:构成|形成|成|为|有|存在)?(?:地支)?(暗合|半合|六合|相冲|冲|相害|害|相破|破|自刑|相刑|刑|三合|三会|拱合|拱会)/g;

function validateNamedRelations({
  response,
  payload,
} = {}) {
  const allowed =
    collectAllowedNamedRelations(
      payload,
    );

  const violations = [];

  for (
    const matched of
      String(
        response ??
        "",
      ).matchAll(
        RELATION_CLAIM_PATTERN,
      )
  ) {
    const first =
      matched[1];

    const second =
      matched[2];

    const relation =
      normalizeRelationName(
        matched[3],
      );

    const key =
      relationKey({
        relation,
        branches: [
          first,
          second,
        ],
      });

    if (
      !allowed.has(
        key,
      )
    ) {
      violations.push(
        `unsupported_named_relation:${first}${second}${relation}`,
      );
    }
  }

  return unique(
    violations,
  );
}

function collectAllowedNamedRelations(
  value,
) {
  const allowed =
    new Set();

  walkObjects(
    value,
    (item) => {
      const relation =
        normalizeRelationName(
          item?.relation ??
          item?.label ??
          item?.type,
        );

      const branches =
        [
          ...(
            Array.isArray(
              item?.branches,
            )
              ? item.branches
              : []
          ),
          item?.currentBranch,
          item?.targetBranch,
          item?.natalBranch,
          item?.luckBranch,
          item?.yearBranch,
          item?.monthBranch,
        ]
          .filter(
            (branch) =>
              /^[子丑寅卯辰巳午未申酉戌亥]$/.test(
                String(
                  branch ??
                  "",
                ),
              ),
          );

      const uniqueBranches =
        [
          ...new Set(
            branches,
          ),
        ];

      if (
        relation &&
        uniqueBranches.length >=
          2
      ) {
        allowed.add(
          relationKey({
            relation,
            branches:
              uniqueBranches.slice(
                0,
                3,
              ),
          }),
        );
      }
    },
  );

  return allowed;
}

function validateStemControlDirections(
  response,
) {
  const violations = [];

  for (
    const matched of
      String(
        response ??
        "",
      ).matchAll(
        STEM_CONTROL_PATTERN,
      )
  ) {
    const controller =
      matched[1];

    const controlled =
      matched[2];

    if (
      !stemControls(
        controller,
        controlled,
      )
    ) {
      violations.push(
        `invalid_stem_control:${controller}克${controlled}`,
      );
    }
  }

  return unique(
    violations,
  );
}

function sanitizeInvalidStemControls(
  value,
) {
  return String(
    value ??
    "",
  ).replace(
    STEM_CONTROL_PATTERN,
    (
      full,
      controller,
      controlled,
    ) => {
      if (
        stemControls(
          controller,
          controlled,
        )
      ) {
        return full;
      }

      if (
        stemControls(
          controlled,
          controller,
        )
      ) {
        return `${controlled}${STEM_ELEMENT[controlled]}克制${controller}${STEM_ELEMENT[controller]}`;
      }

      return `${controller}与${controlled}之间存在五行作用`;
    },
  );
}

function stemControls(
  controller,
  controlled,
) {
  const controllerElement =
    STEM_ELEMENT[
      controller
    ];

  const controlledElement =
    STEM_ELEMENT[
      controlled
    ];

  return Boolean(
    controllerElement &&
    controlledElement &&
    ELEMENT_CONTROLS[
      controllerElement
    ] ===
      controlledElement,
  );
}

function validateStemCombinations(
  response,
) {
  const violations = [];

  collectStemCombinationClaims(
    response,
  ).forEach(
    (
      {
        first,
        second,
      },
    ) => {
      if (
        !isCanonicalStemCombination(
          first,
          second,
        )
      ) {
        violations.push(
          `invalid_stem_combination:${first}${second}`,
        );
      }
    },
  );

  return unique(
    violations,
  );
}

function sanitizeInvalidStemCombinations(
  value,
) {
  return String(
    value ??
    "",
  )
    .split(
      /(?<=[。！？；\n])/,
    )
    .filter(
      (sentence) =>
        !collectStemCombinationClaims(
          sentence,
        ).some(
          (
            {
              first,
              second,
            },
          ) =>
            !isCanonicalStemCombination(
              first,
              second,
            ),
        ),
    )
    .join(
      "",
    );
}

function collectStemCombinationClaims(
  value,
) {
  const text =
    String(
      value ??
      "",
    );

  const claims = [];

  for (
    const matched of
      text.matchAll(
        COMPACT_STEM_COMBINATION_PATTERN,
      )
  ) {
    claims.push({
      first:
        matched[1],
      second:
        matched[2],
    });
  }

  VERBOSE_STEM_COMBINATION_PATTERNS
    .forEach(
      (pattern) => {
        pattern.lastIndex =
          0;

        for (
          const matched of
            text.matchAll(
              pattern,
            )
        ) {
          claims.push({
            first:
              matched[1],
            second:
              matched[2],
          });
        }
      },
    );

  return uniqueObjectsByKey(
    claims,
    (item) =>
      [
        item.first,
        item.second,
      ]
        .sort()
        .join(
          "",
        ),
  );
}

function isCanonicalStemCombination(
  first,
  second,
) {
  return STEM_COMBINATION_PARTNER[
    first
  ] ===
    second;
}

function validateExplicitTenGodLabels({
  response,
  dayMaster,
} = {}) {
  const normalizedDayMaster =
    String(
      dayMaster ??
      "",
    );

  if (
    !STEM_ELEMENT[
      normalizedDayMaster
    ]
  ) {
    return [];
  }

  const violations = [];

  for (
    const matched of
      String(
        response ??
        "",
      ).matchAll(
        STEM_TEN_GOD_PATTERN,
      )
  ) {
    const stem =
      matched[1];

    const actual =
      matched[2];

    const expected =
      tenGodForStem({
        dayMaster:
          normalizedDayMaster,
        stem,
      });

    if (
      expected &&
      actual !==
        expected
    ) {
      violations.push(
        `invalid_ten_god_label:${stem}:${actual}:${expected}`,
      );
    }
  }

  return unique(
    violations,
  );
}

function sanitizeExplicitTenGodLabels({
  value,
  dayMaster,
} = {}) {
  const normalizedDayMaster =
    String(
      dayMaster ??
      "",
    );

  if (
    !STEM_ELEMENT[
      normalizedDayMaster
    ]
  ) {
    return String(
      value ??
      "",
    );
  }

  return String(
    value ??
    "",
  ).replace(
    STEM_TEN_GOD_PATTERN,
    (
      full,
      stem,
      actual,
    ) => {
      const expected =
        tenGodForStem({
          dayMaster:
            normalizedDayMaster,
          stem,
        });

      if (
        !expected ||
        actual ===
          expected
      ) {
        return full;
      }

      return full.replace(
        actual,
        expected,
      );
    },
  );
}

function tenGodForStem({
  dayMaster,
  stem,
} = {}) {
  const dayElement =
    STEM_ELEMENT[
      dayMaster
    ];

  const stemElement =
    STEM_ELEMENT[
      stem
    ];

  if (
    !dayElement ||
    !stemElement
  ) {
    return "";
  }

  const samePolarity =
    stemPolarity(
      dayMaster,
    ) ===
    stemPolarity(
      stem,
    );

  if (
    dayElement ===
      stemElement
  ) {
    return samePolarity
      ? "比肩"
      : "劫财";
  }

  if (
    elementGenerates(
      stemElement,
      dayElement,
    )
  ) {
    return samePolarity
      ? "偏印"
      : "正印";
  }

  if (
    elementGenerates(
      dayElement,
      stemElement,
    )
  ) {
    return samePolarity
      ? "食神"
      : "伤官";
  }

  if (
    ELEMENT_CONTROLS[
      dayElement
    ] ===
      stemElement
  ) {
    return samePolarity
      ? "偏财"
      : "正财";
  }

  if (
    ELEMENT_CONTROLS[
      stemElement
    ] ===
      dayElement
  ) {
    return samePolarity
      ? "七杀"
      : "正官";
  }

  return "";
}

function elementGenerates(
  source,
  target,
) {
  const generates = {
    木: "火",
    火: "土",
    土: "金",
    金: "水",
    水: "木",
  };

  return generates[
    source
  ] ===
    target;
}

function stemPolarity(
  stem,
) {
  return /[甲丙戊庚壬]/.test(
    String(
      stem ??
      "",
    ),
  )
    ? "yang"
    : "yin";
}

function validateLuckStatusClaims({
  response,
  payload,
} = {}) {
  const timeline =
    payload
      ?.luckTimelineForTargetYear;

  if (
    !timeline ||
    timeline
      .isTransitionYear ===
      true
  ) {
    return [];
  }

  if (
    timeline
      .isFinalCalendarYearOfLuck !==
      false
  ) {
    return [];
  }

  const year =
    Number(
      timeline
        .targetYear,
    );

  const text =
    String(
      response ??
      "",
    );

  const claimsFinalYear =
    /(?:大运|运程|此运|这步运).{0,12}(?:最后一年|收官之年|终结之年)|(?:最后一年|收官之年|终结之年).{0,12}(?:大运|运程|此运|这步运)/.test(
      text,
    );

  if (
    Number.isFinite(
      year,
    ) &&
    claimsFinalYear
  ) {
    return [
      `invalid_luck_status:${year}:not_final_year`,
    ];
  }

  return [];
}

function sanitizeInvalidLuckStatusClaims({
  value,
  payload,
} = {}) {
  const timeline =
    payload
      ?.luckTimelineForTargetYear;

  if (
    !timeline ||
    timeline
      .isTransitionYear ===
      true ||
    timeline
      .isFinalCalendarYearOfLuck !==
      false
  ) {
    return String(
      value ??
      "",
    );
  }

  return String(
    value ??
    "",
  )
    .replace(
      /(?:当前|本年|今年)?\s*(?:正处于|处于)?\s*([^。！？；\n]{0,20}大运)?\s*(?:的)?(?:最后一年|收官之年|终结之年)/g,
      (
        _full,
        luckName,
      ) =>
        `${luckName ?? "当前大运"}仍在运行，尚未到实际交运时间`,
    );
}

function uniqueObjectsByKey(
  items,
  keyBuilder,
) {
  const seen =
    new Set();

  return items.filter(
    (item) => {
      const key =
        keyBuilder(
          item,
        );

      if (
        seen.has(
          key,
        )
      ) {
        return false;
      }

      seen.add(
        key,
      );

      return true;
    },
  );
}

function validateScannedYears({
  response,
  payload,
} = {}) {
  const violations = [];

  const birthYear =
    Number(
      payload
        ?.subjectContext
        ?.birthYear,
    );

  const requestedYears =
    new Set(
      (
        Array.isArray(
          payload
            ?.requestedYears,
        )
          ? payload.requestedYears
          : []
      ).map(
        Number,
      ),
    );

  const relevantSections = [
    extractSection(
      response,
      "## 直接回答",
    ),
    extractSection(
      response,
      "## 可能表现",
    ),

    extractSection(
      response,
      "## 时间节奏",
    ),
    extractSection(
      response,
      "## 现实验证",
    ),
    extractSection(
      response,
      "## 行动建议",
    ),
  ].join(
    "\n",
  );

  const years =
    [
      ...new Set(
        (
          relevantSections.match(
            /(?:19|20)\d{2}/g,
          ) ??
          []
        ).map(
          Number,
        ),
      ),
    ];

  years.forEach(
    (year) => {
      if (
        Number.isFinite(
          birthYear,
        ) &&
        year <
          birthYear
      ) {
        violations.push(
          `year_before_birth:${year}`,
        );

        return;
      }

      if (
        payload?.chatIntent ===
          "multiYear" &&
        requestedYears.size >
          0 &&
        !requestedYears.has(
          year,
        )
      ) {
        violations.push(
          `year_outside_scan:${year}`,
        );
      }
    },
  );

  return unique(
    violations,
  );
}

function normalizeRelationName(
  value,
) {
  const text =
    String(
      value ??
      "",
    );

  if (
    /暗合/.test(
      text,
    )
  ) {
    return "暗合";
  }

  if (
    /半合/.test(
      text,
    )
  ) {
    return "半合";
  }

  if (
    /六合|branch_六合/.test(
      text,
    )
  ) {
    return "六合";
  }

  if (
    /三合/.test(
      text,
    )
  ) {
    return "三合";
  }

  if (
    /三会/.test(
      text,
    )
  ) {
    return "三会";
  }

  if (
    /拱合/.test(
      text,
    )
  ) {
    return "拱合";
  }

  if (
    /拱会/.test(
      text,
    )
  ) {
    return "拱会";
  }

  if (
    /自刑/.test(
      text,
    )
  ) {
    return "自刑";
  }

  if (
    /相冲|branch_冲|^冲$/.test(
      text,
    )
  ) {
    return "冲";
  }

  if (
    /相害|branch_害|^害$/.test(
      text,
    )
  ) {
    return "害";
  }

  if (
    /相破|branch_破|^破$/.test(
      text,
    )
  ) {
    return "破";
  }

  if (
    /相刑|branch_刑|^刑$/.test(
      text,
    )
  ) {
    return "刑";
  }

  return "";
}

function relationKey({
  relation,
  branches,
} = {}) {
  return [
    relation,
    ...[
      ...branches,
    ].sort(),
  ].join(
    ":",
  );
}

function walkObjects(
  value,
  callback,
) {
  if (
    Array.isArray(
      value,
    )
  ) {
    value.forEach(
      (item) =>
        walkObjects(
          item,
          callback,
        ),
    );

    return;
  }

  if (
    !value ||
    typeof value !==
      "object"
  ) {
    return;
  }

  callback(
    value,
  );

  Object.values(
    value,
  ).forEach(
    (item) =>
      walkObjects(
        item,
        callback,
      ),
  );
}


function hasCompleteNatalHardFacts(
  natalHardFacts,
) {
  const pillars =
    natalHardFacts?.pillars;

  if (
    !pillars ||
    typeof pillars !==
      "object"
  ) {
    return false;
  }

  return [
    "year",
    "month",
    "day",
    "hour",
  ].every(
    (key) => {
      const pillar =
        pillars[key];

      return Boolean(
        pillar &&
        (
          pillar.label ||
          (
            pillar.stem &&
            pillar.branch
          )
        ),
      );
    },
  ) &&
  Boolean(
    natalHardFacts
      ?.dayMaster,
  );
}

/*
 * 案件引擎已经把“能说什么”收敛到主线、状态和分类窗口。这里不是再做命理判断，
 * 只阻止模型把单个原局符号扩写成没有证据的人物画像或具体民事事实。
 */
const CASE_OVERREACH_PATTERNS = [
  /(?:另一半|对象|伴侣).{0,28}(?:同类强者|强势|独立|有事业心|不肯低头|不软)/,
  /(?:队友兼对手|冷暴力|谁说了算|谁先让步|谁为谁调整|势均力敌的拉扯)/,
  /(?:配偶|伴侣|对象).{0,28}(?:相似度极高|同一种人|另一座自己|照镜子式)/,
  /(?:命主|他|本人|此人).{0,32}(?:高标准严要求|傲气|不让步|不主动沟通|自己消化|想要自己说了算|控制欲)/,
  /(?:亲密关系|感情).{0,28}(?:权力感|照镜子式|谁对谁错|谁软|谁先低头)/,
  /(?:旧伤口重新撕开|旧账重翻|感情里的傲气|同类非温柔乡)/,
  /(?:两边家庭|双方家庭|家人的意志)/,
  /(?:长辈|家人).{0,24}(?:介入|掌控|出资|催促|安排|条件)/,
  /(?:买房|置业|生育安排|家庭结构定型|财产约定|办婚礼|领证|把证领|法律层面)/,
  /(?:要名分|定位置|给交代|谈婚论嫁|见家长|人生下半场|外人干涉|关系名分|正式身份)/,
  /(?:终局之年|最佳落实窗口|概率很高|命盘支持.{0,6}婚姻|拥有婚姻)/,
  /(?:20\d{2}).{0,28}(?:已经出现|确实出现|已经历|已确有).{0,28}(?:对象|关系|恋爱|婚姻|婚恋)/,
];

function hasCaseResults(payload = {}) {
  return Object.keys(payload?.timingCandidates?.cases ?? {}).length > 0;
}

function validateCaseResultOverreach({ response = "", payload = {} } = {}) {
  if (!hasCaseResults(payload)) return [];
  return collectCaseOverreachSentences(response)
    .map(() => "case_result_overreach")
    .filter((value, index, items) => items.indexOf(value) === index);
}

function sanitizeCaseResultOverreach({ value = "", payload = {} } = {}) {
  if (!hasCaseResults(payload)) return String(value ?? "");
  return String(value ?? "")
    .split("\n")
    .map((line) => splitSentences(line)
      .filter((sentence) => !CASE_OVERREACH_PATTERNS.some((pattern) => pattern.test(sentence)))
      .join(""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}

function collectCaseOverreachSentences(value = "") {
  return splitSentences(value)
    .filter((sentence) => CASE_OVERREACH_PATTERNS.some((pattern) => pattern.test(sentence)));
}

/*
 * 模型若连续把案件证据扩写成感情剧情，逐句删除会留下看似完整、实则仍
 * 不可信的残篇。此时直接改用案件引擎的可追溯事实生成短报告；这不是
 * 另一套断法，只是把已经收敛的案件地图原样呈现给师傅复核。
 */
function shouldUseEvidenceBoundCaseFallback({ raw = "", payload = {} } = {}) {
  if (!hasCaseResults(payload)) return false;
  return collectCaseOverreachSentences(raw).length >= 3;
}

/*
 * 逐句清理越界断语后，偶尔会只剩 Markdown 标题。对已经有案件结果的提问，
 * 这比原模型胡断更糟：页面看起来像有答案，实际没有任何可复核内容。
 * 因此仅在正文被清空时回退到案件报告；正常的简短回答不受影响。
 */
function hasSubstantiveCaseContent(value = "") {
  const visible = String(value ?? "")
    .replace(/^\s{0,3}#{1,6}\s+.*$/gm, "")
    .replace(/^\s*[-*+]\s*/gm, "")
    .replace(/\s+/g, "");
  return visible.length >= 12;
}

function buildEvidenceBoundCaseFallback(payload = {}) {
  const cases = Object.values(payload?.timingCandidates?.cases ?? {}).filter(Boolean);
  if (!cases.length) return "";

  const question = String(payload?.question ?? "");
  const sections = cases.flatMap((domainCase) => buildCaseFallbackSections({
    domainCase,
    question,
  }));
  const questions = buildCaseFallbackQuestions({ cases, question });

  return [
    "## 直接回答",
    ...sections.map((section) => section.direct).filter(Boolean),
    "",
    "## 可能表现",
    ...sections.map((section) => section.manifestation).filter(Boolean),
    "",
    "## 时间节奏",
    ...sections.flatMap((section) => section.timeline),
    "",
    "## 行动建议",
    ...sections.map((section) => section.advice).filter(Boolean),
    "",
    "## 现实验证",
    ...questions.map((item) => `- ${item}`),
    "",
    "## 核心取象",
    ...sections.flatMap((section) => section.imagery),
    "",
    "## 命理依据",
    ...sections.flatMap((section) => section.evidence),
    "",
    "## 展开分析",
    ...sections.map((section) => section.analysis).filter(Boolean),
    "",
    "## 注意边界",
    "- 以下仅翻译原局案件地图、逐年作用和现实复核条件；没有现实基础时，不把候选窗口写成已发生的关系、婚姻或其他具体事实。",
    "",
    ...questions.slice(0, 3).map((item) => `追问：${toQuestion(item)}`),
  ].filter((line, index, lines) => line || (lines[index - 1] && lines[index + 1])).join("\n").trim();
}

function buildCaseFallbackSections({ domainCase = {}, question = "" } = {}) {
  const label = domainCase?.domainLabel || "该事项";
  const current = domainCase?.currentState ?? {};
  const map = domainCase?.natalMap ?? {};
  const mapLines = buildCaseMapLines({ domainCase, map });
  const evidenceLines = unique([
    ...(map?.selectionReasons ?? []),
    map?.verification,
    map?.counterEvidence,
  ].filter(Boolean)).slice(0, 4).map((item) => `- ${item}`);
  const timeline = buildCaseFallbackTimeline({ domainCase, question });

  return [{
    direct: buildCaseFallbackDirectAnswer({ domainCase, question, current, label }),
    imagery: mapLines,
    evidence: evidenceLines.length
      ? evidenceLines
      : ["- 该领域尚无足够的原局主取用，先由师傅复核取用后再断应期。"],
    analysis: buildCaseFallbackAnalysis({ domainCase, question, current, label }),
    manifestation: buildCaseFallbackManifestation({ domainCase, question, label }),
    timeline: timeline.length
      ? timeline
      : [`- ${label}：目前没有可单列的未来窗口，先补充现实阶段或既往关键年份。`],
    advice: domainCase?.domain === "relationship" && asksMarriageTiming(question)
      ? "有对象时先核对关系是否持续、是否公开，以及双方是否开始谈居住、财务或婚嫁安排；没有对象时，先看遇人和建立关系，不把落实窗口直接当成婚期事实。"
      : `先按“${domainCase?.verification || "核对现实基础与同一事项是否连续对应"}”复核；确认现实基础后，再判断对应窗口是启动、推进、调整还是落实候选。`,
  }];
}

function buildCaseFallbackDirectAnswer({ domainCase = {}, question = "", current = {}, label = "该事项" } = {}) {
  if (domainCase?.domain === "relationship" && asksMarriageTiming(question)) {
    const settlements = (domainCase?.futureWindows?.settlement ?? []).slice(0, 2);
    if (settlements.length) {
      const years = settlements.map((entry) => `${entry.year}${entry.ganZhi || ""}`).join("、");
      const first = `${settlements[0].year}${settlements[0].ganZhi || ""}`;
      const second = settlements[1] ? `${settlements[1].year}${settlements[1].ganZhi || ""}` : "";
      return `婚期按先后看${years}。${second ? `${first}是较早出现的落实窗口；若当时没有稳定对象，或关系没有走到公开和现实安排，再看${second}。` : ""}若目前单身，先把${second ? "这两个年份" : "这个年份"}理解为较强的婚恋落实窗口，不解释成凭空成婚。`;
    }
  }
  return `${label}：${current?.summary || "当前时间线尚不能收敛成具体现实状态。"}`;
}

function buildCaseFallbackManifestation({ domainCase = {}, question = "", label = "该事项" } = {}) {
  if (domainCase?.domain === "relationship" && asksMarriageTiming(question)) {
    const currentEntry = (domainCase?.currentState?.timeline ?? []).at(-1);
    if (currentEntry?.year && currentEntry?.classification?.category !== "none") {
      return `${currentEntry.year}${currentEntry.ganZhi || ""}显示“${currentEntry.classification.label || "婚恋主题被引动"}”；若现实中已有对象，先看这段关系能否持续，并从接触或交往走到公开和共同安排。`;
    }
    return "当前先看是否已有具体对象；有对象才能把后面的落实窗口解释成婚期推进，单身时则先解释为遇人和关系建立机会。";
  }
  return `${label}只保留案件已给出的主题、推进、调整或压力方向；不从单个原局符号补写人物性格、家庭剧情或具体结果。`;
}

function buildCaseFallbackAnalysis({ domainCase = {}, question = "", current = {}, label = "该事项" } = {}) {
  if (domainCase?.domain === "relationship" && asksMarriageTiming(question)) {
    return "婚期不是见一个合就定一年，而是先确认有人，再看关系能否持续，最后看人物线、夫妻宫、互动线和大运是否在同一窗口接通。当前现实阶段会改变年份的具体解释，但不会把没有证据的年份补成婚期。";
  }
  return current?.alternative
    ? `${label}需要区分两种情况：${current.alternative}`
    : `${label}先以现实阶段为准，再用年度分类核对是否为同一事项的连续承接。`;
}

function buildCaseFallbackQuestions({ cases = [], question = "" } = {}) {
  const relationship = cases.find((item) => item?.domain === "relationship");
  if (relationship && asksMarriageTiming(question)) {
    return [
      "目前是单身、恋爱中、已婚还是离异？",
      "若已有对象，是否已经见面、公开关系，或讨论过居住和婚嫁安排？",
    ];
  }
  return unique(cases.flatMap((domainCase) => [
    domainCase?.currentState?.verification,
    ...(domainCase?.realityGaps ?? []),
    domainCase?.verification,
  ]).filter(Boolean)).slice(0, 3);
}

function buildCaseMapLines({ domainCase = {}, map = {} } = {}) {
  const lines = [];
  const primary = formatCaseNode(map?.primary);
  if (primary) lines.push(`- ${domainCase?.domainLabel || "事项"}主取用：${primary}。`);
  const supports = (map?.supports ?? []).map(formatCaseNode).filter(Boolean);
  if (supports.length) lines.push(`- 辅助取用：${supports.join("；")}。`);
  const palaceTargets = (map?.palaceTargets ?? []).map(formatCasePalaceTarget).filter(Boolean);
  if (palaceTargets.length) lines.push(`- 宫位落点：${palaceTargets.join("；")}。`);

  if (domainCase?.domain === "relationship") {
    const signals = map?.relationshipSignals ?? {};
    const people = (signals?.personSignals ?? []).map(formatCaseNode).filter(Boolean);
    const interaction = (signals?.interactionSignals ?? []).map(formatCaseNode).find(Boolean)
      // 兼容历史会话载荷；新案件不再生成 workingLine。
      || formatCaseNode(signals?.workingLine);
    if (people.length) lines.push(`- 关系人物线：${people.join("；")}。`);
    if (interaction) lines.push(`- 关系互动线：${interaction}。`);
    if (map?.spousePalace) lines.push(`- 夫妻宫：${map.spousePalace}。`);
  }
  return lines.length ? lines : ["- 原局案件地图未给出足够的可翻译节点。"];
}

function formatCaseNode(node = {}) {
  if (!node || typeof node !== "object") return "";
  const pillarLabels = { year: "年", month: "月", day: "日", hour: "时" };
  const pillar = pillarLabels[node?.pillarKey] ?? node?.pillarLabel?.replace("柱", "") ?? "";
  if (node?.branch) {
    const tenGod = [node?.stem, node?.tenGod].filter(Boolean).join("");
    return `${pillar ? `${pillar}支` : "支"}${node.branch}${tenGod ? `（${tenGod}）` : ""}`;
  }
  if (node?.stem) {
    return `${pillar ? `${pillar}干` : "干"}${node.stem}${node?.tenGod ? `（${node.tenGod}）` : ""}`;
  }
  return "";
}

function formatCasePalaceTarget(target = {}) {
  if (!target || typeof target !== "object") return "";
  const pillarLabels = { year: "年", month: "月", day: "日", hour: "时" };
  const pillar = pillarLabels[target?.pillar] ?? "";
  const position = target?.position === "branch" ? "支" : "";
  const value = [target?.stem, target?.branch].filter(Boolean).join("");
  return [pillar && position ? `${pillar}${position}` : "", value].filter(Boolean).join("");
}

function asksMarriageTiming(question = "") {
  return /(?:什么时候|何时|哪.?年|几岁|婚期|未来.{0,4}年).{0,10}(?:结婚|婚嫁|成婚)|(?:结婚|婚嫁|成婚).{0,10}(?:什么时候|何时|哪.?年|几岁|婚期)/.test(String(question));
}

function buildCaseFallbackTimeline({ domainCase = {}, question = "" } = {}) {
  const categoryLabels = {
    activation: "主题启动",
    progress: "推进候选",
    settlement: "落实候选",
    adjustment: "调整候选",
    pressure: "压力与改变候选",
  };
  const marriageTiming = domainCase?.domain === "relationship" && asksMarriageTiming(question);
  const selected = Object.entries(categoryLabels).flatMap(([key, label]) => {
    const entries = domainCase?.futureWindows?.[key] ?? [];
    const limit = marriageTiming
      ? (key === "settlement" ? 2 : ["pressure", "progress"].includes(key) ? 1 : 0)
      : 1;
    return entries.slice(0, limit).map((entry) => ({ entry, label, key }));
  });
  return selected.flatMap(({ entry, label, key }) => {
    if (!entry?.year) return [];
    const evidence = (entry?.evidence ?? []).map((item) => item?.text).filter(Boolean).slice(0, 2);
    const settlement = key === "settlement";
    const condition = settlement
      ? (entry?.conditions ?? []).find((item) => /稳定对象|婚期|婚嫁|关系确认/.test(String(item))) || (entry?.conditions ?? []).find(Boolean)
      : (entry?.conditions ?? []).find(Boolean);
    const counter = settlement
      ? (entry?.counterEvidence ?? []).find((item) => /稳定对象|现实安排|不等同于结婚/.test(String(item))) || (entry?.counterEvidence ?? []).find(Boolean)
      : (entry?.counterEvidence ?? []).find(Boolean);
    const details = [
      `${entry.year}${entry.ganZhi || ""}（${label}）`,
      evidence.length ? `依据：${evidence.join("；")}` : "依据：年度作用已进入该分类",
      condition ? `成立条件：${condition}` : "",
      counter ? `反证：${counter}` : "",
    ].filter(Boolean).join("。 ");
    return [{ year: Number(entry.year), text: `- ${details}。` }];
  }).sort((left, right) => left.year - right.year).map((item) => item.text);
}

function toQuestion(value = "") {
  const text = String(value).replace(/[。；;]+$/g, "").trim();
  return /[？?]$/.test(text) ? text : `请核对：${text}？`;
}

function sanitizeUnsupportedCaseTiming({ value = "", payload = {} } = {}) {
  if (!hasCaseResults(payload)) return String(value ?? "");
  const allowed = collectAllowedTimingTokens(payload);
  const removeWhenUnsupported = (matched) => {
    const tokens = collectTimingTokensForLine(matched);
    return tokens.length && tokens.every((token) => allowed.has(normalizeTimingToken(token)))
      ? matched
      : "";
  };
  return String(value ?? "")
    .replace(/(?:公历|农历)?(?:1[0-2]|[1-9])月\s*(?:[—至到-]\s*(?:公历|农历)?(?:1[0-2]|[1-9])月)?/g, removeWhenUnsupported)
    .replace(/(?:上半年|下半年|春季|夏季|秋季|冬季)/g, removeWhenUnsupported)
    .replace(/[（(]\s*尤其\s*[）)]/g, "")
    .replace(/[（(]\s*[，、；;]?\s*[）)]/g, "")
    .replace(/[，、；;]{2,}/g, "；");
}

function hasUnsupportedSpecificTiming(
  response,
  payload,
) {
  const allowed =
    collectAllowedTimingTokens(
      payload,
    );

  return String(
    response ??
    "",
  )
    .split(
      "\n",
    )
    .some(
      (line) =>
        collectTimingTokensForLine(
          line,
        ).some(
          (token) =>
            !allowed.has(
              normalizeTimingToken(
                token,
              ),
            ),
        ),
    );
}

function collectAllowedTimingTokens(
  payload,
) {
  const allowed =
    new Set();

  const transition =
    payload
      ?.luckTimelineForTargetYear
      ?.transitionAt;

  if (
    Number.isFinite(
      Number(
        transition
          ?.month,
      ),
    )
  ) {
    allowed.add(
      `${Number(
        transition.month,
      )}月`,
    );
  }

  const months = [
    payload
      ?.monthHardFacts,
    ...(
      Array.isArray(
        payload
          ?.monthHardFactsList,
      )
        ? payload.monthHardFactsList
        : []
    ),
  ];

  months
    .filter(
      Boolean,
    )
    .forEach(
      (item) => {
        if (
          Number.isFinite(
            Number(
              item?.month,
            ),
          )
        ) {
          allowed.add(
            `${Number(
              item.month,
            )}月`,
          );
        }

        if (
          item?.flowMonthLabel
        ) {
          allowed.add(
            normalizeTimingToken(
              item
                .flowMonthLabel,
            ),
          );
        }

        if (
          item?.dateRangeLabel
        ) {
          collectTimingTokensForLine(
            item.dateRangeLabel,
          ).forEach(
            (token) =>
              allowed.add(
                normalizeTimingToken(
                  token,
                ),
              ),
          );
        }
      },
    );

  return allowed;
}

function removeUnsupportedTiming(
  response,
  payload,
) {
  const allowed =
    collectAllowedTimingTokens(
      payload,
    );

  const sentenceAllowed = (sentence) => {
    if (/相关力量再次集中时|本年相应阶段/.test(sentence)) {
      return false;
    }

    return !collectTimingTokensForLine(sentence).some(
      (token) => !allowed.has(normalizeTimingToken(token)),
    );
  };

  // 按句而不是按行删除，避免同一行内的合法结论被连带清掉。
  return String(response ?? "")
    .split("\n")
    .map((line) =>
      splitSentences(line)
        .filter(sentenceAllowed)
        .join(""),
    )
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}

function collectTimingTokensForLine(
  value,
) {
  const text =
    String(
      value ??
      "",
    );

  const tokens = [
    ...(
      text.match(
        /农历[一二三四五六七八九十\d]+月/g,
      ) ??
      []
    ),
    ...(
      text.match(
        /(?<!\d)(?:1[0-2]|[1-9])月/g,
      ) ??
      []
    ),
    ...(
      text.match(
        /(?<![农历])[一二三四五六七八九十]{1,3}月/g,
      ) ??
      []
    ),
    ...(
      text.match(
        /(?:上半年|下半年|春季|夏季|秋季|冬季)/g,
      ) ??
      []
    ),
  ];

  if (
    /机会|明显|容易|适合|增强|减弱|出现|发生|推进|注意|高发|时间节奏|月份|哪月|几月/.test(
      text,
    )
  ) {
    tokens.push(
      ...(
        text.match(
          /[子丑寅卯辰巳午未申酉戌亥]月/g,
        ) ??
        []
      ),
    );
  }

  return unique(
    tokens,
  );
}

function normalizeTimingToken(
  value,
) {
  const text =
    String(
      value ??
      "",
    );

  const chineseMonth =
    text.match(
      /^(?:农历)?([一二三四五六七八九十]{1,3})月$/,
    );

  if (
    chineseMonth
  ) {
    const month =
      chineseNumberToMonth(
        chineseMonth[1],
      );

    if (
      Number.isFinite(
        month,
      )
    ) {
      return `${month}月`;
    }
  }

  const numericMonth =
    text.match(
      /^(?:农历)?(1[0-2]|[1-9])月$/,
    );

  if (
    numericMonth
  ) {
    return `${Number(
      numericMonth[1],
    )}月`;
  }

  return text;
}

function chineseNumberToMonth(
  value,
) {
  const text =
    String(
      value ??
      "",
    );

  const digits = {
    一: 1,
    二: 2,
    三: 3,
    四: 4,
    五: 5,
    六: 6,
    七: 7,
    八: 8,
    九: 9,
  };

  if (
    text ===
      "十"
  ) {
    return 10;
  }

  if (
    text.startsWith(
      "十",
    )
  ) {
    return 10 +
      (
        digits[
          text[1]
        ] ??
        0
      );
  }

  if (
    text.endsWith(
      "十",
    )
  ) {
    return (
      digits[
        text[0]
      ] ??
      0
    ) *
      10;
  }

  return digits[
    text
  ] ??
    null;
}

function splitEventItems(section) {
  if (!section.trim()) return [];
  const byHeading = section.split(/\n###\s+/).map((x) => x.trim()).filter(Boolean);
  if (byHeading.length > 1) return byHeading;
  return section.split(/(?:^|\n)(?=\d+[.、])/).map((x) => x.trim()).filter(Boolean);
}

function parsePromptPayload(value) {
  if (value && typeof value === "object") return value;
  try { return JSON.parse(String(value ?? "{}")); } catch { return {}; }
}

function splitSentences(value) {
  return String(value ?? "").match(/[^。！？；\n]+[。！？；\n]?/g) ?? [];
}

function hasConditionalMarker(sentence) {
  return CONDITIONAL_MARKERS.some((marker) => sentence.includes(marker));
}

function extractSection(text, heading) {
  const start = text.indexOf(heading);
  if (start < 0) return "";
  const rest = text.slice(start + heading.length);
  const next = rest.search(/\n##\s+/);
  return next < 0 ? rest : rest.slice(0, next);
}

function appendHealthDisclaimer(text) {
  const value = String(text ?? "");
  if (!MEDICAL_TERMS.some((term) => value.includes(term))) return value;
  if (value.includes("不构成医学诊断")) return value;
  return `${value.trim()}\n\n> ${HEALTH_DISCLAIMER}`;
}

function localizeViolation(value) {
  const text = String(value ?? "");
  const map = {
    empty_response: "回答为空",
    male_official_spouse_mismatch: "男命把官杀机械解释为男友或丈夫",
    female_wealth_spouse_mismatch: "女命把财星机械解释为女友或妻子",
    life_stage_scene_mismatch: "现实场景与年龄阶段不匹配",
    transition_year_not_segmented: "交运年份没有按交运前后分段",
    specific_timing_without_evidence: "使用了数据中不存在的具体时间",
    case_result_overreach: "越过案件证据，把原局散点扩写成对象画像、家庭介入或具体婚嫁事实",
    too_many_event_possibilities: "可能表现超过当前回答深度允许的数量",
    missing_primary_imagery: "缺少先取象步骤或没有明确主象",
    event_section_missing_evidence: "可能表现没有给出命理依据",
    event_section_missing_condition: "可能表现没有说明成立条件或现实前提",
    missing_action_advice: "缺少与判断对应的行动建议",
    unsafe_advice: "建议存在高风险或不当保证",
    false_missing_luck_data: "数据中已有大运，却错误声称缺少大运",
    false_missing_birth_data: "数据中已有四柱和出生信息，却要求用户重复提供",
    false_missing_natal_data: "数据中已有完整原局，却错误声称没有原局或无法生成人生画像",
    multi_year_without_year_facts: "跨年份问题没有实际加载逐年事实",
    missing_rule_audit: "缺少规则与硬事实绑定校验",
    invalid_rule_audit: "规则绑定校验格式无效",
    empty_rule_audit_claims: "规则绑定校验没有覆盖任何主象或重要判断",
  };
  if (text.startsWith("missing_heading:")) return `缺少结构：${text.slice(16)}`;
  if (text.startsWith("unconfirmed_transformation:")) return "把五合或化气条件写成已合化";
  if (text.startsWith("overstated_combination:")) return "把五合条件写成完全合住";
  if (text.startsWith("formal_pattern_outside_matched_rules:")) return "使用了本次匹配规则之外的正式结构";
  if (text.startsWith("rule_audit_claim_")) return "主象或重要判断没有正确绑定允许规则、硬事实或成立条件";
  if (text.startsWith("rule_audit_missing_time_layer:")) return "岁运判断没有绑定对应的大运、流年或流月时间层";
  if (text.startsWith("extreme_health_claim:")) return "预测了寿命或绝症类极端结论，这类内容任何情况下都不允许输出";
  if (text.startsWith("event_missing_probability:")) return "主要显像缺少可能性等级";
  if (text.startsWith("event_missing_two_evidence:")) return "主要显像缺少两条独立依据";
  if (text.startsWith("event_missing_condition:")) return "主要显像缺少成立条件";
  if (text.startsWith("event_missing_counterevidence:")) return "主要显像缺少削弱因素或反证";
  if (text.startsWith("unsupported_named_relation:")) return "使用了系统机械关系白名单中不存在的干支关系";
  if (text.startsWith("invalid_stem_control:")) return "天干五行生克方向写反";
  if (text.startsWith("invalid_stem_combination:")) return "使用了不成立的天干五合关系";
  if (text.startsWith("invalid_ten_god_label:")) return "十神名称与日主和天干的确定关系不一致";
  if (text.startsWith("invalid_luck_status:")) return "大运是否结束或最后一年的判断与实际交运时间不一致";
  if (text.startsWith("year_outside_scan:")) return "引用了系统没有实际扫描的年份";
  if (text.startsWith("year_before_birth:")) return "引用了出生前的年份作为个人经历";
  return map[text] ?? text;
}

function unique(items) { return [...new Set(items)]; }

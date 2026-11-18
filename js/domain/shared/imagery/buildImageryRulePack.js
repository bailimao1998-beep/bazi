import {
  IMAGERY_METHODOLOGY_RULES,
  IMAGERY_RULE_CORPUS_VERSION,
  IMAGERY_RULES,
  IMAGERY_RULE_MODULES,
  IMAGERY_SOURCE_REGISTRY,
} from "../../../generated/imageryRuleBundle.js";

const TEN_GODS = [
  "比肩", "劫财", "正印", "偏印", "食神", "伤官",
  "正财", "偏财", "正官", "七杀",
];

const RELATIONS = [
  "天干五合", "六合", "冲", "刑", "自刑", "害", "穿", "破",
  "半合", "拱合", "暗合", "自合", "三合", "三会", "伏吟", "反吟",
];

const STEMS = [..."甲乙丙丁戊己庚辛壬癸"];
const BRANCHES = [..."子丑寅卯辰巳午未申酉戌亥"];

const SCOPE_MAP = {
  natal: "natal",
  currentStage: "luck",
  singleYear: "year",
  multiYear: "multiYear",
  month: "month",
};

const SUPPORTED_WORK_STATUSES = new Set([
  "activated",
  "connected",
  "structurally_supported",
]);

const PROFESSIONAL_PATTERN_SIGNALS = {
  professional_output_wealth_work_chain: ["食伤生财", "生用", "泄用"],
  professional_food_controls_kill: ["食神制杀", "制杀", "制用"],
  professional_kill_resource_transform: ["杀印相生", "官杀生印", "化用"],
  professional_official_resource_work_chain: ["官印相生", "官生印", "化官生印", "化用"],
  professional_wealth_breaks_resource: ["财坏印", "财制印", "财破印", "制印", "制用"],
  professional_hurt_officer_with_resource: ["伤官配印", "印制食伤"],
  professional_owl_seizes_food: ["枭神夺食", "印制食伤"],
};

const DAY_PILLAR_CONNECTED_BODY = new Set([
  "甲寅", "甲辰", "乙卯", "乙亥", "乙未", "丙午", "丙戌", "丁巳", "丁未",
  "戊寅", "戊戌", "庚申", "辛酉", "辛丑", "壬子", "壬辰", "癸亥", "癸丑",
]);

const STEM_CONTROLS_BRANCH_PILLARS = new Set([
  "丁酉", "丙申", "庚寅", "辛卯", "甲辰", "甲戌", "乙丑", "乙未",
]);

const HEAVEN_EARTH_COMBINE_PILLARS = new Set([
  "丁亥", "戊子", "己亥", "辛巳", "壬午", "癸巳", "甲午",
]);

const HAT_IMAGERY_PILLARS = new Set([
  "乙巳", "甲午", "癸卯", "戊申", "己酉", "壬寅",
  "丁未", "丁丑", "丙戌", "丙辰", "庚子", "辛亥",
]);

const STEM_INTERFLOW_BRANCH = {
  甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳",
  己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子",
};

const YANG_BLADE_SIGNAL = {
  甲: { stem: "乙", branch: "卯" },
  丙: { stem: "丁", branch: "午" },
  戊: { stem: "己", branch: "未" },
  庚: { stem: "辛", branch: "酉" },
  壬: { stem: "癸", branch: "子" },
};

const TEN_GOD_GROUP_SIGNALS = {
  比肩: ["比劫"], 劫财: ["比劫"],
  正印: ["印", "印星"], 偏印: ["印", "印星"],
  食神: ["食伤", "输出"], 伤官: ["食伤", "输出"],
  正财: ["财", "财星"], 偏财: ["财", "财星"],
  正官: ["官", "官杀", "官星"], 七杀: ["杀", "官杀", "官星"],
};

const RELATION_TYPE_SIGNALS = {
  stem_combine: ["合", "天干五合", "五合"],
  branch_combine: ["合", "六合"],
  branch_clash: ["冲"],
  stem_clash: ["冲"],
  branch_punish: ["刑"],
  branch_self_punish: ["刑", "自刑"],
  branch_harm: ["害", "穿"],
  branch_break: ["破"],
  three_harmony: ["三合"],
  three_meeting: ["三会"],
  half_harmony: ["半合"],
  arch_harmony: ["拱合", "拱"],
  repetition: ["伏吟", "同字重复"],
};

const PILLAR_SIGNAL_LABELS = {
  year: ["年柱", "year"],
  month: ["月柱", "月令", "month"],
  day: ["日柱", "日支", "夫妻宫", "day"],
  hour: ["时柱", "子女宫", "hour"],
};

const PINNED_RULE_IDS = new Set([
  "spouse_gender_primary_star",
  "spouse_star_and_palace",
  "spouse_timing_multi_condition",
  "career_object_and_method",
  "career_output_skill",
  "career_resource_support",
]);

const CATEGORY_QUOTA = {
  ten_god: 5,
  relation: 5,
  pattern: 5,
  work_method: 5,
  palace: 4,
  relationship: 6,
  transit: 6,
  element: 5,
  career: 8,
  guest_host: 7,
  stem_branch: 8,
  storage: 7,
  family: 7,
  wealth: 7,
  health_state: 5,
  boundary: 8,
};

export function buildImageryRulePack({
  question = "",
  plan = {},
  natalImageReport,
  luckImageReport,
  yearImageReport,
  monthImageReport,
  monthImageReports,
  requestedYearReports,
  selectedImagery,
  // master 档解密后的受限规则（riskTier=restricted），与正式规则同池打分。
  restrictedRules = [],
} = {}) {
  if (!plan?.isBaziQuestion) {
    return {
      version: IMAGERY_RULE_CORPUS_VERSION,
      source: "blind_bazi_imagery_knowledge_base",
      role: "reference_only",
      methodologyRules: [],
      matchedRules: [],
      matchedRuleIds: [],
      ruleConstraint:
        buildRuleConstraint([]),
      coverage: buildCoverage(),
      instruction: "当前问题未识别为命理问题，不注入取象规则。",
    };
  }

  const context = buildRuleContext({
    question,
    plan,
    natalImageReport,
    luckImageReport,
    yearImageReport,
    monthImageReport,
    monthImageReports,
    requestedYearReports,
    selectedImagery,
  });

  const methodologyLimit = clamp(
    plan?.limits?.methodologyRules ??
      (plan?.answerDepth === "deep" ? 22 : plan?.answerDepth === "concise" ? 12 : 18),
    8,
    30,
  );

  const ruleLimit = clamp(
    plan?.limits?.imageryRules ??
      (plan?.answerDepth === "deep" ? 28 : plan?.answerDepth === "concise" ? 10 : 18),
    6,
    36,
  );

  const methodologyRules = IMAGERY_METHODOLOGY_RULES
    .filter((item) => methodologyApplies(item, context))
    .sort((a, b) => Number(b.priority || 0) - Number(a.priority || 0))
    .slice(0, methodologyLimit)
    .map(compactMethodologyRule);

  const rulePool = [
    ...IMAGERY_RULES.filter((rule) => !rule.researchOnly && rule.allowInUserAnswer !== false),
    ...(Array.isArray(restrictedRules) ? restrictedRules : []),
  ];

  const scored = rulePool
    .map((rule) => scoreRule(rule, context))
    .filter(Boolean)
    .sort(compareScoredRules);

  const selected = selectWithCategoryDiversity(scored, ruleLimit)
    .map(compactMatchedRule);

  // 审计钩子：返回全部过打分门槛的规则ID（不受选取上限与类目配额影响），仅在显式要求时携带。
  const scoredRuleIds = plan?.includeScoredIds === true
    ? scored.map((item) => item.rule.id)
    : undefined;
  const scoredRules = plan?.includeScoredRules === true
    ? scored.map(compactMatchedRule)
    : undefined;
  const claimSupportedRuleIds = plan?.includeClaimSupportedIds === true
    ? scored.filter((item) => item.claimSupportAllowed).map((item) => item.rule.id)
    : undefined;
  const claimSupportedRules = plan?.includeClaimSupportedRules === true
    ? scored.filter((item) => item.claimSupportAllowed).map(compactMatchedRule)
    : undefined;

  const ruleConstraint =
    buildRuleConstraint(
      selected,
    );

  return {
    version: IMAGERY_RULE_CORPUS_VERSION,
    source: "blind_bazi_imagery_knowledge_base",
    role: "reference_only",
    methodologyRules,
    matchedRules: selected,
    matchedRuleIds: selected.map((item) => item.id),
    ...(scoredRuleIds ? { scoredRuleIds } : {}),
    ...(scoredRules ? { scoredRules } : {}),
    ...(claimSupportedRuleIds ? { claimSupportedRuleIds } : {}),
    ...(claimSupportedRules ? { claimSupportedRules } : {}),
    ruleConstraint,
    sourceSummary: summarizeSources(selected),
    moduleSummary: IMAGERY_RULE_MODULES,
    coverage: buildCoverage(),
    contextSummary: {
      timeScope: context.timeScope,
      domains: [...context.domains].sort(),
      gender: context.gender || null,
      observedTenGods: [...context.tenGods].sort(),
      observedRelations: [...context.relations].sort(),
      structuralSignals: [...context.features].sort(),
    },
    instruction: [
      "采用规则优先的引导模式：匹配规则是主要取象依据，AI可在这些规则和硬事实之间做主次排序、合并与现实化表达。",
      "不得自行创造系统未提供的具名干支关系、正式格局、特殊口诀或确定事件。",
      "当规则库覆盖不足时，可以依据原局硬事实、岁运硬事实和取象总纲做保守补充推断，但必须降低语气，不得伪装成书本定则。",
      "总纲规定推理方法，匹配规则提供专业候选象；二者都不能替代命盘硬事实。",
      "应检查触发证据、成立条件、削弱因素和禁止越级结论，但不要求每句话机械绑定规则编号。",
      "先形成主象、辅象、矛盾象、条件象和反证象，再展开现实表现与建议。",
    ],
  };
}

function buildRuleContext({
  question,
  plan,
  natalImageReport,
  luckImageReport,
  yearImageReport,
  monthImageReport,
  monthImageReports,
  requestedYearReports,
  selectedImagery,
}) {
  const pack = natalImageReport?.natalAiEvidencePack ?? natalImageReport?.natalDebug?.natalAiEvidencePack ?? {};
  const structuralSignals = buildNatalRuleSignals(natalImageReport);
  const observed = buildObservedRuleTokens({
    natalImageReport,
    pack,
    luckImageReport,
    yearImageReport,
    monthImageReport,
    monthImageReports,
    requestedYearReports,
  });

  /*
   * 性能关键：完整原局报告JSON可达数MB，逐关键词substring匹配一次要1秒+，
   * 界面卡顿与聊天延迟皆源于此。匹配底文只取结构要点（四柱十神、硬事实、
   * 岁运条目、选中取象），体积缩至KB级，匹配语义不变（要点已覆盖全部触发词源）。
   */
  const raw = JSON.stringify({
    chartSummary: pack?.chartSummary,
    relationsDigest: pack?.relationsDigest,
    repetitions: pack?.repetitions,
    facts: pack?.facts,
    professionalPatterns: compactProfessionalPatternsForMatching(
      natalImageReport?.professionalPatterns?.images,
    ),
    workChains: pack?.workChains,
    structuralSignals,
    natalSummary: natalImageReport?.summary,
    structureSynopsis: natalImageReport?.structureSynopsis ?? natalImageReport?.natalStructureSynopsis,
    luckItem: compactContextStageItem(
      luckImageReport?.luckItems?.find((item) => item?.isCurrent) ?? luckImageReport?.luckItems?.[0],
    ),
    yearItem: compactContextStageItem(yearImageReport?.yearItem),
    monthItem: compactContextStageItem(monthImageReport?.monthItem),
    monthItems: Array.isArray(monthImageReports)
      ? monthImageReports.map((entry) => compactContextStageItem(entry?.monthItem))
      : undefined,
    requestedYears: Array.isArray(requestedYearReports)
      ? requestedYearReports.map((entry) => compactContextStageItem(entry?.yearItem))
      : undefined,
    selectedImagery,
  });

  const gender = String(pack?.chartSummary?.gender ?? "");

  /*
   * 零假命中关键：十神、关系、干支 token 只从结构化盘面字段判定，
   * 绝不对叙事文本做子串匹配。此前"迁移看驿马、冲动…"中的"冲动"
   * 会让"冲"假命中，事实元数据 primaryTenGods 按组登记的"七杀"
   * 会让无杀之盘命中杀星规则——两类污染由此根治。
   * featuresAny 也只读取 buildNatalRuleSignals 生成的结构信号，避免“父亲、房产、
   * 大运”等报告栏目词被误当成命盘事实。
   */
  const structuredSource = JSON.stringify({
    pillars: pack?.chartSummary?.pillars,
    dayMaster: pack?.chartSummary?.dayMaster,
    relationsDigest: pack?.relationsDigest,
    repetitions: pack?.repetitions,
    structuralSignals,
    luckItem: compactContextStageItem(
      luckImageReport?.luckItems?.find((item) => item?.isCurrent) ?? luckImageReport?.luckItems?.[0],
    ),
    yearItem: compactContextStageItem(yearImageReport?.yearItem),
    monthItem: compactContextStageItem(monthImageReport?.monthItem),
    monthItems: Array.isArray(monthImageReports)
      ? monthImageReports.map((entry) => compactContextStageItem(entry?.monthItem))
      : undefined,
    requestedYears: Array.isArray(requestedYearReports)
      ? requestedYearReports.map((entry) => compactContextStageItem(entry?.yearItem))
      : undefined,
  });

  /*
   * 词表别名桥接：排盘引擎用"六害"，盲派规则用"穿"——两套词都补进底文，
   * 避免关系类规则因术语差异而失配。
   */
  const aliasTokens = [];
  if (structuredSource.includes("六害") || structuredSource.includes("相害")) aliasTokens.push("穿");
  if (structuredSource.includes("穿") && !structuredSource.includes("害")) aliasTokens.push("害");
  const relationText = `${JSON.stringify({
    relationsDigest: pack?.relationsDigest,
    repetitions: pack?.repetitions,
    structuralSignals,
    stageRelations: observed.relationTexts,
  })}${aliasTokens.length ? `\n[别名:${aliasTokens.join("、")}]` : ""}`;
  const text = `${String(question ?? "")}\n${raw}${aliasTokens.length ? `\n[别名:${aliasTokens.join("、")}]` : ""}`;

  return {
    question: String(question ?? ""),
    rawText: text,
    gender,
    timeScope: SCOPE_MAP[plan?.timeScope] ?? "natal",
    domains: new Set(Array.isArray(plan?.domainKeys) ? plan.domainKeys : ["general"]),
    tenGods: observed.tenGods,
    relations: new Set(RELATIONS.filter((item) => relationText.includes(item))),
    stems: observed.stems,
    branches: observed.branches,
    features: new Set(structuralSignals),
    featureText: text,
  };
}

function featureVectorPillars(natalImageReport) {
  const pillars = natalImageReport?.featureVector?.pillars;
  return pillars && typeof pillars === "object" ? pillars : null;
}

function buildObservedRuleTokens({
  natalImageReport,
  pack,
  luckImageReport,
  yearImageReport,
  monthImageReport,
  monthImageReports,
  requestedYearReports,
}) {
  const stems = new Set();
  const branches = new Set();
  const tenGods = new Set();
  const relationTexts = [];
  const addPillar = (pillar = {}) => {
    if (STEMS.includes(pillar.stem)) stems.add(pillar.stem);
    if (BRANCHES.includes(pillar.branch)) branches.add(pillar.branch);
    for (const name of [pillar.stemTenGod, pillar.branchMainTenGod, pillar.branchTenGod]) {
      if (TEN_GODS.includes(name)) tenGods.add(name);
    }
    for (const hidden of array(pillar.hiddenStems)) {
      if (STEMS.includes(hidden?.stem)) stems.add(hidden.stem);
      if (TEN_GODS.includes(hidden?.tenGod)) tenGods.add(hidden.tenGod);
    }
  };

  const natalPillars = featureVectorPillars(natalImageReport) ?? pack?.chartSummary?.pillars ?? {};
  for (const pillar of Object.values(natalPillars)) addPillar(pillar);

  const stageItems = [
    luckImageReport?.luckItems?.find((item) => item?.isCurrent) ?? luckImageReport?.luckItems?.[0],
    yearImageReport?.yearItem,
    monthImageReport?.monthItem,
    ...array(monthImageReports).map((entry) => entry?.monthItem),
    ...array(requestedYearReports).map((entry) => entry?.yearItem),
  ].filter(Boolean);
  for (const item of stageItems) {
    addPillar(item);
    const ganZhi = String(item?.ganZhi ?? "");
    if (!item?.stem && STEMS.includes(ganZhi[0])) stems.add(ganZhi[0]);
    if (!item?.branch && BRANCHES.includes(ganZhi[1])) branches.add(ganZhi[1]);
    relationTexts.push(item?.relationToNatal, item?.relationToLuck, item?.transitStructure);
  }
  return {
    stems,
    branches,
    tenGods,
    relationTexts: relationTexts.filter(Boolean),
  };
}

/**
 * 把排盘引擎已经算出的结构翻译为规则库使用的统一信号。
 * 这里不创造新判断，只桥接“结构化字段”和“规则触发词”两套旧口径。
 */
export function buildNatalRuleSignals(natalImageReport = {}) {
  const signals = new Set();
  const featureVector = natalImageReport?.featureVector ?? {};
  const pillars = featureVector?.pillars ?? {};
  const pillarRows = ["year", "month", "day", "hour"]
    .map((key) => ({ key, ...(pillars[key] ?? {}) }));
  const pillarLabels = pillarRows
    .map((pillar) => `${pillar.stem ?? ""}${pillar.branch ?? ""}`)
    .filter(Boolean);

  const addSignals = (items) => array(items)
    .filter((item) => typeof item === "string" && item.trim())
    .forEach((item) => signals.add(item.trim()));
  const existingPillars = pillarRows.filter((pillar) => pillar.stem || pillar.branch);
  for (const pillar of existingPillars) {
    addSignals(PILLAR_SIGNAL_LABELS[pillar.key]);
    signals.add("宫位");
    for (const shensha of array(pillar.shensha)) {
      addSignals(typeof shensha === "string" ? [shensha] : [shensha?.name, shensha?.label]);
    }
  }
  if (pillars?.day?.stem) addSignals(["日主", "日干"]);
  if (pillars?.year?.stem || pillars?.month?.stem) addSignals(["年月", "外边", "宾位"]);
  if (pillars?.day?.stem || pillars?.hour?.stem) addSignals(["日时", "家里", "主位"]);
  if (existingPillars.length === 4) addSignals(["年月日时", "内外", "远近", "宾主"]);

  const hiddenStems = pillarRows.flatMap((pillar) => array(pillar.hiddenStems));
  const visibleStemSet = new Set(pillarRows.map((pillar) => pillar.stem).filter(Boolean));
  const hiddenStemSet = new Set(hiddenStems.map((item) => item?.stem).filter(Boolean));
  if (hiddenStems.length) signals.add("藏干");
  if ([...visibleStemSet].some((stem) => hiddenStemSet.has(stem))) {
    signals.add("透干");
    signals.add("藏干透出");
  }
  if (featureVector?.dayMaster?.rootLevel && featureVector.dayMaster.rootLevel !== "none") {
    signals.add("根气");
    signals.add("根");
    signals.add("得根");
    signals.add("通根");
  }

  const gender = normalizeGender(featureVector?.meta?.gender);
  if (gender === "male") signals.add("男命");
  if (gender === "female") signals.add("女命");

  const tenGodStates = featureVector?.tenGodStates ?? {};
  const presentTenGods = new Set();
  for (const name of TEN_GODS) {
    const state = tenGodStates[name] ?? {};
    const positions = [
      ...array(state.visiblePositions),
      ...array(state.mainQiPositions),
      ...array(state.hiddenPositions),
    ];
    const present = Number(state.weightedCount ?? 0) > 0 || positions.length > 0;
    if (!present) continue;
    presentTenGods.add(name);
    signals.add(name);
    addSignals(TEN_GOD_GROUP_SIGNALS[name]);
    if (state.isVisible || Number(state.visibleCount ?? 0) > 0) {
      addSignals(["透出", "透干", `${name}透干`]);
    }
    if (state.isHiddenOnly) addSignals(["藏而不透", `${name}不透`]);
    if (state.hasRoot) addSignals(["根", "得根", "通根", `${name}有根`]);
    if (state.isFloating) addSignals(["虚透", "无根"]);
    if (state.isBlocked) addSignals(["受制", `${name}受制`]);
    if (state.strengthLevel === "strong") addSignals(["旺", "强", `${name}旺`, `${name}强`]);
    if (state.strengthLevel === "weak") addSignals(["偏弱", "弱", `${name}弱`]);
    if (Number(state.weightedCount ?? 0) >= 2.5) addSignals(["多", "成势", `${name}多`, `${name}成势`]);
    for (const position of positions) {
      const pillarKey = String(position).split(".")[0];
      const label = PILLAR_SIGNAL_LABELS[pillarKey]?.[0];
      if (label) signals.add(`${name}在${label}`);
    }
  }
  const hasGroup = (names) => names.some((name) => presentTenGods.has(name));
  if (hasGroup(["正财", "偏财"]) || hasGroup(["正官", "七杀"])) signals.add("财官");
  if (hasGroup(["正财", "偏财"]) && hasGroup(["正印", "偏印"])) signals.add("财印");
  if (["食神", "伤官"].some((name) => tenGodStates?.[name]?.isBlocked)) {
    addSignals(["食伤受制", "输出受阻"]);
  }
  const resourceWeight = Number(tenGodStates?.正印?.weightedCount ?? 0) +
    Number(tenGodStates?.偏印?.weightedCount ?? 0);
  if (resourceWeight >= 3) addSignals(["印重", "准备过多"]);

  for (const pillar of existingPillars) {
    for (const name of [pillar.stemTenGod, pillar.branchMainTenGod, ...hiddenStemsForPillar(pillar)]) {
      if (!name || name === "日主") continue;
      signals.add(name);
      addSignals(TEN_GOD_GROUP_SIGNALS[name]);
      signals.add(`${name}在${PILLAR_SIGNAL_LABELS[pillar.key]?.[0] ?? pillar.key}`);
    }
  }

  const elementCounts = featureVector?.elements?.counts ?? {};
  const elementSignalMap = { wood: "木", fire: "火", earth: "土", metal: "金", water: "水" };
  for (const [key, label] of Object.entries(elementSignalMap)) {
    if (Number(elementCounts[key] ?? 0) > 0) signals.add(label);
  }
  if (featureVector?.elements?.biasLevel === "偏颇") signals.add("五行偏颇");

  const strength = String(featureVector?.dayMaster?.strengthLevel ?? "");
  if (/strong|旺|强/.test(strength)) addSignals(["身旺", "偏旺"]);
  if (/weak|弱/.test(strength)) addSignals(["身弱", "偏弱"]);

  const storage = featureVector?.storageFeatures ?? {};
  if (Number(storage.count ?? 0) > 0 || array(storage.storagePillars).length > 0) {
    addSignals(["墓库", "库", "辰戌丑未"]);
    if (Number(storage.count ?? 0) >= 2) signals.add("多库");
    for (const key of array(storage.storagePillars)) {
      const item = storage?.byPillar?.[key] ?? {};
      addSignals([item.storageLabel, item.storedTenGod ? `${item.storedTenGod}入墓` : ""]);
      if (item.hasOpeningSignal) addSignals(["开库", "冲开库"]);
    }
  }

  for (const relation of array(featureVector?.relationMatrix?.items)) {
    const rawType = String(relation?.raw?.type ?? "");
    const type = String(relation?.relationType ?? "");
    if (rawType) signals.add(rawType);
    addSignals(RELATION_TYPE_SIGNALS[type]);
    const relationMembers = array(relation?.participants ?? relation?.members)
      .map((item) => item?.value)
      .filter((item) => BRANCHES.includes(item));
    if (relationMembers.length >= 2) {
      const directPair = relationMembers.slice(0, 2).join("");
      const reversePair = [...relationMembers.slice(0, 2)].reverse().join("");
      signals.add(directPair);
      signals.add(reversePair);
      for (const relationLabel of RELATION_TYPE_SIGNALS[type] ?? []) {
        signals.add(`${directPair}${relationLabel}`);
        signals.add(`${reversePair}${relationLabel}`);
      }
    }
    if (rawType.includes("伏吟")) signals.add("伏吟");
    if (rawType.includes("反吟")) signals.add("反吟");
    if (rawType.includes("自合")) signals.add("自合");
    if (relation?.affects?.spousePalace || relation?.affects?.dayBranch) {
      signals.add("夫妻宫被引动");
      signals.add("引动夫妻宫");
      const relationLabel = RELATION_TYPE_SIGNALS[type]?.[0];
      if (relationLabel) signals.add(`日支被${relationLabel}`);
    }
  }

  const professionalPatterns = array(natalImageReport?.professionalPatterns?.images);
  let supportedWorkPatternCount = 0;
  for (const pattern of professionalPatterns) {
    const patternId = String(pattern?.ruleId ?? pattern?.id ?? "");
    const workStatus = String(pattern?.workStatus ?? "");
    if (!SUPPORTED_WORK_STATUSES.has(workStatus)) continue;
    const mapped = PROFESSIONAL_PATTERN_SIGNALS[patternId] ?? [];
    if (mapped.length) supportedWorkPatternCount += 1;
    for (const signal of mapped) signals.add(signal);
  }
  if (supportedWorkPatternCount >= 2) {
    signals.add("复合结构");
    signals.add("多层做功");
  }
  if (supportedWorkPatternCount > 0) signals.add("做功");

  const workNodes = array(featureVector?.workChains?.nodes);
  if (workNodes.some((node) => ["self", "body"].includes(node?.resolvedRole ?? node?.role))) signals.add("体");
  if (workNodes.some((node) => node?.resolvedRole === "use" || node?.role === "use")) signals.add("用");
  if (signals.has("体") && signals.has("用")) signals.add("体用");

  for (const chain of array(featureVector?.workChains?.chains)) {
    if (chain?.chainType !== "control_path") continue;
    const chainStatus = String(chain?.activationLevel ?? chain?.status ?? "");
    if (!SUPPORTED_WORK_STATUSES.has(chainStatus)) continue;
    signals.add("做功");
    signals.add(Number(chain?.hiddenNodeCount ?? 0) > 0 ? "间接" : "直接");
    if (chain?.roleFlow === "body_to_use") {
      signals.add("制用");
      signals.add("正制");
    }
    if (chain?.roleFlow === "use_to_body") {
      signals.add("反制");
      signals.add("被制");
    }
  }

  const dayPillar = `${pillars?.day?.stem ?? ""}${pillars?.day?.branch ?? ""}`;
  if (DAY_PILLAR_CONNECTED_BODY.has(dayPillar)) {
    signals.add("通根连体");
    signals.add("连体");
  }
  if (pillarLabels.some((label) => STEM_CONTROLS_BRANCH_PILLARS.has(label))) signals.add("干克支");
  if (pillarLabels.some((label) => HEAVEN_EARTH_COMBINE_PILLARS.has(label))) signals.add("天地合");
  if (pillarLabels.some((label) => HAT_IMAGERY_PILLARS.has(label))) signals.add("带帽");

  const dayStem = String(pillars?.day?.stem ?? featureVector?.dayMaster?.stem ?? "");
  const blade = YANG_BLADE_SIGNAL[dayStem];
  if (blade && pillarRows.some((pillar) => pillar.stem === blade.stem || pillar.branch === blade.branch)) {
    signals.add("羊刃");
  }

  const interflowPairs = pillarRows.filter((pillar) =>
    STEM_INTERFLOW_BRANCH[pillar.stem] &&
    pillarRows.some((candidate) =>
      candidate.key !== pillar.key &&
      candidate.branch === STEM_INTERFLOW_BRANCH[pillar.stem],
    ),
  );
  if (interflowPairs.length) signals.add("干支互通");
  const dayInterflowBranch = STEM_INTERFLOW_BRANCH[dayStem];
  if (
    dayInterflowBranch &&
    pillarRows.some((pillar) => pillar.key !== "day" && pillar.branch === dayInterflowBranch)
  ) {
    signals.add("分禄");
  }

  const growth = featureVector?.growthStageFeatures ?? {};
  for (const stage of Object.keys(growth.byStage ?? {})) signals.add(stage);
  if (array(growth?.byStage?.临官).length) addSignals(["禄", "禄神"]);

  const climate = featureVector?.climateProfile ?? {};
  const temperature = String(climate?.tendencies?.temperature ?? "");
  const moisture = String(climate?.tendencies?.moisture ?? "");
  if (temperature === "cold") signals.add("寒");
  if (temperature === "warm" || temperature === "hot") signals.add("热");
  if (moisture === "dry") signals.add("燥");
  if (moisture === "wet") signals.add("湿");

  const spouseStar = featureVector?.kinshipFeatures?.spouse?.starProfile ?? {};
  if (Number(spouseStar.weightedCount ?? 0) > 0) {
    signals.add("配偶星");
    const spousePositions = [
      ...array(spouseStar.visiblePositions),
      ...array(spouseStar.mainQiPositions),
      ...array(spouseStar.hiddenPositions),
    ];
    if (spousePositions.some((position) => /^(year|month)\./.test(position))) {
      signals.add("配偶星在宾位");
    }
    if (spousePositions.some((position) => /^(day|hour)\./.test(position))) {
      signals.add("配偶星在主位");
    }
  }

  return [...signals];
}

function hiddenStemsForPillar(pillar) {
  return array(pillar?.hiddenStems).map((item) => item?.tenGod).filter(Boolean);
}

function compactProfessionalPatternsForMatching(patterns) {
  return array(patterns).map((pattern) => ({
    ruleId: pattern?.ruleId,
    title: pattern?.title,
    status: pattern?.status,
    workStatus: pattern?.workStatus,
    supportingEvidence: array(pattern?.supportingEvidence).slice(0, 6),
    weakeningEvidence: array(pattern?.weakeningEvidence).slice(0, 4),
  }));
}

function compactContextStageItem(item) {
  if (!item || typeof item !== "object") return undefined;
  return {
    ganZhi: item.ganZhi,
    stem: item.stem,
    branch: item.branch,
    year: item.year,
    month: item.month,
    stemTenGod: item.stemTenGod ?? item.tenGod,
    branchTenGod: item.branchTenGod,
    relationToNatal: item.relationToNatal,
    relationToLuck: item.relationToLuck,
    transitStructure: item.transitStructure,
    shortImage: item.shortImage,
    triggerImages: item.triggerImages,
  };
}

function methodologyApplies(rule, context) {
  const scopes = Array.isArray(rule?.appliesTo) ? rule.appliesTo : ["all"];
  if (scopes.includes("all")) return true;
  if (scopes.includes(context.timeScope)) return true;
  return scopes.some((item) => context.domains.has(item));
}

function scoreRule(rule, context) {
  if (!genderMatches(rule.gender, context.gender)) return null;

  const matchedBy = [];
  let score = Number(rule.priority || 0) / 12;

  const domains = array(rule.domains);
  const domainHits = domains.filter((item) => context.domains.has(item));
  if (domainHits.length) {
    score += 7 + Math.min(4, domainHits.length * 2);
    matchedBy.push(`领域：${domainHits.join("、")}`);
  } else if (domains.includes("general")) {
    score += 2;
    matchedBy.push("通用规则");
  }

  const scopes = array(rule.scopes);
  if (scopes.includes(context.timeScope) || (context.timeScope === "multiYear" && scopes.includes("year"))) {
    score += 4;
    matchedBy.push(`时间层：${context.timeScope}`);
  }

  const keywordHits = array(rule.queryKeywords)
    .filter((item) => context.question.includes(item));
  if (keywordHits.length) {
    score += Math.min(8, keywordHits.length * 3);
    matchedBy.push(`问题词：${keywordHits.slice(0, 3).join("、")}`);
  }

  const trigger = rule.trigger ?? {};
  const tenGodAny = expandAlternatives(trigger.tenGodsAny);
  const tenGodAll = array(trigger.tenGodsAll);
  const relationAny = expandAlternatives(trigger.relationsAny);
  const stemAny = expandAlternatives(trigger.stemsAny);
  const branchAny = expandAlternatives(trigger.branchesAny);
  const featureAny = expandAlternatives(trigger.featuresAny);
  const featureAll = array(trigger.featuresAll);

  const tenGodAnyHits = tenGodAny.filter((item) => context.tenGods.has(item));
  let allTenGodGroupsHit =
    tenGodAll.length ===
      0;

  if (tenGodAnyHits.length) {
    score += 5;
    matchedBy.push(`十神：${tenGodAnyHits.slice(0, 4).join("、")}`);
  }

  if (tenGodAll.length) {
    allTenGodGroupsHit =
      tenGodAll.every((group) =>
        String(group)
          .split("|")
          .some((item) =>
            context.tenGods.has(item),
          ),
      );

    if (!allTenGodGroupsHit) {
      return null;
    }

    score += 8;
    matchedBy.push(
      `组合十神：${tenGodAll.join("＋")}`,
    );
  }

  const relationHits = relationAny.filter((item) => context.relations.has(item));
  if (relationHits.length) {
    score += 6;
    matchedBy.push(`关系：${relationHits.slice(0, 3).join("、")}`);
  }

  const stemHits = stemAny.filter((item) => context.stems.has(item));
  const branchHits = branchAny.filter((item) => context.branches.has(item));
  if (stemHits.length || branchHits.length) {
    score += 3;
    matchedBy.push(`干支：${[...stemHits, ...branchHits].slice(0, 5).join("、")}`);
  }

  const featureHits = featureAny.filter((item) => context.features.has(item));
  const featureAllHits = featureAll.filter((item) => context.features.has(item));
  if (featureAll.length && featureAllHits.length !== featureAll.length) return null;
  if (featureHits.length) {
    score += 5;
    matchedBy.push(`结构：${featureHits.slice(0, 3).join("、")}`);
  }
  if (featureAllHits.length) {
    score += 8;
    matchedBy.push(`组合结构：${featureAllHits.join("＋")}`);
  }

  const triggerEvidence = [
    ...tenGodAnyHits.map(
      (item) =>
        `十神:${item}`,
    ),
    ...(
      tenGodAll.length &&
      allTenGodGroupsHit
        ? tenGodAll.map(
            (item) =>
              `组合十神:${item}`,
          )
        : []
    ),
    ...relationHits.map(
      (item) =>
        `关系:${item}`,
    ),
    ...stemHits.map(
      (item) =>
        `天干:${item}`,
    ),
    ...branchHits.map(
      (item) =>
        `地支:${item}`,
    ),
    ...featureHits.map(
      (item) =>
        `结构:${item}`,
    ),
    ...featureAllHits.map((item) => `组合结构:${item}`),
  ];

  /*
   * 领域、时间层和问题关键词可以召回“检查框架”类规则，
   * 但没有命中命盘或岁运触发条件时，该规则不能支撑具体结论。
   */
  const claimSupportAllowed =
    triggerEvidence.length >
      0;

  // “某十神在某柱”必须核对真实落点，不能因为盘里另处见该十神、同时又有该柱就命中。
  const positionMatch = String(rule.title ?? "").match(
    /(比肩|劫财|正印|偏印|食神|伤官|正财|偏财|正官|七杀)在(年|月|日|时)柱/,
  );
  if (positionMatch && !context.features.has(`${positionMatch[1]}在${positionMatch[2]}柱`)) return null;

  const spousePositionMatch = String(rule.title ?? "").match(/配偶星在(宾位|主位)/);
  if (spousePositionMatch && !context.features.has(`配偶星在${spousePositionMatch[1]}`)) return null;

  // 点名具体地支组合的规则必须两支同时在盘，并且存在相应关系；branchesAny 只用于普通类象。
  const branchPair = String(rule.title ?? "").match(
    /([子丑寅卯辰巳午未申酉戌亥])([子丑寅卯辰巳午未申酉戌亥])(合|冲|穿|害|刑|破)/,
  );
  if (branchPair) {
    const directSignal = `${branchPair[1]}${branchPair[2]}${branchPair[3]}`;
    const reverseSignal = `${branchPair[2]}${branchPair[1]}${branchPair[3]}`;
    if (!context.features.has(directSignal) && !context.features.has(reverseSignal)) return null;
  }

  // Relation rules should not be injected when the relation is absent.
  if (rule.category === "relation" && relationAny.length && relationHits.length === 0) return null;

  // Element and stem/branch rules require corresponding chart material.
  if (["element", "stem_branch"].includes(rule.category) &&
      stemHits.length + branchHits.length + featureHits.length + featureAllHits.length === 0) return null;

  // Storage rules require a storage branch or a direct storage feature hit.
  if (rule.category === "storage" &&
      branchHits.length + featureHits.length === 0) return null;

  // Boundary rules need a direct question/feature hit, except deterministic foundation rules.
  if (rule.category === "boundary" &&
      featureHits.length === 0 &&
      keywordHits.length === 0 &&
      Number(rule.priority || 0) < 99) return null;

  // Specific pattern/work-method rules need at least one structural or ten-god hit.
  if (["pattern", "work_method"].includes(rule.category) &&
      featureHits.length + featureAllHits.length + relationHits.length + tenGodAnyHits.length === 0 &&
      !matchedBy.some((x) => x.startsWith("组合十神"))) {
    return null;
  }

  if (score < 8) return null;

  return {
    rule,
    score:
      Number(
        score.toFixed(2),
      ),
    matchedBy,
    triggerEvidence:
      [...new Set(triggerEvidence)],
    domainHits,
    claimSupportAllowed,
  };
}

function selectWithCategoryDiversity(scored, limit) {
  const selected = [];
  const counts = new Map();

  for (const item of scored) {
    if (!PINNED_RULE_IDS.has(item.rule.id)) continue;
    if (!array(item.domainHits).length) continue;
    selected.push(item);
    const category = item.rule.category || "other";
    counts.set(category, (counts.get(category) ?? 0) + 1);
    if (selected.length >= limit) return selected;
  }

  for (const item of scored) {
    if (selected.includes(item)) continue;
    if (PINNED_RULE_IDS.has(item.rule.id) && !array(item.domainHits).length) continue;
    const category = item.rule.category || "other";
    const quota = CATEGORY_QUOTA[category] ?? 4;
    if ((counts.get(category) ?? 0) >= quota) continue;
    selected.push(item);
    counts.set(category, (counts.get(category) ?? 0) + 1);
    if (selected.length >= limit) return selected;
  }

  if (selected.length < limit) {
    for (const item of scored) {
      if (selected.includes(item)) continue;
      if (PINNED_RULE_IDS.has(item.rule.id) && !array(item.domainHits).length) continue;
      selected.push(item);
      if (selected.length >= limit) break;
    }
  }

  return selected;
}

function compareScoredRules(a, b) {
  if (b.score !== a.score) return b.score - a.score;
  if (Number(b.rule.priority || 0) !== Number(a.rule.priority || 0)) {
    return Number(b.rule.priority || 0) - Number(a.rule.priority || 0);
  }
  return String(a.rule.id).localeCompare(String(b.rule.id));
}

function compactMethodologyRule(item) {
  return {
    id: item.id,
    title: item.title,
    priority: item.priority,
    instruction: item.instruction,
    sources: compactSources(item.sourceRefs),
  };
}

function compactMatchedRule(item) {
  const rule = item.rule;
  return {
    id: rule.id,
    module: rule.module,
    title: rule.title,
    category: rule.category,
    ruleLevel: rule.ruleLevel,
    certainty: rule.certainty,
    riskTier: rule.riskTier ?? "safe",
    priority: rule.priority,
    domains: array(rule.domains),
    scopes: array(rule.scopes),
    matchedBy: item.matchedBy,
    triggerEvidence:
      array(
        item.triggerEvidence,
      ).slice(0, 8),
    claimSupportAllowed:
      Boolean(
        item.claimSupportAllowed,
      ),
    conditionStatus:
      !item.claimSupportAllowed
        ? "context_only"
        : array(rule.requires).length
          ? "requires_review"
          : "trigger_verified",
    requires: array(rule.requires).slice(0, 4),
    weakeningConditions: array(rule.weakeningConditions).slice(0, 4),
    imagery: {
      core: array(rule.imagery?.core).slice(0, 3),
      positive: array(rule.imagery?.positive).slice(0, 3),
      negative: array(rule.imagery?.negative).slice(0, 3),
      realityChecks: array(rule.imagery?.realityChecks).slice(0, 3),
    },
    advice: array(rule.advice).slice(0, 3),
    prohibitions: array(rule.prohibitions).slice(0, 3),
    sources: compactSources(rule.sourceRefs),
    matchScore: item.score,
  };
}


function buildRuleConstraint(
  selected,
) {
  const rules =
    array(selected)
      .filter(
        (item) =>
          item
            ?.claimSupportAllowed !==
          false,
      );

  const allowedRuleIds =
    rules
      .map(
        (item) =>
          item.id,
      )
      .filter(Boolean);

  const conditionalRuleIds =
    rules
      .filter(
        (item) =>
          item
            ?.conditionStatus ===
          "requires_review",
      )
      .map(
        (item) =>
          item.id,
      );

  return {
    mode:
      "rule_guided",
    allowExternalImageryRules:
      false,
    methodologyCanSupportClaims:
      true,
    claimBindingRequired:
      false,
    auditRequired:
      false,
    allowedRuleIds,
    conditionalRuleIds,
    allowedFactLayers: [
      "natal",
      "luck",
      "year",
      "month",
    ],
    minimumRulesPerMajorClaim:
      0,
    minimumFactAnchorsPerMajorClaim:
      1,
    eventMinimumIndependentBases:
      2,
    fallbackWhenNoRuleMatches:
      "可以依据硬事实和取象总纲做保守补充推断，但不得创造具名关系、正式格局、特殊口诀或确定事件。",
    auditSchema: {
      claims: [
        {
          claim:
            "正文中的主象或重要判断",
          ruleIds: [
            "必须来自allowedRuleIds",
          ],
          factAnchors: [
            "必须来自本次原局或岁运硬事实",
          ],
          basisLayers: [
            "natal|luck|year|month",
          ],
          conditionsChecked: [
            "使用条件规则时必须填写",
          ],
          counterEvidence: [],
          confidence:
            "high|medium|low",
        },
      ],
    },
  };
}

function compactSources(refs) {
  return array(refs).map((ref) => ({
    sourceId: ref.sourceId,
    pdfPage: ref.pdfPage,
    section: ref.section,
  }));
}

function summarizeSources(selected) {
  const counts = new Map();
  for (const item of selected) {
    for (const ref of array(item.sources)) {
      counts.set(ref.sourceId, (counts.get(ref.sourceId) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([sourceId, ruleCount]) => ({ sourceId, ruleCount }))
    .sort((a, b) => b.ruleCount - a.ruleCount);
}

function buildCoverage() {
  return {
    registeredSourceCount: IMAGERY_SOURCE_REGISTRY.length,
    activeRuleCount: IMAGERY_RULES.filter((item) => !item.researchOnly && item.allowInUserAnswer !== false).length,
    methodologyRuleCount: IMAGERY_METHODOLOGY_RULES.length,
    moduleCount: IMAGERY_RULE_MODULES.length,
    modules: IMAGERY_RULE_MODULES.map((item) => ({
      id: item.id,
      ruleCount: item.ruleCount,
    })),
    sources: IMAGERY_SOURCE_REGISTRY.map((item) => ({
      id: item.id,
      title: item.title,
      ingestionStatus: item.ingestionStatus,
    })),
    notice: "v8.4已形成全模块规则库；未逐页核读的扫描正文仅登记为研究待办，不进入正式用户侧规则。",
  };
}

function genderMatches(ruleGender, actualGender) {
  if (!ruleGender || ruleGender === "all") return true;
  const expected = Array.isArray(ruleGender) ? ruleGender : [ruleGender];
  const normalized = normalizeGender(actualGender);
  return expected.includes(normalized) || expected.includes("all") || normalized === "unknown";
}

function normalizeGender(value) {
  const normalized = String(value ?? "").trim().toLowerCase();
  if (["male", "m", "man", "男", "男命"].includes(normalized)) return "male";
  if (["female", "f", "woman", "女", "女命"].includes(normalized)) return "female";
  return "unknown";
}

function expandAlternatives(items) {
  return [...new Set(array(items).flatMap((item) => String(item).split("|")).filter(Boolean))];
}

function array(value) {
  return Array.isArray(value) ? value : value == null ? [] : [value];
}

function clamp(value, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return min;
  return Math.max(min, Math.min(max, Math.round(number)));
}

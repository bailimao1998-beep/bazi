export const NATAL_STRUCTURE_SYNOPSIS_VERSION =
  "natal-structure-synopsis-v3";


const branchElementKeys = {
  寅: "wood",
  卯: "wood",
  辰: "earth",
  巳: "fire",
  午: "fire",
  未: "earth",
  申: "metal",
  酉: "metal",
  戌: "earth",
  亥: "water",
  子: "water",
  丑: "earth",
};

const pillarKeys = [
  "year",
  "month",
  "day",
  "hour",
];

const pillarLabels = {
  year: "年柱",
  month: "月柱",
  day: "日柱",
  hour: "时柱",
};

const elementLabels = {
  wood: "木",
  fire: "火",
  earth: "土",
  metal: "金",
  water: "水",
};

const elementKeysByLabel = {
  木: "wood",
  火: "fire",
  土: "earth",
  金: "metal",
  水: "water",
};

const generates = {
  wood: "fire",
  fire: "earth",
  earth: "metal",
  metal: "water",
  water: "wood",
};

const controls = {
  wood: "earth",
  earth: "water",
  water: "fire",
  fire: "metal",
  metal: "wood",
};

const generatedBy =
  invertMap(generates);

const controlledBy =
  invertMap(controls);

const tenGodGroupLabels = {
  peer: "比劫",
  resource: "印星",
  output: "食伤",
  wealth: "财星",
  officer: "官杀",
};

const tenGodGroupMembers = {
  peer: [
    "比肩",
    "劫财",
    "日主",
  ],

  resource: [
    "正印",
    "偏印",
  ],

  output: [
    "食神",
    "伤官",
  ],

  wealth: [
    "正财",
    "偏财",
  ],

  officer: [
    "正官",
    "七杀",
  ],
};

export function buildNatalStructureSynopsis(
  featureVector = {},
) {
  const dayMaster =
    featureVector.dayMaster ?? {};

  const pillars =
    featureVector.pillars ?? {};

  const elements =
    featureVector.elements ?? {};

  const tenGods =
    featureVector.tenGods ?? {};

  const climateProfile =
    featureVector
      .climateProfile ?? {};

  const gender =
    normalizeText(
      featureVector.meta?.gender,
    ) || "unknown";

  const dayElementKey =
    resolveElementKey(
      dayMaster.element,
    );

  const strengthState =
    resolveStrengthState({
        label:
        dayMaster.strengthLevel,

        score:
        dayMaster.strengthScore,

        inSeason:
        dayMaster.inSeason,

        rootLevel:
        dayMaster.rootLevel,
    });

  const elementCounts =
    normalizeElementCounts(
      elements.counts,
    );

  const elementOrder =
    Object.entries(
      elementCounts,
    )
      .sort(
        (left, right) =>
          right[1] -
          left[1],
      );

  const groupProfiles =
    Object.fromEntries(
      Object.keys(
        tenGodGroupMembers,
      ).map(
        (groupKey) => [
          groupKey,
          buildGroupProfile(
            groupKey,
            tenGods,
          ),
        ],
      ),
    );

  const dominantGroups =
    Object.values(
      groupProfiles,
    )
      .filter(
        (profile) =>
          profile.totalCount >=
            1.5 ||
          profile.status ===
            "strong",
      )
      .sort(compareGroupProfiles)
      .map(
        (profile) =>
          profile.key,
      );

  const weakGroups =
    Object.values(
      groupProfiles,
    )
      .filter(
        (profile) =>
          profile.totalCount <=
          0.6,
      )
      .sort(compareGroupProfiles)
      .map(
        (profile) =>
          profile.key,
      );

  const repeatedPillars =
    findRepeatedPillars(
      pillars,
    );

  const repeatedBranches =
    findRepeatedBranches(
      pillars,
    );

  const relativeElements =
    buildRelativeElementMap(
      dayElementKey,
    );

  const balance =
    buildBalanceProfile({
      strengthState,
      relativeElements,
      climateProfile,
    });

  const dayMasterLine =
    buildDayMasterLine({
      dayMaster,
      pillars,
      strengthState,
    });

  const tenGodLine =
    buildTenGodLine({
      groupProfiles,
      dominantGroups,
      weakGroups,
    });

  const elementLine =
    buildElementLine({
      elementOrder,
      elements,

      monthBranch:
        pillars.month
          ?.branch,
    });

  const visibilityLine =
    buildVisibilityLine(
      groupProfiles,
    );

  const repetitionLine =
    buildRepetitionLine({
      repeatedPillars,
      repeatedBranches,
    });

  const climateLine =
    buildClimateLine(
      climateProfile,
    );

  const headline =
    buildHeadline({
      dayMaster,
      pillars,
      strengthState,
      dominantGroups,
    });

  const gongfang =
    buildGongfangProfile({
      pillars,
      groupProfiles,
      strengthState,
    });

  const keyPoints =
    uniqueText([
        dayMasterLine,
        tenGodLine,
        elementLine,
        visibilityLine,
        repetitionLine,
        climateLine,
        gongfang.workLine,
        gongfang.ownershipLine,
    ]).filter(Boolean);

  const summary =
    joinSentences(
      keyPoints.slice(0, 5),
    );

  const domainBaselines =
    buildDomainBaselines({
      dayMaster,
      strengthState,
      groupProfiles,
      elementLine,
      climateLine,
      balance,
      gender,
      elementCounts,
      repetitionLine,
    });

  const domainBaselineDetails =
    buildDomainBaselineDetails({
      strengthState,
      gender,
    });

  const warnings = [];

  if (!dayMaster.stem) {
    warnings.push(
      "day_master_stem_missing",
    );
  }

  if (!pillars.month?.branch) {
    warnings.push(
      "month_branch_missing",
    );
  }

  if (
    strengthState ===
    "unknown"
  ) {
    warnings.push(
      "strength_state_unknown",
    );
  }

  if (
    !Object.values(
      elementCounts,
    ).some(
      (count) =>
        count > 0,
    )
  ) {
    warnings.push(
      "element_counts_missing",
    );
  }

  return {
    version:
      NATAL_STRUCTURE_SYNOPSIS_VERSION,

    title:
      "原局基础总纲",

    headline,

    summary,

    keyPoints,

    dayMaster: {
      stem:
        normalizeText(
          dayMaster.stem,
        ),

      element:
        normalizeText(
          dayMaster.element,
        ),

      elementKey:
        dayElementKey,

      strengthLevel:
        normalizeText(
          dayMaster
            .strengthLevel,
        ),

      strengthState,

      strengthScore:
        finiteOrNull(
          dayMaster
            .strengthScore,
        ),

      inSeason:
        Boolean(
          dayMaster.inSeason,
        ),

      rootLevel:
        normalizeText(
          dayMaster.rootLevel,
        ),
    },

    monthCommand: {
      branch:
        normalizeText(
          pillars.month
            ?.branch,
        ),

      label:
        normalizeText(
          pillars.month
            ?.label,
        ),
    },

    elements: {
      counts:
        elementCounts,

      dominant:
        elementOrder
          .filter(
            ([, count]) =>
              count > 0,
          )
          .slice(0, 2)
          .map(
            ([key]) =>
              key,
          ),

      weakest:
        resolveWeakestElements(
          elementOrder,
        ),

      line:
        elementLine,
    },

    tenGods: {
      groups:
        groupProfiles,

      dominantGroups,

      weakGroups,

      line:
        tenGodLine,

      visibilityLine,
    },

    repetition: {
      repeatedPillars,

      repeatedBranches,

      line:
        repetitionLine,
    },

    climate: {
      line:
        climateLine,

      tendencies:
        climateProfile
          .tendencies ?? {},

      priorityNeeds:
        Array.isArray(
          climateProfile
            .priorityNeeds,
        )
          ? climateProfile
              .priorityNeeds
          : [],
    },

    relativeElements,

    balance,

    gongfang,

    domainBaselines,

    domainBaselineDetails,

    confidence:
      calculateConfidence({
        dayMaster,
        pillars,
        strengthState,
        elementCounts,
      }),

    boundary:
      "本总纲只根据出生原局的月令、根气、强弱、五行和十神分布建立全局基准；平衡方向、做工方式与财官归属均属初判候选，须结合岁运引动与实际经历核实，不等同于脱离全局直接确定最终用神。",

    warnings,
  };
}

function buildGroupProfile(
  groupKey,
  tenGods,
) {
  const names =
    tenGodGroupMembers[
      groupKey
    ] ?? [];

  const visibleCount =
    sumNamedCounts(
      tenGods
        .stemVisibleCounts,
      names,
    );

  const mainQiCount =
    sumNamedCounts(
      tenGods
        .branchMainQiCounts,
      names,
    );

  const totalCount =
    sumNamedCounts(
      tenGods
        .weightedCounts,
      names,
    );

  let status =
    "weak";

  if (totalCount >= 3) {
    status =
      "strong";
  } else if (
    visibleCount > 0
  ) {
    status =
      "visible";
  } else if (
    totalCount >= 0.5 ||
    mainQiCount > 0
  ) {
    status =
      "hidden";
  }

  return {
    key:
      groupKey,

    label:
      tenGodGroupLabels[
        groupKey
      ] || groupKey,

    visibleCount:
      round(
        visibleCount,
      ),

    mainQiCount:
      round(
        mainQiCount,
      ),

    totalCount:
      round(
        totalCount,
      ),

    status,
  };
}

function buildDayMasterLine({
  dayMaster,
  pillars,
  strengthState,
}) {
  const parts = [];

  const stem =
    normalizeText(
      dayMaster.stem,
    );

  const element =
    normalizeText(
      dayMaster.element,
    );

  const monthBranch =
    normalizeText(
      pillars.month?.branch,
    );

  if (stem || element) {
    parts.push(
      `${stem}${element}日主`,
    );
  }

  if (monthBranch) {
    parts.push(
      `生于${monthBranch}月`,
    );
  }

  if (monthBranch) {
    parts.push(
      dayMaster.inSeason
        ? "月令得令"
        : "月令未直接得令",
    );
  }

  const rootLevel =
    normalizeText(
      dayMaster.rootLevel,
    );

  if (
    rootLevel &&
    rootLevel !== "unknown"
  ) {
    parts.push(
      `根气${rootLevel}`,
    );
  }

  const strengthLabel =
    normalizeText(
      dayMaster.strengthLevel,
    );

  if (
    strengthLabel &&
    strengthLabel !== "unknown"
  ) {
    parts.push(
      `日主强弱初判为${strengthLabel}`,
    );
  } else if (
    strengthState !==
    "unknown"
  ) {
    parts.push(
      `日主整体${strengthStateLabel(
        strengthState,
      )}`,
    );
  }

  return parts.length
    ? `${parts.join("，")}`
    : "";
}

function buildTenGodLine({
  groupProfiles,
  dominantGroups,
  weakGroups,
}) {
  const dominantText =
    dominantGroups
      .slice(0, 2)
      .map(
        (key) =>
          tenGodGroupLabels[
            key
          ] || key,
      )
      .join("、");

  const weakText =
    weakGroups
      .slice(0, 2)
      .map(
        (key) =>
          tenGodGroupLabels[
            key
          ] || key,
      )
      .join("、");

  if (
    dominantText &&
    weakText
  ) {
    return `十神力量以${dominantText}较集中，${weakText}相对偏弱`;
  }

  if (dominantText) {
    return `十神力量以${dominantText}较集中`;
  }

  const strongest =
    Object.values(
      groupProfiles,
    )
      .sort(
        compareGroupProfiles,
      )[0];

  return strongest
    ? `十神力量目前以${strongest.label}较为明显`
    : "";
}

function buildElementLine({
  elementOrder,
  elements,
  monthBranch,
}) {
  const present =
    elementOrder.filter(
      ([, count]) =>
        count > 0,
    );

  if (!present.length) {
    return "";
  }

  const dominantText =
    present
      .slice(0, 2)
      .map(
        ([key]) =>
          elementLabels[key],
      )
      .join("、");

  const weakest =
    resolveWeakestElements(
      elementOrder,
    );

  const weakestText =
    weakest
      .map(
        (key) =>
          elementLabels[key],
      )
      .join("、");

  const biasLevel =
    normalizeText(
      elements.biasLevel,
    );
  const normalizedMonthBranch =
    normalizeText(
      monthBranch,
    );

  const monthElementKey =
    branchElementKeys[
      normalizedMonthBranch
    ];

  const monthElementLabel =
    elementLabels[
      monthElementKey
    ] || "";

  const quantityLine =
    weakestText &&
    dominantText
      ? `按原局明暗数量，五行以${dominantText}较集中，${weakestText}相对不足${
          biasLevel &&
          biasLevel !== "unknown"
            ? `，整体呈${biasLevel}`
            : ""
        }`
      : `按原局明暗数量，五行以${dominantText}较集中`;

  const seasonLine =
    normalizedMonthBranch &&
    monthElementLabel
      ? `月令${normalizedMonthBranch}使${monthElementLabel}的季节力量更突出，不能只按数量判断旺衰`
      : "";

  return [
    quantityLine,
    seasonLine,
  ]
    .filter(Boolean)
    .join("；");
}

function buildVisibilityLine(
  groupProfiles,
) {
  const visible =
    Object.values(
      groupProfiles,
    )
      .filter(
        (profile) =>
          profile.visibleCount >
          0,
      )
      .sort(
        (left, right) =>
          right.visibleCount -
          left.visibleCount,
      )
      .slice(0, 3)
      .map((profile) => {
        if (
          profile.visibleCount >=
          2
        ) {
          return `${profile.label}透干较明显`;
        }

        return `${profile.label}有透出`;
      });

  return visible.length
    ? visible.join("，")
    : "";
}

function buildRepetitionLine({
  repeatedPillars,
  repeatedBranches,
}) {
  if (
    repeatedPillars.length
  ) {
    return repeatedPillars
      .map(
        (item) =>
          `${item.pillarLabels.join(
            "与",
          )}同为${item.label}，柱位重复明显`,
      )
      .join("；");
  }

  if (
    repeatedBranches.length
  ) {
    return repeatedBranches
      .map(
        (item) =>
          `${item.pillarLabels.join(
            "、",
          )}同见${item.branch}`,
      )
      .join("；");
  }

  return "";
}

function buildClimateLine(
  climateProfile,
) {
  const temperature =
    normalizeText(
      climateProfile
        .tendencies
        ?.temperature,
    );

  const moisture =
    normalizeText(
      climateProfile
        .tendencies
        ?.moisture,
    );

  const parts = [];

  const temperatureLabel = {
    cold: "寒",
    warm: "暖",
    balanced: "寒暖较平",
    mixed: "寒暖并见",
  }[temperature];

  const moistureLabel = {
    dry: "偏燥",
    wet: "偏湿",
    balanced: "燥湿较平",
    mixed: "燥湿并见",
  }[moisture];

  if (temperatureLabel) {
    parts.push(
      temperatureLabel,
    );
  }

  if (moistureLabel) {
    parts.push(
      moistureLabel,
    );
  }

  return parts.length
    ? `调候方面${parts.join("、")}`
    : "";
}

function buildHeadline({
  dayMaster,
  pillars,
  strengthState,
  dominantGroups,
}) {
  const stem =
    normalizeText(
      dayMaster.stem,
    );

  const element =
    normalizeText(
      dayMaster.element,
    );

  const monthBranch =
    normalizeText(
      pillars.month?.branch,
    );

  const dominant =
    dominantGroups
      .slice(0, 2)
      .map(
        (key) =>
          tenGodGroupLabels[
            key
          ],
      )
      .filter(Boolean)
      .join("、");

  const parts = [
    stem || element
      ? `${stem}${element}日主`
      : "",

    monthBranch
      ? `${monthBranch}月`
      : "",

    dominant
      ? `${dominant}较重`
      : "",

    strengthState !==
      "unknown"
      ? `日主${strengthStateLabel(
          strengthState,
        )}`
      : "",
  ].filter(Boolean);

  return parts.join("，");
}

function buildBalanceProfile({
  strengthState,
  relativeElements,
  climateProfile,
}) {
  let favorableGroups = [];
  let cautionGroups = [];

  if (
    strengthState ===
    "strong"
  ) {
    favorableGroups = [
      "output",
      "wealth",
      "officer",
    ];

    cautionGroups = [
      "peer",
      "resource",
    ];
  } else if (
    strengthState ===
    "weak"
  ) {
    favorableGroups = [
      "peer",
      "resource",
    ];

    cautionGroups = [
      "output",
      "wealth",
      "officer",
    ];
  }

  const groupElements =
    favorableGroups
      .map(
        (groupKey) =>
          relativeElements[
            groupKey
          ],
      )
      .filter(Boolean);

  const climateCandidates =
    normalizeElementKeyArray(
      climateProfile
        .candidateElements,
    );

  const climatePriority =
    climateCandidates.filter(
      (element) =>
        groupElements.includes(
          element,
        ),
    );

  const favorableElements =
    uniqueText([
      ...climatePriority,
      ...groupElements,
      ...(
        strengthState ===
        "unknown"
          ? climateCandidates
          : []
      ),
    ]);

  const rawCautionElements =
    uniqueText(
      cautionGroups
        .map(
          (groupKey) =>
            relativeElements[
              groupKey
            ],
        )
        .filter(Boolean),
    );
  const conditionalElements =
    climateCandidates.filter(
      (element) =>
        rawCautionElements.includes(
          element,
        ) &&
        !favorableElements.includes(
          element,
        ),
    );

  const cautionElements =
    rawCautionElements.filter(
      (element) =>
        !conditionalElements.includes(
          element,
        ),
    );

  const textParts = [];

  if (
    favorableElements.length
  ) {
    textParts.push(
      `从原局平衡角度，可先观察${formatElementKeys(
        favorableElements,
      )}的扶助与调节作用`,
    );
  }

  if (
    conditionalElements.length
  ) {
    textParts.push(
      `${formatElementKeys(
        conditionalElements,
      )}虽不宜脱离承载条件无节制增加，但可作为调候、疏通或现实输出的候选，需结合日主承载和完整结构使用`,
    );
  }

  if (
    cautionElements.length
  ) {
    textParts.push(
      `${formatElementKeys(
        cautionElements,
      )}不宜继续无条件堆叠`,
    );
  }

  const text =
    textParts.join("；");

  return {
    favorableGroups,

    favorableElements,

    cautionGroups,

    cautionElements,

    text,
    conditionalElements,
    boundary:
      "平衡方向只作候选提示：扶助元素、条件调候元素和不宜增重元素必须分层理解，最终仍需结合格局、做工及现实反馈复核。",
  };
}

// 领域"有利一面/需要留意"的身强/身弱兜底——补齐空档并纠正喜忌方向。
function buildDomainBaselineDetails({ strengthState, gender } = {}) {
  const strong = strengthState === "strong";
  const weak = strengthState === "weak";
  const by = (s, w, m) => (strong ? s : weak ? w : m);
  const male = gender === "male";
  return {
    self: {
      strength: by(
        "主见足、自主性强，认准方向能自己扛起来",
        "肯学、会借力，善于承接资源与贵人扶持",
        "刚柔有度，既有主见也肯纳言",
      ),
      caution: by(
        "太自我、太较劲时不易听劝，容易钻牛角尖",
        "底气不足时易犹豫、依赖，先把根基养住再谈冲",
        "状态起伏时，节奏和分寸要自己稳住",
      ),
    },
    parents: {
      strength: "早年根基扎实、学得进，家世与长辈人脉是一辈子的底本",
      caution: by(
        "印重则偏保守、恋旧，行动容易慢半拍",
        "凡事等长辈点头、照旧例走，自己反而迈不开步",
        "现实与长辈尺度有分歧时，别一味否定已有资源",
      ),
    },
    siblings: {
      strength: by(
        "牵头担事立得住，同辈里说话有分量",
        "遇事有人搭手、并肩能成事，团队里靠得住",
        "该合作能合作、该独立能独立",
      ),
      caution: "账目、责任与利益划不清时，最容易伤了和气",
    },
    spouse: {
      strength: "念旧、肯投入、重经营，感情走的是长线",
      caution: by(
        "太强势、什么都要拿主意时，给对方留点空间",
        "别在同一问题上反复拉扯、憋着冷战较劲",
        "同一件事翻来覆去磨，说透了才好翻篇",
      ),
    },
    children: {
      strength: male
        ? by(
            "子女缘分与教养都拿得住，责任担得起",
            "子女之事重在后天承接，肯为孩子铺路",
            "对子女有责任感，教养讲规矩",
          )
        : "食伤为子女与作品，肯投入、出品用心",
      caution: male
        ? "对子女要求高、管得严时，别把期待全压自己身上"
        : "样样求好时，先顾住自己的精力与出口",
    },
    wealth: {
      strength: by(
        "担得起财、掌控力强，敢拿也拿得稳",
        "求财靠专业与稳扎稳打，账算得清、守得住",
        "既能进取也懂守成，收支拎得清",
      ),
      caution: by(
        "贪多贪快时，也怕根气与精力跟不上",
        "财多身弱，摊子铺太大易担不起、耗身伤本",
        "该止盈止损时别恋战，长短线要分开",
      ),
    },
    health: {
      strength: "底子清楚、自我调节意识强，肯养生就恢复得住",
      caution: "偏性重、作息一乱，对应部位先有反应，别硬扛",
    },
    movement: {
      strength: "换环境、走异地反而能开局，适应力不算差",
      caution: "环境不稳、频繁挪动时，节奏与状态容易乱",
    },
    friends: {
      strength: by(
        "牵头组局立得住，圈子里有分量",
        "朋友、圈层多是助力，肯合作、聚得起人",
        "交友讲对等，圈子经营得稳",
      ),
      caution: by(
        "争强、分利时易生嫌隙，边界要守住",
        "利益边界不清时，易因合作伤了交情",
        "掺进利益时，账目和分寸要拎清",
      ),
    },
    career: {
      strength: by(
        "扛得起责任、镇得住场面，担纲有底气",
        "有印化则压力转承接，走专业、平台路更稳",
        "责任与能力平衡，位置靠积累立得住",
      ),
      caution: by(
        "规则约束多时易顶撞，锋芒收一收",
        "官杀克身，硬扛高压易透支，节奏要留余地",
        "岗位不清、方向反复时最耗劲",
      ),
    },
    property: {
      strength: "重稳定、在意居住与沉淀，资产偏长线承载",
      caution: "田宅高阶结构不足时，别据此硬断房产得失",
    },
    fortune: {
      strength: by(
        "心气足、拎得清，自我消化能力强",
        "肯学、会调节，靠方法与秩序把心稳住",
        "内在有秩序感，遇事能自我安顿",
      ),
      caution: by(
        "想太多、绷太紧时，先松一松",
        "环境不匹配、节奏乱时，偏性与内耗更明显",
        "长期紧绷时，情绪与精力要留出口",
      ),
    },
  };
}

function buildDomainBaselines({
  dayMaster,
  strengthState,
  groupProfiles,
  elementLine,
  climateLine,
  balance,
  gender,
  elementCounts,
  repetitionLine,
}) {
  const resource =
    groupProfiles.resource;

  const peer =
    groupProfiles.peer;

  const output =
    groupProfiles.output;

  const wealth =
    groupProfiles.wealth;

  const officer =
    groupProfiles.officer;

  const spouseGroup =
    gender === "male"
      ? wealth
      : gender === "female"
        ? officer
        : null;

  const bodyWeak = strengthState === "weak";
  const bodyStrong = strengthState === "strong";

  const dayMasterName =
    `${normalizeText(
      dayMaster.stem,
    )}${normalizeText(
      dayMaster.element,
    )}`;

  return {
    self:
      joinSentences([
        dayMasterName
          ? `${dayMasterName}日主整体${strengthStateLabel(
              strengthState,
            )}，性格里有主见、脾气也直，做事有自己的节奏、边界感分明，遇硬事扛得住，底气强弱得看印比托不托得住`
          : "",

        groupNarrative(
          resource,
          {
            strong:
              "印星力量集中，学得快、吃得透，判断方式先讲章法与出处，心里要有个准头才安稳，遇事宁可慢半拍也不凭一时冲动拍板",

            visible:
              "印星透干，重学习、讲依据，判断方式偏理性、讲章法，凡事要个准头，宁可想透了再落手，也不爱跟着感觉走",

            hidden:
              "印星藏支，面上不张扬，遇大事习惯先自己把道理吃透，做事节奏偏稳，不逼到跟前不轻易表态",

            weak:
              "印星不显，安全感多半得从阅历里挣，判断方式偏靠自己摸索，做事节奏容易跟着现实压力走",
          },
        ),

        groupNarrative(
          peer,
          {
            strong:
              "比劫成势，自我标准硬、边界感重，脾气里带股不服输的劲，同辈之间难免比较争胜，认准的事九头牛都拉不回",

            visible:
              "比劫透干，主见和边界感都摆在明处，做事讲对等、不爱受人拿捏，性子直、脾气也藏不住",

            hidden:
              "比劫藏支，面上随和好说话，心里自有一把尺，边界感不外露却守得牢，做事节奏张弛看人看事",

            weak:
              "比劫偏弱，争胜心和脾气都不外露，做事节奏偏稳、边界感也松，靠自己硬顶的少、借力承接的多",
          },
        ),

        repetitionLine,
      ]),

    parents:
      joinSentences([
        bodyWeak
          ? "身弱喜印，长辈、师门多为实打实的靠山，得荫护、有承接"
          : bodyStrong
            ? "身强不全靠印，长辈之荫是背景多过决定，路更多要自己走"
            : "",

        groupNarrative(
          resource,
          {
            strong:
              "印星力量集中，家教深、长辈恩重，得扶持也背期待",

            visible:
              "印星透干，家教和长辈的话在命主心里有分量",

            hidden:
              "印星藏支，长辈的影响藏在日常照拂和观念里",

            weak:
              "印星偏弱，父母家庭不宜只凭印星多断",
          },
        ),

        buildFamilyResourceWealthLine({
          resource,
          wealth,
        }),
      ]),

    siblings:
      joinSentences([
        bodyWeak
          ? "身弱之命，比劫帮身，兄弟同辈多是助力，扶持常多过争夺"
          : bodyStrong
            ? "身强之命，比劫易分夺，同辈之间扶持与争竞并存，边界是常年功课"
            : "",

        groupNarrative(
          peer,
          {
            strong:
              "比劫成势，同辈之间往来密、分量重",

            visible:
              "比劫透干，兄弟同辈之间立场直来直去",

            hidden:
              "比劫藏支，同辈面上平和，远近亲疏看责任和利益",

            weak:
              "比劫偏弱，兄弟同辈缺少集中的原局主象",
          }
        ),
      ]),

    spouse:
      spouseGroup
        ? joinSentences([
            bodyWeak
              ? gender === "male"
                ? "身弱而财为妻星，配偶星旺则易被牵动、担之吃力，感情里先稳住自己"
                : "身弱而官杀为夫星，夫星克身，感情里迁就与压力偏多，宜借印比自强"
              : bodyStrong
                ? gender === "male"
                  ? "身强能任财，配偶星得用，感情里较有主动与担当"
                  : "身强能任官，夫星得用，感情里能与对方并肩、担得起"
                : "",

            groupNarrative(
              spouseGroup,
              {
                strong:
                  "配偶星力量集中，感情和成家是人生的重头戏",

                visible:
                  "配偶星透干，感情态度和择偶的尺度摆在明处",

                hidden:
                  "配偶星藏支，感情上偏谨慎，看准了才肯投入",

                weak:
                  "配偶星弱而不显，感情急不得，还要合看夫妻宫和现实相处",
              },
            ),
          ])
        : "配偶星需要结合性别映射，目前主要观察夫妻宫、关系结构和现实互动。",

    children:
      gender === "male"
        ? joinSentences([
            // 男命子女星取官杀
            groupNarrative(
              officer,
              {
                strong:
                  "男命子女看官杀，官杀有力，子女缘分与现实责任偏重，教养上讲规矩、重承接",

                visible:
                  "男命子女看官杀，官杀透干，子女之事看得见，亲子间也带责任感与名分",

                hidden:
                  "男命子女看官杀，官杀藏支，子女缘分含蓄，多在责任照拂里体现",

                weak:
                  "男命子女看官杀，官杀不显，子女一项不宜只凭星多断，重在后续承接",
              },
            ),

            // 食伤另作作品、成果与表达出口看
            groupNarrative(
              output,
              {
                strong:
                  "食伤成势，作品、项目和表达成果是明摆着的出口",

                visible:
                  "食伤透干，表达输出和成果都亮得出来",

                hidden:
                  "食伤藏支，成果的出口要环境推、要自己练",

                weak:
                  "食伤偏弱，作品成果备得多、亮得慢，显化要下笨功夫",
              },
            ),
          ])
        : groupNarrative(
            output,
            {
              strong:
                "女命子女看食伤，食伤力量集中，子女、作品和项目成果都是明摆着的出口",

              visible:
                "女命子女看食伤，食伤透干，子女与表达输出都亮得出来",

              hidden:
                "女命子女看食伤，食伤藏支，出口是有的，要环境推、要自己练",

              weak:
                "女命子女看食伤，食伤偏弱，备得多、亮得慢，成果显化要下笨功夫",
            },
          ),

    wealth:
      joinSentences([
        bodyWeak
          ? "身弱之命，财旺则身难任，得财偏吃力、容易耗身，求财宜稳不宜贪"
          : bodyStrong
            ? "身强之命，任得起财，求财与掌财都较有底气"
            : "",

        groupNarrative(
          wealth,
          {
            strong:
              "财星力量集中，钱财和资源在这盘里分量很重，财务安排是正事",

            visible:
              "财星透干，对收益和现实结果的心思很直接，收入方式看得清",

            hidden:
              "财星藏支，财不是没有，要靠长年积累、稳稳承接，收入方式偏厚积薄发",

            weak:
              "财星弱而不显，求财靠专业本事，财务的账要算清",
          },
        ),
      ]),

    health:
      joinSentences([
        climateLine
          ? `${climateLine}，寒暖燥湿要当回事，恢复得给足时间`
          : "",

        "身子的状态跟着作息和压力走",
      ]),

    movement:
      "迁移看驿马、冲动与年时二柱：地支逢冲则环境易动、驿马引则出行远行有缘；居住、圈层与异地机会随生活节奏起落，不据宾位单断异地。",

    friends:
      joinSentences([
        bodyWeak
          ? "身弱得比劫帮身，朋友、圈层多是助力，肯合作、聚得起人"
          : bodyStrong
            ? "身强比劫易分利，圈子里争胜与合作并存，边界要守住"
            : "",

        groupNarrative(
          peer,
          {
            strong:
              "比劫成势，圈子、合伙和资源往来牵动现实成败",

            visible:
              "比劫透干，交朋友重对等，账目边界分得清",

            hidden:
              "比劫藏支，社交面上平和，利益仍定远近",

            weak:
              "比劫偏弱，交友人脉缺少集中的原局主象",
          },
        ),
      ]),

    career:
      joinSentences([
        bodyWeak
          ? "身弱而官杀为压，责任、考核容易吃力，最好有印化把压力转成承接"
          : bodyStrong
            ? "身强能任官杀，扛得起责任、镇得住场面，名分与位置担得住"
            : "",

        groupNarrative(
          officer,
          {
            strong:
              "官杀力量集中，责任、规矩和名分是事业的主轴",

            visible:
              "官杀透干，直面岗位要求和考核评价",

            hidden:
              "官杀藏支，名分和位置要靠经历慢慢显出来",

            weak:
              "官星弱而不显，位置不靠人给，靠专业和实绩一步步挣出来",
          },
        ),

        groupNarrative(
          output,
          {
            strong:
              "食伤力量集中，出活的本事直接换成事业价值",

            visible:
              "食伤透干，成果和表达在职场上亮得出来",

            hidden:
              "食伤藏支，出口在，要练、要推，成果不会自己长出来",

            weak:
              "食伤偏弱，学得多交得慢，出活的节奏要自己立",
          },
        ),
      ]),

    property:
      elementCounts.earth > 0
        ? "原局土气有承载，命主重稳定、重沉淀、在意居住安排；田宅高阶结构不足，不据此断房产数量与得失。"
        : "原局田宅信号不足，只留家庭背景、财星承接和居住稳定度作辅助参考，不断具体房产结果。",

    fortune:
      joinSentences([
        groupNarrative(
          resource,
          {
            strong:
              "印星力量集中，心安靠学、靠懂、靠拿得准",

            visible:
              "印星透干，靠学习和掌握方法把心稳住",

            hidden:
              "印星藏支，心事多半自己消化，不急着说",

            weak:
              "印星偏弱，心安要从阅历和身边人身上取",
          },
        ),

        groupNarrative(
          output,
          {
            strong:
              "食伤力量集中，情绪和想法有顺畅的出口",

            visible:
              "食伤透干，心里的东西能靠表达、创作和做事放出去",

            hidden:
              "食伤藏支但有出口，表达要靠合适的场合来引",

            weak:
              "食伤偏弱，想得多说得少，心事消化得慢",
          },
        ),

        climateLine
          ? `${climateLine}，精神状态跟着环境和生活节奏走`
          : "",

        balance.text,
      ]),
  };
}

function buildFamilyResourceWealthLine({
  resource,
  wealth,
} = {}) {
  if (
    !isActiveGroupProfile(
      resource,
    ) ||
    !isActiveGroupProfile(
      wealth,
    )
  ) {
    return "";
  }

  return "财星印星同盘，现实收益与长辈尺度之间常要作取舍；这是价值排序不同，不是家庭关系不好。";
}

function isActiveGroupProfile(
  profile,
) {
  return (
    profile &&
    [
      "strong",
      "visible",
      "hidden",
    ].includes(
      profile.status,
    ) &&
    Number(
      profile.totalCount ?? 0,
    ) >= 0.5
  );
}

function groupNarrative(
  profile,
  phrases = {},
) {
  if (!profile) {
    return "";
  }

  return normalizeText(
    phrases[
      profile.status
    ] ||
    phrases.default ||
    "",
  );
}
function describeGroupInfluence(
  profile,
  topic,
) {
  if (!profile) {
    return "";
  }

  const stateText = {
    strong:
      "力量集中",

    visible:
      "有明显透出",

    hidden:
      "主要藏于地支但仍有落点",

    weak:
      "力量偏弱或不显",
  }[profile.status];

  return `${profile.label}${stateText}，主要影响${topic}`;
}

function findRepeatedPillars(
  pillars,
) {
  const groups = {};

  for (
    const key of pillarKeys
  ) {
    const pillar =
      pillars[key] ?? {};

    const label =
      `${normalizeText(
        pillar.stem,
      )}${normalizeText(
        pillar.branch,
      )}`;

    if (label.length < 2) {
      continue;
    }

    groups[label] ??= [];
    groups[label].push(key);
  }

  return Object.entries(groups)
    .filter(
      ([, keys]) =>
        keys.length > 1,
    )
    .map(
      ([label, keys]) => ({
        label,

        pillarKeys:
          keys,

        pillarLabels:
          keys.map(
            (key) =>
              pillarLabels[key],
          ),
      }),
    );
}

function findRepeatedBranches(
  pillars,
) {
  const groups = {};

  for (
    const key of pillarKeys
  ) {
    const branch =
      normalizeText(
        pillars[key]?.branch,
      );

    if (!branch) {
      continue;
    }

    groups[branch] ??= [];
    groups[branch].push(key);
  }

  return Object.entries(groups)
    .filter(
      ([, keys]) =>
        keys.length > 1,
    )
    .map(
      ([branch, keys]) => ({
        branch,

        pillarKeys:
          keys,

        pillarLabels:
          keys.map(
            (key) =>
              pillarLabels[key],
          ),
      }),
    );
}

function buildRelativeElementMap(
  dayElementKey,
) {
  if (!dayElementKey) {
    return {};
  }

  return {
    peer:
      dayElementKey,

    output:
      generates[
        dayElementKey
      ],

    wealth:
      controls[
        dayElementKey
      ],

    resource:
      generatedBy[
        dayElementKey
      ],

    officer:
      controlledBy[
        dayElementKey
      ],
  };
}

function resolveStrengthState({
  label,
  score,
  inSeason,
  rootLevel,
} = {}) {
  const text =
    normalizeText(label);

  if (
    /从弱|极弱|身弱|偏弱|弱/.test(
      text,
    )
  ) {
    return "weak";
  }

  if (
    /从强|极旺|身旺|偏旺|偏强|旺|强/.test(
      text,
    )
  ) {
    return "strong";
  }

  if (
    /中和|平衡|均衡|中等/.test(
      text,
    )
  ) {
    return "balanced";
  }

  const numericScore =
    finiteOrNull(score);

  if (numericScore !== null) {
    if (numericScore >= 60) {
      return "strong";
    }

    if (numericScore <= 40) {
      return "weak";
    }

    return "balanced";
  }

  const normalizedRoot =
    normalizeText(rootLevel);

  if (
    Boolean(inSeason) &&
    /强|旺|深|有力/.test(
      normalizedRoot,
    )
  ) {
    return "strong";
  }

  if (
    !Boolean(inSeason) &&
    /弱|浅|无根|不显/.test(
      normalizedRoot,
    )
  ) {
    return "weak";
  }

  return "unknown";
}

function strengthStateLabel(
  state,
) {
  return {
    strong: "偏强",
    weak: "偏弱",
    balanced: "较平衡",
    unknown: "待复核",
  }[state] ?? "待复核";
}

function resolveElementKey(
  value,
) {
  const text =
    normalizeText(value);

  if (
    elementLabels[text]
  ) {
    return text;
  }

  return (
    elementKeysByLabel[
      text
    ] ?? ""
  );
}

function normalizeElementCounts(
  value = {},
) {
  return Object.fromEntries(
    Object.keys(
      elementLabels,
    ).map(
      (key) => [
        key,
        Math.max(
          0,
          finite(value[key]),
        ),
      ],
    ),
  );
}

function normalizeElementKeyArray(
  values,
) {
  return uniqueText(
    (
      Array.isArray(values)
        ? values
        : []
    )
      .map(
        resolveElementKey,
      )
      .filter(Boolean),
  );
}

function resolveWeakestElements(
  elementOrder,
) {
  if (!elementOrder.length) {
    return [];
  }

  const minimum =
    elementOrder[
      elementOrder.length - 1
    ][1];

  return elementOrder
    .filter(
      ([, count]) =>
        count === minimum ||
        count <= 0.5,
    )
    .map(
      ([key]) =>
        key,
    )
    .slice(0, 2);
}

function formatElementKeys(
  keys,
) {
  return keys
    .map(
      (key) =>
        elementLabels[key] ||
        key,
    )
    .join("、");
}

function sumNamedCounts(
  source,
  names,
) {
  return names.reduce(
    (sum, name) =>
      sum +
      finite(
        source?.[name],
      ),
    0,
  );
}

function compareGroupProfiles(
  left,
  right,
) {
  return (
    right.totalCount -
    left.totalCount
  );
}

function calculateConfidence({
  dayMaster,
  pillars,
  strengthState,
  elementCounts,
}) {
  const hasDayMaster =
    Boolean(
      dayMaster.stem,
    );

  const hasMonth =
    Boolean(
      pillars.month?.branch,
    );

  const hasElements =
    Object.values(
      elementCounts,
    ).some(
      (count) =>
        count > 0,
    );

  if (
    hasDayMaster &&
    hasMonth &&
    hasElements &&
    strengthState !==
      "unknown"
  ) {
    return "high";
  }

  if (
    hasDayMaster &&
    hasMonth
  ) {
    return "medium";
  }

  return "low";
}

function invertMap(
  value,
) {
  return Object.fromEntries(
    Object.entries(value)
      .map(
        ([key, item]) => [
          item,
          key,
        ],
      ),
  );
}

function uniqueText(
  values,
) {
  return [
    ...new Set(
      (
        Array.isArray(values)
          ? values
          : []
      )
        .map(normalizeText)
        .filter(Boolean),
    ),
  ];
}

function joinSentences(
  values,
) {
  return uniqueText(values)
    .map(
      (value) =>
        /[。！？]$/.test(value)
          ? value
          : `${value}。`,
    )
    .join("");
}

function finite(
  value,
) {
  const number =
    Number(value);

  return Number.isFinite(
    number,
  )
    ? number
    : 0;
}

function finiteOrNull(
  value,
) {
  const number =
    Number(value);

  return Number.isFinite(
    number,
  )
    ? number
    : null;
}

function round(
  value,
) {
  return (
    Math.round(
      (
        finite(value) +
        Number.EPSILON
      ) *
        100,
    ) / 100
  );
}

function normalizeText(
  value,
) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .replace(
      /[。；，\s]+$/g,
      "",
    )
    .trim();
}

/* ==== 做工方式与财官归属初判（盲派口径，均为候选） ==== */

const tenGodGroupByName = (() => {
  const map = {};

  for (const [groupKey, names] of Object.entries(tenGodGroupMembers)) {
    for (const name of names) {
      map[name] = groupKey;
    }
  }

  return map;
})();

const stemPositionLabels = {
  year: "年干",
  month: "月干",
  hour: "时干",
};

const branchPositionLabels = {
  year: "年支",
  month: "月支",
  day: "日支",
  hour: "时支",
};

function buildGongfangProfile({
  pillars = {},
  groupProfiles = {},
  strengthState = "unknown",
} = {}) {
  const profileOf = (key) => groupProfiles[key] ?? {};
  const present = (key) => {
    const status = profileOf(key).status;
    return status === "strong" || status === "visible" || status === "hidden";
  };
  const shown = (key) => {
    const status = profileOf(key).status;
    return status === "strong" || status === "visible";
  };
  const count = (key) => finite(profileOf(key).totalCount);

  const candidates = [];

  // 回测修正（2026-07）：补财官双美做工型——财官两旺、日主不弱担得起，
  // 富贵双全路数；归属随之落公家平台（见 WORK_OWNERSHIP_LEAN）。
  if (
    present("officer") &&
    present("wealth") &&
    strengthState === "strong" &&
    count("officer") >= 1.3 &&
    count("wealth") >= 1.3
  ) {
    candidates.push({
      label: "财官双美",
      note: "财官两旺各归其位、日主担得起，求富贵双全",
      score: count("officer") + count("wealth") + 2,
    });
  }

  if (present("output") && present("wealth")) {
    candidates.push({
      label: "食伤生财",
      note: "以产出、技艺与经营换财，财从做事中来",
      // 回测修正（2026-07）：食伤透干吐秀是做功主线的决定性信号，
      // 显著加权，避免被身强命的帮身之比劫用裸计数盖过。
      score:
        count("output") +
        count("wealth") +
        (shown("output") ? 1.8 : 0) +
        (shown("wealth") ? 0.4 : 0),
    });
  }

  if (present("officer") && present("resource")) {
    candidates.push({
      label: "官印相生",
      note: "以印化官为用，偏名分、体制与平台路径",
      score: count("officer") + count("resource") + (shown("officer") && shown("resource") ? 1 : 0),
    });
  }

  if (present("output") && present("officer")) {
    candidates.push({
      label: "食伤制官",
      note: "以能力驭权、在压力与规则中成事",
      score: count("output") + count("officer") - 0.5,
    });
  }

  if (shown("peer") && present("wealth")) {
    candidates.push({
      label: "比劫见财",
      // 回测修正（2026-07）：帮身之比劫 ≠ 做功之比劫。
      // 食伤透干见财时，比劫退居兼看（重罚）；
      // 唯身弱财旺、需比劫帮身担财时，比劫见财才升主线（加权）。
      note:
        strengthState === "weak"
          ? "身弱财旺、赖比劫帮身担财，合伙与分财须细看"
          : "竞争分夺中求财，合伙与分财须细看",
      score:
        count("peer") +
        count("wealth") -
        0.5 -
        (shown("output") && present("wealth") ? 2 : 0) +
        (strengthState === "weak" ? 1 : 0),
    });
  }

  if (
    present("resource") &&
    present("peer") &&
    !present("wealth") &&
    !present("officer")
  ) {
    candidates.push({
      label: "印比承载",
      note: "以承接资源与庇荫为主，做功待食伤财官引动",
      score: count("resource") + count("peer"),
    });
  }

  if (
    present("wealth") &&
    !present("output") &&
    !shown("peer")
  ) {
    candidates.push({
      label: "日主任财",
      note: strengthState === "weak"
        ? "亲力亲为担财，身弱须先看能否担得住"
        : "亲力亲为担财，得财多寡看根气",
      score: count("wealth"),
    });
  }

  candidates.sort((left, right) => right.score - left.score);

  const top = candidates[0] ?? null;
  const second = candidates[1] ?? null;

  const workLabel = top ? top.label : "做工待引动";
  const workLine = top
    ? `做工方式初判：主线候选「${top.label}」——${top.note}${second ? `；兼看「${second.label}」` : ""}（初判口径，须结合岁运引动核实）`
    : "做工方式初判：财官食伤皆藏而不显，做工方式待岁运引动后再核实（初判不定档）";

  const ownership = buildOwnershipVerdict({
    pillars,
    resourcePresent: present("resource"),
    workLabel,
  });

  return {
    version: "gongfang-v1",
    certainty: "preliminary",
    workLabel,
    workNote: top ? top.note : "",
    workCandidates: candidates.slice(0, 3).map((item) => item.label),
    workLine,
    ownershipLabel: ownership.label,
    ownershipLine: ownership.line,
    ownershipPositions: ownership.positions,
  };
}

// 回测修正（2026-07）：公私归属主要由做工型决定，而非财官落在哪一柱。
// 盲派宾主理论——日柱为绝对主位，凡靠做工（食伤/比劫/自身担财）得来的财官都归己家；
// 靠体制名分承接（官印相生/财官双美）的才是公家平台。财官位置只作次级强度参考。
const WORK_OWNERSHIP_LEAN = {
  官印相生: "public",
  财官双美: "public",
  官印双清: "public",
  食伤生财: "self",
  比劫见财: "self",
  日主任财: "self",
  食伤制官: "self",
};

function buildOwnershipVerdict({
  pillars = {},
  resourcePresent = false,
  workLabel = "",
} = {}) {
  const hits = [];

  for (const key of pillarKeys) {
    const pillar = pillars[key] ?? {};

    if (key !== "day") {
      const group = tenGodGroupByName[normalizeText(pillar.stemTenGod)];

      if (group === "wealth" || group === "officer") {
        hits.push({
          pillar: key,
          level: "visible",
          weight: 1,
          text: `${stemPositionLabels[key]}${normalizeText(pillar.stemTenGod)}`,
        });
      }
    }

    const mainGroup = tenGodGroupByName[normalizeText(pillar.branchMainTenGod)];

    if (mainGroup === "wealth" || mainGroup === "officer") {
      hits.push({
        pillar: key,
        level: "mainQi",
        weight: 0.7,
        text: `${branchPositionLabels[key]}${normalizeText(pillar.branchMainTenGod)}`,
      });
    }

    const hiddenStems = Array.isArray(pillar.hiddenStems) ? pillar.hiddenStems : [];

    for (const hidden of hiddenStems) {
      const hiddenGod = normalizeText(hidden?.tenGod);
      const hiddenGroup = tenGodGroupByName[hiddenGod];
      const isMainQi = /主气|本气/.test(normalizeText(hidden?.role ?? hidden?.qiLevel));

      if (!isMainQi && (hiddenGroup === "wealth" || hiddenGroup === "officer")) {
        hits.push({
          pillar: key,
          level: "hidden",
          weight: 0.3,
          text: `${branchPositionLabels[key]}藏${hiddenGod}`,
        });
      }
    }
  }

  const outerScore = hits
    .filter((hit) => hit.pillar === "year" || hit.pillar === "month")
    .reduce((sum, hit) => sum + hit.weight, 0);
  const innerScore = hits
    .filter((hit) => hit.pillar === "day" || hit.pillar === "hour")
    .reduce((sum, hit) => sum + hit.weight, 0);

  const shownHits = hits.filter((hit) => hit.level !== "hidden");
  const positions = (shownHits.length ? shownHits : hits)
    .slice(0, 4)
    .map((hit) => hit.text);
  const positionText = positions.length ? `财官落点（${positions.join("、")}）：` : "";

  if (!hits.length) {
    return {
      label: "归属待引动",
      line: "财官归属初判：原局财官不显，公私归属待岁运引动后再定（初判不定档）",
      positions,
    };
  }

  // 主信号：做工型（宾主理论——靠做工自取财官=己家，靠体制名分承接=公家）。
  const lean = WORK_OWNERSHIP_LEAN[normalizeText(workLabel)] ?? null;

  if (lean === "self") {
    return {
      label: "偏个人自主",
      line: `财官归属初判：${positionText}以做工（${workLabel}）自取财官、日柱主位得用——偏个人自主方向（自己做主、自负盈亏）候选`,
      positions,
    };
  }

  if (lean === "public") {
    if (resourcePresent) {
      return {
        label: "偏公家平台",
        line: `财官归属初判：${positionText}${workLabel}、凭印星承接立于名分平台——偏吃皇粮、体制或平台方向候选`,
        positions,
      };
    }

    return {
      label: "偏为平台做事",
      line: `财官归属初判：${positionText}${workLabel}向外求取而家中无印承接——偏为平台做事、向外求取方向候选`,
      positions,
    };
  }

  // 次信号：做工型不明（印比承载/待引动等）→ 退回财官位置主导比。
  // 一侧权重达另一侧的 DOMINANCE_RATIO 倍即落该档（含另一侧为 0 的情形），
  // 仅在两侧接近持平时才判宾主两见。
  const DOMINANCE_RATIO = 2.5;
  const innerDominant = innerScore > 0 && innerScore >= outerScore * DOMINANCE_RATIO;
  const outerDominant = outerScore > 0 && outerScore >= innerScore * DOMINANCE_RATIO;

  if (innerDominant) {
    return {
      label: "偏个人自主",
      line: `财官归属初判：${positionText}财官主要落日时我家——偏个人自主方向（自己做主、自负盈亏）候选`,
      positions,
    };
  }

  if (outerDominant) {
    if (resourcePresent) {
      return {
        label: "偏公家平台",
        line: `财官归属初判：${positionText}财官主要在年月公家而有印星承接——偏吃皇粮、体制或平台方向候选`,
        positions,
      };
    }

    return {
      label: "偏为平台做事",
      line: `财官归属初判：${positionText}财官主要在年月公家且家中无承接——偏为平台做事、向外求取方向候选`,
      positions,
    };
  }

  return {
    label: "宾主两见",
    line: `财官归属初判：${positionText}财官宾主两见（公家与我家各有落点）——公私兼营，主线随做工所落方向候选`,
    positions,
  };
}

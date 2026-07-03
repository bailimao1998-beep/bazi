
const metadataKeys =
  new Set([
    "version",
    "scope",
    "key",
    "status",
    "treatment",
    "confidence",
    "evidenceRefs",
  ]);

const timingPattern =
  /大运|流年|流月|岁运|解空|引动|某年|哪年|运到|运势触发/;

const specificHealthPattern =
  /呼吸系统|循环系统|消化系统|消化功能|肺部|肝胆|肾脏|脾胃|心脏|血液|皮肤病|癌症|疾病|手术|体弱|容易生病/;

const mechanicalIndustryPattern =
  /互联网|销售|金融|法律|科研|绘画|音乐|绿色行业|餐饮|医药|传媒行业|教育行业|文化行业/;

export function guardNatalAiContent({
  report = {},
  evidencePack = {},
} = {}) {
  const warnings = [];

  const chartCounts =
    buildChartCounts(
      evidencePack,
    );

  const sanitized =
    sanitizeNode(
      report,
      {
        warnings,
        chartCounts,
        path: "root",
      },
    );

  sanitized.coreMechanism =
    sanitized.coreMechanism ?? {};

  sanitized.coreMechanism.steps =
    keepReadableRows(
      sanitized
        .coreMechanism
        .steps,
    );

  sanitized.strengths =
    keepReadableRows(
      sanitized.strengths,
    );

  sanitized.repeatingPatterns =
    keepReadableRows(
      sanitized
        .repeatingPatterns,
    );

  sanitized.lifeThemes =
    keepReadableRows(
      sanitized.lifeThemes,
    );

  sanitized.realityChecks =
    keepReadableRows(
      sanitized.realityChecks,
    );

  sanitized.actions =
    keepReadableRows(
      sanitized.actions,
    );

  sanitized.conditionalInsights =
    keepReadableRows(
      sanitized
        .conditionalInsights,
    );

  if (
    warnings.some(
      (warning) =>
        warning.startsWith(
          "content_removed:",
        ),
    ) &&
    sanitized.confidence ===
      "high"
  ) {
    sanitized.confidence =
      "medium";
  }

  return {
    report:
      removeEmptyValues(
        sanitized,
      ),

    warnings:
      uniqueText(
        warnings,
      ),
  };
}

 
function keepReadableRows(
  rows,
) {
  return (
    Array.isArray(rows)
      ? rows
      : []
  ).filter(
    hasReadableContent,
  );
}

function buildChartCounts(
  evidencePack,
) {
    const pillars =
    evidencePack
        .chartSummary
        ?.pillars ??
    evidencePack
        .chart
        ?.pillars ??
    {};

  const stemCounts = {};
  const branchCounts = {};

  for (
    const pillar of
    Object.values(pillars)
  ) {
    const stem =
      normalizeText(
        pillar?.stem,
      );

    const branch =
      normalizeText(
        pillar?.branch,
      );

    if (stem) {
      stemCounts[stem] =
        (
          stemCounts[stem] ??
          0
        ) + 1;
    }

    if (branch) {
      branchCounts[branch] =
        (
          branchCounts[branch] ??
          0
        ) + 1;
    }
  }

  return {
    stemCounts,
    branchCounts,
  };
}


function sanitizeNode(
  value,
  {
    warnings,
    chartCounts,
    path,
  },
  key = "",
) {
  if (Array.isArray(value)) {
    if (
      key ===
      "evidenceRefs"
    ) {
      return value;
    }

    return value
      .map(
        (item, index) =>
          sanitizeNode(
            item,
            {
              warnings,
              chartCounts,
              path:
                `${path}[${index}]`,
            },
          ),
      )
      .filter(hasValue);
  }

  if (
    value &&
    typeof value ===
      "object"
  ) {
    return Object.fromEntries(
      Object.entries(value)
        .map(
          ([childKey, item]) => [
            childKey,

            sanitizeNode(
              item,
              {
                warnings,
                chartCounts,

                path:
                  `${path}.${childKey}`,
              },

              childKey,
            ),
          ],
        )
        .filter(
          ([, item]) =>
            hasValue(item),
        ),
    );
  }

  if (
    typeof value !==
    "string"
  ) {
    return value;
  }

  const text =
    value.trim();

  if (
    !text ||
    metadataKeys.has(key) ||
    path.includes(
      ".boundaries",
    ) ||
    path.includes(
      ".warnings",
    )
  ) {
    return text;
  }

  return sanitizeText(
    text,
    {
      warnings,
      chartCounts,
      path,
      isTitle:
        key === "title" ||
        key === "headline",
    },
  );
}

function sanitizeText(
  original,
  {
    warnings,
    chartCounts,
    path,
    isTitle,
  },
) {
  let text =
    correctCountClaims(
      original,
      chartCounts,
      warnings,
      path,
    )
      .replaceAll(
        "比劫夺财",
        "比劫牵财",
      )
      .replace(
        /子水被(?:强势)?酉金(?:压制|克制)/g,
        "子水相关的表达与成果路径受到子酉关系牵动",
      )
      .replace(
        /身旺印旺|身极强旺|身极强|身极旺/g,
        "印比支持明显",
      )
      .replace(
        /日主自身力量非常突出/g,
        "日主得到的印比支持明显",
      )
      .replace(
        /印星过旺|正印星旺/g,
        "印星信息较突出",
      )
      .replace(
        /坐禄又得月令/g,
        "月支与日支均见同类信息",
      )
      .replace(
        /食神被破|食神受伤|食神遭破|食神失效/g,
        "食神受关系牵动",
      )
      .replace(
        /输出(?:通道|通路)(?:被)?堵死/g,
        "输出过程容易反复",
      )
      ;
  // 允许直接使用命理术语与明确判断（妻星弱、缘分晚、土多金埋、财坏印、贯穿一生等），
  // 不再统一改写成委婉表达；肯定语气同样放行。

  if (isTitle) {
    return text;
  }

  const sentences =
    text.match(
      /[^。！？；]+[。！？；]?/g,
    ) ?? [text];

  const result = [];
  const seen = new Set();

  for (
    const rawSentence of
    sentences
  ) {
    let sentence =
      rawSentence.trim();

    if (!sentence) {
      continue;
    }

    if (
      timingPattern.test(
        sentence,
      )
    ) {
      sentence =
        "具体时间需要结合岁运判断，原局只说明长期倾向。";

      warnings.push(
        `content_rewritten:timing:${path}`,
      );
    }

    // 六亲取象（兄弟姐妹、子女缘、父母缘、房产）允许直断，由提示词要求附“以现实核对为准”。

    if (
      /癌症|绝症|寿命|夭折|活不过/.test(
        sentence,
      )
    ) {
      // 极端断言仍然硬拦：重大疾病与寿命不属于取象范围。
      sentence =
        "重大疾病与寿命类判断不在命理取象范围内，请以医学检查为准。";

      warnings.push(
        `content_rewritten:extreme_health:${path}`,
      );
    }

    if (
      mechanicalIndustryPattern.test(
        sentence,
      )
    ) {
      sentence =
        softenIndustrySentence(
          sentence,
        );

      warnings.push(
        `content_rewritten:industry:${path}`,
      );
    }

    const fingerprint =
      sentence
        .replace(
          /[，。！？；、\s]/g,
          "",
        )
        .slice(0, 80);

    if (
      !fingerprint ||
      seen.has(fingerprint)
    ) {
      continue;
    }

    seen.add(fingerprint);
    result.push(sentence);
  }

  let joined = result.join("");

  // 保留具体脏腑取象，仅追加一次免责提示。
  if (
    specificHealthPattern.test(joined) &&
    !joined.includes("不构成医学诊断")
  ) {
    joined += "（以上健康内容为传统命理取象，仅供参考，不构成医学诊断；持续不适请就医。）";
    warnings.push(
      `health_disclaimer_added:${path}`,
    );
  }

  return joined;
}

function softenIndustrySentence(
  sentence = "",
) {
  return sentence
    .replace(
      /最适合|只适合/g,
      "较适合",
    )
    .replace(
      /^适合/g,
      "例如可参考",
    )
    .replace(
      /唯一/g,
      "主要",
    );
}

function correctCountClaims(
  text,
  chartCounts,
  warnings,
  path,
) {
  const numeralMap = {
    一: 1,
    二: 2,
    两: 2,
    双: 2,
    三: 3,
    四: 4,
  };

  const stems =
    "甲乙丙丁戊己庚辛壬癸";

  const branches =
    "子丑寅卯辰巳午未申酉戌亥";

  return text.replace(
    /([一二两双三四])重([甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥])/g,

    (
      match,
      numeral,
      symbol,
    ) => {
      const claimed =
        numeralMap[numeral];

      const actual =
        stems.includes(symbol)
          ? chartCounts
              .stemCounts[
              symbol
            ] ?? 0
          : branches.includes(
                symbol,
              )
            ? chartCounts
                .branchCounts[
                symbol
              ] ?? 0
            : 0;

      if (
        !actual ||
        claimed === actual
      ) {
        return match;
      }

      warnings.push(
        `content_corrected:count:${path}:${symbol}:${claimed}->${actual}`,
      );

      if (actual === 2) {
        return `双${symbol}`;
      }

      const label = {
        1: "一",
        3: "三",
        4: "四",
      }[actual] ?? String(actual);

      return `${label}重${symbol}`;
    },
  );
}


function hasReadableContent(
  value,
) {
  if (
    !value ||
    typeof value !==
      "object"
  ) {
    return false;
  }

  return Object.entries(value)
    .some(
      ([key, item]) =>
        key !==
          "evidenceRefs" &&
        (
          (
            typeof item ===
              "string" &&
            item.trim()
          ) ||
          (
            Array.isArray(item) &&
            item.length
          )
        ),
    );
}

function removeEmptyValues(
  value,
) {
  if (Array.isArray(value)) {
    return value
      .map(
        removeEmptyValues,
      )
      .filter(hasValue);
  }

  if (
    value &&
    typeof value ===
      "object"
  ) {
    return Object.fromEntries(
      Object.entries(value)
        .map(
          ([key, item]) => [
            key,
            removeEmptyValues(
              item,
            ),
          ],
        )
        .filter(
          ([, item]) =>
            hasValue(item),
        ),
    );
  }

  return value;
}

function hasValue(
  value,
) {
  if (
    value === undefined ||
    value === null ||
    value === ""
  ) {
    return false;
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (
    typeof value ===
    "object"
  ) {
    return Object.keys(value)
      .length > 0;
  }

  return true;
}

function uniqueText(
  items,
) {
  return [
    ...new Set(
      (
        Array.isArray(items)
          ? items
          : []
      )
        .map(normalizeText)
        .filter(Boolean),
    ),
  ];
}

function normalizeText(
  value,
) {
  return typeof value ===
    "string"
    ? value.trim()
    : "";
}
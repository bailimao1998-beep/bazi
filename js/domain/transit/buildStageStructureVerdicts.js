/*
 * 岁运结构断语引擎（大运/流年/流月共用）：
 * 把"运干支×原局"的具体作用翻译成事实性断语——
 * 运干带什么星、运支动了哪个宫、日主得根与否，一句句落地。
 *
 * 纪律：候选口径（之象/候选），不作凶断、不断生死；
 * 时间层叙事允许出现大运/流年/流月字样（原局层禁令不适用于此）。
 */

const STAGE_LABELS = {
  luck: "这步大运",
  year: "这一年",
  month: "这个月",
};

const PALACE_BY_PILLAR = {
  年: "年上祖辈宫",
  月: "月上门户宫",
  日: "夫妻宫",
  时: "子女宫",
};

const BRANCH_ELEMENT = {
  寅: "木", 卯: "木", 巳: "火", 午: "火",
  申: "金", 酉: "金", 亥: "水", 子: "水",
  辰: "土", 戌: "土", 丑: "土", 未: "土",
};

const STEM_ELEMENT = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火",
  戊: "土", 己: "土", 庚: "金", 辛: "金",
  壬: "水", 癸: "水",
};

/* 运干十神→主线断语（凡事候选口径） */
const STEM_GOD_LINES = {
  正官: "名分、职务与规矩之事当头，该来的位置和该担的压力多在此间见分晓",
  七杀: "压力与竞争加码之时，担子先到、名分后到，扛住即是台阶",
  正印: "文书、学业、长辈与保障之事上门，宜进修考证、靠山办事",
  偏印: "偏门学问与另类机缘入局，心思向内，防想多做少",
  食神: "表达与产出的窗口打开，作品、口福、才艺都活络",
  伤官: "才华外露、锋芒难收之时——出成绩也出口舌，收着三分用",
  正财: "正路财事当头，进出放大，宜稳扎稳打见真章",
  偏财: "机会财、流动财入局，敢出手也要能收手",
  比肩: "同辈进场，合作与竞争都摆上明面",
  劫财: "分夺之力临身，钱财合伙之事先小人后君子",
};

const HARM_PALACE_LINES = {
  冲: (palace) => `${palace}被冲——此宫之事有动之象（变动、搬迁、聚散，候选）`,
  穿: (palace) => `${palace}被穿害——此宫之事暗中受牵，话不说透易生隔阂`,
  害: (palace) => `${palace}被穿害——此宫之事暗中受牵，话不说透易生隔阂`,
  刑: (palace) => `${palace}逢刑——此宫之事多磨，翻旧账、走程序之象`,
  破: (palace) => `${palace}逢破——此宫原有格局松动，小损小改之象`,
};

const BOND_PALACE_LINES = {
  合: (palace) => `${palace}被合动——有人有事贴上来，牵绊与机缘同至`,
  会: (palace) => `${palace}入会局——此宫之事被大势裹挟着走`,
};

function relKindOf(type = "") {
  const text = String(type);
  if (text.includes("冲")) return "冲";
  if (text.includes("穿") || text.includes("害")) return "穿";
  if (text.includes("刑")) return "刑";
  if (text.includes("破")) return "破";
  if (text.includes("会")) return "会";
  if (text.includes("合")) return "合";
  if (text.includes("伏吟")) return "伏吟";
  return "";
}

function palaceOf(natalPillar = "") {
  const text = String(natalPillar);
  for (const [key, palace] of Object.entries(PALACE_BY_PILLAR)) {
    if (text.startsWith(key)) return palace;
  }
  return "";
}

const HARM_ORDER = ["冲", "穿", "刑", "破"];

const ELEMENT_CONTROLS = {
  木: "土", 土: "水", 水: "火", 火: "金", 金: "木",
};

const STEM_COMBINE_PAIRS = [
  ["甲", "己"], ["乙", "庚"], ["丙", "辛"], ["丁", "壬"], ["戊", "癸"],
];

/* 身弱行泄耗之星的打折口径：断语不许只说亮面 */
const WEAK_STEM_CAVEATS = {
  食神: "唯身弱泄秀耗神，产出量力而行",
  伤官: "唯身弱泄气更甚，锋芒省着用",
  正财: "唯身弱担财吃力，贪多伤本",
  偏财: "唯身弱接不住大注，见好就收",
  正官: "唯身弱担官吃力，名分来时压力先到",
  七杀: "唯身弱扛杀费力，先保根基再接担子",
};

const PILLAR_STEM_LABELS = { year: "年干", month: "月干", hour: "时干" };
const PILLAR_LABELS_CN = { year: "年", month: "月", day: "日", hour: "时" };

const STEM_YINYANG = {
  甲: 1, 乙: 0, 丙: 1, 丁: 0, 戊: 1, 己: 0, 庚: 1, 辛: 0, 壬: 1, 癸: 0,
};

const ELEMENT_GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };

function stageGodOf(dayStemChar, otherStem) {
  const dayEl = STEM_ELEMENT[dayStemChar];
  const otherEl = STEM_ELEMENT[otherStem];
  if (!dayEl || !otherEl) return "";
  const samePolarity = STEM_YINYANG[dayStemChar] === STEM_YINYANG[otherStem];
  if (dayEl === otherEl) return samePolarity ? "比肩" : "劫财";
  if (ELEMENT_GENERATES[dayEl] === otherEl) return samePolarity ? "食神" : "伤官";
  if (ELEMENT_CONTROLS[dayEl] === otherEl) return samePolarity ? "偏财" : "正财";
  if (ELEMENT_CONTROLS[otherEl] === dayEl) return samePolarity ? "七杀" : "正官";
  if (ELEMENT_GENERATES[otherEl] === dayEl) return samePolarity ? "偏印" : "正印";
  return "";
}

const BRANCH_CLASH_PAIRS = [
  ["子", "午"], ["丑", "未"], ["寅", "申"], ["卯", "酉"], ["辰", "戌"], ["巳", "亥"],
];

const BRANCH_SIX_COMBINE = [
  ["子", "丑"], ["寅", "亥"], ["卯", "戌"], ["辰", "酉"], ["巳", "申"], ["午", "未"],
];

const TRIAD_GROUPS = [
  { branches: ["寅", "午", "戌"], element: "火" },
  { branches: ["申", "子", "辰"], element: "水" },
  { branches: ["巳", "酉", "丑"], element: "金" },
  { branches: ["亥", "卯", "未"], element: "木" },
];

function inPair(pairs, a, b) {
  return pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

/* 四墓库：库支→库中主物（本气外的墓藏之干） */
const STORAGE_CONTENT = {
  辰: "癸", 戌: "丁", 丑: "辛", 未: "乙",
};

const STORAGE_LABEL = { 辰: "水库", 戌: "火库", 丑: "金库", 未: "木库" };

/* 驿马、桃花（按三合局取，年支日支双基） */
const HORSE_BY_GROUP = { 申子辰: "寅", 寅午戌: "申", 巳酉丑: "亥", 亥卯未: "巳" };
const FLOWER_BY_GROUP = { 申子辰: "酉", 寅午戌: "卯", 巳酉丑: "午", 亥卯未: "子" };

function triadKeyOf(branch) {
  for (const key of Object.keys(HORSE_BY_GROUP)) {
    if (key.includes(branch)) return key;
  }
  return "";
}

export function buildStageStructureVerdicts({
  stage = "luck",
  item = {},
  dayMaster = {},
  strengthState = "",
  natalPillars = {},
  upperLayers = [],
} = {}) {
  const label = STAGE_LABELS[stage] ?? "此阶段";
  const verdicts = [];
  /* 不设人为条数上限：有几条真结构说几条；12 只是防病态数据的兜底 */
  const add = (text, basis) => {
    if (text && verdicts.length < 12 &&
        !verdicts.some((entry) => entry.text === text)) {
      verdicts.push({ text, basis: basis ?? "" });
    }
  };

  const stem = String(item.stem ?? "");
  const branch = String(item.branch ?? "");
  const stemGod = String(item.tenGod ?? item.stemTenGod ?? "");
  const branchGod = String(item.branchTenGod ?? "");

  /* ① 运干主线：干上带什么星，主线就先讲什么；身弱行泄耗之星必须打折；
     与上层同干时改口"承上加倍"，不对客户复读同一句话 */
  const sameStemUpper = (Array.isArray(upperLayers) ? upperLayers : [])
    .find((layer) => String(layer?.item?.stem ?? "") === stem && stem);
  if (stemGod && STEM_GOD_LINES[stemGod]) {
    const weakCaveat =
      strengthState === "weak" && WEAK_STEM_CAVEATS[stemGod]
        ? `；${WEAK_STEM_CAVEATS[stemGod]}`
        : "";
    if (sameStemUpper) {
      /* 同气合并成一条：主线内容照讲，同干加力并入，不丢信息也不复读 */
      add(
        `${stem}${stemGod}临${label.replace(/^这[步一个]*/, "")}干，与${sameStemUpper.label}同干——${STEM_GOD_LINES[stemGod]}；上下同气，此题层层加力${weakCaveat}`,
        `与${sameStemUpper.label}同干${stem}`,
      );
    } else {
      add(
        `${stem}${stemGod}临${label.replace(/^这[步一个]*/, "")}干——${STEM_GOD_LINES[stemGod]}${weakCaveat}`,
        `${label}天干${stem}为${stemGod}`,
      );
    }
  }

  /* ①-1 跨层作用：本层与上层岁运的干支联动（食神制杀、会局并势等头牌结构） */
  let crossStemDone = false;
  let crossBranchDone = false;
  for (const layer of Array.isArray(upperLayers) ? upperLayers : []) {
    const upperStem = String(layer?.item?.stem ?? "");
    const upperBranch = String(layer?.item?.branch ?? "");
    const upperGod = String(layer?.item?.tenGod ?? layer?.item?.stemTenGod ?? "");
    const upperLabel = String(layer?.label ?? "上层");

    if (!crossStemDone && upperStem && stem && upperStem !== stem) {
      const upperEl = STEM_ELEMENT[upperStem] ?? "";
      const stageEl = STEM_ELEMENT[stem] ?? "";
      if (upperEl && stageEl && ELEMENT_CONTROLS[upperEl] === stageEl) {
        const isFoodControlKill =
          ["食神", "伤官"].includes(upperGod) && ["正官", "七杀"].includes(stemGod);
        const controlName = stemGod === "七杀" ? "食神制杀" : "食伤制官";
        add(
          isFoodControlKill
            ? `${upperLabel}${upperStem}${upperGod}克制${label.replace(/^这[步一个]*/, "")}干${stem}${stemGod}——${controlName}之象：压力被产出化解，忙而有功`
            : `${label.replace(/^这[步一个]*/, "")}干${stem}${stemGod}被${upperLabel}${upperStem}所克——本层主线受上层压制，事多一道关卡`,
          `${upperLabel}${upperStem}克${stem}`,
        );
        crossStemDone = true;
      }
    }

    if (!crossBranchDone && upperBranch && branch) {
      if (upperBranch === branch) {
        add(
          `${label.replace(/^这[步一个]*/, "")}支与${upperLabel}支伏吟（${branch}）——上下同支，此象之事加重重演`,
          `与${upperLabel}伏吟`,
        );
        crossBranchDone = true;
      } else if (inPair(BRANCH_CLASH_PAIRS, branch, upperBranch)) {
        add(
          `${label.replace(/^这[步一个]*/, "")}支${branch}冲${upperLabel}支${upperBranch}——上下相冲，节奏多变，事有反复`,
          `${branch}${upperBranch}冲`,
        );
        crossBranchDone = true;
      } else {
        const triad = TRIAD_GROUPS.find((group) =>
          group.branches.includes(branch) && group.branches.includes(upperBranch));
        if (triad) {
          add(
            `${label.replace(/^这[步一个]*/, "")}支${branch}与${upperLabel}支${upperBranch}半合${triad.element}局——并入大势，${triad.element}气更旺`,
            `${branch}${upperBranch}半合${triad.element}`,
          );
          crossBranchDone = true;
        } else if (inPair(BRANCH_SIX_COMBINE, branch, upperBranch)) {
          add(
            `${label.replace(/^这[步一个]*/, "")}支${branch}与${upperLabel}支${upperBranch}相合——上下合绊，事牵在一处走`,
            `${branch}${upperBranch}合`,
          );
          crossBranchDone = true;
        }
      }
    }
  }

  /* ①-2a 运干合日主：星来合我——名分财缘贴身而来（女命官合我＝夫星合我） */
  const dayStemChar = String(dayMaster.stem ?? "");
  if (dayStemChar && stem && stem !== dayStemChar &&
      STEM_COMBINE_PAIRS.some(([a, b]) =>
        (a === dayStemChar && b === stem) || (a === stem && b === dayStemChar))) {
    const closeLine =
      ["正官", "七杀"].includes(stemGod)
        ? "官星合我：名分之事贴身来找，位置、婚约、责任都可能主动上门（女命尤主夫星近身）"
        : ["正财", "偏财"].includes(stemGod)
          ? "财星合我：财缘贴身，见财可取（男命兼主妻缘近身）"
          : `${stemGod}贴身而来，此星之事绕不开、躲不掉`;
    add(
      `运干${stem}${stemGod}与日主${dayStemChar}相合——${closeLine}`,
      `${stem}${dayStemChar}相合`,
    );
  }

  /* ①-2 运干与原局天干的作用：被制、被合是运星头等大事，不可漏断 */
  for (const key of ["month", "year", "hour"]) {
    const natalStem = String(natalPillars?.[key]?.stem ?? "");
    if (!natalStem || !stem) continue;
    const natalGod = String(natalPillars?.[key]?.stemTenGod ?? "");
    const stemLabel = PILLAR_STEM_LABELS[key];
    const natalElement = STEM_ELEMENT[natalStem] ?? "";
    const stageElement = STEM_ELEMENT[stem] ?? "";

    /* 五合优先于克：五合诸对本皆相克，盲派以合绊论；印合食伤走夺食口径 */
    if (STEM_COMBINE_PAIRS.some(([a, b]) =>
      (a === natalStem && b === stem) || (a === stem && b === natalStem))) {
      const isBindFood =
        ["正印", "偏印"].includes(natalGod) && ["食神", "伤官"].includes(stemGod);
      add(
        isBindFood
          ? `原局${stemLabel}${natalStem}${natalGod}合运干${stem}${stemGod}——合绊夺食之象：想出手的事被长辈、旧规矩或体制拉着，放得开一半`
          : `运干${stem}${stemGod}与原局${stemLabel}${natalStem}相合——主线之事被牵在人情与旧局里，合中带绊`,
        `${natalStem}${stem}相合`,
      );
      break;
    }
    if (natalElement && stageElement && ELEMENT_CONTROLS[natalElement] === stageElement) {
      const isSeizeFood =
        ["正印", "偏印"].includes(natalGod) && ["食神", "伤官"].includes(stemGod);
      add(
        isSeizeFood
          ? `原局${stemLabel}${natalStem}${natalGod}克运干${stem}——夺食之象：想出手的事被旧规矩、长辈或既有体系压着，窗口只开一半`
          : `运干${stem}${stemGod}被原局${stemLabel}${natalStem}所克——此星之事来得不顺，先过原局这道关`,
        `${natalStem}克${stem}`,
      );
      break;
    }
  }

  /* ② 宫位引动：运支与原局四支的关系翻译；
     同类关系动多宫时合并成一条加重断语——两宫齐冲是"一动动全家"，不是两句零碎话 */
  const relations = (Array.isArray(item.relationToNatal) ? item.relationToNatal : [])
    .map((rel) => ({ ...rel, kind: relKindOf(rel.type) }))
    .filter((rel) => rel.kind);

  /* 岁运支伏吟自算：排盘引擎不一定吐"运支=原局支"的伏吟关系，这里补 */
  for (const key of ["year", "month", "day", "hour"]) {
    const natalBranch = String(natalPillars?.[key]?.branch ?? "");
    if (natalBranch && branch && natalBranch === branch) {
      relations.push({
        kind: "伏吟",
        natalPillar: `${PILLAR_LABELS_CN[key]}支${natalBranch}`,
        description: `${label}支${branch}与${PILLAR_LABELS_CN[key]}支伏吟`,
      });
    }
  }

  const byKind = new Map();
  for (const rel of relations) {
    const palace = palaceOf(rel.natalPillar);
    if (!palace) continue;
    if (!byKind.has(rel.kind)) byKind.set(rel.kind, new Map());
    const palaceMap = byKind.get(rel.kind);
    if (!palaceMap.has(palace)) palaceMap.set(palace, rel);
  }

  const kindOrder = [...byKind.keys()].sort((left, right) => {
    const rank = (kind) => {
      const index = HARM_ORDER.indexOf(kind);
      return index === -1 ? HARM_ORDER.length : index;
    };
    return rank(left) - rank(right);
  });

  const MULTI_PALACE_LINES = {
    冲: (list) => `${list}同被冲——两宫齐动，变动之象放大：居所、家庭格局常一动全动（候选）`,
    穿: (list) => `${list}同被穿害——多头暗牵，隔阂之事不止一处，话都要说透`,
    刑: (list) => `${list}同逢刑——多处翻旧账、走程序，磨在一起来`,
    破: (list) => `${list}同逢破——多处格局松动，小损小改接连着来`,
    合: (list) => `${list}同被合动——多头牵绊，人事缠在一起走`,
    伏吟: (list) => `运支与${list}同时伏吟——数宫之事一并重演`,
  };

  for (const kind of kindOrder) {
    const palaceMap = byKind.get(kind);
    const palaces = [...palaceMap.keys()];
    const basisText = [...palaceMap.values()]
      .map((rel) => rel.description)
      .filter(Boolean)
      .join("；");

    if (palaces.length >= 2 && MULTI_PALACE_LINES[kind]) {
      add(MULTI_PALACE_LINES[kind](palaces.join("、")), basisText);
      continue;
    }

    const palace = palaces[0];
    if (kind === "伏吟") {
      add(`运支与${palace}伏吟——此宫之事重演一遍，旧题重答`, basisText);
      continue;
    }
    const harmLine = HARM_PALACE_LINES[kind];
    if (harmLine) {
      add(harmLine(palace), basisText);
      continue;
    }
    const bondLine = BOND_PALACE_LINES[kind];
    if (bondLine) {
      add(bondLine(palace), basisText);
    }
  }

  /* ②-1 透干引动：运干把原局支中藏而未透之字引出来——由暗转明 */
  const natalVisibleStems = new Set(
    ["year", "month", "day", "hour"]
      .map((key) => String(natalPillars?.[key]?.stem ?? ""))
      .filter(Boolean),
  );
  if (stem && !natalVisibleStems.has(stem)) {
    for (const key of ["year", "month", "day", "hour"]) {
      const hiddenList = Array.isArray(natalPillars?.[key]?.hiddenStems)
        ? natalPillars[key].hiddenStems
        : [];
      const hit = hiddenList.find((entry) => String(entry?.stem ?? "") === stem);
      if (hit) {
        const hiddenGod = String(hit.tenGod ?? stemGod);
        add(
          `运干${stem}引出原局${PILLAR_LABELS_CN[key]}支所藏${hiddenGod}——藏着的此星由暗转明，${hiddenGod}之事${label}走上明面`,
          `${label}干${stem}＝${PILLAR_LABELS_CN[key]}支藏干`,
        );
        break;
      }
    }
  }

  /* ②-2 墓库开闭：运支冲开原局四库——库中之物翻出来 */
  for (const key of ["year", "month", "day", "hour"]) {
    const natalBranch = String(natalPillars?.[key]?.branch ?? "");
    if (!STORAGE_CONTENT[natalBranch] || !branch) continue;
    if (!inPair(BRANCH_CLASH_PAIRS, branch, natalBranch)) continue;
    const content = STORAGE_CONTENT[natalBranch];
    const dayStemChar = String(dayMaster.stem ?? "");
    const contentGod = dayStemChar ? stageGodOf(dayStemChar, content) : "";
    add(
      `运支${branch}冲开原局${PILLAR_LABELS_CN[key]}支${natalBranch}（${STORAGE_LABEL[natalBranch]}）——库中${content}${contentGod ? `（${contentGod}）` : ""}翻出，此星之事集中兑现之期（候选）`,
      `${branch}冲${natalBranch}开库`,
    );
    break;
  }

  /* ②-2b 合闭库：运支合原局库支——合主闭，库中之物此段收锁 */
  for (const key of ["year", "month", "day", "hour"]) {
    const natalBranch = String(natalPillars?.[key]?.branch ?? "");
    if (!STORAGE_CONTENT[natalBranch] || !branch) continue;
    if (!inPair(BRANCH_SIX_COMBINE, branch, natalBranch)) continue;
    const content = STORAGE_CONTENT[natalBranch];
    const dayStemChar2 = String(dayMaster.stem ?? "");
    const contentGod = dayStemChar2 ? stageGodOf(dayStemChar2, content) : "";
    add(
      `运支${branch}合原局${PILLAR_LABELS_CN[key]}支${natalBranch}（${STORAGE_LABEL[natalBranch]}）——合主闭：库中${content}${contentGod ? `（${contentGod}）` : ""}之事此段收锁蓄势，宜候冲开之期（候选）`,
      `${branch}合${natalBranch}闭库`,
    );
    break;
  }

  /* ②-2c 暗合引动：运干与原局支中所藏财官五合——藏星被暗线牵动 */
  {
    const natalVisible = new Set(
      ["year", "month", "day", "hour"]
        .map((key) => String(natalPillars?.[key]?.stem ?? ""))
        .filter(Boolean),
    );
    secretPull:
    for (const key of ["year", "month", "day", "hour"]) {
      const hiddenList = Array.isArray(natalPillars?.[key]?.hiddenStems)
        ? natalPillars[key].hiddenStems : [];
      for (const entry of hiddenList) {
        const hiddenGod = String(entry?.tenGod ?? "");
        if (!["正财", "偏财", "正官", "七杀"].includes(hiddenGod)) continue;
        const hiddenStem = String(entry?.stem ?? "");
        if (!hiddenStem || natalVisible.has(hiddenStem) || hiddenStem === stem) continue;
        if (STEM_COMBINE_PAIRS.some(([a, b]) =>
          (a === stem && b === hiddenStem) || (a === hiddenStem && b === stem))) {
          add(
            `运干${stem}暗合原局${PILLAR_LABELS_CN[key]}支所藏${hiddenStem}（${hiddenGod}）——藏星被暗线牵动，${hiddenGod}之事悄然而至（候选）`,
            `${stem}${hiddenStem}暗合`,
          );
          break secretPull;
        }
      }
    }
  }

  /* ②-3 神煞：岁运逢驿马/桃花（年支、日支三合局双基） */
  const baseBranches = [
    String(natalPillars?.year?.branch ?? ""),
    String(natalPillars?.day?.branch ?? ""),
  ].filter(Boolean);
  for (const base of baseBranches) {
    const groupKey = triadKeyOf(base);
    if (!groupKey || !branch) continue;
    if (HORSE_BY_GROUP[groupKey] === branch) {
      add(
        `${label}支${branch}为驿马——动象入局：出行、调动、挪居之机（候选）`,
        `驿马（${groupKey}见${branch}）`,
      );
      break;
    }
    if (FLOWER_BY_GROUP[groupKey] === branch) {
      add(
        `${label}支${branch}为桃花——人缘活络、感情社交之事上门（候选，吉凶随盘定）`,
        `桃花（${groupKey}见${branch}）`,
      );
      break;
    }
  }

  /* ②-4 财归属应期：比劫临干而原局财坐公家位（年月）——分夺期兼合规红线 */
  if (["比肩", "劫财"].includes(stemGod)) {
    const outerWealth = ["year", "month"].some((key) => {
      const pillar = natalPillars?.[key] ?? {};
      const gods = [
        String(pillar.stemTenGod ?? ""),
        String(pillar.branchMainTenGod ?? ""),
      ];
      return gods.some((god) => god === "正财" || god === "偏财");
    });
    if (outerWealth) {
      add(
        `${stemGod}临${label.replace(/^这[步一个]*/, "")}干而原局财星坐公家位（年月）——财上分夺之期：外面的财、众人的钱，${label}看得见拿不得，账目合规要格外分明（候选）`,
        "比劫临岁运＋原局财在年月",
      );
    }
  }

  /* ③ 日主得根：运支五行同日主＝腰杆硬（身弱尤贵，根承口径） */
  const dayElement = STEM_ELEMENT[String(dayMaster.stem ?? "")] ?? "";
  if (dayElement && BRANCH_ELEMENT[branch] === dayElement) {
    add(
      `日主于${branch}得根——${label}腰杆硬、担得住事${strengthState === "weak" ? "，身弱之命尤其受用" : ""}`,
      `${label}支${branch}主气同日主五行`,
    );
  }

  /* ④ 强弱×运星大方向：干支分开看，半帮半泄不许说成全帮 */
  const supportGods = new Set(["正印", "偏印", "比肩", "劫财"]);
  const workGods = new Set(["正官", "七杀", "正财", "偏财", "食神", "伤官"]);
  const stemSupport = supportGods.has(stemGod);
  const stemWork = workGods.has(stemGod);
  const branchSupport = supportGods.has(branchGod);
  const branchWork = workGods.has(branchGod);

  if (strengthState === "weak") {
    if ((stemSupport || !stemGod) && (branchSupport || !branchGod)) {
      add(`帮身之运，先稳后进——${label}宜养根基，不宜硬扩`, "身弱行印比");
    } else if (stemWork && branchSupport) {
      add(`支下帮身、干上费神——半帮半泄之运，根基站稳了再谈出手`, "身弱·干泄支帮");
    } else if (stemSupport && branchWork) {
      add(`干上有靠、支下做事——边补边耗之运，节奏放稳`, "身弱·干帮支泄");
    } else if (stemWork && branchWork) {
      add(`耗身之运——身弱担事，量力而行，先保根基后谈成果`, "身弱行财官食伤");
    }
  } else if (strengthState === "strong") {
    if (stemWork || branchWork) {
      add(`用事之运，力气有处使——${label}正该做事出成果`, "身强行财官食伤");
    } else if (stemSupport && branchSupport) {
      add(`身强再逢印比，助力有限——${label}防闲、防争，主动找出口`, "身强行印比");
    }
  }

  return verdicts;
}

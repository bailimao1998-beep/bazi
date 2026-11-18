/*
 * 领域结构断语引擎：把原局的具体结构（关系×宫位×星位）翻译成
 * 事实性断语——这是"断命感"的来源，区别于档位模板的"画像感"。
 *
 * 纪律：
 * 1. 全部候选口径（"之象/可核对"），不作定论、不作凶断；
 * 2. 只收录经典高置信断法，宁缺毋滥——没有对应结构就不出断语；
 * 3. 禁词：寿命死亡类一律不写；健康只给脏腑保养方向；
 * 4. 原局叙事不提岁运/大运/流年/流月。
 */

const PILLAR_LABELS = {
  year: "年柱",
  month: "月柱",
  day: "日柱",
  hour: "时柱",
};

const PALACE_MEANING = {
  year: "祖上父辈",
  month: "门户兄弟",
  day: "夫妻宫",
  hour: "子女晚景",
};

const STEM_COMBINE_PAIRS = [
  ["甲", "己"],
  ["乙", "庚"],
  ["丙", "辛"],
  ["丁", "壬"],
  ["戊", "癸"],
];

const BRANCH_ELEMENT = {
  寅: "木", 卯: "木", 巳: "火", 午: "火",
  申: "金", 酉: "金", 亥: "水", 子: "水",
  辰: "土", 戌: "土", 丑: "土", 未: "土",
};

const ELEMENT_ORGAN_HINT = {
  木: "肝胆、筋络与眼目",
  火: "心血与血压",
  土: "脾胃与消化",
  金: "肺与呼吸道、皮肤",
  水: "肾与泌尿、腰",
};

/* 四墓库：库支→库中主物、库名、库物在外之根支 */
const STORAGE_INFO = {
  辰: { content: "癸", label: "水库", roots: ["亥", "子"] },
  戌: { content: "丁", label: "火库", roots: ["巳", "午"] },
  丑: { content: "辛", label: "金库", roots: ["申", "酉"] },
  未: { content: "乙", label: "木库", roots: ["寅", "卯"] },
};

const GOD_GROUP_DOMAIN = {
  正财: "wealth", 偏财: "wealth",
  正官: "career", 七杀: "career",
  正印: "parents", 偏印: "parents",
  食神: "children", 伤官: "children",
  比肩: "friends", 劫财: "friends",
};

const BRANCH_SIX_COMBINE = [
  ["子", "丑"], ["寅", "亥"], ["卯", "戌"], ["辰", "酉"], ["巳", "申"], ["午", "未"],
];

const HORSE_BY_GROUP = { 申子辰: "寅", 寅午戌: "申", 巳酉丑: "亥", 亥卯未: "巳" };
const FLOWER_BY_GROUP = { 申子辰: "酉", 寅午戌: "卯", 巳酉丑: "午", 亥卯未: "子" };

const PILLAR_INDEX = { year: 0, month: 1, day: 2, hour: 3 };

function inBranchPair(pairs, a, b) {
  return pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

function triadKeyOf(branch) {
  for (const key of Object.keys(HORSE_BY_GROUP)) {
    if (key.includes(branch)) return key;
  }
  return "";
}

const WEALTH_GODS = new Set(["正财", "偏财"]);
const OFFICER_GODS = new Set(["正官", "七杀"]);
const OUTPUT_GODS = new Set(["食神", "伤官"]);
const PEER_GODS = new Set(["比肩", "劫财"]);

function relKind(type = "") {
  const text = String(type);
  if (text.includes("伏吟")) return "伏吟";
  if (text.includes("冲")) return "冲";
  if (text.includes("破")) return "破";
  if (text.includes("害") || text.includes("穿")) return "穿";
  if (text.includes("刑")) return "刑";
  if (text.includes("合")) return "合";
  return "";
}

const HARM_KINDS = new Set(["冲", "破", "穿", "刑"]);

function pillarKeysOf(relation = {}) {
  const keys = [];
  for (const label of Array.isArray(relation.pillars) ? relation.pillars : []) {
    for (const [key, name] of Object.entries(PILLAR_LABELS)) {
      if (String(label).includes(name)) keys.push(key);
    }
  }
  return [...new Set(keys)];
}

function otherPillars(relation, key) {
  return pillarKeysOf(relation).filter((item) => item !== key);
}

function starPositions(pillars = {}, godSet) {
  const visible = [];
  const hidden = [];
  for (const key of ["year", "month", "day", "hour"]) {
    const pillar = pillars[key] ?? {};
    if (key !== "day" && godSet.has(String(pillar.stemTenGod))) {
      visible.push({ key, position: "stem", tenGod: pillar.stemTenGod, stem: pillar.stem });
    }
    if (godSet.has(String(pillar.branchMainTenGod))) {
      hidden.push({ key, position: "branch", tenGod: pillar.branchMainTenGod, branch: pillar.branch, main: true });
    } else {
      for (const item of Array.isArray(pillar.hiddenStems) ? pillar.hiddenStems : []) {
        if (godSet.has(String(item?.tenGod))) {
          hidden.push({ key, position: "branch", tenGod: item.tenGod, branch: pillar.branch, main: false });
          break;
        }
      }
    }
  }
  /* 主气落点优先于余气落点：断语要落在最有力的字上 */
  hidden.sort((left, right) => Number(right.main) - Number(left.main));
  return { visible, hidden };
}

function stemsCombine(left, right) {
  return STEM_COMBINE_PAIRS.some(
    ([a, b]) => (a === left && b === right) || (a === right && b === left),
  );
}

export function buildDomainStructureVerdicts({
  pillars = {},
  relations = [],
  dayMaster = {},
  gender = "unknown",
  strengthState = "",
  relationshipRoleProfile = null,
} = {}) {
  const rels = (Array.isArray(relations) ? relations : [])
    .map((item) => ({ ...item, kind: relKind(item.type ?? item.name) }))
    .filter((item) => item.kind);

  const dayStem = String(dayMaster.stem ?? pillars.day?.stem ?? "");
  const result = {};
  const add = (domain, text, basis, check) => {
    if (!result[domain]) result[domain] = { verdicts: [], checks: [] };
    /* 不设人为上限：有几条真结构说几条；6 为防病态兜底 */
    if (text && result[domain].verdicts.length < 6) {
      result[domain].verdicts.push({ text, basis: basis ?? "" });
    }
    if (check && result[domain].checks.length < 2 && !result[domain].checks.includes(check)) {
      result[domain].checks.push(check);
    }
  };

  /* ---- 宫位受牵：冲破穿刑落在哪一宫 ---- */
  const harmsOn = (key) =>
    rels.filter((item) => HARM_KINDS.has(item.kind) && pillarKeysOf(item).includes(key));
  const fuyinOn = (key) =>
    rels.filter((item) => item.kind === "伏吟" && pillarKeysOf(item).includes(key));

  /* ---- 夫妻感情：夫妻宫＋配偶星 ---- */
  const personSignal = relationshipRoleProfile?.personSignals?.[0];
  const interactionSignal = relationshipRoleProfile?.interactionSignals?.[0];
  const palaceBranch = relationshipRoleProfile?.spousePalace?.branch;
  if (personSignal || interactionSignal || palaceBranch) {
    const roleText = [
      personSignal
        ? `人物线取${personSignal.pillarLabel || PILLAR_LABELS[personSignal.pillarKey] || "原局"}${personSignal.branch || personSignal.stem}${personSignal.tenGod ? `（${personSignal.tenGod}）` : ""}`
        : "人物线待补",
      palaceBranch ? `夫妻宫为日支${palaceBranch}` : "夫妻宫待补",
      interactionSignal
        ? `互动线取${interactionSignal.pillarLabel || PILLAR_LABELS[interactionSignal.pillarKey] || "原局"}${interactionSignal.branch || interactionSignal.stem}${interactionSignal.tenGod ? `（${interactionSignal.tenGod}）` : ""}`
        : "互动线待补",
    ].join("；");
    add(
      "spouse",
      `婚恋取用分开看：${roleText}；后续阶段重点复核三层是否在同年承接`,
      "relationship_four_layer_case_map",
      "核对既往对象出现、关系确认和关系改变的年份，人物线、夫妻宫与互动线是否连续同应",
    );
  }
  const dayHarms = harmsOn("day");
  if (dayHarms.length >= 2) {
    const sides = [...new Set(dayHarms.flatMap((item) => otherPillars(item, "day")))]
      .map((key) => PILLAR_LABELS[key]).join("、");
    add(
      "spouse",
      `夫妻宫（日支）被${sides}两头所${[...new Set(dayHarms.map((i) => i.kind))].join("、")}，婚上有反复之象`,
      dayHarms.map((item) => item.evidence).filter(Boolean).join("；"),
      "婚恋中是否有过订而未成、分而复合，或同一类矛盾重演",
    );
  } else if (dayHarms.length === 1) {
    const item = dayHarms[0];
    const side = otherPillars(item, "day").map((key) => PILLAR_LABELS[key]).join("、");
    add(
      "spouse",
      `夫妻宫（日支）被${side}之支所${item.kind}，感情之事有一磨之象`,
      item.evidence,
      "感情推进中是否有过明显的一次波折或反复",
    );
  }

  const dayFuyin = fuyinOn("day");
  if (dayFuyin.length) {
    const sides = [...new Set(dayFuyin.flatMap((item) => otherPillars(item, "day")))];
    add(
      "spouse",
      "日柱伏吟，婚姻家事常一事过两遍，有再确认之象",
      dayFuyin[0].evidence,
      null,
    );
    if (sides.includes("hour")) {
      add("children", "日时伏吟，为子女家事上心，同类之事易重演", dayFuyin[0].evidence, null);
      add("self", "日时伏吟，一件事在心里过两遍才放得下", dayFuyin[0].evidence, null);
    }
  }

  /* 夫妻宫坐星：书上看婚姻第一眼——宫里坐谁（全部相处模式口径，不作吉凶断） */
  const SPOUSE_SEAT_LINES = {
    正印: "夫妻宫坐正印——配偶持重顾家，相处如有长辈之风，重照应",
    偏印: "夫妻宫坐偏印——偏星得正位：配偶有主意、路数别致，相处重理解",
    比肩: "夫妻宫坐比肩——配偶如同辈朋友，平起平坐，也易各执一词",
    劫财: "夫妻宫坐劫财——配偶个性强，家中主导权有得商量",
    食神: "夫妻宫坐食神——配偶性情温和会生活，口福情趣都有",
    伤官: "夫妻宫坐伤官——配偶聪明伶俐话直，相处要让三分",
    正财: "夫妻宫坐正财——配偶务实，婚姻重现实经营",
    偏财: "夫妻宫坐偏财——配偶灵活善经营，家计上有来路",
    正官: "夫妻宫坐正官——配偶有担当讲规矩，家中有其位",
    七杀: "夫妻宫坐七杀——配偶有魄力性子急，家中说话有分量",
  };
  const daySeatGod = String(pillars.day?.branchMainTenGod ?? "");
  if (SPOUSE_SEAT_LINES[daySeatGod]) {
    const seatBonus =
      (gender === "female" && OFFICER_GODS.has(daySeatGod)) ||
      (gender === "male" && WEALTH_GODS.has(daySeatGod))
        ? "（配偶星入宫得位，婚缘有根）"
        : "";
    add(
      "spouse",
      `${SPOUSE_SEAT_LINES[daySeatGod]}${seatBonus}`,
      `日支主气${daySeatGod}`,
      null,
    );
  }

  const spouseGodSet = gender === "male" ? WEALTH_GODS : gender === "female" ? OFFICER_GODS : null;
  if (spouseGodSet) {
    const spouseStar = starPositions(pillars, spouseGodSet);
    const starName = gender === "male" ? "财星（妻星）" : "官星（夫星）";
    if (!spouseStar.visible.length && !spouseStar.hidden.length) {
      /* 配偶星全然不现：兜底断语——看星不如看宫与暗合 */
      add(
        "spouse",
        `${starName}不现于原局——婚缘不由星显，专看夫妻宫动静与岁运引动（此盘看宫不看星）`,
        "原局配偶星无落点",
        null,
      );
    }
    if (spouseStar.visible.length) {
      const spot = spouseStar.visible[0];
      const outer = spot.key === "year" || spot.key === "month";
      add(
        "spouse",
        `${starName}透于${PILLAR_LABELS[spot.key]}干，${outer ? "缘从外来，感情之事摆在明处" : "缘在身边，感情之事贴身"}`,
        `${PILLAR_LABELS[spot.key]}天干${spot.tenGod}`,
        null,
      );
      if (dayStem && spot.stem && stemsCombine(dayStem, spot.stem)) {
        add(
          "spouse",
          `日主与${PILLAR_LABELS[spot.key]}干${spot.tenGod}相合——配偶星是自己合来的，姻缘自求、顾家顾伴之象`,
          `${dayStem}${spot.stem}相合`,
          null,
        );
      }
    } else if (spouseStar.hidden.length) {
      const spot = spouseStar.hidden[0];
      /* 暗合：全盘扫藏支配偶星与任一天干五合＝姻缘有暗线（书法：乙庚暗合取夫，
         余气藏星也算——巳中庚合时干乙即此类） */
      outer:
      for (const hideKey of ["year", "month", "day", "hour"]) {
        const hiddenList = Array.isArray(pillars[hideKey]?.hiddenStems)
          ? pillars[hideKey].hiddenStems
          : [];
        for (const entry of hiddenList) {
          if (!spouseGodSet.has(String(entry?.tenGod ?? ""))) continue;
          const hiddenStarStem = String(entry?.stem ?? "");
          const secretMate = ["year", "month", "day", "hour"]
            .map((key) => ({ key, stem: String(pillars[key]?.stem ?? "") }))
            .find((mate) => mate.stem && mate.key !== hideKey &&
              stemsCombine(mate.stem, hiddenStarStem));
          if (secretMate) {
            add(
              "spouse",
              `${starName}藏于${PILLAR_LABELS[hideKey]}支（${hiddenStarStem}），与${PILLAR_LABELS[secretMate.key]}干${secretMate.stem}暗合——姻缘有暗线牵引，明处未必看得全（候选）`,
              `${secretMate.stem}${hiddenStarStem}暗合`,
              "感情中是否有不摆在明面的缘分或牵扯",
            );
            break outer;
          }
        }
      }
      if (spot.key === "day" && spot.main) {
        /* 配偶星坐夫妻宫主气＝得位，经典好落点，不套“缘分不显”话术 */
        add(
          "spouse",
          `${starName}坐夫妻宫（日支主气）——配偶得位，缘分在身边，婚姻有根基`,
          `日支主气${spot.tenGod}`,
          null,
        );
      } else {
        add(
          "spouse",
          `${starName}藏于${PILLAR_LABELS[spot.key]}支不透，缘分不显于外，须遇引动方成`,
          `${PILLAR_LABELS[spot.key]}支藏${spot.tenGod}`,
          "感情机会是否多由环境变化或旁人引动而来",
        );
      }
    }
  }

  /* ---- 父母家庭：年月柱 ---- */
  const yearMonthHarm = rels.filter((item) => {
    const keys = pillarKeysOf(item);
    return HARM_KINDS.has(item.kind) && keys.includes("year") && keys.includes("month");
  });
  if (yearMonthHarm.length) {
    add(
      "parents",
      `年月相${yearMonthHarm[0].kind}，早年门户有动之象（如家迁、分住、家中格局变动）`,
      yearMonthHarm[0].evidence,
      "早年家里是否有过搬迁、分住两地或家中格局的明显变动",
    );
  }
  if (dayStem && pillars.year?.stem && stemsCombine(dayStem, pillars.year.stem)) {
    add(
      "parents",
      `日主与年干相合，与家里牵连深——得家荫，也受家管`,
      `${dayStem}${pillars.year.stem}相合`,
      "重要选择是否常有家里长辈的参与或牵动",
    );
  }
  const yearFuyin = fuyinOn("year").concat(fuyinOn("month")).filter(
    (item) => {
      const keys = pillarKeysOf(item);
      return keys.includes("year") && keys.includes("month");
    },
  );
  if (yearFuyin.length) {
    add("parents", "年月伏吟，家门之事有重演之象", yearFuyin[0].evidence, null);
  }

  /* ---- 子女：时柱＋子女星 ---- */
  const hourHarms = harmsOn("hour");
  if (hourHarms.length >= 2) {
    add(
      "children",
      "子女宫（时柱）多处受牵，为子女晚辈之事多操心之象",
      hourHarms.map((item) => item.evidence).filter(Boolean).join("；"),
      null,
    );
  }
  const childGodSet = gender === "male" ? OFFICER_GODS : gender === "female" ? OUTPUT_GODS : null;
  if (childGodSet) {
    const childStar = starPositions(pillars, childGodSet);
    if (!childStar.visible.length && childStar.hidden.length) {
      add(
        "children",
        `子女星藏于${PILLAR_LABELS[childStar.hidden[0].key]}支不透，子女缘含蓄，多在责任照拂里体现`,
        `${PILLAR_LABELS[childStar.hidden[0].key]}支藏${childStar.hidden[0].tenGod}`,
        null,
      );
    }
  }

  /* ---- 兄弟同辈／交友：月柱＋比劫 ---- */
  const monthHarms = harmsOn("month");
  if (monthHarms.length >= 2) {
    add(
      "siblings",
      "兄弟宫（月柱）多处受牵，同辈之间聚散有变、远近随事走",
      monthHarms.map((item) => item.evidence).filter(Boolean).join("；"),
      null,
    );
  }
  const peers = starPositions(pillars, PEER_GODS);
  if (peers.visible.length) {
    const spots = peers.visible.map((item) => PILLAR_LABELS[item.key]).join("、");
    add(
      "friends",
      `比劫透于${spots}干，同辈朋友是明面上的力量——帮衬在明处，分夺也在明处`,
      `${spots}透比劫`,
      "重要合作里是否既得过同辈之力、也吃过分利不清的亏",
    );
  }

  /* ---- 财帛：财星落宫＋日主合财＋比劫环伺 ---- */
  const wealthStar = starPositions(pillars, WEALTH_GODS);
  const wealthVisible = wealthStar.visible[0];
  const wealthHidden = wealthStar.hidden[0];
  if (wealthVisible) {
    const outer = wealthVisible.key === "year" || wealthVisible.key === "month";
    add(
      "wealth",
      `财星透于${PILLAR_LABELS[wealthVisible.key]}干，${outer ? "财在公家祖上位——财路从外面、从长辈平台上来" : "财在自家——钱财自己经手自己管"}`,
      `${PILLAR_LABELS[wealthVisible.key]}天干${wealthVisible.tenGod}`,
      null,
    );
    if (dayStem && wealthVisible.stem && stemsCombine(dayStem, wealthVisible.stem)) {
      add(
        "wealth",
        "日主亲合财星——财是自己抓来的，见财肯上手，恋财也顾家",
        `${dayStem}${wealthVisible.stem}相合`,
        null,
      );
    }
  } else if (wealthHidden) {
    add(
      "wealth",
      `财星藏于${PILLAR_LABELS[wealthHidden.key]}支不透，财不露白——积得住，但来得慢`,
      `${PILLAR_LABELS[wealthHidden.key]}支藏${wealthHidden.tenGod}`,
      null,
    );
  }
  if (peers.visible.length >= 1 && !wealthVisible && wealthHidden) {
    add(
      "wealth",
      "比劫透干而财星深藏，财怕分夺——合伙分成的账要先小人后君子",
      "比劫透干、财星藏支",
      "是否有过因合伙、人情把该得的钱让出去的经历",
    );
  }
  if (peers.visible.length >= 1 && wealthVisible) {
    add(
      "wealth",
      "财与比劫并透——明财明劫，钱摆在明处人也盯在明处：借贷、合伙、担保之事要格外分明",
      "比劫与财星同透天干",
      "是否有过被借钱不还、合伙吃亏或钱财被人算计的经历",
    );
  }

  /* ---- 库物已透／在外见根：库开物出（书法：亥从辰出＝库开） ---- */
  const visibleStems = new Set(
    ["year", "month", "hour"]
      .map((key) => String(pillars[key]?.stem ?? ""))
      .filter(Boolean),
  );
  const allBranches = ["year", "month", "day", "hour"]
    .map((key) => String(pillars[key]?.branch ?? ""))
    .filter(Boolean);
  let storageLines = 0;
  for (const key of ["year", "month", "day", "hour"]) {
    if (storageLines >= 2) break;
    const pillarBranch = String(pillars[key]?.branch ?? "");
    const info = STORAGE_INFO[pillarBranch];
    if (!info) continue;
    const hiddenEntry = (Array.isArray(pillars[key]?.hiddenStems) ? pillars[key].hiddenStems : [])
      .find((entry) => String(entry?.stem ?? "") === info.content);
    const contentGod = String(hiddenEntry?.tenGod ?? "");
    const domain = GOD_GROUP_DOMAIN[contentGod] ?? "wealth";
    if (visibleStems.has(info.content)) {
      add(
        domain,
        `原局${PILLAR_LABELS[key]}坐${info.label}，库中${info.content}${contentGod ? `（${contentGod}）` : ""}已透于天干——库不闭锁，此星之事拿得出手、用得上`,
        `${pillarBranch}${info.label}藏${info.content}已透`,
        null,
      );
      storageLines += 1;
    } else if (info.roots.some((root) => allBranches.includes(root))) {
      const rootHit = info.roots.find((root) => allBranches.includes(root));
      add(
        domain,
        `原局${PILLAR_LABELS[key]}坐${info.label}，库中之物在外见${rootHit}根——库开物出之象，所藏${contentGod || "之物"}非死物（候选）`,
        `${pillarBranch}库物见${rootHit}`,
        null,
      );
      storageLines += 1;
    }
  }

  /* ---- 合闭库：库支被合＝库闭物锁（合主闭、冲主开；已透者不论闭） ---- */
  for (const key of ["year", "month", "day", "hour"]) {
    const pillarBranch = String(pillars[key]?.branch ?? "");
    const info = STORAGE_INFO[pillarBranch];
    if (!info || visibleStems.has(info.content)) continue;
    const closer = ["year", "month", "day", "hour"]
      .filter((otherKey) => otherKey !== key)
      .find((otherKey) =>
        inBranchPair(BRANCH_SIX_COMBINE, pillarBranch, String(pillars[otherKey]?.branch ?? "")));
    if (!closer) continue;
    const hiddenEntry = (Array.isArray(pillars[key]?.hiddenStems) ? pillars[key].hiddenStems : [])
      .find((entry) => String(entry?.stem ?? "") === info.content);
    const contentGod = String(hiddenEntry?.tenGod ?? "");
    const domain = GOD_GROUP_DOMAIN[contentGod] ?? "wealth";
    add(
      domain,
      `原局${PILLAR_LABELS[key]}${info.label}被${PILLAR_LABELS[closer]}支合闭——库中${info.content}${contentGod ? `（${contentGod}）` : ""}深藏难出，须逢冲库引动方见（候选）`,
      `${String(pillars[closer]?.branch ?? "")}合${pillarBranch}闭库`,
      null,
    );
    const isSpouseContent =
      (gender === "female" && OFFICER_GODS.has(contentGod)) ||
      (gender === "male" && WEALTH_GODS.has(contentGod));
    if (isSpouseContent) {
      add(
        "spouse",
        `配偶星入${info.label}且库被合闭——缘分锁在库中不显于外，多在冲开库或藏星透出之期方成（候选）`,
        `配偶星${info.content}藏${pillarBranch}库被合`,
        "婚缘是否来得偏晚、或成于某个变动明显的年份",
      );
    }
    break;
  }

  /* ---- 财星暗合：藏支财星与天干五合＝财有暗线（利益不摆明面） ---- */
  wealthSecret:
  for (const hideKey of ["year", "month", "day", "hour"]) {
    const hiddenList = Array.isArray(pillars[hideKey]?.hiddenStems)
      ? pillars[hideKey].hiddenStems : [];
    for (const entry of hiddenList) {
      if (!WEALTH_GODS.has(String(entry?.tenGod ?? ""))) continue;
      const hiddenStem = String(entry?.stem ?? "");
      if (visibleStems.has(hiddenStem)) continue;
      const mate = ["year", "month", "day", "hour"]
        .map((key) => ({ key, stem: String(pillars[key]?.stem ?? "") }))
        .find((candidate) => candidate.stem && candidate.key !== hideKey &&
          stemsCombine(candidate.stem, hiddenStem));
      if (mate) {
        add(
          "wealth",
          `财星藏于${PILLAR_LABELS[hideKey]}支（${hiddenStem}），与${PILLAR_LABELS[mate.key]}干${mate.stem}暗合——财有暗线：不摆明面的财源或利益牵扯（候选）`,
          `${mate.stem}${hiddenStem}暗合`,
          "是否有不便明说的收入来路或利益关联",
        );
        break wealthSecret;
      }
    }
  }

  /* ---- 原局自带驿马／桃花（年支日支三合局双基，候选口径） ---- */
  {
    const bases = [String(pillars.year?.branch ?? ""), String(pillars.day?.branch ?? "")].filter(Boolean);
    let horseDone = false;
    let flowerDone = false;
    for (const base of bases) {
      const groupKey = triadKeyOf(base);
      if (!groupKey) continue;
      const horse = HORSE_BY_GROUP[groupKey];
      const flower = FLOWER_BY_GROUP[groupKey];
      if (!horseDone && allBranches.includes(horse)) {
        add(
          "movement",
          `原局自带驿马（${horse}支在盘）——奔波挪动是命里自带的节奏，动中求财求机`,
          `驿马（${groupKey}见${horse}）`,
          null,
        );
        horseDone = true;
      }
      if (!flowerDone && allBranches.includes(flower)) {
        add(
          "spouse",
          `原局自带桃花（${flower}支在盘）——人缘异性缘天生活络（吉凶随盘定，候选）`,
          `桃花（${groupKey}见${flower}）`,
          null,
        );
        flowerDone = true;
      }
    }
  }

  /* ---- 印禄相随候选：官印相连、印有官护＝印带公家之气 ---- */
  const officerAll = starPositions(pillars, OFFICER_GODS);
  const resourceGods = new Set(["正印", "偏印"]);
  const resourceStar = starPositions(pillars, resourceGods);
  if (resourceStar.visible.length &&
      (officerAll.visible.length || officerAll.hidden.length)) {
    const resSpot = resourceStar.visible[0];
    const offSpot = officerAll.visible[0] ?? officerAll.hidden[0];
    const adjacent =
      Math.abs(PILLAR_INDEX[resSpot.key] - PILLAR_INDEX[offSpot.key]) <= 1;
    const wealthNearRes = starPositions(pillars, WEALTH_GODS).visible
      .some((spot) => Math.abs(PILLAR_INDEX[spot.key] - PILLAR_INDEX[resSpot.key]) <= 1);
    const discount = wealthNearRes ? "；唯财贴印、印气受扰，成色打折" : "";
    add(
      "career",
      adjacent
        ? `官印紧贴成链（官落${PILLAR_LABELS[offSpot.key]}、印透${PILLAR_LABELS[resSpot.key]}）——官生印、印生身，皇粮体制之路成形（印禄相随${discount}）`
        : `官印相连，印有官护——印带公家之气，吃皇粮、进体制有底子（印禄相随候选，须官不破、印不碰财${discount}）`,
      "印星透干且官杀有落点",
      "求学求职中是否体制、编制、大平台的机会更容易落地",
    );
  }

  /* ---- 官禄事业：官星根被伤／官杀落宫 ---- */
  const officerStar = starPositions(pillars, OFFICER_GODS);
  const officerHiddenSpots = officerStar.hidden;
  if (officerHiddenSpots.length && !officerStar.visible.length) {
    const spot = officerHiddenSpots[0];
    const officerBranchHarms = rels.filter(
      (item) =>
        HARM_KINDS.has(item.kind) &&
        pillarKeysOf(item).includes(spot.key) &&
        (Array.isArray(item.members) ? item.members : []).includes(String(pillars[spot.key]?.branch ?? "")),
    );
    if (officerBranchHarms.length) {
      add(
        "career",
        `官星藏于${PILLAR_LABELS[spot.key]}支，其根又被${[...new Set(officerBranchHarms.map((i) => i.kind))].join("、")}——名分之事有磨，该到手的位置易有一波折`,
        officerBranchHarms.map((item) => item.evidence).filter(Boolean).join("；"),
        "工作中是否有过说好的名分、职位或考核出现反复",
      );
    } else {
      add(
        "career",
        `官星藏于${PILLAR_LABELS[spot.key]}支不透，名分晚显——位置要靠实绩慢慢熬出来`,
        `${PILLAR_LABELS[spot.key]}支藏${spot.tenGod}`,
        null,
      );
    }
  }

  /* ---- 疾厄健康：被冲穿之支的主气五行→脏腑保养方向 ---- */
  const harmedBranches = new Map();
  const harmKindsSeen = new Set();
  for (const item of rels) {
    if (!HARM_KINDS.has(item.kind) || item.kind === "刑") continue;
    for (const member of Array.isArray(item.members) ? item.members : []) {
      const element = BRANCH_ELEMENT[member];
      if (element) {
        harmedBranches.set(member, element);
        harmKindsSeen.add(item.kind);
      }
    }
  }
  if (harmedBranches.size) {
    const elements = [...new Set(harmedBranches.values())];
    const organs = elements.map((el) => ELEMENT_ORGAN_HINT[el]).filter(Boolean);
    if (organs.length) {
      add(
        "health",
        `原局${[...harmedBranches.keys()].join("、")}受${[...harmKindsSeen].join("、")}所伤，${elements.join("、")}气受损——${organs.join("；")}是保养上要多留一分心的方向（提示保养方向，非病断）`,
        "受伤地支主气五行对应脏腑",
        null,
      );
    }
  }

  /* ---- 迁移：无冲无马如实说弱 ---- */
  const anyChong = rels.some((item) => item.kind === "冲");
  if (!anyChong) {
    add(
      "movement",
      "原局地支无冲，迁移之象不显——挪动多由现实计划推动，而非命局催动",
      "原局无六冲",
      null,
    );
  }

  /* ---- 福德：合多／伏吟入心 ---- */
  const bondCount = rels.filter((item) => item.kind === "合").length;
  if (bondCount >= 3) {
    add(
      "fortune",
      `原局合象多（${bondCount}处），心思重情面、重牵连——事多绊在人情上`,
      `${bondCount}处合象`,
      null,
    );
  }

  /* ---- 命主自身：日支受伤→身边不宁 ---- */
  if (dayHarms.length) {
    add(
      "self",
      "自坐之支受牵，情绪易被身边人事带动，家里事在心上过",
      dayHarms[0].evidence,
      null,
    );
  }

  return result;
}

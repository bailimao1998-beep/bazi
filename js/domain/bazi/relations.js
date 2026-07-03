const pillarOrder = ["year", "month", "day", "hour"];

const stemCombos = [
  ["天干五合", ["甲", "己"], "土象牵连"],
  ["天干五合", ["乙", "庚"], "金象牵连"],
  ["天干五合", ["丙", "辛"], "水象牵连"],
  ["天干五合", ["丁", "壬"], "木象牵连"],
  ["天干五合", ["戊", "癸"], "火象牵连"],
];

const stemClashes = [
  ["甲", "庚"],
  ["乙", "辛"],
  ["丙", "壬"],
  ["丁", "癸"],
];

const pairBranchRules = [
  ["地支六合", ["子", "丑"], "土象牵连"],
  ["地支六合", ["寅", "亥"], "木象牵连"],
  ["地支六合", ["卯", "戌"], "火象牵连"],
  ["地支六合", ["辰", "酉"], "金象牵连"],
  ["地支六合", ["巳", "申"], "水象牵连"],
  ["地支六合", ["午", "未"], "土象牵连"],
  ["地支六冲", ["子", "午"], "冲动"],
  ["地支六冲", ["丑", "未"], "冲动"],
  ["地支六冲", ["寅", "申"], "冲动"],
  ["地支六冲", ["卯", "酉"], "冲动"],
  ["地支六冲", ["辰", "戌"], "冲动"],
  ["地支六冲", ["巳", "亥"], "冲动"],
  ["地支相刑", ["子", "卯"], "无礼之刑"],
  ["地支六害", ["子", "未"], "暗中牵制（盲派称穿）"],
  ["地支六害", ["丑", "午"], "暗中牵制（盲派称穿）"],
  ["地支六害", ["寅", "巳"], "暗中牵制（盲派称穿）"],
  ["地支六害", ["卯", "辰"], "暗中牵制（盲派称穿）"],
  ["地支六害", ["申", "亥"], "暗中牵制（盲派称穿）"],
  ["地支六害", ["酉", "戌"], "暗中牵制（盲派称穿）"],
  ["地支六破", ["子", "酉"], "破象"],
  ["地支六破", ["卯", "午"], "破象"],
  ["地支六破", ["辰", "丑"], "破象"],
  ["地支六破", ["戌", "未"], "破象"],
  ["地支六破", ["寅", "亥"], "破象"],
  ["地支六破", ["巳", "申"], "破象"],
];

// 半合：三合局中含帝旺（中神）的两支；拱合：长生+墓两支拱中神（中神不现时才成立）。
// 盲派口径细分：长生+中神为生地半合（长生生中神，力量较大）；中神+墓库为墓地半合（墓库助中神，力量次之）。
const halfComboRules = [
  ["地支半合", ["申", "子"], "水局生地半合", "申子辰"],
  ["地支半合", ["子", "辰"], "水局墓地半合", "申子辰"],
  ["地支半合", ["亥", "卯"], "木局生地半合", "亥卯未"],
  ["地支半合", ["卯", "未"], "木局墓地半合", "亥卯未"],
  ["地支半合", ["寅", "午"], "火局生地半合", "寅午戌"],
  ["地支半合", ["午", "戌"], "火局墓地半合", "寅午戌"],
  ["地支半合", ["巳", "酉"], "金局生地半合", "巳酉丑"],
  ["地支半合", ["酉", "丑"], "金局墓地半合", "巳酉丑"],
];

// 暗合：两支藏干成五合（寅丑＝丙辛、午亥＝丁壬、卯申＝乙庚）；子巳藏干戊癸相合，属遥合，力量更弱。
const hiddenComboRules = [
  ["地支暗合", ["寅", "丑"], "寅中丙火与丑中辛金暗合"],
  ["地支暗合", ["午", "亥"], "午中丁火与亥中壬水暗合"],
  ["地支暗合", ["卯", "申"], "卯中乙木与申中庚金暗合"],
  ["地支暗合", ["子", "巳"], "子中癸水与巳中戊土遥合（力量较弱）"],
];

// 天干自合：柱内天干与本柱地支藏干成五合。
const stemSelfCombinePillars = {
  甲午: "甲与午中己土自合（甲己合）",
  丙戌: "丙与戌中辛金自合（丙辛合）",
  丁亥: "丁与亥中壬水自合（丁壬合）",
  戊子: "戊与子中癸水自合（戊癸合）",
  己亥: "己与亥中甲木自合（甲己合）",
  辛巳: "辛与巳中丙火自合（丙辛合）",
  壬午: "壬与午中丁火自合（丁壬合）",
  壬戌: "壬与戌中丁火自合（丁壬合）",
  癸巳: "癸与巳中戊土自合（戊癸合）",
};

// 三合局干扰星：穿或合局中长生位的地支（申子辰见亥、亥卯未见申、寅午戌见丑、巳酉丑见寅）。
const tripleHarmonyDisturbance = {
  申子辰: "亥",
  亥卯未: "申",
  寅午戌: "丑",
  巳酉丑: "寅",
};

const archComboRules = [
  ["地支拱合", ["申", "辰"], "拱子（水局条件）", "子"],
  ["地支拱合", ["亥", "未"], "拱卯（木局条件）", "卯"],
  ["地支拱合", ["寅", "戌"], "拱午（火局条件）", "午"],
  ["地支拱合", ["巳", "丑"], "拱酉（金局条件）", "酉"],
];

const tripleBranchRules = [
  ["地支三合", ["申", "子", "辰"], "水局条件"],
  ["地支三合", ["亥", "卯", "未"], "木局条件"],
  ["地支三合", ["寅", "午", "戌"], "火局条件"],
  ["地支三合", ["巳", "酉", "丑"], "金局条件"],
  ["地支三会", ["寅", "卯", "辰"], "东方木气会聚"],
  ["地支三会", ["巳", "午", "未"], "南方火气会聚"],
  ["地支三会", ["申", "酉", "戌"], "西方金气会聚"],
  ["地支三会", ["亥", "子", "丑"], "北方水气会聚"],
  ["地支三刑", ["寅", "巳", "申"], "刑象"],
  ["地支三刑", ["丑", "戌", "未"], "刑象"],
];

const selfPunishmentBranches = ["辰", "午", "酉", "亥"];
const expectedRelationTypes = [
  "天干五合",
  "地支六合",
  "地支六冲",
  "地支六害",
  "地支三合",
  "地支半合",
  "地支拱合",
  "地支暗合",
  "天干自合",
  "地支三会",
  "地支三刑",
  "地支相刑",
  "地支自刑",
  "地支六破",
  "伏吟",
  "反吟",
  "天克地冲",
];

export function buildBaziRelations(pillars = {}) {
  const items = pillarOrder.map((key) => ({ key, ...pillars[key] })).filter((pillar) => pillar?.stem && pillar?.branch);
  const relations = [];

  for (let leftIndex = 0; leftIndex < items.length; leftIndex += 1) {
    for (let rightIndex = leftIndex + 1; rightIndex < items.length; rightIndex += 1) {
      const left = items[leftIndex];
      const right = items[rightIndex];
      for (const [type, members, effect] of stemCombos) {
        if (sameSet(members, [left.stem, right.stem])) relations.push(createPairRelation(type, members, [left, right], effect));
      }
      for (const [type, members, effect] of pairBranchRules) {
        if (sameSet(members, [left.branch, right.branch])) relations.push(createPairRelation(type, members, [left, right], effect));
      }
      if (left.label === right.label) relations.push(createPairRelation("伏吟", [left.label], [left, right], "同柱重复"));
      if (isStemClash(left.stem, right.stem) && isBranchClash(left.branch, right.branch)) {
        relations.push(createPairRelation("天克地冲", [left.label, right.label], [left, right], "天干相克、地支相冲同见"));
        relations.push(createPairRelation("反吟", [left.label, right.label], [left, right], "天干地支对冲"));
      }
    }
  }

  const chartBranches = new Set(items.map((pillar) => pillar.branch));
  const fullTripleSets = new Set();
  for (const [type, members, effect] of tripleBranchRules) {
    const matched = members.map((branch) => items.find((pillar) => pillar.branch === branch)).filter(Boolean);
    if (matched.length === members.length) {
      const relation = createGroupRelation(type, members, matched, effect);
      if (type === "地支三合") {
        fullTripleSets.add([...members].sort().join(""));
        const disturbance = tripleHarmonyDisturbance[members.join("")];
        if (disturbance) {
          relation.meta = {
            disturbanceBranch: disturbance,
            disturbancePresent: chartBranches.has(disturbance),
          };
          if (chartBranches.has(disturbance)) {
            relation.evidence += `另注意：原局见${disturbance}为此局干扰星，不解局但主做事多阻、易犯小人，需结合柱位复核。`;
          }
        }
      }
      relations.push(relation);
    }
  }
  for (let leftIndex = 0; leftIndex < items.length; leftIndex += 1) {
    for (let rightIndex = leftIndex + 1; rightIndex < items.length; rightIndex += 1) {
      const left = items[leftIndex];
      const right = items[rightIndex];
      for (const [type, members, effect, fullSet] of halfComboRules) {
        // 三合三支齐全时按成局报，不再重复报半合。
        if (fullTripleSets.has([...fullSet].sort().join(""))) continue;
        if (sameSet(members, [left.branch, right.branch])) relations.push(createPairRelation(type, members, [left, right], effect));
      }
      for (const [type, members, effect, middleBranch] of archComboRules) {
        // 拱合要求中神不现于原局。
        if (chartBranches.has(middleBranch)) continue;
        if (sameSet(members, [left.branch, right.branch])) relations.push(createPairRelation(type, members, [left, right], effect));
      }
      for (const [type, members, effect] of hiddenComboRules) {
        if (sameSet(members, [left.branch, right.branch])) relations.push(createPairRelation(type, members, [left, right], effect));
      }
    }
  }

  // 天干自合：柱内天干与本柱地支藏干成五合，单柱即成立。
  for (const pillar of items) {
    const note = stemSelfCombinePillars[pillar.label];
    if (note) {
      relations.push(createRelation(
        "天干自合",
        [pillar.label],
        [pillar],
        note,
        `${pillar.role}${pillar.label}：${note}，天干与坐下藏干自相牵连；所合十神代表的事项与命主贴身绑定，得失需看体用力量对比。`,
      ));
    }
  }

  for (const branch of selfPunishmentBranches) {
    const matched = items.filter((pillar) => pillar.branch === branch);
    if (matched.length >= 2) relations.push(createGroupRelation("地支自刑", [branch], matched, "同支自刑"));
  }

  return dedupeRelations(relations);
}

export function summarizeRelationCompleteness(relations = []) {
  const existing = [...new Set(relations.map((relation) => relation.type))];
  const missing = expectedRelationTypes.filter((type) => !existing.includes(type));
  return {
    existing,
    missing,
    notes: [
      existing.length
        ? `已列出${existing.join("、")}等结构关系，后续取象需结合柱位、月令与岁运触发。`
        : "当前基础盘未列出明显干支关系，后续仍需结合岁运触发复核。",
      missing.length ? `未见或未成组的关系：${missing.join("、")}。` : "常用关系类型均已有命中记录。",
    ],
  };
}

function createPairRelation(type, members, pair, effect) {
  return createRelation(type, members, pair, effect, pairEvidence(type, members, pair, effect));
}

function createGroupRelation(type, members, group, effect) {
  return createRelation(type, members, group, effect, groupEvidence(type, members, group, effect));
}

function createRelation(type, members, pillars, effect, evidence) {
  return {
    type,
    members,
    pillars: pillars.map((pillar) => pillar.role),
    ganzhi: pillars.map((pillar) => pillar.label),
    effect,
    evidence,
    confidence: "medium",
    needVerify: ["干支关系只作为结构观察点，具体作用需要结合柱位、月令、透干、根气与岁运验证。"],
  };
}

function pairEvidence(type, members, [left, right], effect) {
  const prefix = `${left.role}${left.label} 与 ${right.role}${right.label}`;
  if (type === "地支半合") return `${prefix}：见${members.join("")}半合（${effect}），有牵连聚合之象；生地半合长生生中神力量较大，墓地半合为墓库相助力量次之。`;
  if (type === "地支暗合") return `${prefix}：见${members.join("")}暗合（${effect}），为藏干私下牵连，紧密性强、行事偏于台面之下；以此取财官得之较易，但常有表里不一之象。`;
  if (type === "地支拱合") return `${prefix}：见${members.join("")}${effect}，中神不现而虚拱，岁运补齐中神时更值得关注。`;
  if (type.includes("合")) return `${prefix}：见${members.join("")}${type}，有合象、牵连、合绊之象，偏向${effect}。`;
  if (type.includes("冲") || type === "反吟" || type === "天克地冲") return `${prefix}：见${type}，主变化、拉扯与位置调整。`;
  if (type.includes("刑")) return `${prefix}：见${members.join("")}相刑（${effect}），主摩擦、规则压力与内耗。`;
  if (type.includes("害") || type.includes("穿")) return `${prefix}：见${members.join("")}${type}，主暗中牵制、互动不顺或穿害之象。`;
  if (type.includes("破")) return `${prefix}：见${members.join("")}${type}，主破损、松动、反复之象。`;
  if (type === "伏吟") return `${prefix}：同一干支重复为伏吟，主主题重复、原地盘桓之象。`;
  return `${prefix}：见${members.join("")}${type}，作为基础结构观察点。`;
}

function groupEvidence(type, members, group, effect) {
  return `${group.map((pillar) => `${pillar.role}${pillar.label}`).join("、")}：地支成${members.join("")}${type}，提示${effect}。`;
}

function sameSet(left, right) {
  return left.length === right.length && left.every((item) => right.includes(item));
}

function isStemClash(left, right) {
  return stemClashes.some((pair) => sameSet(pair, [left, right]));
}

function isBranchClash(left, right) {
  return pairBranchRules.some(([type, members]) => type === "地支六冲" && sameSet(members, [left, right]));
}

function dedupeRelations(relations) {
  const seen = new Set();
  return relations.filter((relation) => {
    const key = `${relation.type}|${relation.members.join("")}|${relation.pillars.join("")}|${relation.ganzhi.join("")}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

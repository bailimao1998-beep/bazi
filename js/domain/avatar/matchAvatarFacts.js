/*
 * 事实匹配引擎（确定性、零AI）：识图AI输出的结构化画面事实 →
 *   ① 对照物象词库命中书库物体规则（附画面依据与九宫位）
 *   ② 本地核验领域断语的视觉条件（palace/palaceBroken/distribution/surroundedBy），
 *      替代原第二轮AI核验——匹配全部发生在本地数据库。
 * 口径：宁缺勿滥；求不出的条件一律视为不成立。
 */
import { AVATAR_RULE_PACK } from "../../generated/avatarRuleBundle.js";
import { AVATAR_FACT_LEXICON } from "./avatarFactLexicon.js";
import {
  computeTenGodShares,
  evaluateDomainCondition,
  resolveTaijiPoint,
  tenGodOfElement,
} from "./buildAvatarLocalReport.js";
import { isMonochromeAvatar } from "./avatarColorAnalysis.js";

const GUA_GRID = ["巽", "离", "坤", "震", "中宫", "兑", "艮", "坎", "乾"];
const ELEMENT_CONTROLS = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
const POINT_DELTA = {
  上: [-1, 0], 下: [1, 0], 左: [0, -1], 右: [0, 1],
  左上: [-1, -1], 右上: [-1, 1], 左下: [1, -1], 右下: [1, 1],
};
/* 物体位置未知（跨区）时，按指向直接取画面对应边角 */
const POINT_TO_GUA = {
  上: "离", 下: "坎", 左: "震", 右: "兑",
  左上: "巽", 右上: "坤", 左下: "艮", 右下: "乾",
};
const BROKEN_OBJECT_STATES = new Set(["残缺", "破损", "裂开", "缺口", "豁口", "枯黄", "枯萎", "凌乱", "暗淡"]);
const CLASH_OBJECT_NAMES = ["枪", "炮", "刀", "剑", "斧", "柱", "杆", "箭"];

/* ---------- 工具 ---------- */

function guaIndex(gua) {
  return GUA_GRID.indexOf(gua);
}

/* 物体指向的目标宫：已知所在宫则取相邻宫，否则按指向取画面边角宫 */
export function targetZoneOf(object = {}) {
  const delta = POINT_DELTA[object.point];
  if (!delta) return "";
  const index = guaIndex(object.zone);
  if (index < 0) return POINT_TO_GUA[object.point] ?? "";
  const row = Math.floor(index / 3) + delta[0];
  const col = (index % 3) + delta[1];
  if (row < 0 || row > 2 || col < 0 || col > 2) return "";
  return GUA_GRID[row * 3 + col];
}

function zoneNeighbors(gua) {
  const index = guaIndex(gua);
  if (index < 0) return [];
  const row = Math.floor(index / 3);
  const col = index % 3;
  const neighbors = [];
  for (let dr = -1; dr <= 1; dr += 1) {
    for (let dc = -1; dc <= 1; dc += 1) {
      if (!dr && !dc) continue;
      const r = row + dr;
      const c = col + dc;
      if (r >= 0 && r <= 2 && c >= 0 && c <= 2) neighbors.push(GUA_GRID[r * 3 + c]);
    }
  }
  return neighbors;
}

const describeObject = (object) =>
  [
    object.pos && object.pos !== "跨区" ? `${object.pos}` : "",
    object.color !== "不明" ? object.color : "",
    object.name,
    object.count > 1 ? `×${object.count}` : "",
    object.state?.length ? `（${object.state.join("、")}）` : "",
  ].filter(Boolean).join("");

/* ---------- ① 物象规则匹配 ---------- */

function objectSatisfies(object, cond = {}) {
  if (cond.name && !cond.name.some((word) => object.name.includes(word))) return false;
  if (cond.forbidName && cond.forbidName.some((word) => object.name.includes(word))) return false;
  if (cond.shape && !cond.shape.includes(object.shape)) return false;
  if (cond.color && !cond.color.includes(object.color)) return false;
  if (cond.state && !cond.state.some((state) => object.state.includes(state))) return false;
  if (cond.forbidState && cond.forbidState.some((state) => object.state.includes(state))) return false;
  if (cond.zone && !cond.zone.includes(object.zone)) return false;
  if (cond.point && !cond.point.includes(object.point)) return false;
  if (cond.targetZone && !cond.targetZone.includes(targetZoneOf(object))) return false;
  if (cond.minCount && object.count < cond.minCount) return false;
  if (cond.maxCount && object.count > cond.maxCount) return false;
  return true;
}

/* 色彩测量条件：{element,min,max,minDark,maxDark} 或 {brightMin,brightMax}（整图明暗） */
function colorCondSatisfies(cond, colorAnalysis) {
  if (!colorAnalysis) return false;
  if (cond.brightMin !== undefined && Number(colorAnalysis.brightness ?? 0) < cond.brightMin) return false;
  if (cond.brightMax !== undefined && Number(colorAnalysis.brightness ?? 1) > cond.brightMax) return false;
  if (cond.element) {
    const share = Number(colorAnalysis.elementShares?.[cond.element] ?? 0);
    if (cond.min !== undefined && share < cond.min) return false;
    if (cond.max !== undefined && share > cond.max) return false;
    const dark = Number(colorAnalysis.elementDarkShares?.[cond.element] ?? 0);
    if (cond.minDark !== undefined && dark < cond.minDark) return false;
    if (cond.maxDark !== undefined && dark > cond.maxDark) return false;
  }
  return true;
}

function describeColorCond(cond, colorAnalysis) {
  if (cond.element) {
    const share = Math.round(Number(colorAnalysis?.elementShares?.[cond.element] ?? 0) * 100);
    return `${cond.element}色占${share}%`;
  }
  return `整图亮度${Math.round(Number(colorAnalysis?.brightness ?? 0) * 100)}%`;
}

function personSatisfies(person = {}, cond = {}) {
  if (cond.present === true && !person.present) return false;
  for (const field of ["pose", "face", "hair", "wear"]) {
    if (cond[field] && !cond[field].some((tag) => (person[field] ?? []).includes(tag))) return false;
  }
  for (const [field, tag] of cond.requireAll ?? []) {
    if (!(person[field] ?? []).includes(tag)) return false;
  }
  return true;
}

function sceneSatisfies(facts, cond = {}, colorAnalysis = null) {
  if (cond.kind && !cond.kind.includes(facts.kind)) return false;
  if (cond.time && facts.time !== cond.time) return false;
  if (cond.quality && facts.quality !== cond.quality) return false;
  if (cond.tone && !cond.tone.includes(facts.sceneTone)) return false;
  if (cond.dark === true) {
    const dark = colorAnalysis
      ? colorAnalysis.yinYang === "阴" && Number(colorAnalysis.brightness ?? 0.5) < 0.45
      : false;
    if (!dark) return false;
  }
  return true;
}

function matchVariant(variant, facts, colorAnalysis, matchContext = {}) {
  if (variant.gender && variant.gender !== matchContext.gender) return null;
  if (variant.ownPhoto !== undefined && Boolean(variant.ownPhoto) !== Boolean(matchContext.ownPhoto)) return null;
  if (variant.scene && !sceneSatisfies(facts, variant.scene, colorAnalysis)) return null;
  if (variant.person && !personSatisfies(facts.person, variant.person)) return null;
  if (variant.color && !variant.color.every((cond) => colorCondSatisfies(cond, colorAnalysis))) return null;
  let matchedObject = null;
  let secondObject = null;
  if (variant.obj) {
    matchedObject = facts.objects.find((object) => objectSatisfies(object, variant.obj));
    if (!matchedObject) return null;
  }
  if (variant.obj2) {
    secondObject = facts.objects.find(
      (object) => object !== matchedObject
        && objectSatisfies(object, variant.obj2)
        && (!variant.obj2.sameZone || object.zone === matchedObject?.zone),
    );
    if (!secondObject) return null;
  }
  let customEvidence = "";
  if (variant.custom) {
    customEvidence = variant.custom({ facts, colorAnalysis, ...matchContext }) || "";
    if (!customEvidence) return null;
  }
  const evidenceBits = [];
  if (matchedObject) evidenceBits.push(describeObject(matchedObject));
  if (secondObject) evidenceBits.push(describeObject(secondObject));
  if (variant.person) {
    const tags = ["pose", "face", "hair", "wear"]
      .flatMap((field) => (variant.person[field] ?? []).filter((tag) => (facts.person[field] ?? []).includes(tag)));
    if (tags.length) evidenceBits.push(`人物：${[...new Set(tags)].join("、")}`);
  }
  for (const cond of variant.color ?? []) evidenceBits.push(describeColorCond(cond, colorAnalysis));
  if (customEvidence) evidenceBits.push(customEvidence);
  if (variant.scene?.dark) evidenceBits.push("整体色调阴暗");
  if (variant.scene?.kind) evidenceBits.push(`主体类型：${facts.kind}`);
  return {
    evidence: evidenceBits.join("；").slice(0, 90),
    zone: matchedObject?.zone ?? "",
    factObject: matchedObject
      ? {
        name: matchedObject.name,
        color: matchedObject.color,
        state: [...(matchedObject.state ?? [])],
        shape: matchedObject.shape,
      }
      : null,
  };
}

/* 事实 → 书库物象规则命中列表 [{id, evidence, zone}] */
export function matchAvatarObjectRules(facts, { colorAnalysis = null, gender = "male", ownPhoto = false, currentYear = new Date().getFullYear() } = {}) {
  if (!facts) return [];
  const zones = zoneByGua(colorAnalysis);
  const matchContext = { gender, ownPhoto, currentYear, zones };
  const matches = [];
  for (const rule of AVATAR_RULE_PACK.objects.rules) {
    const spec = AVATAR_FACT_LEXICON[rule.id];
    if (!spec) continue;
    for (const variant of spec.variants ?? []) {
      const hit = matchVariant(variant, facts, colorAnalysis, matchContext);
      if (hit) {
        matches.push({
          id: rule.id,
          evidence: hit.evidence,
          ...(hit.zone ? { zone: hit.zone } : {}),
          ...(hit.factObject ? { factObject: hit.factObject } : {}),
        });
        break;
      }
    }
  }
  return matches;
}

/* ---------- 宫位煞扫描（jiugong.palaceHazards 落地） ---------- */

const HAZARD_DOOR_WINDOW = ["门", "窗"];
const HAZARD_SWITCH = ["开关", "插座", "停车牌"];

/*
 * 按书库 palaceHazards 清单扫描每宫的煞：尖锐物/物体冲、门窗破旺气、
 * 开关插座、十字符号、枯黄破败、暗影、色克宫。返回 {宫: [{hazard, evidence}]}。
 */
export function scanPalaceHazards({ facts = null, colorAnalysis = null } = {}) {
  const zones = zoneByGua(colorAnalysis);
  const result = {};
  const add = (gua, hazard, evidence) => {
    if (!gua || !GUA_GRID.includes(gua)) return;
    (result[gua] ??= []).push({ hazard, evidence });
  };
  for (const object of facts?.objects ?? []) {
    const target = targetZoneOf(object);
    const sharp = object.shape === "尖锐" || CLASH_OBJECT_NAMES.some((word) => object.name.includes(word));
    if (sharp && target) add(target, "尖角煞/物体冲", `${describeObject(object)}冲入`);
    if (HAZARD_DOOR_WINDOW.some((word) => object.name.includes(word)) && object.zone) {
      add(object.zone, "门窗破旺气", describeObject(object));
    }
    if (HAZARD_SWITCH.some((word) => object.name.includes(word)) && object.zone) {
      add(object.zone, "开关/插座符号", describeObject(object));
    }
    if ((object.shape === "十字形" || object.name.includes("十字")) && object.zone) {
      add(object.zone, "十字符号（医院/手术/伤灾之象）", describeObject(object));
    }
    if (object.zone && object.state.some((state) => ["枯黄", "枯萎", "破损", "残缺", "裂开"].includes(state))) {
      add(object.zone, "枯败/破损", describeObject(object));
    }
  }
  const monochrome = isMonochromeAvatar(colorAnalysis);
  const overallBright = Number(colorAnalysis?.brightness ?? 0.5) >= 0.45;
  for (const gua of GUA_GRID) {
    const zone = zones[gua];
    if (!zone) continue;
    const palaceElement = palaceElementOf(gua);
    if (!monochrome && zone.dominantElement && ELEMENT_CONTROLS[zone.dominantElement] === palaceElement) {
      add(gua, "色克宫", `${zone.dominantElement}克${palaceElement}`);
    }
    if (overallBright && Number(zone.darkShare ?? 0) >= 0.6) {
      add(gua, "暗影", `暗色占${Math.round(zone.darkShare * 100)}%`);
    }
  }
  return result;
}

/* ---------- ② 领域规则视觉条件本地核验 ---------- */

function godElements(taijiElement, god) {
  return ["金", "木", "水", "火", "土"].filter((element) => tenGodOfElement(taijiElement, element) === god);
}

function zoneByGua(colorAnalysis) {
  const map = {};
  (colorAnalysis?.zones ?? []).forEach((zone, index) => {
    map[GUA_GRID[index]] = zone;
  });
  return map;
}

/*
 * 少数书条的文字前提比结构化 condition 更严：不能把“中宫有红色”当成
 * “红色女孩”，也不能把“坤宫有印色”当成“黄色画”。这些条目只有取得
 * 对应的画面事实才允许进入领域断语。
 */
function strictRuleFactEvidence(ruleId, { facts, gender }) {
  const objects = facts?.objects ?? [];
  if (ruleId === "av_mar_red_meat_girl_center") {
    const personIsFemale = facts?.person?.present && facts.person.gender === "女";
    const redFemale = objects.find((object) =>
      object.zone === "中宫"
      && ["红", "粉"].includes(object.color)
      && /女孩|女子|女性|女人|人物/.test(object.name),
    );
    return personIsFemale && redFemale
      ? `中央可见${describeObject(redFemale)}，且人物识别为女性`
      : "";
  }
  if (ruleId === "av_prop_kun_yellow_study_certificate") {
    const yellowPicture = objects.find((object) =>
      object.zone === "坤"
      && ["黄", "金黄"].includes(object.color)
      && /画|相框/.test(object.name),
    );
    return yellowPicture ? `右上可见${describeObject(yellowPicture)}` : "";
  }
  if (ruleId === "av_mar_officer_around_suitors") {
    return gender === "female" ? "女命官色环布条件已进入核验" : "";
  }
  return null;
}

const DISABLED_COLOR_ONLY_DOMAIN_RULES = new Set([
  /* 颜色不上图只能说明头像里的感情象意弱，不能单独推出现实关系变化。 */
  "av_mar_spouse_color_absent",
]);

/* 颜色态属于第一层的颜色/九宫直断，不应伪装成第二层“特殊物象”。 */
const COLOR_ONLY_OBJECT_RULE_IDS = new Set([
  "obj_color_bright_pure",
  "obj_yellow_theme_print_male",
]);

function zoneShare(zone, elements) {
  return elements.reduce((sum, element) => sum + Number(zone?.elementShares?.[element] ?? 0), 0);
}

function palaceElementOf(gua) {
  const palace = (AVATAR_RULE_PACK.jiugong.palaces ?? []).find((item) => item.gua === gua);
  return String(palace?.wuxing ?? "").slice(-1);
}

/*
 * “宫位破损”是领域断语的高风险前提，必须有看得见的破损物或尖锐物冲入。
 * 色克宫、局部暗色仅能说明该格的色彩主题，不足以直接推到婚恋、父母等
 * 现实事件；它们仍会留在九宫颜色说明中，但不在这里放行领域规则。
 */
function palaceBrokenEvidence(gua, { facts }) {
  for (const object of facts?.objects ?? []) {
    if (object.zone === gua && object.state.some((state) => BROKEN_OBJECT_STATES.has(state))) {
      return `${gua}宫内${describeObject(object)}`;
    }
    const clashing = object.shape === "尖锐" || CLASH_OBJECT_NAMES.some((word) => object.name.includes(word));
    if (clashing && targetZoneOf(object) === gua) {
      return `${describeObject(object)}冲向${gua}宫`;
    }
  }
  return "";
}

function evaluatePalaceBroken(value, context) {
  const { facts } = context;
  if (value === "头/乾") {
    if ((facts?.person?.face ?? []).includes("缺头部")) return "人物头部残缺";
    return palaceBrokenEvidence("乾", context);
  }
  if (value === "乾坤受冲") {
    for (const object of facts?.objects ?? []) {
      const clashing = object.shape === "尖锐" || CLASH_OBJECT_NAMES.some((word) => object.name.includes(word));
      const target = targetZoneOf(object);
      if (clashing && (target === "乾" || target === "坤")) return `${describeObject(object)}冲向${target}宫`;
    }
    return "";
  }
  if (GUA_GRID.includes(value)) return palaceBrokenEvidence(value, context);
  return "";
}

/*
 * palace 条件按规则语义分流：
 * ① 条件带十神（如"女官居中宫"）→ 判该十神之色在此宫的占比；
 * ② 条件带 object → 该物象确实落在此宫；
 * ③ 都没有 → 规则正文"→"前的画面前提里必须点名某物，且该物落在此宫
 *   （防止"宫里有任意东西"就放行）。
 */
function evaluatePalace(value, condition, context, ruleText = "") {
  if (!GUA_GRID.includes(value)) return ""; /* "流年"等应期条件本地不判 */
  const god = String(condition.tenGod ?? condition.tenGodStrong ?? "").split("/")[0];
  if (god) {
    const elements = godElements(context.taijiElement, god);
    const share = zoneShare(context.zones[value], elements);
    return share >= 0.25 ? `${god}之色在${value}宫占${Math.round(share * 100)}%` : "";
  }
  const words = String(condition.object ?? "").split("/").filter(Boolean);
  const qualifier = String(ruleText).split("→")[0];
  const nameFits = (name) =>
    words.length ? words.some((word) => name.includes(word)) : name && qualifier.includes(name);
  for (const object of context.facts?.objects ?? []) {
    if (object.zone === value && nameFits(object.name)) {
      return `${value}宫内可见${describeObject(object)}`;
    }
  }
  for (const match of context.matchedObjectRules ?? []) {
    if (match.zone === value && nameFits(String(match.object ?? ""))) {
      return `已命中物象"${match.object}"落${value}宫`;
    }
  }
  return "";
}

function starZones(zones, elements, threshold) {
  return GUA_GRID.filter((gua) => zoneShare(zones[gua], elements) >= threshold);
}

/* 连通块划分（8邻域）：星色"被分割"须成两块以上，铺满全图=一整块不算分割 */
function connectedComponents(guas) {
  const pending = new Set(guas);
  const components = [];
  while (pending.size) {
    const seed = pending.values().next().value;
    pending.delete(seed);
    const component = [seed];
    const queue = [seed];
    while (queue.length) {
      const current = queue.pop();
      for (const neighbor of zoneNeighbors(current)) {
        if (pending.has(neighbor)) {
          pending.delete(neighbor);
          component.push(neighbor);
          queue.push(neighbor);
        }
      }
    }
    components.push(component);
  }
  return components;
}

function evaluateDistribution(value, context) {
  const { zones, colorAnalysis, tenGodShares, tenGodDarkRatio, starGod, starElements, facts } = context;
  const pct = (share) => `${Math.round(share * 100)}%`;
  switch (value) {
    case "配偶星不上图": {
      const share = tenGodShares[starGod] ?? 0;
      return share < 0.02 ? `配偶星${starGod}之色仅占${pct(share)}，图上不现` : "";
    }
    case "配偶星色暗淡": {
      const share = tenGodShares[starGod] ?? 0;
      return share >= 0.05 && tenGodDarkRatio(starGod) > 0.6
        ? `配偶星${starGod}之色暗色占${pct(tenGodDarkRatio(starGod))}`
        : "";
    }
    case "配偶星被分割":
    case "配偶星一分为二": {
      const strong = starZones(zones, starElements, 0.22);
      const components = connectedComponents(strong);
      if (components.length >= 2) {
        return `配偶星色分成${components.length}块（${components.map((component) => component.join("")).join(" 与 ")}）`;
      }
      return "";
    }
    case "星色多区域分布": {
      const present = starZones(zones, starElements, 0.15);
      const components = connectedComponents(present);
      /* 铺满全图=一整片主色，不算"多区域"；须成多个分离色块 */
      return present.length >= 4 && components.length >= 2
        ? `配偶星色成${components.length}处分布（${present.join("、")}）`
        : "";
    }
    case "多处浅色": {
      const light = GUA_GRID.filter((gua) => {
        const share = zoneShare(zones[gua], starElements);
        return share >= 0.08 && share <= 0.3 && Number(zones[gua]?.brightness ?? 0) >= 0.5;
      });
      return light.length >= 3 ? `星色浅淡分布于${light.join("、")}` : "";
    }
    case "多处少量": {
      const sparse = GUA_GRID.filter((gua) => {
        const share = zoneShare(zones[gua], starElements);
        return share >= 0.05 && share <= 0.15;
      });
      return sparse.length >= 3 ? `星色少量散布于${sparse.join("、")}` : "";
    }
    case "官财两色混合粘连": {
      const officerElements = godElements(context.taijiElement, "官杀");
      const wealthElements = godElements(context.taijiElement, "财");
      const mixed = GUA_GRID.filter((gua) =>
        zoneShare(zones[gua], officerElements) >= 0.2 && zoneShare(zones[gua], wealthElements) >= 0.2);
      return mixed.length ? `官、财两色在${mixed.join("、")}区混合粘连` : "";
    }
    case "病态红": {
      const fireShare = Number(colorAnalysis?.elementShares?.火 ?? 0);
      const fireDark = Number(colorAnalysis?.elementDarkShares?.火 ?? 0);
      return fireShare >= 0.12 && fireDark >= 0.6 ? `红色占${pct(fireShare)}且暗红为主（暗色占${pct(fireDark)}）` : "";
    }
    case "财印分居两区": {
      const wealthElements = godElements(context.taijiElement, "财");
      const sealElements = godElements(context.taijiElement, "印");
      const wealthGuas = starZones(zones, wealthElements, 0.3);
      const sealGuas = starZones(zones, sealElements, 0.3);
      const overlap = GUA_GRID.some((gua) =>
        zoneShare(zones[gua], wealthElements) >= 0.15 && zoneShare(zones[gua], sealElements) >= 0.15);
      if (wealthGuas.length && sealGuas.length && !overlap) {
        return `财色居${wealthGuas[0]}、印色居${sealGuas[0]}，两色分区`;
      }
      return "";
    }
    case "虚幻模糊":
      return facts?.quality === "模糊" ? "画面整体虚幻模糊" : "";
    default:
      return "";
  }
}

function evaluateSurroundedBy(value, context) {
  const { zones, colorAnalysis, starElements, taijiElement } = context;
  switch (value) {
    case "配偶星被比肩包围":
    case "比劫/水": {
      const peerElements = value === "比劫/水"
        ? [...new Set([...godElements(taijiElement, "比劫"), "水"])]
        : godElements(taijiElement, "比劫");
      const cores = starZones(zones, starElements, 0.25);
      for (const core of cores) {
        const neighbors = zoneNeighbors(core);
        /* 包围=邻区比肩旺且星色几乎断绝；星色自身蔓延到邻区就谈不上被围 */
        const surrounded = neighbors.filter((gua) =>
          zoneShare(zones[gua], peerElements) >= 0.4 && zoneShare(zones[gua], starElements) < 0.1);
        if (neighbors.length && surrounded.length >= Math.max(3, Math.ceil(neighbors.length * 0.6))) {
          return `配偶星色所在${core}区被比肩之色包围（${surrounded.join("、")}）`;
        }
      }
      return "";
    }
    case "水冲土官": {
      const waterShare = Number(colorAnalysis?.elementShares?.水 ?? 0);
      const earthShare = Number(colorAnalysis?.elementShares?.土 ?? 0);
      return waterShare >= 0.35 && earthShare >= 0.03 && earthShare <= 0.2
        ? `水色成势（${Math.round(waterShare * 100)}%）而土官仅${Math.round(earthShare * 100)}%，旺水冲土`
        : "";
    }
    case "官色四周": {
      const officerElements = godElements(taijiElement, "官杀");
      const border = GUA_GRID.filter((gua) => gua !== "中宫");
      const present = border.filter((gua) => zoneShare(zones[gua], officerElements) >= 0.12);
      return present.length >= 6 ? `官色环布四周（${present.length}/8区可见）` : "";
    }
    default:
      return ""; /* "夹克"等本地无法客观核验 */
  }
}

/*
 * 领域规则本地核验：扫描全部领域规则——
 * 本地键（性别/头像类型/十神/明暗/物象）先过，再核验视觉键；全部成立才放行。
 * 返回 [{id, evidence}]，供 buildAvatarLocalReport 的 verifiedDomainRuleIds 使用。
 */
export function verifyAvatarDomainRules({
  facts = null,
  colorAnalysis = null,
  gender = "male",
  ownPhoto = false,
  matchedObjectRules = [],
} = {}) {
  const taiji = resolveTaijiPoint({ gender, ownPhoto });
  if (!taiji || !colorAnalysis) return [];
  const tenGodShares = computeTenGodShares(taiji.element, colorAnalysis.elementShares ?? {});
  const zones = zoneByGua(colorAnalysis);
  const factObjectNames = (facts?.objects ?? []).map((object) => object.name);
  const matchedNames = matchedObjectRules.map((match) => String(match.object ?? ""));
  const localContext = {
    gender,
    ownPhoto,
    yinYang: colorAnalysis.yinYang ?? "",
    tenGodShares,
    selectedObjectNames: [...matchedNames, ...factObjectNames],
  };
  const starGod = gender === "female" ? "官杀" : "财";
  const tenGodDarkRatio = (god) => {
    const elements = godElements(taiji.element, god);
    let share = 0;
    let dark = 0;
    for (const element of elements) {
      const elementShare = Number(colorAnalysis.elementShares?.[element] ?? 0);
      share += elementShare;
      dark += elementShare * Number(colorAnalysis.elementDarkShares?.[element] ?? 0);
    }
    return share > 0 ? dark / share : 0;
  };
  const visualContext = {
    facts,
    zones,
    colorAnalysis,
    tenGodShares,
    tenGodDarkRatio,
    taijiElement: taiji.element,
    starGod,
    starElements: godElements(taiji.element, starGod),
    matchedObjectRules,
  };

  const verified = [];
  for (const domain of Object.values(AVATAR_RULE_PACK.domains.domains ?? {})) {
    for (const rule of domain.rules ?? []) {
      if (DISABLED_COLOR_ONLY_DOMAIN_RULES.has(rule.id)) continue;
      const condition = rule.condition ?? {};
      const keys = Object.keys(condition);
      const visualKeys = keys.filter((key) => ["palace", "palaceBroken", "distribution", "surroundedBy"].includes(key));
      if (!visualKeys.length) continue; /* 纯本地键规则由 buildAvatarLocalReport 直接求值 */

      /* 本地键先过（object 键对照命中物象与事实物体名） */
      const localOnly = Object.fromEntries(keys
        .filter((key) => !visualKeys.includes(key))
        .map((key) => [key, condition[key]]));
      if (Object.keys(localOnly).length && evaluateDomainCondition(localOnly, localContext) !== true) continue;

      /* 视觉键逐一核验，全部给出画面证据才成立 */
      const strictFact = strictRuleFactEvidence(rule.id, { facts, gender });
      if (strictFact === "") continue;
      const evidences = strictFact ? [strictFact] : [];
      let pass = true;
      for (const key of visualKeys) {
        let evidence = "";
        if (key === "palace") evidence = evaluatePalace(condition.palace, condition, visualContext, rule.text);
        else if (key === "palaceBroken") evidence = evaluatePalaceBroken(condition.palaceBroken, visualContext);
        else if (key === "distribution") evidence = evaluateDistribution(condition.distribution, visualContext);
        else if (key === "surroundedBy") evidence = evaluateSurroundedBy(condition.surroundedBy, visualContext);
        if (!evidence) {
          pass = false;
          break;
        }
        evidences.push(evidence);
      }
      if (pass) verified.push({ id: rule.id, evidence: evidences.join("；").slice(0, 100) });
    }
  }
  return verified;
}

/* ---------- 亮物位置本地纠偏 ---------- */

const GUA_TO_POSITION = {
  巽: "左上", 离: "上中", 坤: "右上",
  震: "左中", 中宫: "中央", 兑: "右中",
  艮: "左下", 坎: "下中", 乾: "右下",
};
const BRIGHT_OBJECT_NAME = /月牙|月亮|弯月|残月|新月|太阳|灯|烛火/;
const BRIGHT_OBJECT_COLORS = new Set(["白", "黄", "金黄", "不明"]);

/*
 * 识图AI最易报错的是九分格位置。对月亮/太阳/灯这类"暗图中的独立亮物"，
 * 用像素亮斑实测（colorAnalysis.brightSpot）覆盖AI报的位置；实测优先。
 * 返回 { facts: 纠偏后的事实, corrections: 展示用说明 }。
 */
export function correctBrightObjectZones(facts, colorAnalysis) {
  const spot = colorAnalysis?.brightSpot;
  if (!facts || !spot) return { facts, corrections: [] };
  const spotGua = GUA_GRID[spot.zoneIndex] ?? "";
  if (!spotGua) return { facts, corrections: [] };
  const corrections = [];
  const objects = facts.objects.map((object) => {
    const brightLike = BRIGHT_OBJECT_NAME.test(object.name)
      || (object.shape === "月牙形" && BRIGHT_OBJECT_COLORS.has(object.color));
    if (!brightLike || object.zone === spotGua) return object;
    corrections.push(
      `亮斑实测：${object.name}实际位于${spot.label}（识图报${object.pos}，已按像素测量修正）`,
    );
    return { ...object, zone: spotGua, pos: GUA_TO_POSITION[spotGua] ?? object.pos };
  });
  return { facts: { ...facts, objects }, corrections };
}

/* ---------- 主入口：一次事实 → 全部本地匹配结果 ---------- */
export function analyzeAvatarFacts({
  facts = null,
  colorAnalysis = null,
  gender = "male",
  ownPhoto = false,
  currentYear = new Date().getFullYear(),
} = {}) {
  const { facts: correctedFacts, corrections } = correctBrightObjectZones(facts, colorAnalysis);
  const ruleById = new Map(AVATAR_RULE_PACK.objects.rules.map((rule) => [rule.id, rule]));
  const matches = matchAvatarObjectRules(correctedFacts, { colorAnalysis, gender, ownPhoto, currentYear })
    .filter((match) => !COLOR_ONLY_OBJECT_RULE_IDS.has(match.id))
    .map((match) => ({ ...match, object: ruleById.get(match.id)?.object ?? "" }));
  const verifiedDomainMatches = verifyAvatarDomainRules({
    facts: correctedFacts,
    colorAnalysis,
    gender,
    ownPhoto,
    matchedObjectRules: matches,
  });
  return {
    facts: correctedFacts,
    corrections,
    matches,
    ruleIds: matches.map((match) => match.id),
    verifiedDomainMatches,
    /* 宫位煞扫描（书 palaceHazards）：宫→[{hazard, evidence}] */
    palaceHazards: scanPalaceHazards({ facts: correctedFacts, colorAnalysis }),
  };
}

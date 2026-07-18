/*
 * 头像领域规则自动审计（代替人肉测图撞雷）：
 * ① 文本-条件失配：断语文本点名具体物体/宫位/画面特写，条件却没录 → 会对任意图误发
 * ② 全矩阵试火：性别×头像类型×明暗×五神五档 全组合跑条件求值，报告每条命中率
 *    （命中率极高且无物体/宫位闸的重凶断语 = 高危）
 * 用法：node scripts/audit-avatar-rules.mjs
 */
import { AVATAR_RULE_PACK } from "../js/generated/avatarRuleBundle.js";
import { evaluateDomainCondition } from "../js/domain/avatar/buildAvatarLocalReport.js";

const GATE_KEYS = ["object", "palace", "distribution", "surroundedBy", "palaceBroken"];
const CONCRETE_WORDS = [
  "机器人", "菜花", "波浪", "衣服", "帽", "鞋", "头发", "杆", "球", "汽车", "房屋", "门洞", "窗",
  "桥", "山", "水面", "河", "海", "月牙", "太阳", "星星", "云", "鸟", "龙", "虎", "猫", "狗", "鱼",
  "佛", "剑", "刀", "枪", "伞", "镜", "杯", "盘", "戒指", "项链", "数字", "三角", "logo", "LOGO",
  "暗影", "花瓶", "树", "花", "叶",
];
const PALACE_RE = /([乾坤震巽坎离艮兑])宫/;
const HEAVY_RE = /离婚|负债|牢狱|官非|官司|分居|第三者|外遇|破财|大凶/;

const rules = [];
for (const [key, domain] of Object.entries(AVATAR_RULE_PACK.domains.domains)) {
  for (const rule of domain.rules) rules.push({ ...rule, domainKey: key, domainLabel: domain.label });
}

/* ① 文本-条件失配 */
console.log("== ① 文本点名画面特写、条件未录（会误发） ==");
let mismatch = 0;
for (const rule of rules) {
  const cond = rule.condition ?? {};
  if (GATE_KEYS.some((key) => key in cond)) continue;
  const word = CONCRETE_WORDS.find((entry) => rule.text.includes(entry));
  const palace = rule.text.match(PALACE_RE)?.[1];
  if (word || palace) {
    mismatch += 1;
    console.log(`  [${rule.domainLabel}] ${rule.id} 缺闸：${word ? `物体"${word}"` : ""}${palace ? ` 宫位"${palace}"` : ""} | ${rule.text.slice(0, 42)}`);
  }
}
console.log(`  共 ${mismatch} 条\n`);

/* ② 全矩阵试火 */
const TIERS = [0, 0.05, 0.15, 0.3, 0.5];
const GODS = ["比劫", "食伤", "财", "官杀", "印"];
let scenarios = [];
for (const gender of ["male", "female"]) {
  for (const ownPhoto of [false, true]) {
    for (const yinYang of ["阳", "阴"]) {
      for (const a of TIERS) for (const b of TIERS) for (const c of TIERS) {
        /* 三神变档、两神固定，压缩组合量但覆盖各档位 */
        scenarios.push({
          gender, ownPhoto, yinYang, selectedObjectNames: [],
          tenGodShares: { 比劫: a, 食伤: b, 财: c, 官杀: a, 印: b },
        });
      }
    }
  }
}
console.log(`== ② 全矩阵试火（${scenarios.length} 场景）：命中率>60%的重凶断语 ==`);
let hot = 0;
for (const rule of rules) {
  let fires = 0;
  for (const s of scenarios) {
    if (evaluateDomainCondition(rule.condition ?? {}, s) === true) fires += 1;
  }
  const rate = fires / scenarios.length;
  if (rate > 0.6 && HEAVY_RE.test(rule.text)) {
    hot += 1;
    console.log(`  [${rule.domainLabel}] ${rule.id} 命中率${Math.round(rate * 100)}% 重凶 | 条件${JSON.stringify(rule.condition)} | ${rule.text.slice(0, 40)}`);
  }
}
console.log(`  共 ${hot} 条高危`);
console.log("\n审计完毕：①类补 object/palace 条件；②类收紧档位或降为教学句。");

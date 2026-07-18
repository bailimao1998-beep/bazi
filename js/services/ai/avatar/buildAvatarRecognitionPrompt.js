/*
 * 头像识图提示词（AI只当眼睛）：对照书库物体清单认图，输出命中的编号JSON。
 * 断语一律由本地引擎出——AI不参与分析，识别结果宁缺勿滥。
 */
import { AVATAR_RULE_PACK } from "../../../generated/avatarRuleBundle.js";

export const AVATAR_OBJECT_RULES = AVATAR_RULE_PACK.objects.rules;

/*
 * 自动识图只可勾选“画面上能直接看见”的物体/形态。
 * 颜色态、背景、构图、数字等条目都包含断法前提，若由模型直接命中会把
 * “夜景”误判成“病态阴暗”等，必须留给师傅手动复核。
 */
const AUTO_RECOGNITION_EXCLUDED_CATEGORIES = new Set([
  "颜色态", "背景", "构图", "方法", "择像宜忌", "数字",
]);

export function isAutoRecognitionEligible(rule = {}) {
  return !String(rule.category ?? "")
    .split("/")
    .some((category) => AUTO_RECOGNITION_EXCLUDED_CATEGORIES.has(category));
}

export const AVATAR_AUTO_RECOGNITION_RULES = AVATAR_OBJECT_RULES
  .filter(isAutoRecognitionEligible);

export function buildAvatarRecognitionPrompt(objectRules = AVATAR_AUTO_RECOGNITION_RULES) {
  const list = objectRules
    .map((rule, index) => `${index + 1}.${rule.object}`)
    .join("\n");
  return {
    system: [
      "你是图像识别器，只陈述画面中直接可见的事实，不做命理解释或吉凶判断。",
      "只输出JSON，格式：{\"observations\":[\"画面事实\",...],\"hits\":[{\"id\":编号,\"evidence\":\"画面依据\",\"zone\":\"巽/离/坤/震/中宫/兑/艮/坎/乾或空\"}]}，不输出任何其他文字。",
      "observations 写 2–8 个简短画面事实：主体、动物/人物、物体、场景、明显形状、清晰动作即可。",
      "hits 只能从清单中选择清晰可辨、确定存在的物象；每个命中必须附 evidence，说明画面中看到了什么。",
      "纪律：宁缺勿滥。看不清、不能确认的事实不写；不要推测人物身份、性格、健康、关系、财务或未来。",
      "禁止把夜景、阴影、深色、窗户、城市剪影等翻译成病态暗色、门洞、黑洞或任何吉凶象。",
      "姿态必须严格：只有两只手掌明显相合、作合十状，才可命中‘双手合十’；单手张开、托举或普通手势都不能命中。",
      "结构必须严格：只有连续可见、由高到低的真实台阶/桥面，才可命中‘台阶/桥向下走低’；树枝、落叶、衣物褶皱、色彩渐变和背景纹理都不能命中。",
      "zone 只用于标记物象所在的机械九宫位置：画面左上=巽、上中=离、右上=坤、左中=震、中央=中宫、右中=兑、左下=艮、下中=坎、右下=乾。只有物象位置清楚时填写；物象跨区或看不清则留空。zone 不是命理判断，不能由普通画面推测吉凶。",
      "不要解释、不要分析命理、不要输出推理过程；完成识别后立刻输出JSON。",
    ].join("\n"),
    user: `请识别这张头像中直接可见的画面事实，并从书库物象清单中选择明确命中项。\n示例：{"observations":["夜空","两只坐着的动物","月牙"],"hits":[{"id":15,"evidence":"画面上方有清晰月牙"}]}。\n\n书库物象清单：\n${list}`,
  };
}

function extractFirstJsonObject(text) {
  const source = String(text);
  const start = source.indexOf("{");
  if (start < 0) return "";
  let depth = 0;
  let quote = false;
  let escaped = false;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') quote = false;
      continue;
    }
    if (char === '"') quote = true;
    else if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }
  return "";
}

/* 从AI返回中稳健提取命中的规则id */
export function parseRecognitionMatches(text = "", objectRules = AVATAR_OBJECT_RULES) {
  const jsonText = extractFirstJsonObject(text);
  if (!jsonText) return [];
  let hits = [];
  try {
    const parsed = JSON.parse(jsonText);
    hits = Array.isArray(parsed?.hits) ? parsed.hits : [];
  } catch {
    hits = [...jsonText.matchAll(/\d+/g)].map((entry) => Number(entry[0]));
  }
  const matches = [];
  for (const hit of hits) {
    /* 兼容部分模型返回 {id: 3, confidence: 0.9} 或字符串编号。 */
    const value = typeof hit === "object" && hit ? (hit.id ?? hit.index ?? hit.number) : hit;
    const index = Number(value) - 1;
    if (Number.isInteger(index) && index >= 0 && index < objectRules.length) {
      const id = objectRules[index]?.id;
      if (id && !matches.some((entry) => entry.id === id)) {
        const evidence = typeof hit === "object" && hit
          ? String(hit.evidence ?? hit.reason ?? "").replaceAll(/[<>]/g, "").trim().slice(0, 80)
          : "";
        const rawZone = typeof hit === "object" && hit ? String(hit.zone ?? "").trim() : "";
        const zone = ["巽", "离", "坤", "震", "中宫", "兑", "艮", "坎", "乾"].includes(rawZone) ? rawZone : "";
        matches.push(zone ? { id, evidence, zone } : { id, evidence });
      }
    }
  }
  return matches;
}

export function parseRecognitionHits(text = "", objectRules = AVATAR_OBJECT_RULES) {
  return parseRecognitionMatches(text, objectRules).map((entry) => entry.id);
}

/* AI画面事实仅用于展示和师傅复核，绝不直接触发书库断语。 */
export function parseRecognitionObservations(text = "") {
  const jsonText = extractFirstJsonObject(text);
  if (!jsonText) return [];
  try {
    const observations = JSON.parse(jsonText)?.observations;
    if (!Array.isArray(observations)) return [];
    return [...new Set(observations
      .map((item) => String(item ?? "").replaceAll(/[<>]/g, "").trim())
      .filter(Boolean)
      .map((item) => item.slice(0, 48)))]
      .slice(0, 6);
  } catch {
    return [];
  }
}

/* 第二轮只核验候选书条的画面前提，不让模型自行扩写断语。 */
export function buildAvatarRuleVerificationPrompt(candidates = []) {
  const list = candidates
    .map((candidate) => `- ${candidate.id}：${candidate.verificationRequirement}`)
    .join("\n");
  return {
    system: [
      "你是头像画面条件核验器。只核验候选条目要求的形状、姿态、位置、遮挡或颜色条件，不作命理解读。",
      "只输出JSON：{\"hits\":[{\"id\":\"候选ID\",\"evidence\":\"实际可见的画面事实\"}]}，不要输出其他文字。",
      "只有候选条目的全部画面条件清晰可见时才可命中；看不清或只命中其中一个词时不要命中。",
      "严禁把单手当成双手合十；严禁把树叶、树枝、背景色块当成台阶或桥；可以机械核验物象在九宫格的画面位置，但严禁由此推测健康、关系或未来。",
    ].join("\n"),
    user: `请逐条核验这张图片，宁缺勿滥。\n候选条目：\n${list}`,
  };
}

export function parseVerifiedRuleMatches(text = "", candidates = []) {
  const validIds = new Set(candidates.map((candidate) => String(candidate.id)));
  const jsonText = extractFirstJsonObject(text);
  if (!jsonText) return [];
  try {
    const hits = JSON.parse(jsonText)?.hits;
    if (!Array.isArray(hits)) return [];
    return hits.reduce((matches, hit) => {
      const id = String(typeof hit === "object" && hit ? hit.id ?? "" : hit);
      if (!validIds.has(id) || matches.some((entry) => entry.id === id)) return matches;
      const evidence = typeof hit === "object" && hit
        ? String(hit.evidence ?? "").replaceAll(/[<>]/g, "").trim().slice(0, 100)
        : "";
      matches.push({ id, evidence });
      return matches;
    }, []);
  } catch {
    return [];
  }
}

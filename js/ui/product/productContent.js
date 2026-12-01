const UNREADABLE = "本次内容未能整理为可读解读，请重新生成。";
const MAX_TEXT = 200000;
const STAGES = { natal: "原局", luck: "大运", year: "流年", month: "流月" };
const NATAL_TITLES = { overall: "总体判断", personality: "性格与能力", learning: "学习与思维", career: "事业与工作方式", wealth: "财富与资源处理", relationship: "感情互动", family: "家庭与人际", expression: "表达与成果", wellbeing: "身心节奏" };
const ENUMS = { strong_favorable: "助力较突出", favorable_with_pressure: "有助力，也有压力", pressure_with_opportunity: "压力中有机会", strong_pressure: "压力较突出", favorable: "偏向借力", mixed: "多种作用并存", pressure: "偏向承压", supportive: "相互支持", conflicting: "存在牵制", same: "同向", strong: "较强", medium: "中等", weak: "较弱" };
const TERMS = { natalHardFacts: "原局基础事实", natalAuxiliaryFacts: "原局辅助信息", luckHardFacts: "大运基础事实", yearHardFacts: "流年基础事实", monthHardFacts: "流月基础事实", spouseEvidence: "配偶星与夫妻宫依据", timingCandidates: "候选年表", monthlyCandidates: "流月候选", relationshipStatus: "关系状态", careerDirection: "事业方向", healthState: "身心状态", rawFactPack: "命盘事实", candidatePack: "候选依据", contextPlan: "分析范围", selectedImagery: "取象依据", ruleAudit: "依据复核", mechanicalStructureFacts: "结构事实", branch_combine: "地支六合", half_harmony: "半合", hidden_combine: "暗合", arch_harmony: "拱合", three_harmony: "三合", three_meeting: "三会", stem_combine: "天干五合", stem_generate: "天干相生", hidden_stem_revealed: "藏干透出", branch_clash: "地支相冲", branch_harm: "地支相害", branch_break: "地支相破", branch_punish: "地支相刑", branch_self_punish: "地支自刑", stem_clash: "天干相冲", stem_control: "天干相克", three_punishment: "三刑", user_confirmed: "用户已核实", reality_required: "需结合现实复核", not_applicable: "不适用" };
const TECHNICAL = /(?:\[object Object\]|\b(?:TypeError|ReferenceError|SyntaxError|RangeError)\b|\bat\s+\w+[\w.]*\s*\([^\n]*:\d+:\d+\)|^\s*(?:import\s.+from\s|export\s+(?:default|function|const)|(?:const|let|var)\s+\w+\s*=|(?:async\s+)?function\s*\w*\s*\(|class\s+\w+\s*\{|data:\s*\{))/m;
const INTERNAL_ID = /\b(?:output|natal|luck|year|month|method|imagery|fact|rule|case|timing|wealth|career|health|spouse|relationship|marriage|family|education|pattern|tg|rel)_[a-z0-9]+(?:_[a-z0-9]+)+\b/gi;
const CODE_LANGUAGE = /^(?:json|jsonc|javascript|js|typescript|ts|python|py|html|xml|css|sql|bash|sh|java|c\+\+|cpp|csharp)$/i;
const plainObject = value => value != null && typeof value === "object" && !Array.isArray(value);
const string = value => typeof value === "string" ? value : "";
const list = value => Array.isArray(value) ? value : [];

function redactSecrets(value) {
  return String(value ?? "")
    .replace(/\bsk-[A-Za-z0-9_-]{8,}\b/g, "[密钥已隐藏]")
    .replace(/\bBearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [密钥已隐藏]")
    .replace(/([?&](?:api[_-]?key|access[_-]?token|token|secret)=)[^\s&#]+/gi, "$1[密钥已隐藏]");
}

// Only translate known implementation vocabulary. Ordinary English, dates and
// users' questions are not passed through a blanket English-word replacement.
export function productTerminology(value = "") {
  let output = redactSecrets(value);
  output = output.replace(/\b(year|month|day|hour)(?=\s*(?:藏干|柱位|柱中|天干|地支))/gi, (word, kind, offset, source) => {
    const label = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }[kind.toLowerCase()];
    return /^\s*柱/.test(source.slice(offset + word.length)) ? label.slice(0, -1) : label;
  });
  for (const [term, label] of Object.entries(TERMS)) output = output.replace(new RegExp(`\\b${term}\\b`, "g"), label);
  for (const [term, label] of Object.entries(ENUMS)) {
    if (term.includes("_")) output = output.replace(new RegExp(`\\b${term}\\b`, "g"), label);
    else output = output.replace(new RegExp(`(^|(?:主断倾向|倾向|力度|状态|评价|判断|置信度)[：: ]+)${term}(?=$|[\\s，。；;）)])`, "g"), `$1${label}`);
  }
  return output.replace(INTERNAL_ID, "取象规则").replace(/`([^`\n]+)`/g, "$1");
}

function result(text, { warning = "", blocked = false, format = "text", references = [] } = {}) {
  return { text, warning, blocked, format, references };
}
function blocked(streaming = false, warning = UNREADABLE) {
  return result(streaming ? "正在整理回答…" : UNREADABLE, { warning: streaming ? "" : warning, blocked: true, format: streaming ? "pending" : "unreadable" });
}

function extractJson(value) {
  // Objects with quoted keys are implementation data even when embedded in
  // prose. Arrays are inspected at the start of a line to preserve [引用] text.
  const match = /^[\[{]|\{(?=\s*(?:"|\}|[a-zA-Z_][\w]*\s*:))|(?:^|\n)[\t ]*\[(?=\s*(?:["\]\[{\d-]|true\b|false\b|null\b))/.exec(value);
  if (!match) return null;
  const start = match.index + match[0].length - 1;
  let quoted = false, escaped = false; const stack = [];
  for (let i = start; i < value.length; i++) {
    const char = value[i];
    if (quoted) { if (escaped) escaped = false; else if (char === "\\") escaped = true; else if (char === '"') quoted = false; continue; }
    if (char === '"') quoted = true;
    else if (char === "{" || char === "[") stack.push(char);
    else if (char === "}" || char === "]") {
      if (stack.pop() !== (char === "}" ? "{" : "[")) return { prefix: value.slice(0, start), json: value.slice(start), suffix: "", incomplete: true };
      if (!stack.length) return { prefix: value.slice(0, start), json: value.slice(start, i + 1), suffix: value.slice(i + 1), incomplete: false };
    }
  }
  return { prefix: value.slice(0, start), json: value.slice(start), suffix: "", incomplete: true };
}

function collectReferences(source) {
  const refs = [], seen = new Set(); let nodes = 0;
  function visit(value, depth) {
    if (++nodes > 20000 || depth > 12 || !value || typeof value !== "object") return;
    if (Array.isArray(value)) { value.forEach(item => visit(item, depth + 1)); return; }
    for (const [key, child] of Object.entries(value)) {
      if (["evidenceIds", "evidenceRefs", "ruleIds"].includes(key)) {
        for (const id of list(child)) {
          if (typeof id !== "string" || !id.trim() || id.length > 180 || redactSecrets(id) !== id) continue;
          const kind = key === "ruleIds" ? "rule" : "evidence", signature = `${kind}:${id}`;
          if (!seen.has(signature)) { refs.push({ kind, id }); seen.add(signature); }
        }
      } else visit(child, depth + 1);
    }
  }
  visit(source, 0); return refs;
}

function renderStructured(source) {
  if (!plainObject(source)) return null;
  const paragraphs = [];
  const add = value => { if (typeof value === "string" && value.trim()) paragraphs.push(value.trim()); };
  const bullets = (label, value) => {
    const rows = list(value).filter(item => typeof item === "string" && item.trim());
    if (rows.length) add(`${label ? `**${label}：** ` : ""}${rows.join("；")}`);
  };
  const section = (title, item) => {
    if (typeof item === "string") { if (item.trim()) { add(`## ${title}`); add(item); } return; }
    if (!plainObject(item)) return;
    const fields = [item.headline, item.summary, item.analysis, item.description, item.phaseNote].filter(v => typeof v === "string" && v.trim());
    if (!fields.length && !item.label && !ENUMS[item.verdict] && !["positive", "risks", "advice", "keyPoints", "basis", "gains", "costs", "conditions", "counterEvidence"].some(k => string(item[k]).trim() || list(item[k]).length)) return;
    add(`## ${title}`); fields.forEach(add);
    if (!item.label && ENUMS[item.verdict]) add(`主断倾向：${ENUMS[item.verdict]}`); else add(item.label);
    for (const [key, label] of [["positive", "有利面"], ["risks", "压力与代价"], ["advice", "复核建议"], ["keyPoints", "断法依据"], ["basis", "断法依据"], ["gains", "可用之处"], ["costs", "现实压力"], ["conditions", "成立条件"], ["counterEvidence", "反证条件"]]) {
      if (typeof item[key] === "string") add(`${label}：${item[key]}`); else bullets(label, item[key]);
    }
  };
  if (plainObject(source.overview) && Array.isArray(source.sections)) {
    if (source.sections.length > 32) return null;
    section("原局总览", source.overview);
    for (const item of source.sections) {
      if (!plainObject(item)) continue;
      const title = NATAL_TITLES[item.key] || string(item.title) || "专业复核";
      section(title, item);
      for (const [key, label] of [["advantage", "可用之处"], ["cost", "现实压力"]]) if (typeof item[key] === "string") add(`${label}：${item[key]}`);
    }
    section("综合复核建议", source.summaryAdvice);
    for (const priority of list(source.summaryAdvice?.priorities)) {
      if (!plainObject(priority)) continue;
      add(`### ${string(priority.title) || "复核事项"}`); add(priority.action); add(priority.reason);
    }
    add(source.summaryAdvice?.caution);
    const questions = list(source.reviewQuestions).filter(q => plainObject(q) && string(q.question).trim());
    if (questions.length) add("## 现实复核问题");
    for (const question of questions) { add(`- ${question.question}`); add(question.reviewFocus); }
    bullets("解读边界", source.boundaries);
  } else if (typeof source.overallJudgment === "string" && (STAGES[source.stage] || ["stemPhase", "luckOverlay", "forceAssessment", "directions"].some(key => plainObject(source[key])))) {
    add(`## ${STAGES[source.stage] || "阶段"}主线`); add(source.overallJudgment);
    for (const [key, title] of [
      ["eventOutline", "本年事件轮廓"],
      ["stemPhase", "天干阶段"], ["branchPhase", "地支阶段"], ["assessment", "大运总判"],
      ["luckOverlay", "大运叠加"], ["natalInteraction", "原局作用"], ["tenGodActivation", "十神引动"], ["forceAssessment", "年度力度"],
      ["luckYearOverlay", "大运流年背景"], ["threeLayerOverlay", "大运流年流月叠加"],
      ["rhythmAssessment", "阶段节奏"], ["localTrigger", "局部触发"], ["transition", "交运复核"],
    ]) section(title, source[key]);
    for (const [key, title] of [["careerDirection", "事业方向"], ["relationship", "感情关系"], ["healthState", "身心状态"]]) section(title, source.directions?.[key]);
    for (const image of list(source.selectedImages)) section(string(image?.title) || "取象复核", image);
    if (plainObject(source.actionAdvice)) {
      add("## 行动与复核建议");
      for (const [key, label] of [["advance", "可主动推进"], ["control", "需要控制"], ["avoidForNow", "暂缓事项"], ["do", "可推进事项"], ["avoid", "需留意事项"], ["pace", "节奏建议"]]) bullets(label, source.actionAdvice[key]);
    }
    bullets("综合建议", source.finalAdvice);
    if (string(source.rhythmSummary).trim()) section("节奏复核", source.rhythmSummary);
    bullets("现实复核点", source.verificationQuestions);
  } else if (["answer", "reply"].some(key => typeof source[key] === "string") && !["rawFactPack", "candidatePack", "prompt", "debug"].some(key => key in source)) {
    add(source.answer || source.reply);
  } else return null;
  const text = paragraphs.join("\n\n").trim();
  return text ? { text, references: collectReferences(source) } : null;
}

/** Presentation only: the original stored response and evidence identifiers stay untouched. */
export function readProductContent(value, { streaming = false, _depth = 0 } = {}) {
  if (_depth > 4) return blocked(streaming);
  if (typeof value !== "string") {
    if (value == null) return result("");
    const rendered = renderStructured(value);
    if (!rendered) return blocked(streaming);
    const readable = readProductContent(rendered.text, { streaming, _depth: _depth + 1 });
    return { ...readable, format: "structured", references: [...rendered.references, ...readable.references] };
  }
  let text = value.replaceAll("\r\n", "\n").trim();
  if (!text) return result("");
  if (text.length > MAX_TEXT) return blocked(streaming, "本次内容过长，暂不展示，请缩小问题后重新生成。");
  text = text.replace(/&(?:lt|#0*60|#x0*3c);/gi, "<").replace(/&(?:gt|#0*62|#x0*3e);/gi, ">");
  // Never expose transport frames, JavaScript, a stack trace or malformed JSON.
  if (TECHNICAL.test(text) || /<(?:script|style|iframe)\b|<!doctype|<html\b/i.test(text)) return blocked(streaming);
  if (/```/.test(text)) {
    const fence = /^\s*```([^\n`]*)\n([\s\S]*?)(?:\n```\s*)?$/.exec(text);
    if (!fence || !/\n```\s*$/.test(text)) return blocked(streaming);
    const language = fence[1].trim();
    if (CODE_LANGUAGE.test(language) && !/^json$/i.test(language)) return blocked(streaming);
    if (language && !/^(?:json|markdown|md|text)$/i.test(language)) return blocked(streaming);
    if (!fence[2].trim()) return blocked(streaming);
    return readProductContent(fence[2], { streaming, _depth: _depth + 1 });
  }
  const json = extractJson(text);
  if (json) {
    if (json.incomplete) return blocked(streaming);
    let parsed;
    try { parsed = JSON.parse(json.json); } catch { return blocked(streaming); }
    const rendered = renderStructured(parsed);
    if (!rendered) return blocked(streaming);
    const joined = [json.prefix.trim(), rendered.text, json.suffix.trim()].filter(Boolean).join("\n\n");
    const readable = readProductContent(joined, { streaming, _depth: _depth + 1 });
    return { ...readable, warning: readable.warning || "已将旧版结构化内容转换为文字，请结合依据复核。", format: "report-json", references: [...rendered.references, ...readable.references] };
  }
  if (/\b(?:undefined|NaN)\b/.test(text) || /^(?:null|true|false|-?\d+(?:\.\d+)?)$/.test(text) || /^"[\s\S]*"$/.test(text)) return blocked(streaming);
  if (/<\/?[a-z][^>]*>/i.test(text)) {
    text = text.replace(/<br\s*\/?\s*>/gi, "\n").replace(/<\/(?:p|div|h[1-6]|li|section|article|blockquote)>/gi, "\n\n").replace(/<[^>]*>/g, "");
    text = text.replace(/&nbsp;/gi, " ").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&amp;/gi, "&");
    if (!text.trim()) return blocked(streaming);
    const readable = readProductContent(text, { streaming, _depth: _depth + 1 });
    return { ...readable, format: "html-text" };
  }
  const references = [...new Set(text.match(INTERNAL_ID) || [])].slice(0, 100).map(id => ({ kind: "rule", id }));
  return result(productTerminology(text).replace(/\n{3,}/g, "\n\n").trim(), { references });
}

export const productText = (value, options) => readProductContent(value, options).text;

export function productReportContent(state = {}) {
  if (state.structured) {
    const rendered = renderStructured(state.structured);
    if (rendered) return readProductContent(state.structured);
  }
  return readProductContent(state.text || "");
}

/** Translate failures for display, rather than exposing response bodies or stack traces. */
export function productMessage(error, { fallback = "本次操作未完成，请稍后重试。" } = {}) {
  const raw = typeof error === "string" ? error : String(error?.message || "");
  if (!raw.trim()) return "";
  const status = Number(error?.status ?? raw.match(/(?:HTTP\s*|(?:请求失败|请求错误|状态码|错误码|status)\s*[（(:：]?\s*)([45]\d{2})\b/i)?.[1]);
  const reasons = { 400: "AI 服务未接受请求，请检查接口与模型设置。", 401: "AI 密钥未通过验证，请重新检查并保存。", 402: "AI 账户余额或额度不足，请到自己的服务商账户查看。", 403: "AI 服务拒绝访问，请检查账户权限与模型可用范围。", 404: "未找到 AI 接口或模型，请核对服务商设置。", 408: "AI 服务响应超时，请稍后重试。", 413: "本次问题或上下文过长，请减少内容后重试。", 422: "AI 请求参数不符合模型要求，请检查连接设置。", 429: "AI 请求频繁或额度受限，请稍后重试并查看账户额度。" };
  if (reasons[status]) return reasons[status];
  if (status >= 500 && status <= 599) return "AI 服务暂时不可用，请稍后重试。";
  if (/超时|timeout|timed out|AbortError/i.test(raw)) return "AI 响应超时，请检查网络后重试。";
  if (/网络|network|fetch|connection|cors|跨域|load failed/i.test(raw)) return "AI 连接未完成，请检查网络与服务商连接设置。";
  if (/JSON|结构化|解析|Unexpected token|response_format|finish_reason|invalid_response|schema|missing_|_missing|_invalid/i.test(raw)) return "本次内容未通过完整性检查，暂不作为完整解读，请重新生成。";
  if (TECHNICAL.test(raw) || /<\/?[a-z][^>]*>|\b[a-z]+(?:_[a-z0-9]+){2,}\b|[\[{]\s*"/i.test(raw) || !/[\u3400-\u9fff]/.test(raw)) return fallback;
  return productTerminology(raw).replace(/https?:\/\/\S+/g, "所配置的服务地址").replace(/\s*at\s+[\s\S]*$/m, "").trim().slice(0, 300) || fallback;
}

import test from "node:test";
import assert from "node:assert/strict";
import { productMessage, productReportContent, productTerminology, productText, readProductContent } from "../../js/ui/product/productContent.js";

const natal = {
  overview: { headline: "主断倾向：表达与成果需要承接", summary: "2018 年与 2023 年需结合现实经历复核。" },
  sections: [{ key: "relationship", summary: "day藏干 乙 柱位信息作为依据。", advantage: "有沟通契机", cost: "也有现实压力", advice: "先核对是否已有关系经历。", evidenceRefs: ["natal_fact_1"] }],
  summaryAdvice: { summary: "成立条件：双方已有稳定交往。", caution: "反证条件：未实际建立联系。", priorities: [{ title: "经历复核", action: "核对 2018 年。", reason: "不能只看未来。" }] },
  reviewQuestions: [{ question: "2018 年是否结婚？", reviewFocus: "结合当时现实情况。" }],
  boundaries: ["断法依据需结合现实复核。"],
};

test("可读文字保留年份、成立与反证依据，不改普通英文或用户信息", () => {
  const text = "1998-09-11 00:30，男。DeepSeek API 与 strong mode 可以设置。\n成立条件：2023 年已有稳定关系。反证条件：当年没有现实接触。";
  assert.equal(productText(text), text);
  assert.equal(productText("day after day；hour by hour；每 month 一次"), "day after day；hour by hour；每 month 一次");
  assert.equal(productTerminology("day藏干 乙 柱位信息；year天干；month柱位；hour地支"), "日柱藏干 乙 柱位信息；年柱天干；月柱位；时柱地支");
  assert.equal(productText("主断倾向：favorable_with_pressure；力度：strong；branch_clash"), "主断倾向：有助力，也有压力；力度：较强；地支相冲");
});

test("原局旧JSON转成可读段落，保留依据与问题，原记录不变", () => {
  const before = JSON.stringify(natal);
  const read = readProductContent(`\`\`\`json\n${before}\n\`\`\``);
  assert.equal(read.blocked, false);
  assert.equal(read.format, "report-json");
  assert.match(read.warning, /转换为文字/);
  assert.match(read.text, /感情互动/);
  assert.match(read.text, /日柱藏干 乙 柱位信息/);
  assert.match(read.text, /2018 年是否结婚/);
  assert.match(read.text, /成立条件/);
  assert.match(read.text, /反证条件/);
  assert.equal((read.text.match(/先核对是否已有关系经历/g) || []).length, 1);
  assert.doesNotMatch(read.text, /"overview"|evidenceRefs|natal_fact_1|```/);
  assert.ok(read.references.some(ref => ref.kind === "evidence" && ref.id === "natal_fact_1"));
  assert.equal(JSON.stringify(natal), before);
});

test("阶段结构只呈现实际返回字段，规则编号单独保留用于复核", () => {
  const value = {
    stage: "year", overallJudgment: "2026 年是候选，需复核。",
    eventOutline: { summary: "现有合作可能进入落实安排的阶段。" },
    forceAssessment: { verdict: "pressure_with_opportunity", summary: "压力与机会并存。", basis: ["day藏干 乙", "output_wealth_chain"], conditions: ["已有现实接触"], counterEvidence: ["没有现实关系"] },
    directions: { relationship: { summary: "回查 2018 年关系变化。", advice: "核对双方经历。" } },
    finalAdvice: ["先复核现实事件，再讨论候选年份。"],
    selectedImages: [{ title: "现实应象", analysis: "可能体现为共同安排。", evidenceIds: ["fact_123"], ruleIds: ["output_wealth_chain"] }],
  };
  const read = readProductContent(value);
  assert.equal(read.blocked, false);
  assert.match(read.text, /2026 年/);
  assert.match(read.text, /流年主线[\s\S]*本年事件轮廓[\s\S]*现有合作可能进入落实安排的阶段[\s\S]*年度力度/);
  assert.match(read.text, /压力中有机会/);
  assert.match(read.text, /成立条件.*已有现实接触/);
  assert.match(read.text, /反证条件.*没有现实关系/);
  assert.match(read.text, /先复核现实事件，再讨论候选年份/);
  assert.doesNotMatch(read.text, /output_wealth_chain|evidenceIds|暂无|暂缺/);
  assert.ok(read.references.some(ref => ref.kind === "rule" && ref.id === "output_wealth_chain"));
  assert.ok(read.references.some(ref => ref.kind === "evidence" && ref.id === "fact_123"));
  const prose = readProductContent("断法依据：output_wealth_chain，需再复核。");
  assert.match(prose.text, /取象规则/);
  assert.equal(prose.references[0].id, "output_wealth_chain");
  const history = readProductContent({ stage: "month", overallJudgment: "仅展示已存旧记录", threeLayerOverlay: { summary: "旧记录大运流年背景" }, localTrigger: { summary: "旧记录局部触发" }, rhythmSummary: "旧记录节奏复核" });
  assert.match(history.text, /旧记录大运流年背景/);
  assert.match(history.text, /旧记录局部触发/);
  assert.match(history.text, /旧记录节奏复核/);
});

test("未知或截断JSON、程序代码与传输内容不可冒充解读", () => {
  for (const raw of [
    '{"debug":{"prompt":"内部内容"}}', '{"stage":"year","overallJudgment":', '{', '[', '[1,2,3]',
    '正文：{"debug":"内部内容"}', '{bad_field:"内部内容"}', 'null', '"答案"', '[object Object]',
    '```js\nconst x = "hello";\n```', '```json\n{"unknown":"内容"}\n```', '```json\n\n```',
    'const message = "内容";', 'TypeError: Cannot read properties of undefined\n at render (app.js:12:3)',
    'data: {"choices":[{"delta":{"content":"未完成"}}]}',
    '前言\n```json\n{"answer":"可读"}\n```\n后记',
  ]) {
    const read = readProductContent(raw);
    assert.equal(read.blocked, true, raw);
    assert.match(read.text, /未能整理/);
    assert.doesNotMatch(read.text, /debug|bad_field|const|TypeError|choices|```/);
    assert.ok(read.warning);
  }
  assert.equal(readProductContent('{"answer":"未完', { streaming: true }).text, "正在整理回答…");
  assert.equal(readProductContent('{"answer":"未完', { streaming: true }).format, "pending");
  assert.equal(readProductContent('{"answer":"2018 年需复核。"}').text, "2018 年需复核。");
});

test("HTML包装仅保留可读文字，脚本和空包装明确失败", () => {
  const read = readProductContent("<h2>主断倾向</h2><p>2023 年需复核。<br>反证条件：缺少现实接触。</p>");
  assert.equal(read.blocked, false);
  assert.match(read.text, /2023 年需复核/);
  assert.doesNotMatch(read.text, /<h2>|<p>|<br>/);
  for (const raw of ["<script>alert('x')</script>", "&lt;script&gt;内部内容&lt;/script&gt;", "<html><body>Bad gateway</body></html>", "<img src='x'>"]) assert.equal(readProductContent(raw).blocked, true, raw);
});

test("报告优先用可识别结构，未知结构用安全原文，不清空旧记录", () => {
  const state = { text: '{"unknown":"内部内容"}', structured: natal, status: "incomplete" };
  const before = JSON.stringify(state);
  assert.match(productReportContent(state).text, /原局总览/);
  assert.equal(JSON.stringify(state), before);
  assert.equal(productReportContent({ structured: { unknown: "内部" }, text: "旧版可读依据" }).text, "旧版可读依据");
  assert.equal(productReportContent({ text: '{"unknown":"内部"}' }).blocked, true);
  assert.equal(productReportContent({}).text, "");
});

test("失败信息用中文提示，遮挡密钥，不把正常业务错误和资料变成代码", () => {
  assert.match(productMessage(new Error("兼容接口请求失败（401）：<html>key sk-syntheticsecret123 invalid</html>")), /密钥未通过/);
  assert.match(productMessage(new Error("HTTP 402: quota_exceeded")), /余额或额度不足/);
  assert.match(productMessage(new Error("TypeError: Failed to fetch")), /连接未完成/);
  assert.match(productMessage(new Error("Invalid JSON: missing_summary")), /完整性检查/);
  assert.equal(productMessage(new Error("请先保存这份档案，再生成报告。")), "请先保存这份档案，再生成报告。");
  assert.equal(productMessage("出生日期 1998-09-11，时间 00:30 未填写称呼。"), "出生日期 1998-09-11，时间 00:30 未填写称呼。");
  assert.equal(productMessage("档案数量已超过 500 份，请先导出备份。"), "档案数量已超过 500 份，请先导出备份。");
  assert.equal(productMessage("ReferenceError: app is not defined"), "本次操作未完成，请稍后重试。");
  assert.equal(productMessage("<html>Bad gateway</html>"), "本次操作未完成，请稍后重试。");
  assert.equal(productMessage(""), "");
  const read = readProductContent("服务商返回 sk-syntheticsecret123，Bearer secret-token-123。", { streaming: false });
  assert.doesNotMatch(read.text, /syntheticsecret|secret-token/);
  assert.match(productText("Bearer secret-token-123。出生于1998年。"), /出生于1998年/);
});

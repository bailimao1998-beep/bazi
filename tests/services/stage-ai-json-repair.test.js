/*
 * AI报告JSON防护测试：
 * 1) 截断的JSON能被修复解析；2) 修不好的JSON不会以原文形式展示给用户。
 */
import test from "node:test";
import assert from "node:assert/strict";

import { parseStageAiReport } from "../../js/services/ai/contracts/stageAiReportContract.js";
import { generateStageAiReport } from "../../js/services/ai/transit/stageAiReportService.js";

test("完整JSON照常解析（含代码栅栏）", () => {
  const parsed = parseStageAiReport('```json\n{"stage":"year","overallJudgment":"测试"}\n```');
  assert.equal(parsed.stage, "year");
});

test("被截断的JSON可修复：丢弃残缺尾部键值并闭合括号", () => {
  const truncated = '{"stage":"month","overallJudgment":"本月节奏","actionAdvice":{"do":["推进A","推进B"],"avoid":["不宜'
  const parsed = parseStageAiReport(truncated);
  assert.equal(parsed.stage, "month");
  assert.equal(parsed.overallJudgment, "本月节奏");
  assert.deepEqual(parsed.actionAdvice.do, ["推进A", "推进B"]);
});

test("嵌套对象中途截断也能修复", () => {
  const truncated = '{"stage":"luck","assessment":{"verdict":"mixed","label":"中性","summary":"这步大运需要综合判断整体情况","gains":["可以获得成长"],"costs":["需要付出调整成'
  const parsed = parseStageAiReport(truncated);
  assert.equal(parsed.stage, "luck");
  assert.equal(parsed.assessment.verdict, "mixed");
});

test("修不好的JSON不外泄原文，展示友好失败说明", async () => {
  const outcome = await generateStageAiReport({
    settings: {},
    prompt: {},
    stage: "year",
    generate: async () => ({ text: '{"stage": ...完全非法... ', finishReason: "length" }),
  });
  assert.equal(outcome.rawResponseUsed, true);
  assert.equal(outcome.text.includes("{"), false);
  assert.match(outcome.text, /生成不完整/);
});

test("首轮JSON失败自动纠错重试：第二轮成功则正常出报告", async () => {
  let calls = 0;
  const outcome = await generateStageAiReport({
    settings: {},
    prompt: {},
    stage: "month",
    generate: async ({ prompt }) => {
      calls += 1;
      if (calls === 1) return { text: "完全不是JSON的输出" };
      // 重试提示词必须包含纠错指令
      if (!String(prompt?.system ?? "").includes("重新返回完整JSON")) {
        throw new Error("重试提示词缺少纠错指令");
      }
      return { text: '{"stage":"month","overallJudgment":"重试后的正常月度主线内容"}' };
    },
  });
  assert.equal(calls, 2);
  assert.equal(outcome.rawResponseUsed, undefined);
  assert.match(outcome.text, /重试后的正常月度主线/);
});

test("模型返回自然语言原文时照常展示", async () => {
  const outcome = await generateStageAiReport({
    settings: {},
    prompt: {},
    stage: "year",
    generate: async () => ({ text: "这是一段自然语言的分析内容，没有JSON。" }),
  });
  assert.equal(outcome.rawResponseUsed, true);
  assert.match(outcome.text, /自然语言的分析/);
});

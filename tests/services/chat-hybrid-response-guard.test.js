
import test from "node:test";
import assert from "node:assert/strict";

import {
  sanitizeChatResponse,
  validateChatResponse,
} from "../../js/services/ai/guards/chatResponseGuard.js";

const prompt = {
  user:
    JSON.stringify({
      chatIntent:
        "free",
      contextPlan: {
        isBaziQuestion:
          true,
        answerDepth:
          "standard",
      },
      natalHardFacts: {
        gender:
          "男",
        dayMaster:
          "辛",
        pillars: {
          year: {
            label:
              "戊寅",
          },
          month: {
            label:
              "辛酉",
          },
          day: {
            label:
              "辛酉",
          },
          hour: {
            label:
              "戊子",
          },
        },
        mechanicalRelations: [
          {
            relation:
              "破",
            branches: [
              "子",
              "酉",
            ],
          },
        ],
      },
      luckHardFacts: {
        luckCycles: [
          {
            ganZhi:
              "癸亥",
          },
        ],
      },
    }),
};

const valid = `
## 直接回答
这个人的边界感较强，但是否表现为控制欲，要看现实关系中的安全感和沟通方式。

## 核心取象
- 主象：自我标准与边界意识较强。
- 辅象：表达与现实责任之间需要协调。
- 条件象：在关系压力增加时更明显。
- 反证象：现实环境宽松时未必表现为控制。

## 命理依据
硬事实来自原局四柱与子酉破；辅助信息只作复核。

## 展开分析
原局先看日主、月令和根气，再看关系结构，不把单一比肩直接等同控制欲。

## 可能表现
### 1. 边界意识增强
- 可能性：中
- 依据A：原局自我结构体现边界意识。
- 依据B：子酉破使关系落点受到牵动。
- 成立条件：现实中安全感不足或关系压力增加。
- 削弱因素：沟通稳定且环境宽松时会减弱。

## 时间节奏
当前没有指定流年，因此不展开具体年份。

## 行动建议
把边界和需求直接说清楚，避免用控制代替沟通。

## 现实验证
观察压力增加时是否更想掌控细节。

## 注意边界
命盘不能确认现实人格事实。
`;

test("命理依据不显示内部英文变量名", () => {
  const cleaned = sanitizeChatResponse({
    text: "## 命理依据\n1. 配偶星定位（spouseEvidence）：以财官与夫妻宫复核。2. timingCandidates 婚姻候选表：2031年为候选。3. spouseEvidence.monthlyCandidates：正月可复核。",
    prompt,
  });
  assert.doesNotMatch(cleaned, /spouseEvidence|timingCandidates|monthlyCandidates/i);
  assert.match(cleaned, /配偶星定位：/);
  assert.match(cleaned, /婚恋候选年表：/);
  assert.match(cleaned, /婚恋流月候选：/);
});

test(
  "命理问题缺少核心取象会被拦截",
  () => {
    const result =
      validateChatResponse({
        text:
          valid.replace(
            "- 主象：自我标准与边界意识较强。",
            "- 观察：自我标准较强。",
          ),
        prompt,
      });

    assert.ok(
      result
        .violations
        .includes(
          "missing_primary_imagery",
        ),
      result
        .violations
        .join(
          "\n",
        ),
    );
  },
);

test(
  "完整的先取象后展开回答可以通过结构校验",
  () => {
    const result =
      validateChatResponse({
        text:
          valid,
        prompt,
      });

    assert.equal(
      result.valid,
      true,
      result
        .violations
        .join(
          "\n",
        ),
    );
  },
);

test("案件结果存在时，清理层删除对象画像、家庭补戏和无流月依据的月份", () => {
  const casePrompt = {
    user: JSON.stringify({
      timingCandidates: {
        cases: {
          relationship: {
            domain: "relationship",
            outputBoundary: { forbidden: ["不得补写对象画像与具体婚嫁事实"] },
          },
        },
      },
    }),
  };
  const draft = [
    "2026年是关系调整候选，先核对是否已有具体关系基础。",
    "另一半大多是同类强者，谁都不肯低头。",
    "双方家庭会强力介入，买房和领证都会提上日程。",
    "2026年（尤其公历6月—9月）会给出最终答案。",
  ].join("\n");

  const validation = validateChatResponse({ text: draft, prompt: casePrompt });
  const cleaned = sanitizeChatResponse({ text: draft, prompt: casePrompt });

  assert.ok(validation.violations.includes("case_result_overreach"));
  assert.match(cleaned, /关系调整候选/);
  assert.doesNotMatch(cleaned, /同类强者|谁都不肯|双方家庭|两边家庭|买房|领证|名分|6月|9月/);
});

test("案件答案连续补戏时，回退到只含案件地图与分类窗口的报告", () => {
  const casePrompt = {
    user: JSON.stringify({
      question: "这个人什么时候结婚",
      timingCandidates: {
        cases: {
          relationship: {
            domain: "relationship",
            domainLabel: "感情与婚姻",
            natalMap: {
              spousePalace: "酉",
              relationshipSignals: {
                personSignals: [{ pillarLabel: "年柱", branch: "寅", tenGod: "正财" }],
                workingLine: { pillarLabel: "时柱", branch: "子", tenGod: "食神" },
              },
              selectionReasons: ["人物线和实际做功线必须分开复核。"],
            },
            currentState: {
              summary: "近年感情主线有被引动记录，但不能由时间线确认已恋爱或已婚。",
              alternative: "没有具体对象时，只保留主题活跃。",
              verification: "核对近年是否有同一段持续互动。",
            },
            futureWindows: {
              adjustment: [{
                year: 2026,
                ganZhi: "丙午",
                evidence: [{ text: "流年作用同时牵动实际做功线" }],
                conditions: ["已有具体关系基础"],
                counterEvidence: ["无关系基础时不按具体事件解释"],
              }],
              settlement: [{
                year: 2033,
                ganZhi: "癸丑",
                evidence: [{ text: "夫妻宫与实际做功线同年承接" }],
                conditions: ["已有持续互动与现实安排"],
                counterEvidence: ["没有对象时只是主题候选"],
              }, {
                year: 2036,
                ganZhi: "丙辰",
                evidence: [{ text: "夫妻宫与实际做功线再次承接" }],
                conditions: ["已有持续互动与现实安排"],
                counterEvidence: ["没有对象时只是主题候选"],
              }],
            },
            realityGaps: ["关系状态待核"],
            verification: "核对对象、关系确认和现实安排是否连续对应。",
          },
        },
      },
    }),
  };
  const draft = [
    "另一半大多是同类强者，谁都不肯低头。",
    "命主在亲密关系里有高标准严要求，总想自己说了算。",
    "双方家庭会介入，买房、领证和生育都会提上日程。",
    "2033年是最佳落实窗口，结婚概率很高。",
  ].join("\n");

  const cleaned = sanitizeChatResponse({ text: draft, prompt: casePrompt });

  assert.match(cleaned, /^## 直接回答/m);
  assert.match(cleaned, /婚期按先后看2033癸丑、2036丙辰/);
  assert.match(cleaned, /关系人物线：年支寅（正财）/);
  assert.match(cleaned, /2033癸丑（落实候选）/);
  assert.match(cleaned, /2036丙辰（落实候选）/);
  assert.doesNotMatch(cleaned, /同类强者|高标准严要求|双方家庭|买房|领证|生育|最佳落实|概率很高/);
});

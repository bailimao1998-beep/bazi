import test from "node:test";
import assert from "node:assert/strict";

import {
  buildStageSemanticContext,
  describeStemRelation,
  formatLuckDateRange,
} from "../../js/domain/transit/stageSemanticModel.js";

const natalViewModel = {
  pillars: [
    { name: "年柱", stem: "戊", branch: "寅", ganZhi: "戊寅" },
    { name: "月柱", stem: "辛", branch: "酉", ganZhi: "辛酉" },
    { name: "日柱", stem: "辛", branch: "酉", ganZhi: "辛酉" },
    { name: "时柱", stem: "戊", branch: "子", ganZhi: "戊子" },
  ],
};

function yearItem() {
  return {
    year: 2026,
    ganZhi: "丙午",
    stem: "丙",
    branch: "午",
    stemTenGod: "正官",
    branchTenGod: "七杀",
    currentLuckItem: {
      ganZhi: "癸亥",
      stem: "癸",
      branch: "亥",
      tenGod: "食神",
      branchTenGod: "伤官",
    },
    relationToNatal: [
      {
        type: "冲",
        natalPillar: "时支戊子",
        natalBranch: "子",
        description: "冲时支子：执行层被牵动",
      },
    ],
    transitStructure: {
      facts: [
        {
          id: "year:stem-combo",
          text: "流年丙火与月干辛金、日干辛金形成丙辛五合",
          category: "combination",
          status: "direct",
          strength: 90,
          domains: ["self", "career"],
        },
        {
          id: "year:branch-clash",
          text: "流年午支冲原局时支子水",
          category: "direct",
          status: "direct",
          strength: 88,
          domains: ["execution"],
        },
      ],
    },
    triggerImages: {
      storyPack: {
        themeHierarchy: {
          primary: {
            tenGod: "正官",
            summary: "规则、岗位和责任进入主线",
            sourceLevel: "year",
          },
          supporting: {
            tenGod: "七杀",
            summary: "现实环境要求更快回应",
            sourceLevel: "year",
          },
        },
        background: [],
        directTriggers: [
          {
            id: "year:career",
            domain: "career",
            domains: ["career"],
            certainty: "direct",
            status: "direct",
            sourceLevel: "year",
            strength: 90,
            summary: "岗位责任与工作方式需要调整",
            possibleScenes: ["职责调整"],
            usefulDirections: ["先明确责任边界"],
            pressureSignals: ["规则压力"],
            conditions: ["现实中是否出现明确岗位或任务变化"],
          },
          {
            id: "year:execution",
            domain: "execution",
            domains: ["execution"],
            certainty: "direct",
            status: "direct",
            sourceLevel: "year",
            strength: 88,
            summary: "执行节奏和结果路径需要调整",
            possibleScenes: ["时间表变化"],
            usefulDirections: ["保留调整空间"],
            pressureSignals: ["节奏被打断"],
            conditions: ["现实中是否出现计划或时间表调整"],
          },
        ],
        hierarchyInteractions: [],
        convergence: [],
        conditionalPatterns: [],
      },
    },
  };
}

test("大运范围优先使用实际交运月份", () => {
  assert.equal(
    formatLuckDateRange({
      startMonthIndex: 2017 * 12 + 11,
      endMonthIndexExclusive: 2027 * 12 + 11,
      startYear: 2017,
      endYear: 2026,
    }),
    "2017年12月—2027年12月",
  );
});

test("丙合两个辛时识别争合候选且不误判夫妻宫", () => {
  const semantic = buildStageSemanticContext({
    stage: "year",
    item: yearItem(),
    baseBaziViewModel: natalViewModel,
  });

  assert.equal(semantic.combinationDiagnostics.matchCount, 2);
  assert.equal(semantic.combinationDiagnostics.multiplePartner, true);
  assert.equal(semantic.combinationDiagnostics.affectsDayStem, true);
  assert.equal(semantic.relationshipEvidence.dayBranchTriggered, false);
  assert.match(
    semantic.combinationDiagnostics.note,
    /合意分散|争合/,
  );
});

test("癸水克丙火按施克方向解释", () => {
  const relation = describeStemRelation(
    "大运",
    {
      stem: "癸",
      tenGod: "食神",
    },
    "流年",
    {
      stem: "丙",
      stemTenGod: "正官",
    },
  );

  assert.equal(relation.controllerLayer, "大运");
  assert.equal(relation.controlledLayer, "流年");
  assert.match(relation.text, /大运癸.*制约或调节流年丙/);
  assert.match(relation.interpretation, /不能|不应|不等同/);
});

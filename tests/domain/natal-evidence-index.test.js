import test from "node:test";
import assert from "node:assert/strict";

import { buildNatalEvidenceIndex } from "../../js/domain/natal/reports/buildNatalEvidenceIndex.js";

function makeReport() {
  return {
    mergedComposition: {
      images: [
        {
          title: "财官双美",
          ruleId: "professional_wealth_officer_double_beauty",
          status: "conditional",
          priority: 106,
          domains: ["self", "career", "wealth", "fortune"],
          evidence: ["正官藏支不透，有根，主要落主位", "正财有根，受关系牵动"],
          brief: "财官两旺",
          sourceRefs: [{ title: "崔文举盲派八字笔记", locator: "看命顺序" }],
        },
        {
          title: "印比成势",
          ruleId: "professional_resource_peer_dominance",
          status: "confirmed",
          priority: 96,
          domains: ["self", "parents"],
          evidence: ["正印透出，有根，入月令主气"],
          sourceRefs: [{ title: "崔文举盲派八字笔记", locator: "用忌神与通关" }],
        },
      ],
    },
  };
}

const kbRules = [
  {
    id: "career_object_and_method",
    title: "职业取象同时看目标对象与取得方式",
    certainty: "conditional",
    priority: 88,
    domains: ["career", "wealth"],
    triggerEvidence: ["结构:财官", "结构:做工"],
    sources: [{ title: "崔文举盲派八字笔记", locator: "看命顺序" }],
  },
  {
    id: "meta_hard_fact",
    title: "硬事实高于书本规则与AI取象",
    certainty: "structurally_supported",
    domains: ["self"],
    sources: ["system_synthesis"],
  },
  {
    id: "transit_rule",
    title: "年月宫位被岁运引动",
    certainty: "conditional",
    domains: ["self"],
    sources: [{ title: "x" }],
  },
  {
    id: "positional_template",
    title: "比肩在年柱：外层背景中的自我、同辈、独立判断与边界",
    certainty: "conditional",
    domains: ["self"],
    sources: [{ title: "崔文举盲派八字笔记" }],
  },
];

test("按十二领域产出象+依据+出处+档，去噪去岁运", () => {
  const idx = buildNatalEvidenceIndex({ report: makeReport(), knowledgeRules: kbRules });

  assert.equal(idx.version, "natal-evidence-index-v1");
  assert.equal(idx.domains.length, 12);

  const self = idx.domains.find((d) => d.key === "self");
  const names = self.rows.map((r) => r.name);

  // 专业象进入 self
  assert.ok(names.includes("财官双美"));
  assert.ok(names.includes("印比成势"));
  // 噪声、岁运、泛化位置模板规则被过滤
  assert.ok(!names.includes("硬事实高于书本规则与AI取象"));
  assert.ok(!names.includes("年月宫位被岁运引动"));
  assert.ok(!names.some((n) => /在[年月日时]柱/.test(n)));

  // confirmed → 明确档，且排在条件档之前
  const yinbi = self.rows.find((r) => r.name === "印比成势");
  assert.equal(yinbi.tier, "明确");
  const caiguan = self.rows.find((r) => r.name === "财官双美");
  assert.equal(caiguan.tier, "条件");
  assert.ok(self.rows.indexOf(yinbi) < self.rows.indexOf(caiguan), "明确档应排在条件档前");

  // 每行含依据与出处，不含解释/建议字段
  for (const row of self.rows) {
    assert.ok(typeof row.trigger === "string");
    assert.ok(typeof row.source === "string");
    assert.ok(!("advice" in row));
    assert.ok(!("manifestation" in row));
  }

  // career 领域拿到 kb 象
  const career = idx.domains.find((d) => d.key === "career");
  assert.ok(career.rows.some((r) => r.name === "职业取象同时看目标对象与取得方式"));

  // 统计
  assert.ok(idx.stats.totalRows > 0);
  assert.equal(idx.stats.tierTotals.明确 >= 1, true);
});

test("空输入安全返回12领域空索引", () => {
  const idx = buildNatalEvidenceIndex({});
  assert.equal(idx.domains.length, 12);
  assert.equal(idx.stats.totalRows, 0);
});

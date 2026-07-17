import test from "node:test";
import assert from "node:assert/strict";
import {
  readFileSync,
} from "node:fs";

const source =
  readFileSync(
    new URL(
      "../../js/ui/transit/stageAnalysisPanel.js",
      import.meta.url,
    ),
    "utf8",
  );

const quickStart =
  source.indexOf(
    "function renderStageQuickSummary(",
  );

const quickEnd =
  source.indexOf(
    "\nfunction renderStageThemeCard(",
    quickStart,
  );

const quickSource =
  source.slice(
    quickStart,
    quickEnd,
  );

test(
  "阶段页继续渲染详细证据",
  () => {
    // 证据区携带 rulePack 与 masterHits：知识库依据与高风险内参并入详细证据区
    assert.match(
      source,
      /renderStageEvidenceDetails\(model, evidencePack, rulePack, masterHits, stage\)/,
    );

    assert.match(
      source,
      /function renderStageEvidenceDetails\(/,
    );

    assert.match(
      source,
      /stage-evidence-details-compact/,
    );
  },
);

test(
  "只删除阶段速断中的主要触发和重点观察",
  () => {
    assert.doesNotMatch(
      quickSource,
      /<h4>主要触发<\/h4>/,
    );

    assert.doesNotMatch(
      quickSource,
      /<h4>重点观察<\/h4>/,
    );

    assert.doesNotMatch(
      quickSource,
      /stage-compact-balance/,
    );

    assert.doesNotMatch(
      quickSource,
      /可利用：|需留意：/,
    );
  },
);

test(
  "阶段速断只留头部+断语：四栏摘要已删，黑话句被过滤",
  () => {
    assert.match(
      quickSource,
      /阶段速断/,
    );

    assert.match(
      quickSource,
      /stage-verdict-list/,
    );

    assert.doesNotMatch(
      quickSource,
      /外显主线|现实承接|主要结构|现实落点|stage-compact-digest/,
    );

    assert.match(
      source,
      /stripHierarchyJargon/,
    );
  },
);

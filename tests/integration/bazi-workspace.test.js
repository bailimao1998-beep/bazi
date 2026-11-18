import test from "node:test";
import assert from "node:assert/strict";

import {
  BAZI_CORE_CAPABILITIES,
  BAZI_WORKSPACE_VERSION,
  buildBaziWorkspace,
  rebuildBaziWorkspaceTransit,
} from "../../js/application/baziWorkspace.js";

test("工作台用例层一次返回排盘、原局和完整岁运工作区", () => {
  const workspace = buildBaziWorkspace({
    input: {
      birthDate: "1998-09-11",
      birthTime: "00:30",
      gender: "male",
      targetYear: 2026,
      selectedMonth: 5,
      trueSolarTime: false,
    },
  });

  assert.equal(workspace.version, BAZI_WORKSPACE_VERSION);
  assert.ok(workspace.chart);
  assert.ok(workspace.baseBaziViewModel);
  assert.ok(workspace.natalImageReport);
  assert.ok(workspace.luckImageReport);
  assert.equal(workspace.yearImageReport.yearItem.year, 2026);
  assert.equal(workspace.monthImageReports.length, 12);
  assert.equal(workspace.monthImageReport.monthItem.month, 5);
  assert.deepEqual(BAZI_CORE_CAPABILITIES.map((item) => item.id), ["chart", "natal", "transit", "chat"]);
});

test("切换岁运只重建岁运分支，不重复计算原局", () => {
  const initial = buildBaziWorkspace({
    input: {
      birthDate: "1998-09-11",
      birthTime: "00:30",
      gender: "male",
      targetYear: 2026,
      selectedMonth: 1,
      trueSolarTime: false,
    },
  });
  const next = rebuildBaziWorkspaceTransit({
    workspace: initial,
    input: { targetYear: 2027, selectedMonth: 8 },
  });

  assert.equal(next.chart, initial.chart);
  assert.equal(next.natalImageReport, initial.natalImageReport);
  assert.equal(next.yearImageReport.yearItem.year, 2027);
  assert.equal(next.monthImageReport.monthItem.month, 8);
});

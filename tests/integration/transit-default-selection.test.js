import test from "node:test";
import assert from "node:assert/strict";
import { getSolarMonthContext } from "../../js/domain/bazi/pillarMath.js";
import { getCurrentTransitSelection, resolveTransitSelection } from "../../js/domain/transit/currentTransitSelection.js";
import { createAppState } from "../../js/app/appState.js";
import { buildBaziWorkspace, rebuildBaziWorkspaceTransit } from "../../js/application/baziWorkspace.js";
import { renderBirthForm } from "../../js/ui/shared/birthForm.js";

test("未选择岁运时按当前节气月定位，元旦和立春前保留上一流年", () => {
  for (const [date, targetYear, selectedMonth] of [
    ["2026-10-24T12:00:00+08:00", 2026, 9],
    ["2027-01-01T12:00:00+08:00", 2026, 11],
    ["2027-01-20T12:00:00+08:00", 2026, 12],
    ["2027-02-10T12:00:00+08:00", 2027, 1],
  ]) {
    assert.deepEqual(getCurrentTransitSelection(new Date(date)), { targetYear, selectedMonth }, date);
  }
});

test("节气交接时刻同步换月，立春同时换年", () => {
  for (const [parts, before, after] of [
    [{ year: 2026, month: 10, day: 24 }, { targetYear: 2026, selectedMonth: 8 }, { targetYear: 2026, selectedMonth: 9 }],
    [{ year: 2027, month: 2, day: 10 }, { targetYear: 2026, selectedMonth: 12 }, { targetYear: 2027, selectedMonth: 1 }],
  ]) {
    const boundaryUtcMs = Math.ceil(getSolarMonthContext(parts).current.localMs - 480 * 60000);
    assert.deepEqual(getCurrentTransitSelection(new Date(boundaryUtcMs - 1)), before);
    assert.deepEqual(getCurrentTransitSelection(new Date(boundaryUtcMs)), after);
  }
});

test("缺省与留空的年月跟随当前日期，已选年月保持不动", () => {
  const now = new Date("2026-10-24T12:00:00+08:00");
  for (const empty of [undefined, null, "", "  "]) {
    assert.deepEqual(resolveTransitSelection({ targetYear: empty, selectedMonth: empty }, now), { targetYear: 2026, selectedMonth: 9 });
  }
  assert.deepEqual(resolveTransitSelection({ targetYear: 2030, selectedMonth: 1 }, now), { targetYear: 2030, selectedMonth: 1 });
  assert.deepEqual(resolveTransitSelection({ targetYear: 2030 }, now), { targetYear: 2030, selectedMonth: 9 });
});

test("初始状态、出生表单和实际岁运报告使用同一个当前年月", () => {
  const expected = getCurrentTransitSelection();
  const state = createAppState({ targetYear: "", selectedMonth: "" });
  assert.equal(state.currentInput.targetYear, expected.targetYear);
  assert.equal(state.currentInput.selectedMonth, expected.selectedMonth);

  let formInput;
  renderBirthForm({ innerHTML: "", querySelectorAll: () => [], querySelector: () => null }, {
    submitOnInit: true,
    onSubmit: (input) => { formInput = input; },
  });
  assert.equal(formInput.targetYear, expected.targetYear);
  assert.equal(formInput.selectedMonth, expected.selectedMonth);

  const workspace = buildBaziWorkspace({ input: {
    birthDate: "1998-09-11", birthTime: "00:30", gender: "male", trueSolarTime: false,
    targetYear: "", selectedMonth: "",
  } });
  assert.equal(workspace.yearImageReport.yearItem.year, expected.targetYear);
  assert.equal(workspace.monthImageReport.monthItem.month, expected.selectedMonth);

  const selected = rebuildBaziWorkspaceTransit({ workspace, input: { targetYear: 2030, selectedMonth: 1 } });
  const rebuilt = rebuildBaziWorkspaceTransit({ workspace: selected });
  assert.equal(rebuilt.yearImageReport.yearItem.year, 2030);
  assert.equal(rebuilt.monthImageReport.monthItem.month, 1);
});

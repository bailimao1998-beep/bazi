import assert from "node:assert/strict";
import test from "node:test";
import { filterUiOptions, formatUiTime, getUiSelectedOption, normalizeUiOptions, parseUiTime } from "../../js/ui/product/components/selectors.js";

test("custom time selector preserves every minute of a 24-hour clock", () => {
  for (let hour = 0; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute++) {
      const value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      assert.equal(formatUiTime(hour, minute), value);
      assert.deepEqual(parseUiTime(value), { hour: String(hour).padStart(2, "0"), minute: String(minute).padStart(2, "0") });
    }
  }
});

test("missing or invalid time is never turned into a birth time", () => {
  for (const value of [undefined, null, "", " ", "0:00", "00:0", "24:00", "23:60", "-1:00", "01:02:03", "01:02\n", " 01:02", "01:02 ", "１2:30"]) {
    assert.equal(parseUiTime(value), null, `rejected ${JSON.stringify(value)}`);
  }
  for (const [hour, minute] of [["", ""], ["", 0], [0, ""], [undefined, undefined], [24, 0], [23, 60], [-1, 0], [0, -1], [1.5, 0], ["1e1", 0], ["1\n", 0], [" 1", 0], ["01", "2\n"], ["000", "00"], ["１", "00"]]) {
    assert.equal(formatUiTime(hour, minute), null, `rejected ${JSON.stringify([hour, minute])}`);
  }
  assert.equal(formatUiTime("0", "5"), "00:05");
  assert.equal(formatUiTime("00", "00"), "00:00");
});

test("select options preserve explicit falsey values and do not invent missing choices", () => {
  const zero = { value: 0, label: "零时" };
  const empty = { value: "", label: "未填写" };
  const items = normalizeUiOptions([zero, empty, { value: false, label: "关闭" }, { value: "0", label: "重复值" }, null, {}, { value: null }]);
  assert.deepEqual(items.map(({ value, label }) => ({ value, label })), [{ value: "0", label: "零时" }, { value: "", label: "未填写" }, { value: "false", label: "关闭" }]);
  assert.equal(getUiSelectedOption(items, 0)?.original, zero);
  assert.equal(getUiSelectedOption(items, "")?.original, empty);
  for (const value of [undefined, null, "missing"]) assert.equal(getUiSelectedOption(items, value), null);
  assert.deepEqual(normalizeUiOptions(null), []);
});

test("a disabled selected value cannot be confirmed and search never enables it", () => {
  const items = normalizeUiOptions([{ value: "a", label: "可用" }, { value: "b", label: "暂不可用", description: "尚未配置", disabled: true }]);
  assert.equal(getUiSelectedOption(items, "b"), null);
  assert.equal(getUiSelectedOption(items, "a")?.value, "a");
  const found = filterUiOptions(items, "尚未配置");
  assert.equal(found.length, 1);
  assert.equal(found[0].disabled, true);
  assert.equal(getUiSelectedOption(found, "b"), null);
});

test("local option search treats input as literal text and preserves source choices", () => {
  const items = normalizeUiOptions([{ value: "a", label: "OpenAI", description: "自定义 API" }, { value: "b", label: "<img onerror=alert(1)>", description: "[.*]" }]);
  assert.equal(filterUiOptions(items, " openai ")[0].value, "a");
  assert.equal(filterUiOptions(items, "api")[0].value, "a");
  assert.equal(filterUiOptions(items, "[.*]")[0].value, "b");
  assert.equal(filterUiOptions(items, "onerror")[0].value, "b");
  assert.deepEqual(filterUiOptions(items, "nonexistent"), []);
  assert.deepEqual(filterUiOptions(items, ""), items);
});

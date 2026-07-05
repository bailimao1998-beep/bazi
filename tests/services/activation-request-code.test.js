/*
 * 申请码测试：机器码 ↔ 申请码 双向转换、容错输入、隐私边界。
 */
import test from "node:test";
import assert from "node:assert/strict";

import {
  buildActivationRequestCode,
  parseActivationRequestCode,
} from "../../js/services/activation/requestCode.js";

const MACHINE = "AB12-CD34-EF56-AB78";

test("机器码可封装为申请码并解析还原", () => {
  const requestCode = buildActivationRequestCode(MACHINE);
  assert.ok(requestCode.startsWith("BAZI-REQ-"));
  assert.deepEqual(parseActivationRequestCode(requestCode), { machineId: MACHINE });
});

test("申请码不含明文机器码与个人信息", () => {
  const requestCode = buildActivationRequestCode(MACHINE);
  assert.equal(requestCode.includes(MACHINE), false);
  assert.equal(requestCode.includes("AB12"), false);
});

test("容错：带空白换行、小写机器码、微信复制包裹均可识别", () => {
  const requestCode = buildActivationRequestCode(MACHINE);
  assert.deepEqual(parseActivationRequestCode(`  ${requestCode}\n`), { machineId: MACHINE });
  assert.deepEqual(parseActivationRequestCode("ab12-cd34-ef56-ab78"), { machineId: MACHINE });
  assert.deepEqual(parseActivationRequestCode(`申请码：${requestCode}`), { machineId: MACHINE });
});

test("非法输入返回null", () => {
  assert.equal(parseActivationRequestCode(""), null);
  assert.equal(parseActivationRequestCode("随便一段文字"), null);
  assert.equal(parseActivationRequestCode("BAZI-REQ-!!!!"), null);
  assert.equal(buildActivationRequestCode("not-a-machine"), null);
  assert.equal(buildActivationRequestCode(null), null);
});

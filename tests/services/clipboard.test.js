import test from "node:test";
import assert from "node:assert/strict";
import { copyText } from "../../js/shared/clipboard.js";

test("安卓复制通过原生桥完成，原生复制失败时不会误报已复制", async (t) => {
  const original = globalThis.baziMachine;
  t.after(() => {
    if (original === undefined) delete globalThis.baziMachine;
    else globalThis.baziMachine = original;
  });
  let copied;
  globalThis.baziMachine = { copyText: (text) => { copied = text; return true; } };
  await copyText("BAZI-REQ-手机申请码");
  assert.equal(copied, "BAZI-REQ-手机申请码");
  globalThis.baziMachine = { copyText: () => false };
  await assert.rejects(copyText("申请码"), /复制未完成/);
});

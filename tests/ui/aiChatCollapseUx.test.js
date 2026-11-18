import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../../js/app/appController.js", import.meta.url), "utf8");
const index = await readFile(new URL("../../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../../styles/chat/ai-chat.css", import.meta.url), "utf8");

test("AI问答开合由当前页面控制器统一管理", () => {
  assert.match(source, /function bindAiChatDrawer/);
  assert.match(source, /function setAiChatOpen/);
  assert.match(source, /roots\.aiChatToggle\?\.addEventListener\("click"/);
  assert.match(source, /roots\.aiChatClose\?\.addEventListener\("click"/);
  assert.match(source, /roots\.aiChatDrawer\.hidden = !store\.aiChatOpen/);
});

test("页面只保留一个真实问答抽屉入口", () => {
  assert.match(index, /id="aiChatToggle"/);
  assert.match(index, /id="aiChatDrawer" hidden/);
  assert.match(index, /id="aiChatClose"/);
  assert.match(css, /#aiChatClose/);
});

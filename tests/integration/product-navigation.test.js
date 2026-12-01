import test from "node:test";
import assert from "node:assert/strict";
import { createProductNavigation, isProductRoot, productRoute } from "../../js/app/product/productNavigation.js";

test("五个主页面没有上一级按钮，系统返回回到排盘入口", () => {
  const navigation = createProductNavigation();
  for (const page of ["home", "archives", "chat-select", "reports", "settings"]) {
    assert.equal(isProductRoot(page), true);
    assert.equal(navigation.back(page), page === "home" ? null : "home");
  }
  assert.equal(productRoute("unknown"), "home");
});

test("从档案新建并保存后返回档案，不重开已提交的表单", () => {
  const navigation = createProductNavigation();
  navigation.enter("birth", "archives");
  navigation.enter("chart", "birth");
  assert.equal(navigation.back("chart"), "archives");
});

test("从示例新建时可退回示例，保存新命盘后返回首页", () => {
  const navigation = createProductNavigation();
  navigation.enter("chart", "home");
  navigation.enter("birth", "chart");
  assert.equal(navigation.back("birth"), "chart");
  navigation.enter("chart", "birth");
  assert.equal(navigation.back("chart"), "home");
});

test("报告的父入口分别保留为命盘、报告列表和首页", () => {
  const navigation = createProductNavigation();
  for (const page of ["chart", "reports", "home"]) {
    navigation.enter("report", page);
    assert.equal(navigation.back("report"), page);
  }
});

test("配置 AI 后继续报告不会改写它的返回入口", () => {
  const navigation = createProductNavigation();
  navigation.enter("report", "reports");
  navigation.enter("settings", "report");
  navigation.enter("report", "settings", { remember: false });
  assert.equal(navigation.back("report"), "reports");
});

test("问答始终返回档案选择，隐私说明返回实际入口", () => {
  const navigation = createProductNavigation();
  navigation.enter("chat", "archives");
  assert.equal(navigation.back("chat"), "chat-select");
  navigation.enter("privacy", "chart");
  assert.equal(navigation.back("privacy"), "chart");
});

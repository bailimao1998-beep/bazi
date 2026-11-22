import test from "node:test";
import assert from "node:assert/strict";
import {
  renderUiButton, renderUiIconButton, renderUiField, renderUiSwitch,
  renderUiSegmented, renderUiBadge, renderUiEmpty, uiAttributes,
} from "../../js/ui/product/components/primitives.js";
import {
  renderUiDisclosure, renderUiStatus, renderUiAppHeader, renderUiNavigation,
} from "../../js/ui/product/components/compositions.js";

test("组件文本与结构化属性阻止用户内容变成可执行标记", () => {
  const payload = '\"><img src=x onerror=alert(1)>';
  const html = renderUiButton({ label: payload, action: payload, attributes: {
    title: payload, "data-id": payload, onclick: "alert(1)", style: "color:red",
    formaction: "https://attacker.example", "aria-pressed": false,
  } });
  assert.ok(!html.includes("<img"));
  assert.ok(html.includes("&quot;&gt;&lt;img"));
  assert.ok(!/\s(?:onclick|style|formaction)=/.test(html));
  assert.ok(html.includes('aria-pressed="false"'));
  assert.equal(uiAttributes('onclick="alert(1)"'), "");
  assert.equal(uiAttributes({ 'data-x" onfocus': "bad", unknown: "value" }), "");
  assert.equal(renderUiBadge({ label: payload }).includes("<img"), false);
  assert.equal(renderUiEmpty({ title: payload, description: payload }).includes("<img"), false);
});

test("只有显式HTML插槽接收内部标记，加载按钮保留提交保护与无障碍状态", () => {
  assert.ok(renderUiButton({ contentHtml: "<b>内部图文</b>" }).includes("<b>内部图文</b>"));
  const loading = renderUiButton({ label: "生成报告", loading: true, attributes: { disabled: false, "aria-busy": "false", type: "submit" } });
  assert.match(loading, /\sdisabled(?:\s|>)/);
  assert.match(loading, /aria-busy="true"/);
  assert.match(loading, /type="button"/);
  assert.match(loading, /处理中…/);
  assert.throws(() => renderUiIconButton({ iconHtml: "<svg></svg>" }), /accessible label/);
  assert.match(renderUiIconButton({ label: "更多操作", iconHtml: "<svg></svg>" }), /aria-label="更多操作"/);
});

test("错误与说明关联到真实字段，特殊输入不会退回系统日期选择器", () => {
  const field = renderUiField({ id: "birth-date", name: "birthDate", label: "出生日期", value: '" onfocus="bad', type: "date", hint: "按年、月、日填写", error: "请补全年份", attributes: { "aria-describedby": "external-help" } });
  assert.match(field, /type="text"/);
  assert.match(field, /aria-invalid="true"/);
  assert.match(field, /aria-describedby="external-help birth-date-hint birth-date-error"/);
  assert.match(field, /value="&quot; onfocus=&quot;bad"/);
  assert.ok(!field.includes('value="" onfocus='));
  const multiline = renderUiField({ name: "question", multiline: true, value: "</textarea><script>bad</script>" });
  assert.ok(!multiline.includes("<script>"));
  assert.match(multiline, /&lt;\/textarea&gt;/);
});

test("开关与分段保留原生表单状态，包括零值、停用和用户文字转义", () => {
  const toggle = renderUiSwitch({ name: "trueSolarTime", label: "真太阳时", checked: true, disabled: true });
  assert.match(toggle, /type="checkbox"/);
  assert.match(toggle, /role="switch"/);
  assert.match(toggle, /name="trueSolarTime"/);
  assert.match(toggle, /\schecked(?:\s|>)/);
  assert.match(toggle, /\sdisabled(?:\s|>)/);
  const segmented = renderUiSegmented({ name: "gender", value: 0, label: "性别", options: [{ value: 0, label: "<男>" }, { value: 1, label: "女", disabled: true }] });
  assert.match(segmented, /value="0" checked/);
  assert.match(segmented, /value="1" disabled/);
  assert.ok(segmented.includes("&lt;男&gt;"));
  assert.ok(!segmented.includes("<男>"));
});

test("组合组件保留初始展开状态和必要的导航身份，不暴露未开启的返回按钮", () => {
  const open = renderUiDisclosure({ title: "接口与模型", open: true, contentHtml: "<p>内部资料</p>" });
  assert.match(open, /<details[^>]+\sopen>/);
  assert.match(open, /aria-expanded="true"/);
  assert.ok(!renderUiDisclosure({ title: "关闭" }).includes(" open"));
  assert.match(renderUiStatus({ tone: "error", message: "<出错>" }), /role="alert"/);
  assert.ok(renderUiStatus({ message: "<出错>" }).includes("&lt;出错&gt;"));
  const header = renderUiAppHeader();
  assert.match(header, /id="productBack"[^>]*hidden/);
  assert.match(header, /id="productHeaderTitle"/);
  const navigation = renderUiNavigation();
  for (const tab of ["archives", "chat", "home", "reports", "settings"]) assert.ok(navigation.includes(`data-tab="${tab}"`));
  assert.match(navigation, /href="#home"[^>]*p-tab-center/);
});

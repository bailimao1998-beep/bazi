import {
  escapeUi, renderUiButton, renderUiField, renderUiSwitch, renderUiSegmented,
  renderUiBadge, renderUiEmpty, renderUiCardHeader,
} from "./primitives.js";
import { renderUiCard, renderUiStatus, renderUiDisclosure, renderUiMenu, renderUiNavigation, mountUiCompositions } from "./compositions.js";
import { renderUiSelect, renderUiTimeField, mountUiControls } from "./controls.js";
import { openUiSelect } from "./selectors.js";
import { mountUiViewport } from "./viewport.js";
import { openUiDialog, closeAllUiOverlays } from "./overlay.js";
import { openProductLocationPicker, locationLabel } from "../productLocationPicker.js";

const root = document.getElementById("showcase");
const icon = (path, className = "p-svg") => `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
const plusIcon = icon('<path d="M12 5v14M5 12h14"/>');
const folderIcon = icon('<path d="M3 7h7l2 2h9v11H3zM3 7V4h7l2 3"/>');
const moreIcon = icon('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>');
const button = (label, action, variant = "secondary", options = {}) => renderUiButton({ label, variant, attributes: { "data-demo-action": action }, ...options });
const section = (id, label, contentHtml) => `<section id="${id}" class="showcase-section"><h2 class="showcase-label">${escapeUi(label)}</h2>${contentHtml}</section>`;
const card = contentHtml => renderUiCard({ contentHtml });

root.innerHTML = `<header class="showcase-intro"><p class="p-kicker">四柱排盘 · 组件预览</p><h1>每个细节，保持一致。</h1><p>清楚的层级、轻盈的留白，以及同一套操作方式。下面均为演示内容，可以直接点选体验。</p>${renderUiBadge({ label: "只使用演示资料", tone: "accent" })}</header>
  <div id="showcaseFeedback">${renderUiStatus({ message: "这里的操作不会读取或修改你的档案。" })}</div>
  ${section("buttons", "01 · 按钮与反馈", card(`<div class="showcase-row">${button("新建命盘", "notice", "primary", { iconHtml: plusIcon })}${button("查看档案", "notice")}${button("了解更多", "notice", "ghost")}${button("删除演示", "confirm", "danger")}</div><div class="showcase-row" style="margin-top:16px">${renderUiButton({ label: "不可用", disabled: true })}${renderUiButton({ label: "生成中", loading: true, loadingLabel: "正在整理…" })}${renderUiBadge({ label: "已保存", tone: "success" })}${renderUiBadge({ label: "待补充", tone: "warning" })}</div>`))}
  ${section("fields", "02 · 填写与选择", card(`${renderUiCardHeader({ title: "新建一份档案", description: "填写内容、开关和选择器使用同样的尺寸与间距。" })}<form id="showcaseForm" novalidate>${renderUiField({ name: "demoName", label: "称呼", value: "小禾", hint: "只用于这份演示。", attributes: { autocomplete: "off" } })}<div class="showcase-grid">${renderUiField({ id: "demoCalendar", label: "历法", controlHtml: renderUiSelect({ name: "demoCalendar", label: "历法", value: "solar", attributes: { id: "demoCalendar" }, options: [{ value: "solar", label: "公历" }, { value: "lunar", label: "农历" }] }) })}${renderUiField({ id: "demoBirthTime", label: "出生时间", controlHtml: renderUiTimeField({ name: "demoBirthTime", label: "出生时间", value: "", attributes: { id: "demoBirthTime" } }), hint: "未填写时，保持空白。" })}</div>${renderUiSegmented({ name: "demoGender", label: "性别", value: "male", options: [{ value: "male", label: "男" }, { value: "female", label: "女" }] })}${renderUiSwitch({ name: "demoSolar", label: "使用真太阳时", description: "用于检查开关的交互与选中状态。" })}${renderUiField({ name: "demoInvalid", label: "错误提示示例", value: "25", error: "小时请填写 0 至 23 的整数。", attributes: { inputmode: "numeric", maxlength: 2 } })}${button("打开带搜索的选择器", "select", "secondary", { block: true })}</form>`))}
  ${section("location", "03 · 地点与浮层", card(`${renderUiCardHeader({ title: "出生地点", description: "按省份浏览，或直接搜索城市和区县。" })}<p class="showcase-note" id="demoLocationValue">尚未选择演示地点</p><div class="showcase-row" style="margin-top:16px">${button("选择演示地点", "location")}${button("查看确认窗口", "confirm", "ghost")}</div>`))}
  ${section("cards", "04 · 卡片与展开", card(`${renderUiCardHeader({ kicker: "演示档案", title: "小禾", description: "这是一份用来查看布局的合成资料。", iconHtml: folderIcon, actionHtml: renderUiBadge({ label: "本机保存", tone: "accent" }) })}${renderUiDisclosure({ title: "查看排盘设置", contentHtml: '<p class="showcase-note">历法、时间与地点的设置集中展示，展开后可以复核，收起后让页面保持清楚。</p>' })}${renderUiDisclosure({ title: "补充说明", open: true, contentHtml: '<p class="showcase-note">展开状态、边框和文字层级在每个页面保持一致。</p>' })}`))}
  ${section("menus", "05 · 更多操作", card(`<div class="showcase-menu-row"><div><h3>演示档案</h3><p class="showcase-note">点右侧按钮，或点击空白处收起。</p></div>${renderUiMenu({ label: "演示档案更多操作", iconHtml: moreIcon, contentHtml: `${button("重命名", "rename", "ghost")}${button("删除演示", "confirm", "danger")}` })}</div>`))}
  ${section("status", "06 · 状态与空白页", `${card(`${renderUiStatus({ tone: "success", message: "演示资料已整理完成。" })}${renderUiStatus({ tone: "loading", message: "正在生成报告，请稍候…" })}${renderUiStatus({ tone: "error", message: "暂时无法连接，请检查网络后重试。" })}`)}${card(renderUiEmpty({ iconHtml: folderIcon, title: "还没有报告", description: "先选择一份档案，再生成你的第一份报告。", actionHtml: button("选择演示档案", "select", "primary") }))}`)}
  ${section("table", "07 · 排盘表格", card(`${renderUiCardHeader({ title: "四柱展示", description: "仅展示字级、对齐和间距，不提供命理解读。" })}<table class="up-table showcase-table"><thead><tr><th scope="col">四柱</th><th scope="col">年柱</th><th scope="col">月柱</th><th scope="col">日柱</th><th scope="col">时柱</th></tr></thead><tbody><tr><td>天干</td><td>甲</td><td>丙</td><td>戊</td><td>庚</td></tr><tr><td>地支</td><td>子</td><td>寅</td><td>辰</td><td>申</td></tr></tbody></table>`))}
  ${section("navigation", "08 · 底部导航", `<div class="showcase-navigation">${renderUiNavigation()}</div><p class="showcase-note">这是导航的样式演示，点选不会离开预览。</p>`)}`;

const viewport = mountUiViewport(document);
const unmountCompositions = mountUiCompositions(root);
const unmountControls = mountUiControls(root);
const feedback = root.querySelector("#showcaseFeedback");
const showFeedback = message => { feedback.innerHTML = renderUiStatus({ tone: "success", message }); };
const demoOptions = [
  { value: "a", label: "小禾", description: "演示档案 · 公历资料" },
  { value: "b", label: "小山", description: "演示档案 · 农历资料" },
  { value: "locked", label: "尚未开放", description: "这个选项暂时无法使用", disabled: true },
];
const catalog = { cities: [
  { province: "四川省", city: "成都市", area: "武侯区", name: "武侯区", longitude: 104.043, latitude: 30.642 },
  { province: "四川省", city: "成都市", area: "青羊区", name: "青羊区", longitude: 104.062, latitude: 30.674 },
  { province: "浙江省", city: "杭州市", area: "西湖区", name: "西湖区", longitude: 120.13, latitude: 30.259 },
  { province: "福建省", city: "福州市", area: "鼓楼区", name: "鼓楼区", longitude: 119.303, latitude: 26.082 },
] };
let selectedLocation;

function showConfirmation() {
  root.querySelectorAll(".up-menu[open]").forEach(menu => { menu.open = false; });
  const dialog = openUiDialog({ title: "删除这份演示？", description: "这里只演示确认与取消，不会删除任何实际资料。", footerHtml: `${renderUiButton({ label: "保留", variant: "secondary", attributes: { "data-demo-cancel": "" } })}${renderUiButton({ label: "确认删除", variant: "danger", attributes: { "data-demo-confirm": "" } })}` });
  dialog.actions.querySelector("[data-demo-cancel]").addEventListener("click", () => dialog.close("cancel"), { once: true });
  dialog.actions.querySelector("[data-demo-confirm]").addEventListener("click", () => { dialog.close("confirm"); showFeedback("已完成确认演示，你的实际档案没有变化。"); }, { once: true });
}

root.addEventListener("click", event => {
  const nav = event.target.closest(".showcase-navigation a");
  if (nav) {
    event.preventDefault();
    root.querySelectorAll(".showcase-navigation a").forEach(link => { link.classList.toggle("active", link === nav); if (link === nav) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current"); });
    showFeedback(`已选中“${nav.textContent.trim()}”导航。`);
    return;
  }
  const action = event.target.closest("[data-demo-action]")?.dataset.demoAction;
  if (action === "confirm") showConfirmation();
  else if (action === "select") openUiSelect({ title: "选择演示档案", searchable: true, options: demoOptions, onConfirm(value, option) { showFeedback(`已选中“${option.label}”。`); } });
  else if (action === "location") openProductLocationPicker({ catalog, selected: selectedLocation ? { selectedLocation } : {}, onSelect(location) { selectedLocation = location; root.querySelector("#demoLocationValue").textContent = locationLabel(location); showFeedback(`已选中“${locationLabel(location)}”。`); } });
  else if (action === "rename") { root.querySelector(".up-menu").open = false; root.querySelector('[name="demoName"]').focus(); showFeedback("可以在上方称呼栏修改演示名称。"); }
  else if (action === "notice") showFeedback("按钮响应正常。这次操作仅用于演示。");
});
root.addEventListener("change", event => {
  if (event.target.name === "demoSolar") showFeedback(event.target.checked ? "演示开关已开启。" : "演示开关已关闭。");
  else if (event.target.name === "demoGender") showFeedback(`演示性别已切换为${event.target.value === "male" ? "男" : "女"}。`);
  else if (event.target.name === "demoBirthTime") showFeedback(`演示时间已选为 ${event.target.value}。`);
  else if (event.target.name === "demoCalendar") showFeedback(`演示历法已选为${event.target.value === "solar" ? "公历" : "农历"}。`);
});
root.querySelector("#showcaseForm").addEventListener("submit", event => event.preventDefault());
root.querySelector('.showcase-navigation [data-tab="home"]').classList.add("active");
root.querySelector('.showcase-navigation [data-tab="home"]').setAttribute("aria-current", "page");
window.addEventListener("pagehide", () => { unmountControls(); unmountCompositions(); viewport.destroy(); closeAllUiOverlays(); }, { once: true });

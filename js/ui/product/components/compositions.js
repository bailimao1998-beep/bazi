import { escapeUi, renderUiIconButton, uiAttributes } from "./primitives.js";

const joinClasses = (...values) => values.filter(Boolean).join(" ");
const attributeClass = attributes => typeof attributes?.class === "string" ? attributes.class : "";

export function renderUiCard({ contentHtml = "", className = "", attributes = {} } = {}) {
  return `<section ${uiAttributes({ ...attributes, class: joinClasses("up-card", className, attributeClass(attributes)) })}>${contentHtml}</section>`;
}

export function renderUiStatus({ tone = "info", message = "", contentHtml, className = "", attributes = {} } = {}) {
  const state = ["info", "error", "loading", "success"].includes(tone) ? tone : "info";
  return `<div ${uiAttributes({ ...attributes, class: joinClasses("up-status", `up-status--${state}`, className, attributeClass(attributes)), role: state === "error" ? "alert" : "status", ...(state === "loading" ? { "aria-busy": "true" } : {}) })}>${state === "loading" ? '<span class="up-spinner" aria-hidden="true"></span>' : ""}<div class="up-status__content">${contentHtml ?? escapeUi(message)}</div></div>`;
}

/** summaryHtml is the summary's internal markup, never a full <summary> element. */
export function renderUiDisclosure({ title = "", summaryHtml, contentHtml = "", open = false, className = "", attributes = {} } = {}) {
  return `<details ${uiAttributes({ ...attributes, class: joinClasses("up-disclosure", className, attributeClass(attributes)), open })}><summary class="up-disclosure__summary" aria-expanded="${Boolean(open)}">${summaryHtml ?? escapeUi(title)}</summary><div class="up-disclosure__body">${contentHtml}</div></details>`;
}

export function renderUiMenu({ label = "更多操作", iconHtml = "", contentHtml = "", className = "", attributes = {} } = {}) {
  return `<details ${uiAttributes({ ...attributes, class: joinClasses("up-menu", className, attributeClass(attributes)) })}><summary class="up-menu__trigger" aria-label="${escapeUi(label)}" aria-expanded="false">${iconHtml || escapeUi(label)}</summary><div class="up-menu__body">${contentHtml}</div></details>`;
}

const navPaths = {
  back: '<path d="m14 6-6 6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  settings: '<path d="m9.6 3-.7 2.1-2 .9-2.1-.4-2.4 4.2 1.5 1.7v2l-1.5 1.7 2.4 4.2 2.2-.4 1.9.9.7 2.1h4.8l.7-2.1 2-.9 2.1.4 2.4-4.2-1.5-1.7v-2l1.5-1.7-2.4-4.2-2.2.4-1.9-.9-.7-2.1Z"/><circle cx="12" cy="12" r="3"/>',
  archives: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z"/><path d="M3 10h18"/>',
  chat: '<path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9.2 9.2 0 0 1-3.5-.7L3 21l1.6-5A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/>',
  home: '<path d="M4 5h4v5H4zM16 5h4v5h-4zM4 14h4v5H4zM16 14h4v5h-4zM12 3v18"/>',
  reports: '<path d="M13.5 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9.5Z"/><path d="M13 3v7h7M8 14h8M8 17.5h5"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/>',
};
const navIcon = name => `<svg class="p-svg" viewBox="0 0 24 24" aria-hidden="true">${navPaths[name] || navPaths.home}</svg>`;

export function renderUiAppHeader({ title = "四柱排盘" } = {}) {
  return `<header class="p-header up-app-header">${renderUiIconButton({ label: "返回", iconHtml: navIcon("back"), variant: "ghost", className: "p-icon", attributes: { id: "productBack", hidden: true } })}<div class="p-brand"><span class="p-mark" aria-hidden="true">四</span><h1 id="productHeaderTitle">${escapeUi(title)}</h1></div>${renderUiIconButton({ label: "新建命盘", iconHtml: navIcon("plus"), variant: "ghost", className: "p-icon", attributes: { id: "productCreate", hidden: true } })}${renderUiIconButton({ label: "设置", iconHtml: navIcon("settings"), variant: "ghost", className: "p-icon", attributes: { id: "productSettings", hidden: true } })}</header>`;
}

export function renderUiNavigation() {
  const tabs = [["archives", "archives", "档案", "archives"], ["chat", "chat-select", "问答", "chat"], ["home", "home", "排盘", "home"], ["reports", "reports", "报告", "reports"], ["settings", "settings", "我的", "profile"]];
  return `<nav class="p-tabs up-nav up-app-navigation" aria-label="主导航">${tabs.map(([tab, route, label, image]) => `<a href="#${route}" data-tab="${tab}" class="up-nav__item${tab === "home" ? " p-tab-center" : ""}">${tab === "home" ? `<span class="p-tab-center-icon">${navIcon(image)}</span>` : navIcon(image)}<span>${label}</span></a>`).join("")}</nav>`;
}

const mounted = new WeakMap();

/**
 * Progressive adapter for retained business templates. Adds component classes without
 * replacing nodes, so form values, event delegation and chart disclosure IDs survive.
 */
export function mountUiCompositions(root) {
  if (!root?.querySelectorAll || !root?.addEventListener) return () => {};
  mounted.get(root)?.();
  const document = root.ownerDocument || root;
  const query = (scope, selector) => [scope.matches?.(selector) ? scope : null, ...scope.querySelectorAll(selector)].filter(Boolean);
  const summaryOf = details => Array.from(details.children).find(child => child.tagName === "SUMMARY");
  const sync = details => {
    const summary = summaryOf(details);
    if (summary) summary.setAttribute("aria-expanded", String(details.open));
    details.classList.toggle("open", details.open);
  };
  const decorate = scope => {
    for (const button of query(scope, "button")) {
      if (button.matches(".up-select-trigger,.up-select__trigger,.up-select-option,.up-time-choice")) continue;
      button.classList.add("up-button");
      if (![...button.classList].some(name => /^up-button--(primary|secondary|ghost|danger)$/.test(name))) {
        button.classList.add(button.matches(".p-primary") ? "up-button--primary" : button.matches(".p-danger") ? "up-button--danger" : button.matches(".p-link,.p-icon") ? "up-button--ghost" : "up-button--secondary");
      }
      if (button.matches(".p-icon")) button.classList.add("up-icon-button");
      if (button.matches(".p-full")) button.classList.add("up-button--block");
    }
    for (const input of query(scope, "input,textarea")) {
      if (input.matches('[type="hidden"],.up-switch__input,.up-segmented__input')) continue;
      if (input.type === "checkbox" || input.type === "radio") {
        input.classList.add(input.type === "checkbox" ? "up-checkbox" : "up-radio");
        input.closest("label")?.classList.add("up-choice-label");
      } else input.classList.add("up-input");
    }
    for (const card of query(scope, ".p-card")) card.classList.add("up-card");
    for (const empty of query(scope, ".p-empty")) empty.classList.add("up-empty");
    for (const table of query(scope, "table")) table.classList.add("up-table");
    for (const nav of query(scope, "nav")) nav.classList.add("up-nav");
    for (const status of query(scope, ".p-error,.p-loading,.p-notice")) {
      status.classList.add("up-status");
      status.classList.add(status.matches(".p-error") ? "up-status--error" : status.matches(".p-loading") ? "up-status--loading" : "up-status--info");
    }
    for (const details of query(scope, "details")) {
      const summary = summaryOf(details);
      if (!summary) continue;
      const menu = details.matches(".p-profile-menu,.up-menu");
      details.classList.add(menu ? "up-menu" : "up-disclosure");
      summary.classList.add(menu ? "up-menu__trigger" : "up-disclosure__summary");
      if (menu) {
        const body = Array.from(details.children).find(child => child !== summary);
        body?.classList.add("up-menu__body");
      }
      sync(details);
    }
  };
  decorate(root);
  const closeMenus = except => {
    for (const menu of root.querySelectorAll("details.up-menu[open]")) {
      if (menu === except) continue;
      menu.open = false;
      sync(menu);
    }
  };
  const onClick = event => {
    if (event.defaultPrevented) return;
    const summary = event.target.closest?.("summary.up-disclosure__summary,summary.up-menu__trigger");
    if (!summary || !root.contains(summary)) return;
    const details = summary.parentElement;
    if (details?.tagName !== "DETAILS") return;
    const interactive = event.target.closest("button,a,input,textarea,select");
    if (interactive && interactive !== summary && summary.contains(interactive)) return;
    event.preventDefault();
    if (details.matches(".up-menu")) closeMenus(details);
    details.open = !details.open;
    sync(details);
  };
  const onToggle = event => { if (event.target.matches?.("details.up-disclosure,details.up-menu")) sync(event.target); };
  const onOutside = event => {
    for (const menu of root.querySelectorAll("details.up-menu[open]")) {
      if (!menu.contains(event.target)) { menu.open = false; sync(menu); }
    }
  };
  const onKeyDown = event => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    const menus = Array.from(root.querySelectorAll("details.up-menu[open]"));
    if (!menus.length) return;
    const focused = menus.find(menu => menu.contains(document.activeElement));
    closeMenus();
    if (focused) summaryOf(focused)?.focus({ preventScroll: true });
    event.preventDefault();
  };
  root.addEventListener("click", onClick);
  root.addEventListener("toggle", onToggle, true);
  document.addEventListener("pointerdown", onOutside);
  document.addEventListener("keydown", onKeyDown);
  const Observer = document.defaultView?.MutationObserver;
  const observer = Observer ? new Observer(records => {
    for (const record of records) for (const node of record.addedNodes) if (node.nodeType === 1) decorate(node);
  }) : null;
  observer?.observe(root, { childList: true, subtree: true });
  const cleanup = () => {
    observer?.disconnect();
    root.removeEventListener("click", onClick);
    root.removeEventListener("toggle", onToggle, true);
    document.removeEventListener("pointerdown", onOutside);
    document.removeEventListener("keydown", onKeyDown);
    if (mounted.get(root) === cleanup) mounted.delete(root);
  };
  mounted.set(root, cleanup);
  return cleanup;
}

/** The same priority rule is shared by Escape and Android's Back integration. */
export function closeTopUiMenu(root = document) {
  const menu = Array.from(root.querySelectorAll('details.up-menu[open]')).at(-1);
  if (!menu) return false;
  menu.open = false;
  menu.querySelector(':scope>summary')?.setAttribute('aria-expanded','false');
  menu.querySelector(':scope>summary')?.focus({preventScroll:true});
  return true;
}

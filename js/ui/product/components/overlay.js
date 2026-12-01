import { escapeUi, renderUiButton } from "./primitives.js";

const overlays = [];
let nextOverlayId = 0;
let bodyState = null;

const focusableSelector = 'button:not(:disabled), input:not(:disabled):not([type="hidden"]), textarea:not(:disabled), a[href], details > summary, [tabindex]:not([tabindex="-1"])';

function visible(element) {
  return Boolean(element?.isConnected && !element.closest("[inert]") && element.getClientRects().length && getComputedStyle(element).visibility !== "hidden");
}

function focus(element, { preventScroll = true } = {}) {
  if (typeof element?.focus !== "function" || !visible(element)) return false;
  element.focus({ preventScroll });
  return document.activeElement === element;
}

function restoreAttribute(element, name, value) {
  if (value === null) element.removeAttribute(name);
  else element.setAttribute(name, value);
}

function takeBackgroundSnapshot() {
  return Array.from(document.body.children).map(element => {
    const state = { element, inert: element.getAttribute("inert"), ariaHidden: element.getAttribute("aria-hidden") };
    element.setAttribute("inert", "");
    element.setAttribute("aria-hidden", "true");
    return state;
  });
}

function restoreBackground(snapshot) {
  for (const { element, inert, ariaHidden } of snapshot) {
    if (!element.isConnected) continue;
    restoreAttribute(element, "inert", inert);
    restoreAttribute(element, "aria-hidden", ariaHidden);
  }
}

function notify(callback, ...args) {
  if (typeof callback !== "function") return;
  try { callback(...args); }
  catch (error) { console.error("UI overlay callback failed.", error); }
}

function closeFrom(record, reason) {
  const index = overlays.indexOf(record);
  if (index < 0) return false;
  // A parent cannot disappear while leaving a child dialog and an inert page behind.
  const closing = overlays.splice(index);
  for (const item of [...closing].reverse()) {
    item.closed = true;
    item.cleanup();
    item.element.remove();
    restoreBackground(item.background);
  }
  if (!overlays.length && bodyState) {
    if (bodyState.overflow) document.body.style.setProperty("overflow", bodyState.overflow, bodyState.overflowPriority);
    else document.body.style.removeProperty("overflow");
    if (!bodyState.hadOpenClass) document.body.classList.remove("up-overlay-open");
    if (window.scrollX !== bodyState.scrollX || window.scrollY !== bodyState.scrollY) window.scrollTo(bodyState.scrollX, bodyState.scrollY);
    bodyState = null;
  }
  const top = overlays.at(-1);
  if (!top || top.panel.contains(record.previousFocus)) {
    if (!focus(record.previousFocus) && top) focus(top.heading);
  } else focus(top.heading);
  for (const item of [...closing].reverse()) notify(item.onClose, item === record ? reason : "parent-close");
  return true;
}

/**
 * Shared application-owned modal surface. contentHtml/footerHtml are trusted markup
 * slots; all titles, descriptions and button labels are escaped automatically.
 */
function openOverlay(kind, {
  title = "", description = "", contentHtml = "", footerHtml = "",
  closeLabel = "取消", closeOnBackdrop = true, dismissible = true, showCloseButton = true,
  initialFocus, onMount, onClose, role = "dialog",
} = {}) {
  if (typeof document === "undefined" || !document.body) throw new Error("UI overlays need a mounted document.");
  const id = `up-overlay-${++nextOverlayId}`;
  const previousFocus = document.activeElement;
  const element = document.createElement("div");
  element.className = "up-overlay";
  element.dataset.uiOverlay = id;
  element.innerHTML = `<section class="up-overlay-panel up-${kind}" role="${role === "alertdialog" ? "alertdialog" : "dialog"}" aria-modal="true" aria-labelledby="${id}-title"${description ? ` aria-describedby="${id}-description"` : ""}>
    ${kind === "sheet" ? '<div class="up-overlay-handle" aria-hidden="true"></div>' : ""}
    <header class="up-overlay-header"><div class="up-overlay-heading"><h2 id="${id}-title" tabindex="-1">${escapeUi(title)}</h2>${kind === "sheet" && description ? `<p id="${id}-description">${escapeUi(description)}</p>` : ""}</div>
      ${dismissible && showCloseButton ? renderUiButton({ label: closeLabel, variant: "ghost", className: "up-overlay-close", attributes: { "data-ui-overlay-close": "", "aria-label": closeLabel } }) : ""}
    </header>
    <div class="up-overlay-body">${kind === "dialog" && description ? `<p class="up-dialog-description" id="${id}-description">${escapeUi(description)}</p>` : ""}${contentHtml}</div>
    <footer class="up-overlay-actions"${footerHtml ? "" : " hidden"}>${footerHtml}</footer>
  </section>`;
  const panel = element.querySelector(".up-overlay-panel");
  const heading = element.querySelector("h2");
  const body = element.querySelector(".up-overlay-body");
  const actions = element.querySelector(".up-overlay-actions");
  const viewport = window.visualViewport;
  const syncViewport = () => {
    const height = viewport?.height || window.innerHeight;
    panel.classList.toggle("up-overlay-panel--compact", height <= 560);
    panel.classList.toggle("up-overlay-panel--short", height <= 400);
    panel.classList.toggle("up-overlay-panel--minimal", height <= 280);
  };
  syncViewport();
  const record = { element, panel, heading, previousFocus, onClose, dismissible, closed: false, background: null, cleanup: () => {} };
  const isTop = () => overlays.at(-1) === record;
  const requestClose = reason => {
    if (isTop() && dismissible) closeFrom(record, reason);
  };
  const controller = {
    element, panel, body, actions,
    get closed() { return record.closed; },
    close(reason = "cancel") { return closeFrom(record, reason); },
    destroy() { return closeFrom(record, "destroy"); },
  };
  const onClick = event => {
    if (!isTop()) return;
    if (event.target === element && closeOnBackdrop) requestClose("backdrop");
    else if (event.target.closest("[data-ui-overlay-close]")) requestClose("cancel");
  };
  const onKeyDown = event => {
    if (!isTop()) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopImmediatePropagation();
      requestClose("escape");
      return;
    }
    if (event.key !== "Tab") return;
    const targets = Array.from(panel.querySelectorAll(focusableSelector)).filter(target => !target.matches(":disabled") && visible(target));
    if (!targets.length) {
      event.preventDefault();
      focus(heading);
      return;
    }
    const first = targets[0];
    const last = targets.at(-1);
    if (!targets.includes(document.activeElement) || (event.shiftKey && document.activeElement === first)) {
      event.preventDefault();
      focus(event.shiftKey ? last : first, { preventScroll: false });
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      focus(first, { preventScroll: false });
    }
  };
  const onFocusIn = event => {
    if (isTop() && !panel.contains(event.target)) focus(heading);
  };
  if (!bodyState) {
    bodyState = { overflow: document.body.style.getPropertyValue("overflow"), overflowPriority: document.body.style.getPropertyPriority("overflow"), hadOpenClass: document.body.classList.contains("up-overlay-open"), scrollX: window.scrollX, scrollY: window.scrollY };
    document.body.style.overflow = "hidden";
    document.body.classList.add("up-overlay-open");
  }
  record.background = takeBackgroundSnapshot();
  overlays.push(record);
  document.body.append(element);
  element.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeyDown, true);
  document.addEventListener("focusin", onFocusIn, true);
  viewport?.addEventListener("resize", syncViewport, { passive: true });
  window.addEventListener("resize", syncViewport, { passive: true });
  let mountCleanup;
  record.cleanup = () => {
    element.removeEventListener("click", onClick);
    document.removeEventListener("keydown", onKeyDown, true);
    document.removeEventListener("focusin", onFocusIn, true);
    viewport?.removeEventListener("resize", syncViewport);
    window.removeEventListener("resize", syncViewport);
    notify(mountCleanup);
  };
  try { mountCleanup = onMount?.(controller); }
  catch (error) {
    closeFrom(record, "mount-error");
    throw error;
  }
  if (record.closed) notify(mountCleanup);
  if (!record.closed) {
    const target = typeof initialFocus === "string" ? panel.querySelector(initialFocus) : initialFocus;
    if (!focus(target)) focus(heading);
  }
  return controller;
}

export const openUiSheet = options => openOverlay("sheet", options);
export const openUiDialog = options => openOverlay("dialog", options);

/** Return true whenever a modal owns Back, including a non-dismissible dialog. */
export function closeTopUiOverlay(reason = "back") {
  const top = overlays.at(-1);
  if (!top) return false;
  if (top.dismissible) closeFrom(top, reason);
  return true;
}

export const hasUiOverlay = () => overlays.length > 0;

export function closeAllUiOverlays(reason = "destroy") {
  return overlays.length ? closeFrom(overlays[0], reason) : false;
}

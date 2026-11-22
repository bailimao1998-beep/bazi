/** Reserve the space actually occupied by app chrome, including wrapped text. */
export function mountUiViewport(document = globalThis.document) {
  const window = document.defaultView;
  const measured = new Map([
    ['.p-header', '--p-header-offset'],
    ['.p-tabs', '--p-tabs-height'],
    ['.p-birth-submit', '--p-birth-footer-height'],
    ['.p-section-nav,.p-reader-nav', '--p-reader-nav-height'],
  ]);
  const observed = new Set();
  let frame = 0;
  const sync = () => {
    frame = 0;
    const viewport = window.visualViewport;
    document.documentElement.style.setProperty('--product-viewport-height', `${viewport?.height || window.innerHeight}px`);
    document.documentElement.style.setProperty('--product-viewport-top', `${viewport?.offsetTop || 0}px`);
    for (const [selector, property] of measured) {
      const node = document.querySelector(selector);
      const height = node ? Math.ceil(node.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty(property, `${height}px`);
    }
  };
  const schedule = () => { if (!frame) frame = window.requestAnimationFrame(sync); };
  const observer = window.ResizeObserver ? new window.ResizeObserver(schedule) : null;
  function refresh() {
    for (const node of observed) if (!node.isConnected) { observer?.unobserve(node); observed.delete(node); }
    for (const selector of measured.keys()) {
      const node = document.querySelector(selector);
      if (node && !observed.has(node)) { observer?.observe(node); observed.add(node); }
    }
    sync();
  }
  window.addEventListener('resize', schedule, { passive: true });
  window.visualViewport?.addEventListener('resize', schedule, { passive: true });
  window.visualViewport?.addEventListener('scroll', schedule, { passive: true });
  refresh();
  return { refresh, destroy() {
    observer?.disconnect();
    window.removeEventListener('resize', schedule);
    window.visualViewport?.removeEventListener('resize', schedule);
    window.visualViewport?.removeEventListener('scroll', schedule);
    if (frame) window.cancelAnimationFrame(frame);
  } };
}

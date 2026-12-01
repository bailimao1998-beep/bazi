const roots = new Set(["home", "archives", "chat-select", "reports", "settings"]);
const pages = new Set([...roots, "birth", "chart", "report", "chat", "privacy"]);

export const isProductRoot = route => roots.has(route);
export const productRoute = route => pages.has(route) ? route : "home";

// 页面之间只记录明确的父入口，避免旧路由栈与当前档案、报告混在一起。
export function createProductNavigation() {
  const parents = new Map();
  return {
    enter(next, from, { remember = true } = {}) {
      next = productRoute(next);
      if (!remember || next === from || roots.has(next)) return next;
      if (next === "chat") parents.set(next, "chat-select");
      else if (next === "chart" && from === "birth") {
        const origin = parents.get("birth");
        parents.set(next, (origin === "chart" ? parents.get("chart") : origin) || "home");
      }
      else if (next === "report") parents.set(next, ["chart", "reports", "home"].includes(from) ? from : "chart");
      else parents.set(next, productRoute(from));
      return next;
    },
    back(route) {
      if (route === "home") return null;
      if (roots.has(route)) return "home";
      return parents.get(route) || ({ chat: "chat-select", report: "chart", privacy: "settings" }[route] || "home");
    },
  };
}

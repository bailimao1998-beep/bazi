/*
 * 高风险结构提示卡（仅 master 档渲染）：
 * 确定性引擎命中后展示审定文案，不经过 AI 自由发挥。
 */
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderList(title, items = []) {
  const rows = (Array.isArray(items) ? items : []).filter(Boolean);
  if (!rows.length) return "";
  return `
    <div class="master-risk-block">
      <h4>${escapeHtml(title)}</h4>
      <ul>${rows.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
  `;
}

export function renderMasterRiskPanel(root, { matchedRules = [], isMasterTier = false } = {}) {
  if (!root) return;
  if (!isMasterTier) {
    root.hidden = true;
    root.innerHTML = "";
    return;
  }
  root.hidden = false;
  if (!matchedRules.length) {
    root.innerHTML = `
      <div class="plugin-header"><p class="eyebrow">主控专区</p><h2>高风险结构提示</h2></div>
      <p class="muted">当前命盘未命中高风险结构候选。</p>
    `;
    return;
  }
  root.innerHTML = `
    <div class="plugin-header"><p class="eyebrow">主控专区</p><h2>高风险结构提示</h2></div>
    <p class="master-risk-notice">以下内容为执业内部参考，命中仅代表结构候选成立，禁止按原文向客户复述；沟通口径见各卡"表达上限"。</p>
    ${matchedRules.map((rule) => `
      <article class="master-risk-card">
        <header>
          <strong>⚠ ${escapeHtml(rule.title)}</strong>
          <small>${escapeHtml(rule.category ?? "")} · ${escapeHtml(rule.certainty ?? "conditional")}</small>
        </header>
        ${renderList("命中条件", rule.requires)}
        ${renderList("古籍口径", rule.imagery?.core)}
        ${renderList("削弱条件", rule.weakeningConditions)}
        ${renderList("现代应用与表达上限", rule.advice)}
        ${renderList("复核要点", rule.imagery?.realityChecks)}
        ${renderList("红线（禁止事项）", rule.prohibitions)}
      </article>
    `).join("")}
  `;
}

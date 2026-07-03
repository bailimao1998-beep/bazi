// 复核提示集中渲染：全局去重后收进一个可折叠区块，避免同一句边界话术在报告里反复出现。

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function dedupeReviewNotes(...groups) {
  const seen = new Set();
  const notes = [];
  for (const group of groups) {
    const items = Array.isArray(group) ? group : [group];
    for (const item of items) {
      const text = String(item ?? "").trim();
      if (!text || seen.has(text)) continue;
      seen.add(text);
      notes.push(text);
    }
  }
  return notes;
}

export function renderReviewNotes(groupsOrNotes, { title = "人工复核要点" } = {}) {
  const notes = dedupeReviewNotes(groupsOrNotes);
  if (!notes.length) return "";
  return `
    <details class="review-notes">
      <summary>${escapeHtml(title)}（${notes.length}条）</summary>
      <ul>${notes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </details>
  `;
}

import { escapeUi } from './primitives.js';

export const renderUiToast = ({ id = 'productToast' } = {}) => `<div id="${escapeUi(id)}" class="up-toast" role="status" aria-live="polite" aria-atomic="true" hidden></div>`;

let timer;
/** Replaces the previous message; notices never accumulate over the page. */
export function showUiToast(message, { duration = 4500, target = document.querySelector('#productToast') } = {}) {
  if (!target) return;
  clearTimeout(timer);
  target.classList.add('up-toast');
  target.setAttribute('aria-atomic', 'true');
  target.textContent = String(message ?? '');
  target.hidden = false;
  timer = setTimeout(() => { target.hidden = true; }, duration);
}

const paths = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  chart: '<path d="M4 5h4v5H4zM16 5h4v5h-4zM4 14h4v5H4zM16 14h4v5h-4zM12 3v18"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12 7.8L3 21l1.6-5A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h8M8 14h5"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4ZM12 5v15"/>',
  arrow: '<path d="m9 5 7 7-7 7"/>',
  shield: '<path d="m12 3 8 3v5c0 5-5 9-8 10-3-1-8-5-8-10V6Z"/><path d="m8 12 3 3 5-6"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
};
export const icon = name => `<svg class="p-svg" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.arrow}</svg>`;

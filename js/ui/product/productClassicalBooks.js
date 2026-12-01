const bookUrl = new URL('../../../data/content/reference/classical-book-notes.json', import.meta.url);
let bookRequest;

export function loadProductClassicalBooks() {
  if (!bookRequest) {
    bookRequest = fetch(bookUrl).then(response => {
      if (!response.ok) throw new Error('典籍书目未加载。');
      return response.json();
    }).catch(error => {
      bookRequest = null;
      throw error;
    });
  }
  return bookRequest;
}

export function findProductClassicalNotes(library, keys) {
  const lookup = new Set(keys);
  return (library?.books ?? []).flatMap(book => book.notes.filter(note => note.keys.some(key => lookup.has(key)))
    .map(note => ({ ...note, book: book.title })));
}

export function findProductBookInterpretations(catalog, keys) {
  const found = [...new Set(keys)].flatMap(key => catalog?.bookInterpretations?.[key] ?? []);
  return [...new Map(found.map(entry => [`${entry.url}|${entry.meaning}`, entry])).values()];
}

export function findProductClimateNote(library, dayStem, monthBranch) {
  if (!dayStem || !monthBranch) return null;
  return findProductClassicalNotes(library, [`climate:${dayStem}:${monthBranch}`])[0] ?? null;
}

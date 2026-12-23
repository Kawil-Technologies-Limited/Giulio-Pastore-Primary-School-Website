// Academics page: turns the pages of the open book.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!calm) {
  for (const book of document.querySelectorAll('.open-book')) {
    new MutationObserver(() => {
      if (book.hidden) return;
      book.animate([{ transform: 'perspective(70rem) rotateY(-14deg)', transformOrigin: 'left', opacity: 0.2 }, { transform: 'none', transformOrigin: 'left', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
    }).observe(book, { attributeFilter: ['hidden'] });
  }
}

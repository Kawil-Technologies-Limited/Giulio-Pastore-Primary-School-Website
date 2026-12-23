// Parent circulars: shares the newest letter with the phone's own menu, or WhatsApp.
const letter = document.querySelector('[data-letter]');
document.querySelector('[data-share-letter]').addEventListener('click', async () => {
  const page = { title: letter.querySelector('h2').textContent, url: `${location.origin}${location.pathname}#${letter.id}` };
  if (!navigator.share) {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${page.title} ${page.url}`)}`, '_blank', 'noopener');
    return;
  }
  try { await navigator.share(page); } catch { /* the visitor closed the menu */ }
});

// Photo gallery: change the size of the photos with the buttons or two fingers, like a phone's photo app.
const albums = document.querySelector('.albums');
const photos = [...document.querySelectorAll('.grid img')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const buttons = [...document.querySelectorAll('[data-step]')];
// 0 is one large photo in a row on phones, and 3 is the smallest size
let zoom = 2;

function setZoom(next) {
  if (next < 0 || next > 3 || next === zoom) return;
  const onScreen = photos.map((photo) => [photo, photo.getBoundingClientRect()]).filter(([, box]) => box.bottom > 0 && box.top < innerHeight);
  // Keep the photo in the middle of the screen where it is
  const middle = onScreen.reduce((best, item) => (Math.abs(item[1].top - innerHeight / 2) < Math.abs(best[1].top - innerHeight / 2) ? item : best), onScreen[0]);
  zoom = next;
  albums.dataset.zoom = zoom;
  for (const button of buttons) button.disabled = zoom + Number(button.dataset.step) < 0 || zoom + Number(button.dataset.step) > 3;
  const width = photos[0].clientWidth;
  for (const photo of photos) photo.sizes = `${width}px`;
  if (!middle) return;
  scrollBy({ top: middle[0].getBoundingClientRect().top - middle[1].top, behavior: 'instant' });
  if (calm) return;
  for (const [photo, old] of onScreen) {
    const now = photo.getBoundingClientRect();
    photo.parentElement.animate(
      [{ transformOrigin: '0 0', transform: `translate(${old.left - now.left}px, ${old.top - now.top}px) scale(${old.width / now.width})` }, { transformOrigin: '0 0', transform: 'none' }],
      { duration: 420, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    );
  }
}
for (const button of buttons) button.addEventListener('click', () => setZoom(zoom + Number(button.dataset.step)));

/* Two fingers */
let apart;
const distance = ([a, b]) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
albums.addEventListener('touchstart', ({ touches }) => { if (touches.length === 2) apart = distance(touches); }, { passive: true });
albums.addEventListener('touchmove', (event) => {
  if (event.touches.length !== 2 || !apart) return;
  event.preventDefault();
  const now = distance(event.touches);
  if (now > apart * 1.35) { setZoom(zoom - 1); apart = now; }
  if (now < apart / 1.35) { setZoom(zoom + 1); apart = now; }
}, { passive: false });
albums.addEventListener('touchend', () => { apart = undefined; });

/* Show which album is on the screen */
const links = [...document.querySelectorAll('.album-bar nav a')];
const watcher = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    for (const link of links) {
      const here = link.hash === `#${target.id}`;
      if (here) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      if (here) link.parentElement.scrollTo({ left: link.offsetLeft - 24, behavior: calm ? 'auto' : 'smooth' });
    }
  }
}, { rootMargin: '-35% 0px -60%' });
for (const album of document.querySelectorAll('.album')) watcher.observe(album);

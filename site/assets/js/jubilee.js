// Golden Jubilee page: blow out the candles, and play the film without leaving the page.
const cake = document.querySelector('[data-cake]');
const candles = [...cake.querySelectorAll('.candle')];
const blow = document.querySelector('[data-blow]');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

blow.addEventListener('click', async () => {
  const lit = !cake.classList.contains('is-out');
  if (!lit) {
    cake.classList.remove('is-out');
    for (const candle of candles) candle.classList.remove('is-out');
    blow.textContent = 'Blow out the candles';
    return;
  }
  blow.disabled = true;
  if (!calm) {
    // The breath travels across the cake from left to right
    const start = cake.getBoundingClientRect();
    await Promise.all(candles.map((candle) => new Promise((done) => {
      const across = (candle.getBoundingClientRect().left - start.left) / start.width;
      setTimeout(() => { candle.classList.add('is-out'); done(); }, across * 900 + Math.random() * 160);
    })));
    await new Promise((done) => { setTimeout(done, 500); });
  }
  cake.classList.add('is-out');
  if (!calm) {
    cake.querySelectorAll('.cake__rays path').forEach((ray, i) => ray.animate(
      [{ opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1 }],
      { duration: 700, delay: i * 25, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'backwards' },
    ));
  }
  blow.textContent = 'Light them again';
  blow.disabled = false;
});

const film = document.querySelector('[data-film]');
film.querySelector('a').addEventListener('click', (event) => {
  if (!navigator.onLine) return;
  event.preventDefault();
  const player = document.createElement('iframe');
  player.src = `https://www.youtube-nocookie.com/embed/${film.dataset.film}?autoplay=1&rel=0`;
  player.title = 'Film of the Golden Jubilee';
  player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  film.replaceChildren(player);
  player.focus();
});

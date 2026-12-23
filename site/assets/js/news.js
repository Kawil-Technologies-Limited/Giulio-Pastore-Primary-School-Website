// School news: stories open in a reader that can also read them aloud.
// Every story is written once, in school-news.html. This file copies it into the reader.
const stories = [...document.querySelectorAll('[data-stories] > .story')];
const byAddress = () => stories.find((story) => story.id === decodeURIComponent(location.hash.slice(1)));
const titleOf = (story) => story.querySelector('h2').textContent;
const pageTitle = document.title;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const reader = document.createElement('dialog');
reader.className = 'reader';
reader.setAttribute('aria-labelledby', 'reader-title');
reader.innerHTML = `
  <div class="reader__bar">
    <button class="button button--quiet button--small" type="button" data-listen aria-pressed="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9zM17 8a6 6 0 0 1 0 8v-2.500a3 3 0 0 0 0-3z"/></svg><span>Listen</span></button>
    <button class="button button--quiet button--small" type="button" data-share>Share</button>
    <button class="button button--small" type="button" data-close>Close</button>
  </div>
  <article class="reader__body"></article>`;
document.body.append(reader);
const body = reader.querySelector('.reader__body');
const listen = reader.querySelector('[data-listen]');
let current;

function fill(story) {
  current = story;
  const title = story.querySelector('h2').cloneNode(true);
  title.id = 'reader-title';
  const text = document.createElement('div');
  text.className = 'reader__text';
  text.append(...story.querySelector('.story__full > div').cloneNode(true).childNodes);
  for (const image of text.querySelectorAll('img')) image.loading = 'eager';
  const photo = story.querySelector('img').cloneNode();
  photo.loading = 'eager';
  body.replaceChildren(photo, title, story.querySelector('.story__date').cloneNode(true), text);

  const next = stories[(stories.indexOf(story) + 1) % stories.length];
  if (next !== story) {
    const link = document.createElement('a');
    link.className = 'reader__next';
    link.href = `#${next.id}`;
    link.append('Next story', Object.assign(document.createElement('strong'), { textContent: titleOf(next) }));
    body.append(link);
  }
  document.title = `${titleOf(story)} | Giulio Pastore Primary`;
  reader.scrollTop = 0;
}

// The photo on the page grows into the photo in the reader
function open(story) {
  hush();
  const change = () => { fill(story); if (!reader.open) reader.showModal(); };
  if (reader.open || calm || !document.startViewTransition) return change();
  const small = story.querySelector('img');
  small.style.viewTransitionName = 'story-photo';
  const move = document.startViewTransition(() => {
    small.style.viewTransitionName = '';
    change();
    body.querySelector('img').style.viewTransitionName = 'story-photo';
  });
  move.finished.finally(() => { body.querySelector('img').style.viewTransitionName = ''; });
}

// Each story has its own address, so it can be shared, and the phone's back button closes it
function follow() {
  const story = byAddress();
  if (story) open(story);
  else if (reader.open) reader.close();
}
addEventListener('popstate', follow);
let openedHere = false;
document.querySelector('[data-stories]').addEventListener('click', (event) => {
  const story = event.target.closest('summary, .story > img')?.closest('.story');
  if (!story) return;
  event.preventDefault();
  openedHere = true;
  history.pushState(null, '', `#${story.id}`);
  open(story);
});
body.addEventListener('click', (event) => {
  const link = event.target.closest('.reader__next');
  if (!link) return;
  event.preventDefault();
  history.replaceState(null, '', link.href);
  open(byAddress());
});
reader.querySelector('[data-close]').addEventListener('click', () => reader.close());
reader.addEventListener('click', (event) => { if (event.target === reader) reader.close(); });
reader.addEventListener('close', () => {
  hush();
  document.title = pageTitle;
  current.querySelector('summary').focus({ preventScroll: true });
  if (!byAddress()) return;
  if (openedHere) history.back();
  else history.replaceState(null, '', location.pathname);
  openedHere = false;
});

/* Sharing: the phone's own share menu, or WhatsApp */
reader.querySelector('[data-share]').addEventListener('click', async () => {
  const story = { title: titleOf(current), url: `${location.origin}${location.pathname}#${current.id}` };
  if (!navigator.share) {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${story.title} ${story.url}`)}`, '_blank', 'noopener');
    return;
  }
  try { await navigator.share(story); } catch { /* the visitor closed the menu */ }
});

/* Reading aloud, one part at a time, with the part marked on the page */
const voice = window.speechSynthesis;
listen.hidden = !voice;
let reading = 0;
function hush() {
  reading++;
  voice?.cancel();
  body.querySelector('.is-read')?.classList.remove('is-read');
  listen.setAttribute('aria-pressed', false);
  listen.querySelector('span').textContent = 'Listen';
}
function speak(parts, turn) {
  body.querySelector('.is-read')?.classList.remove('is-read');
  const [part, ...rest] = parts;
  if (!part) return hush();
  part.classList.add('is-read');
  part.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  const words = new SpeechSynthesisUtterance(part.innerText);
  words.lang = 'en-GB';
  words.rate = 0.92;
  words.onend = () => { if (turn === reading) speak(rest, turn); };
  words.onerror = () => {
    if (turn !== reading) return;
    hush();
    listen.querySelector('span').textContent = 'No voice on this phone';
  };
  voice.speak(words);
}
listen.addEventListener('click', () => {
  if (listen.getAttribute('aria-pressed') === 'true') return hush();
  hush();
  listen.setAttribute('aria-pressed', true);
  listen.querySelector('span').textContent = 'Stop';
  speak([...body.querySelectorAll('h2, .reader__text > :not(figure)')], reading);
});
addEventListener('pagehide', hush);

/* Tells Google about each story */
const data = Object.assign(document.createElement('script'), { type: 'application/ld+json' });
data.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': stories.map((story) => ({
    '@type': 'NewsArticle',
    headline: titleOf(story),
    image: story.querySelector('img').src,
    datePublished: story.querySelector('time').dateTime,
    author: { '@type': 'Person', name: story.querySelector('.story__date span').textContent.split(',')[0] },
    description: story.querySelector('.story__short').textContent,
    url: `https://giuliopastore.sc.ug/school-news#${story.id}`,
  })),
});
document.head.append(data);

if (byAddress()) open(byAddress());

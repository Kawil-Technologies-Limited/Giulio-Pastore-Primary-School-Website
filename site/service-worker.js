// Makes the website work as an app and without internet.
// Pages come from the internet first, so visitors always see the latest news.
// The saved copy is used only when the connection fails or is very slow.
//
// When a file in SHELL is renamed, change it here too. Raise VERSION to clear old saved files.
importScripts('/assets/js/outbox.js');

const VERSION = 'school-files-v3.7.3';
const PAGES = 'school-pages';
const SLOW = 4000; // milliseconds to wait before using a saved copy
const MOST_PAGES = 40;
const MOST_FILES = 120;

const SHELL = [
  '/offline.html',
  '/assets/css/main.css',
  '/assets/css/home.css',
  '/assets/css/about.css',
  '/assets/css/contact.css',
  '/assets/css/admissions.css',
  '/assets/css/fees.css',
  '/assets/css/academics.css',
  '/assets/css/staff.css',
  '/assets/css/life.css',
  '/assets/css/boarding.css',
  '/assets/css/news.css',
  '/assets/css/events.css',
  '/assets/css/circulars.css',
  '/assets/js/news.js',
  '/assets/js/calendar.js',
  '/assets/js/circulars.js',
  '/assets/css/gallery.css',
  '/assets/css/jubilee.css',
  '/assets/css/vacancies.css',
  '/assets/js/photos.js',
  '/assets/js/gallery.js',
  '/assets/js/jubilee.js',
  '/assets/js/closing.js',
  '/assets/js/vacancies.js',
  '/assets/css/support.css',
  '/assets/css/privacy.css',
  '/assets/css/safeguarding.css',
  '/assets/js/lamp.js',
  '/assets/js/visits.js',
  '/assets/js/privacy.js',
  '/assets/js/safeguarding.js',
  '/assets/js/about.js',
  '/assets/js/contact.js',
  '/assets/js/lists.js',
  '/assets/js/admissions.js',
  '/assets/js/fees.js',
  '/assets/js/academics.js',
  '/assets/js/staff.js',
  '/assets/js/life.js',
  '/assets/js/boarding.js',
  '/assets/js/main.js',
  '/assets/js/home.js',
  '/assets/js/app.js',
  '/assets/js/outbox.js',
  '/assets/fonts/bricolage-condensed.woff2',
  '/assets/fonts/andika-400.woff2',
  '/assets/fonts/andika-700.woff2',
  '/assets/img/brand/badge-128.webp',
  '/assets/img/brand/favicon.png',
  '/assets/img/home/learners-560.webp',
  '/manifest.json',
];
// Saved after installing, so they open offline even if never visited. Add key pages as they are built.
const KEY_PAGES = ['/', '/about-us.html', '/contact-us.html', '/admissions.html', '/fees.html', '/academic-program.html', '/boarding.html', '/school-staff.html', '/school-life.html', '/school-news.html', '/school-events.html', '/circulars.html', '/school-gallery.html', '/golden-jubilee-celebration-2024.html', '/job-application.html', '/privacy.html', '/safeguarding.html'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const files = await caches.open(VERSION);
    await files.addAll(SHELL.map((url) => new Request(url, { cache: 'reload' })));
    const pages = await caches.open(PAGES);
    await Promise.allSettled(KEY_PAGES.map((url) => pages.add(new Request(url, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

// Also removes everything saved by the version 2 website
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name !== VERSION && name !== PAGES) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || request.headers.has('range')) return;

  if (request.mode === 'navigate') {
    event.respondWith(latest(event, PAGES, url.origin + url.pathname, MOST_PAGES).catch(() => caches.match('/offline.html')));
  } else if (/\.(css|js|json)$/.test(url.pathname)) {
    event.respondWith(latest(event, VERSION, request, MOST_FILES));
  } else if (/^\/assets\/(img|fonts)\//.test(url.pathname)) {
    event.respondWith(savedFirst(event, request));
  }
});

async function keep(cacheName, key, response, limit) {
  const cache = await caches.open(cacheName);
  await cache.put(key, response);
  const keys = await cache.keys();
  const shell = new Set(SHELL.map((path) => location.origin + path));
  const removable = keys.filter((entry) => !shell.has(entry.url));
  for (const old of removable.slice(0, Math.max(0, keys.length - limit))) await cache.delete(old);
}

// Internet first. Falls back to the saved copy after an error or a slow wait.
async function latest(event, cacheName, key, limit) {
  const network = fetch(event.request).then((response) => {
    if (response.ok && !response.redirected) event.waitUntil(keep(cacheName, key, response.clone(), limit));
    return response;
  });
  event.waitUntil(network.catch(() => {}));
  const saved = await (await caches.open(cacheName)).match(key);
  if (!saved) return network;
  const slow = new Promise((resolve) => { setTimeout(resolve, SLOW, saved); });
  return Promise.race([network.catch(() => saved), slow]);
}

// Photos and fonts rarely change. Give a changed photo a new file name.
async function savedFirst(event, request) {
  const saved = await caches.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) event.waitUntil(keep(VERSION, request, response.clone(), MOST_FILES));
  return response;
}

// Sends saved forms when the phone is back online, even if the app is closed.
// Android and desktop Chrome support this. On iPhone, app.js sends them at the next visit.
self.addEventListener('sync', (event) => {
  if (event.tag !== 'send-forms') return;
  event.waitUntil((async () => {
    const result = await self.outbox.sendAll();
    for (const client of await self.clients.matchAll()) client.postMessage({ type: 'forms-sent', result });
  })());
});

// The school app: installing, working offline and sending saved forms.
import './outbox.js';
import { answer, setAnswer, start } from './visits.js';

const statusBar = document.querySelector('[data-status]');
let hideTimer;
function say(text, keep = false) {
  clearTimeout(hideTimer);
  statusBar.hidden = false;
  statusBar.textContent = text;
  if (!keep) hideTimer = setTimeout(() => { statusBar.hidden = true; }, 6000);
}

// Storage can be blocked in private windows, so failures are ignored
const remember = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* not saved */ } },
};

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js').catch((error) => console.warn('Offline mode is not available:', error));
  navigator.serviceWorker.addEventListener('message', ({ data }) => {
    if (data?.type === 'forms-sent') report(data.result);
  });
}

/* Online and offline */
addEventListener('offline', () => say('You are offline. Saved pages still open.'));
addEventListener('online', async () => {
  say('You are back online.');
  await sendSaved();
});
if (!navigator.onLine) say('You are offline. Saved pages still open.');

/* Saved forms */
function report({ sent, refused }) {
  if (sent) say(sent === 1 ? 'Your saved message has been sent.' : `Your ${sent} saved messages have been sent.`);
  if (refused) say('A saved message could not be sent. Please call the school on 0774 232 363.', true);
}
async function sendSaved() {
  try {
    const waiting = await self.outbox.all();
    if (waiting.length && navigator.onLine) report(await self.outbox.sendAll());
  } catch { /* still waiting: tried again at the next connection or visit */ }
}
sendSaved();

// Add data-app-form to a form to send it without leaving the page and save it when offline
for (const form of document.querySelectorAll('form[data-app-form]')) {
  const status = form.querySelector('.form__status');
  const button = form.querySelector('[type="submit"]');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending…';
    const saved = { url: form.action, entries: [...new FormData(form)], savedAt: Date.now() };
    try {
      if (await self.outbox.post(saved)) {
        status.textContent = form.dataset.sent ?? 'Message sent. The school will reply to you.';
        form.reset();
        form.dispatchEvent(new Event('form-done'));
      } else {
        status.textContent = 'The message was not accepted. Please call the school on 0774 232 363.';
      }
    } catch {
      try {
        await self.outbox.add(saved);
        const worker = await navigator.serviceWorker?.getRegistration();
        await worker?.sync?.register('send-forms').catch(() => {});
        status.textContent = 'Saved on this phone. It will be sent when you are back online.';
        form.reset();
        form.dispatchEvent(new Event('form-done'));
      } catch {
        status.textContent = 'You are offline and this phone could not save the message. Please try again later.';
      }
    }
    button.disabled = false;
  });
}

/* Counting visits. The visitor is asked once, and can change the answer on the privacy page */
const countCard = document.querySelector('[data-count-card]');
const nothingOpen = () => !document.querySelector('dialog[open], .install-card:not([hidden])');
start();
if (!answer() && navigator.onLine) setTimeout(() => { if (nothingOpen() && !answer()) countCard.hidden = false; }, 9000);
for (const button of countCard.querySelectorAll('[data-count]')) {
  button.addEventListener('click', () => {
    setAnswer(button.dataset.count === 'yes');
    countCard.hidden = true;
  });
}

/* Installing. The browser only allows it after the visitor taps a button. */
const card = document.querySelector('[data-install-card]');
const installButtons = document.querySelectorAll('[data-install]');
const showInstallButtons = (show) => installButtons.forEach((button) => { button.hidden = !show; });
const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isApple = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const WAIT = 14 * 24 * 60 * 60 * 1000; // ask again after two weeks
let browserPrompt;

const visits = Number(remember.get('page-views') ?? 0) + 1;
remember.set('page-views', visits);

function offerInstall() {
  showInstallButtons(true);
  if (Date.now() - Number(remember.get('install-later') ?? 0) < WAIT) return;
  // Wait until the visitor has shown interest: the second page, or 20 seconds on the first
  setTimeout(() => { if (nothingOpen()) card.hidden = false; }, visits > 1 ? 1500 : 20000);
}
function showAppleSteps() {
  card.querySelector('[data-install-text]').textContent = 'Tap the Share button in your browser, then choose “Add to Home Screen”.';
  card.querySelector('[data-install-now]').hidden = true;
  card.querySelector('[data-install-later]').textContent = 'Close';
}
async function install() {
  if (!browserPrompt) {
    card.hidden = false;
    return;
  }
  card.hidden = true;
  browserPrompt.prompt();
  const { outcome } = await browserPrompt.userChoice;
  browserPrompt = undefined;
  showInstallButtons(false);
  if (outcome !== 'accepted') remember.set('install-later', Date.now());
}

if (!installed) {
  addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    browserPrompt = event;
    offerInstall();
  });
  if (isApple) {
    showAppleSteps();
    offerInstall();
  }
}
addEventListener('appinstalled', () => {
  card.hidden = true;
  showInstallButtons(false);
  say('The school app is on your home screen.');
});
installButtons.forEach((button) => button.addEventListener('click', install));
card.querySelector('[data-install-now]').addEventListener('click', install);
card.querySelector('[data-install-later]').addEventListener('click', () => {
  card.hidden = true;
  remember.set('install-later', Date.now());
});

/* Back button for the installed app */
if (installed && location.pathname !== '/') {
  const back = document.querySelector('[data-app-back]');
  back.hidden = false;
  back.addEventListener('click', () => (history.length > 1 ? history.back() : location.assign('/')));
}

/* Offline page */
document.querySelector('[data-reload]')?.addEventListener('click', () => location.reload());
const savedList = document.querySelector('[data-saved-pages]');
if (savedList && 'caches' in window) {
  const pages = await (await caches.open('school-pages')).keys();
  const items = await Promise.all(pages.map(async ({ url }) => {
    const html = await (await caches.match(url)).text();
    const title = new DOMParser().parseFromString(html, 'text/html').title.split(' | ')[0];
    const link = Object.assign(document.createElement('a'), { href: url, textContent: title || url });
    const item = document.createElement('li');
    item.append(link);
    return item;
  }));
  if (items.length) savedList.replaceChildren(...items);
}

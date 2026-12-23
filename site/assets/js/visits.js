// Google Analytics. It loads only after the visitor agrees, and only on the school's own address,
// so previews and local copies are never counted.
const ID = 'G-PZ2QB4YWNJ';
const HOSTS = ['giuliopastore.sc.ug', 'www.giuliopastore.sc.ug'];
const KEY = 'count-visits';

// 'yes', 'no', or null when the visitor has not been asked
export const answer = () => { try { return localStorage.getItem(KEY); } catch { return 'no'; } };

export function setAnswer(yes) {
  try { localStorage.setItem(KEY, yes ? 'yes' : 'no'); } catch { return; }
  window[`ga-disable-${ID}`] = !yes;
  if (yes) return start();
  for (const name of document.cookie.split('; ').map((cookie) => cookie.split('=')[0])) {
    if (/^_ga/.test(name)) document.cookie = `${name}=; max-age=0; path=/; domain=.giuliopastore.sc.ug`;
  }
}

let started = false;
export function start() {
  if (started || answer() !== 'yes' || !HOSTS.includes(location.hostname)) return;
  started = true;
  window.dataLayer = window.dataLayer ?? [];
  // Google's script reads "arguments", so this cannot be an arrow function
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.append(script);
}

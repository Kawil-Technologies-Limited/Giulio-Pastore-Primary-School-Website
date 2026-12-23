# The school app and offline mode

The website can be installed on a phone or computer like an app. There is no app store and no separate code.

## What works

| Feature | Android and desktop Chrome or Edge | iPhone and iPad |
| --- | --- | --- |
| Install | Our card appears, then the browser asks | Our card shows the steps: Share, then Add to Home Screen |
| Pages already opened | Open without internet | Open without internet |
| Forms filled in offline | Saved, then sent in the background | Saved, then sent the next time the app is open and online |
| Parent portal and videos | Need internet | Need internet |

Browsers do not let a website install itself. The visitor always has to agree. Our card appears on the second page they open, or after 20 seconds on the first. If they choose "Not now", it waits two weeks.

## Which files do what

| File | Job |
| --- | --- |
| `site/manifest.json` | App name, colours and icons |
| `site/service-worker.js` | Saves pages and sends waiting forms |
| `site/assets/js/app.js` | Install card, connection messages, forms |
| `site/assets/js/outbox.js` | Stores forms until they are sent |

Pages always come from the internet first, so visitors see the latest news. This replaces the version 2 file that kept showing old pages.

## When you change something

- Added a page parents need offline? Add its address to `KEY_PAGES` in `service-worker.js`.
- Renamed a stylesheet, script or font? Update `SHELL` in `service-worker.js` and raise `VERSION`.

## Test it

1. Open the Netlify preview in Chrome. Offline mode also works on Live Server.
2. Press F12, open Application, then Service workers.
3. Open two or three pages, then tick **Offline** and open them again.

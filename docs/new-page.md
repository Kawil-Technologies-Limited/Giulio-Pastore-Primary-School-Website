# Build a new page

1. Copy `site/404.html` and give the copy the address listed in the upgrade plan, such as `about-us.html`.
2. In the `<head>`, change the title and description. Delete the line `<meta name="robots" content="noindex">`.
3. Add the preferred address, for example `<link rel="canonical" href="https://giuliopastore.sc.ug/about-us">`.
4. Write the page between `<main id="main">` and `</main>`. Copy parts from `site/style-guide.html`.
5. In `tools/check.mjs`, remove the page name from the `planned` list.
6. If parents need the page without internet, add its address to `KEY_PAGES` in `site/service-worker.js`.
7. Run `npm run sync`, then `npm run check`.

## Rules

- Use one `<h1>` on each page.
- Start with the phone design at 360 pixels wide, then check 768, 1024 and 1440.
- Use the colour names in `main.css`, such as `var(--royal)`. Do not type new colours into a page.
- Do not use `style="..."`. The security rules block it.
- Give every photo `alt`, `width` and `height`. Add `loading="lazy"` to photos below the first screen.
- Save a changed photo under a new file name, because phones keep the old one.

# Privacy, safeguarding and visit counting

## Approve the two draft pages

`site/privacy.html` and `site/safeguarding.html` were written from the law and common good practice. They are drafts until the school agrees to every line.

1. Print both pages. Give them to the headteacher and the director.
2. Ask them to check the names, phone numbers, promises and how long details are kept.
3. Correct the pages.
4. When they approve in writing, delete the `<section class="draft-note" data-draft>` line from that page.
5. Change the "Last changed" date on the privacy page.

`npm run check:launch` keeps reporting a page until its draft note is gone.

## Counting visits

The site uses the same Google Analytics property as version 2. It loads only when a visitor taps "Yes, count it", and only on giuliopastore.sc.ug. So previews are never counted, and the numbers will be lower than in version 2.

- The code is in `site/assets/js/visits.js`.
- Visitors can change their answer on the privacy page.
- If you add another outside service, add it to the privacy page and to `Content-Security-Policy` in `site/_headers`.

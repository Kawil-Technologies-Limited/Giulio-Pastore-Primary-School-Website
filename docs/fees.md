# Change fees and requirements

`site/fees.html` is the main copy. The payment slip on that page reads the table and lists below it, so there is no script to change.

## Change a fee

1. In `site/fees.html`, find the row, such as `<tr data-classes="P7" data-option="Boarding, required" data-fee="569000">`.
2. Change three numbers: `data-fee` (no comma), the fee you see, and the 75% amount.
3. Change the same fee on the homepage, `site/index.html`, and on `site/boarding.html`.
4. Change "Term 3, 2026" on these pages to the new term.
5. Run `npm run check`. It lists any page that shows a fee which is not on the fees page.

## Change what to bring

Each class group is a `<details class="question need">` block in `site/fees.html`.

- `data-bring`: items for the term
- `data-stationery`: books and pens. Add `data-only="P3"` to an item that only one class needs
- `data-cash`: other payments. Change both `data-amount` and the amount you see

## Change classes and ages

Edit the table "All classes and usual ages" in `site/admissions.html`. The height chart reads it.

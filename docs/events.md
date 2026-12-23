# Change events and term dates

Everything is in `site/school-events.html`. The calendar, the countdown and the "Add the dates to my phone" button read the lists on that page, so you change a date in one place.

## Add an event

1. Search the file for `HOW TO ADD AN EVENT`. Copy the lines from `<li` to `</li>`.
2. Paste them under `data-upcoming`, in date order.
3. Change the date in `data-from` and `datetime`, the day and month on the blue tile, the title, and the time and place.
4. If the event lasts more than one day, add the last day: `data-from="2027-03-15" data-to="2027-03-19"`.
5. Run `npm run check`.

On the day after an event ends, the page moves it to "Past events" by itself. Once a term, move the finished lines in the file too, so the file stays tidy.

## Term dates

The three terms have `data-kind="term"`. When a term date changes, also change it on the homepage (`site/index.html`, "Term dates for 2027") and search the site for the old date.

Public holidays have `data-kind="holiday"` and appear as open circles on the calendar.

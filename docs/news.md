# Add a news story

All stories are in one file, `site/school-news.html`. You write a story once. The page makes the pop-up, the share link and the Listen button for you.

## 1. Prepare the photo

1. Choose one photo that is wider than it is tall. Ask before you use a photo that shows a child or a neighbour.
2. Open [squoosh.app](https://squoosh.app). Set the width to 1000, choose **WebP**, and lower the quality until the photo is less than 100 KB.
3. Think of a short name for the story in small letters with hyphens, such as `sports-day-2027`.
4. In `site/assets/img/news/`, make a folder with that name. Save the photo inside it as `cover.webp`.

## 2. Add the story

1. Open `site/school-news.html` in VSCode. Press Ctrl+F and search for `HOW TO ADD A STORY`.
2. Copy the lines between the two dashed lines, from `<article` to `</article>`.
3. Search for `NEWEST STORY FIRST`. Paste the lines on the next empty line.
4. Change every word in CAPITALS:

| Replace | With |
| --- | --- |
| `SHORT-NAME` (two places) | The name of the photo folder, such as `sports-day-2027` |
| `WHAT THE PHOTO SHOWS` | One sentence for people who cannot see the photo |
| `width` and `height` | The size of your photo. Right-click the photo to see it |
| `TITLE OF THE STORY` | A short title |
| `2027-02-15` | The date as year, month, day |
| `15 February 2027` | The same date in words |
| `WRITER, JOB` | For example, Komakech Richard Odur, Headteacher |
| The two sentences and paragraphs | Your story. Copy a `<p>…</p>` line for each new paragraph |

## 3. Check and send

Run `npm run check`. It tells you if a photo, a date or a part is missing. Then follow the seven steps in the [team guide](team-guide.md).

## Extra parts you can use inside a story

```html
<h3>A SMALL HEADING</h3>

<ul><li>FIRST POINT</li><li>SECOND POINT</li></ul>

<blockquote><p>THE WORDS SOMEONE SAID.</p><footer>WHO SAID THEM</footer></blockquote>

<figure><img src="/assets/img/news/SHORT-NAME/second.webp" alt="WHAT THE PHOTO SHOWS" width="1000" height="667" loading="lazy"></figure>
```

## Rules

- The newest story comes first. It is shown large.
- Do not write a sick or poor person's name, illness or home. Tell what our pupils did.
- Do not write a pupil's full name next to their photo unless the parent agrees.
- To remove a story, delete its lines from `<article` to `</article>` and its photo folder. If the homepage links to it, change that link too.
- A story's address ends with its short name, for example `/school-news#debate-champions`. Do not change the name after you share it.

The Listen button uses the voice of the visitor's own phone. If the phone has no English voice, the button says so.

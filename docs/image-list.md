# Photos: what is real, and what to replace

No page uses a temporary picture or a picture from the version 2 website any more (step 3.7.1). `npm run check:launch` warns if one comes back.

The photos are real, but they are compressed copies from version 2. Better originals will look sharper on computers. To replace one, save the new photo under the same name and size. Then raise `VERSION` in `site/service-worker.js`, so phones fetch it again.

## Photos the school should take

| Photo | For | Size |
| --- | --- | --- |
| The dormitory, clean and ready, with no children in it | `boarding.html` | 1200 px wide |
| Lunch being served | `school-life.html` | 1200 px and 480 px wide |
| A nursery lesson and a primary lesson | `academic-program.html` | 1200 px wide |

## Photos to replace with better originals

| Photos | Why |
| --- | --- |
| Sports photos in `img/home`, `img/life` and `img/gallery/sport` | Many carry the FIMMBO Digital Studio mark |
| Some tour photos in `img/life` and `img/gallery/tours` | The school badge is printed on them |
| `img/news/hearts-in-action` | Only 900 px wide |
| `img/contact/parents.webp` and `parents-720.webp` | Only 992 px wide |

## Sizes to keep

- `home/learners`, `home/team` and `home/javelin` have no background, so the drawing shows behind the pupils. `learners-560` and `team-640` are smaller copies for phones. Replace both sizes together.
- `life`, `gallery` and `jubilee` photos come in two sizes, such as `sport-1.webp` (1200 px) and `sport-1-480.webp`. See [gallery.md](gallery.md).
- `staff` portraits are square, 400 px or more.
- `share` holds one picture for each page, 1200 × 630 px. WhatsApp and Facebook show it when someone shares a link.
- `app` holds the pictures in the install window. See [school-app.md](school-app.md).

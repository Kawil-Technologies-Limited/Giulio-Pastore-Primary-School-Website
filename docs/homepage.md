# How the homepage works

The homepage is one school day. Visitors scroll from sunrise (7:20) to night (9:00), and the clock in the header follows them.

## Change the words

Open `site/index.html`. Each part starts with a comment that gives its time, such as `<!-- 10:30 Break -->`. Change the words between the tags and save.

## Change a time

Change it in two places in the same section: `data-time="8:30"` and the `<time>` inside the heading. The clock updates itself.

## Add a notice

Find `<!-- 1:00 Lunch -->`. Copy one whole `<article class="note">` to `</article>`, paste it above the first one, and change the photo, title, link and date. Keep about five notices.

## Change fees

Find the class, for example `id="class-p4"`. Change the amounts there, on the lunch notice, in the Boarding section and on the fees page.

## Colours

Blue leads. Gold is only for the main button, the sun and the selected item. Red is only for tiny details. Check any new text colour at https://webaim.org/resources/contrastchecker/ and aim for 4.5 or more.

## Libraries

They are stored in `site/assets/vendor/` and load only when needed.

| Library | What it does here |
| --- | --- |
| GSAP, ScrollTrigger, MotionPath | Moves the hills, the sideways sports photos and the javelin |
| Lenis | Smooth scrolling on computers |
| Matter.js | Makes the club shapes fall, bounce and fly |
| Embla Carousel | Swipes the notice board |
| PhotoSwipe | Opens sports photos full screen |

Visitors who turn off motion on their phone or computer see the same page without movement. The page can also be read without JavaScript.

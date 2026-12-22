# Giulio Pastore website v3 upgrade plan

Dec 22, 2026 · Kawil Technologies Limited

## Summary

Version 3 rebuilds the school website page by page in nine phases, from 3.0 (foundation) to 3.8 (launch). It is built on a new Netlify project while the current site stays online. The current Netlify project is deleted last, about 30 days after launch, because it is still receiving job applications.

- **Technology:** plain HTML, CSS and JavaScript, with a few libraries stored inside the project. There is no server and no database.
- **Working method:** each page is built, tested in Google Lighthouse, pushed to GitHub, previewed on Netlify, then approved by Kawil. “Lightroom” in the request is read as Lighthouse, Google’s free website testing tool.
- **Launch target (proposed):** the week of 25 January 2027. Term 1 [opens on 1 February 2027](https://www.matookerepublic.com/news/20261201/here-is-the-2027-school-calendar-term-dates-s1-and-s5-reporting-dates-and-school-hours/). This date holds only if the photos arrive by mid-January and each phase is reviewed within about two days.

### Decisions needed

| Decision | Recommendation | Needed before |
| --- | --- | --- |
| Approve this plan and start 3.0 | Yes, after your comments | Any code |
| Keep the GitHub repository public or make it private | Keep it public. Netlify’s Free and Personal plans [do not include private organisation repositories](https://www.netlify.com/pricing/); Pro does, at $20 a month | 3.0.1 |
| Which Netlify account holds the new project, and on which plan | Use the account that Kawil will keep long term | 3.0.2 |
| Homepage design direction | "One school day". The two samples from step 3.0.3 were not chosen | 3.1 |
| Correct school facts (listed under “Facts to confirm”) | The headteacher confirms them in writing | 3.1 |

## Where the website is today

The version 2 files are complete enough to rebuild from: 12 content pages, a 404 page and an offline page. The content is good, but the structure, speed and search setup need replacing. These findings come from reading the code and the live pages. The live homepage was also tested once in Lighthouse on 22 December 2026.

| Area | What was found | What version 3 does |
| --- | --- | --- |
| Speed | jQuery, Bootstrap, Font Awesome, Owl Carousel, WOW and other libraries load on every page. The live homepage downloads about 70 MB, mostly uncompressed news photos of 5 to 10 MB each | Removes them, uses a small custom stylesheet and compressed photos |
| Old pages shown to visitors | `service-worker.js` serves saved copies first, so returning visitors can miss updates | Ships a new file at the same address that clears the old copies |
| Homepage news | The story title opens the video pop-up instead of the story, and the close button acts on the wrong pop-up | Gives every story its own page |
| Broken link | Every main page links to `staff_registration.html`, which does not exist | Links to the school portal |
| Search (SEO) | No sitemap or robots file in the folder, no structured data, a preferred address (canonical) on only one page, and two or three main headings per page | Adds all of these, with one main heading per page |
| News in search | All four stories sit in pop-ups on one page, so Google cannot list them separately | Maintain it as it is for easy team updates |
| Security | No security headers file. Scripts load from several outside companies | Adds security headers and stores libraries in the project |
| Forms | Contact uses Getform; job applications use Netlify Forms | Both use Getform; Netlify Forms will be uncommented after. For now, also work on it and comment the code out with a guide to activate it, and again comment Getform later. |
| Events | A visitation day on 18 July 2026 is still marked “Upcoming” | Events move to “Past” by date automatically |
| Private working files | Upgrade plan, `SKILL.md` and webmaster guides sit beside the public pages | They move to a `docs` folder that is not published |

### Starting scores

This is the live homepage on a simulated phone. Some outside services were blocked during the test, so real scores may differ.

| Measure | Version 2 homepage | Version 3 target |
| --- | --- | --- |
| Performance | 61 | 95 or more |
| Accessibility | 94 | 100 |
| Best Practices | 96 | 100 |
| SEO | 100 | 100 |
| Main content visible (LCP) | 6.4 seconds | Under 2.5 seconds |
| Layout movement (CLS) | 0.185 | Under 0.1 |

A perfect Lighthouse SEO score checks only the basics. It does not detect the missing sitemap, story pages or structured data.

### Confirmed facts

Kawil has answered the questions about school facts. They are kept in the working copy of this plan, not in this public repository.

## Page list for version 3

Version 3 has 20 pages. Ten are upgraded from version 2, eight are new, and the 404 and offline pages are rebuilt. News stories stay together on the News page so the team can update them easily. A PLE results page can be added later if the school wants one. Existing addresses stay the same where possible, so Google rankings and shared links keep working.

| Page | Address | Type | Phase |
| --- | --- | --- | --- |
| Home | `/` | Upgrade | 3.1 |
| About us, with history, mission and values | `/about-us` | Upgrade | 3.1 |
| Contact us | `/contact-us` | Upgrade | 3.1 |
| Admissions | `/admissions` | New | 3.2 |
| Fees and requirements | `/fees` | New | 3.2 |
| Academic programmes | `/academic-program` | Upgrade | 3.2 |
| Staff and leadership | `/school-staff` | Upgrade | 3.3 |
| School life: sports, faith, clubs, meals | `/school-life` | New | 3.3 |
| Boarding | `/boarding` | New | 3.3 |
| News | `/school-news` | Upgrade | 3.4 |
| Events and term calendar | `/school-events` | Upgrade | 3.4 |
| Parent circulars, current and past | `/circulars` | New | 3.4 |
| Gallery | `/school-gallery` | Upgrade | 3.5 |
| Golden Jubilee 2024 | `/golden-jubilee-celebration-2024` | Upgrade | 3.5 |
| Vacancies and job application | `/job-application` | Upgrade | 3.5 |
| Privacy notice | `/privacy` | New | 3.6 |
| Child safeguarding | `/safeguarding` | New | 3.6 |
| Form “thank you” page | `/thank-you` | New | 3.6 |
| Page not found | `/404` | Rebuild | 3.6 |
| Offline page | `/offline` | Rebuild | 3.6 |

### Pages and files removed

| Removed | What happens to it |
| --- | --- |
| Testimonials page | Quotes move to Home, About us and Admissions. The old address forwards to About us |
| End of term circular page | Becomes the first entry in Parent circulars. The old address forwards there |
| Staff portal registration link | Replaced by the school portal link |
| Webmaster guides, old upgrade plan, `SKILL.md` | Move to `docs`, not visible to the public |
| Unused files: `head.html`, `links.php`, `Fredoka.zip` | Deleted |

The menu becomes seven items: About, Academics, Admissions, School life, News & events, Gallery, Contact. A “Parent portal” button and an “Apply” button sit beside them.

## Design, libraries and standards

### Design direction

The look comes from the school badge: its colours, its shield, its rays of light and its motto ribbon. The site should feel like a nursery and primary school run to university standards: warm photos and playful details, with clear structure, exact information and formal headings. Every page uses the same header, menu, footer, buttons and cards.

| Role | Badge colour | Code | Used for |
| --- | --- | --- | --- |
| Primary | Royal blue of the shield | `#3850B2` | Header, main buttons, links, large panels |
| Secondary | Sky blue of the ribbon | `#39B8E9` | Ribbon, highlights, selected items |
| Tertiary | Red of the inner line | `#E6343F` | Small accents and important notices |
| Accent | Gold of the rays | `#FFD564` | Rays and the main “Apply” button |

Headings use Bricolage Grotesque in its narrow width, so they can be very large on a phone. Body text uses Andika, which was designed for people learning to read.

**How the colours share the work.** Blue leads on every page, on white or pale blue. Gold marks the one thing to do or the thing that is selected. Red appears only in tiny details, such as a pin. Never put two strong colours side by side as backgrounds.

**Mobile comes first.** Each page is designed at 360 pixels wide, then widened for tablets and computers. On phones, the main links sit in a bar at the bottom of the screen, within reach of the thumb.

No one can promise an award, and the 2025 award year has passed. The practical goal is a site good enough to submit in 2027. Awwwards, a leading web design award, scores [design 40%, usability 30%, creativity 20% and content 10%](https://awwwards.com/about-evaluation), so each page is reviewed against those four.

Motion is used with care: one strong opening moment per page, gentle reveals on scroll, and smooth page changes. It switches off for visitors who ask their device for less motion.

### Libraries

| Library | Used for | Pages | Licence |
| --- | --- | --- | --- |
| GSAP 3.15, with ScrollTrigger and MotionPath | Headline and scroll animation | Home, About, Jubilee | [Free for commercial use](https://gsap.com/community/standard-license/) |
| Lenis 1.3 | Smooth scrolling on computers only | Home, Jubilee | MIT |
| Embla Carousel 8.6, and Matter.js 0.20 on the homepage | Swiping notice board, and club shapes that fall and bounce | Home, School life | MIT |
| PhotoSwipe 5.4 | Full-screen photo viewer | Home, Gallery, News, Jubilee | MIT |

Each library loads only on the pages that use it. jQuery, Bootstrap, Font Awesome, Owl Carousel, Lightbox, WOW, Waypoints, Easing, Animate.css and Elfsight are all removed. A plain WhatsApp button replaces the Elfsight chat widget. Google Analytics stays. The Tawk.to live chat and Google Translate slow every page, so the plan is to drop both unless the school uses them.

### Quality targets

A page is not pushed as finished until it meets these on a mobile Lighthouse test.

| Check | Target |
| --- | --- |
| Lighthouse Performance | 95 or more |
| Lighthouse Accessibility, Best Practices and SEO | 100 each |
| Main content visible (LCP) | Under 2.5 seconds |
| Response to a tap (INP) | Under 200 milliseconds |
| Layout movement (CLS) | Under 0.1 |
| Largest photo on first screen | Under 150 KB |
| Screen sizes checked | 360, 768, 1024 and 1440 pixels wide |

The three middle limits are Google’s [“good” thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds). Scores with placeholder photos are provisional, so every page is tested again in phase 3.7.

### The school app

Visitors can install the website on a phone or computer as a standalone app (a PWA). It uses the same pages, so the team maintains one website.

| Feature | Android and desktop Chrome or Edge | iPhone and iPad |
| --- | --- | --- |
| Install prompt | School card, then the browser’s own question | School card with the Share, then Add to Home Screen steps |
| Pages already opened | Work offline | Work offline |
| Forms filled in offline | Sent in the background when the connection returns | Sent when the app is next open and online |
| Parent portal and videos | Need internet | Need internet |

Browsers never allow a website to install itself, so the visitor must agree. Notifications on the phone would need an outside service and are not included. Each later phase adds its own pages to the offline list, starting with fees, circulars, events and contacts.

### Security and privacy

- Security headers limit which scripts can run and stop other sites from framing the pages.
- Forms send through Getform first. The Netlify Forms version sits beside it, commented out, with a guide for switching. Both have spam protection and a short consent line. Applications and pupil details are never stored in GitHub.
- Ugandan law requires [consent from a parent or guardian](https://ulii.org/en/akn/ug/act/2019/9/eng@2019-05-03) before a child’s personal data is processed. The school should hold photo consent before a child’s photo is uploaded, and captions should avoid pupils’ full names.
- Everyone with GitHub or Netlify access turns on two-step login.

### SEO

- Each page gets its own title, description, preferred address and sharing image.
- Structured data tells Google the school’s name, address, phone, events and news.
- A sitemap is submitted in Google Search Console, and the existing Google verification file is kept.
- Old addresses forward permanently to the new ones.

### Photo folders

Upload originals to a shared drive, not GitHub. Compressed copies go in `site/assets/img/`.

| Folder | Holds | Width of the final file |
| --- | --- | --- |
| `brand` | Badge, icons, sharing image | As supplied |
| `hero` | One main photo per page | 1920 px |
| `staff`, `smc` | Portraits | 600 px, square |
| `school-life`, `boarding` | Sports, faith, clubs, dormitory | 1200 px |
| `news`, `events` | One subfolder per story or event | 1200 px |
| `gallery` | One subfolder per album | 1600 px |
| `jubilee` | Golden Jubilee 2024 | 1600 px |

File names use small letters, hyphens and no spaces, such as `2026-07-visitation-day-01.webp`. Until your photos arrive, pages use placehold.co and image links from the live site. A list in `docs/image-list.md` records every temporary image so none is missed.

## Phases and version numbers

Each version number reads 3, then the phase, then the step. Version 3.1.2 is phase 1, step 2. A phase holds three or four pages, so each review stays short. The next phase starts after Kawil approves the last one.

| Phase | Steps | Finished when |
| --- | --- | --- |
| **3.0 Foundation** | **3.0.1** Folders, README and team guide in GitHub. **3.0.2** New Netlify project with previews. **3.0.3** Colours, fonts and two homepage samples. **3.0.4** Header, menu and footer. **3.0.5** Buttons, cards, forms and other shared parts. **3.0.6** Security headers, forwarding rules, automatic Lighthouse check. 3.0.7 School app: install prompt, offline pages and background sending of forms | A team member can pull, edit and see a preview. One homepage sample is chosen |
| **3.1 First impression** | **3.1.1** Home. **3.1.2** About us. **3.1.3** Contact us, sending through Getform | A test message arrives |
| **3.2 Joining the school** | **3.2.1** Admissions. **3.2.2** Fees and requirements. **3.2.3** Academic programmes | A parent can find fees, steps and required documents without calling |
| **3.3 People and school life** | **3.3.1** Staff and leadership. **3.3.2** School life. **3.3.3** Boarding | The staff list is approved by the school |
| **3.4 News and calendar** | **3.4.1** News page with a copy-and-paste story template. **3.4.2** Four current stories. **3.4.3** Events with 2027 term dates. **3.4.4** Parent circulars | A team member adds a test story using only the guide |
| **3.5 Photos and vacancies** | **3.5.1** Gallery. **3.5.2** Golden Jubilee. **3.5.3** Vacancies, open and closed views | A test application with attachments arrives. Getform’s free plan [allows one form](https://forminit.com/pricing/), so a second form needs a paid plan or Netlify Forms |
| **3.6 Trust and support pages** | **3.6.1** Privacy and safeguarding. **3.6.2** Thank you, 404 and offline. **3.6.3** New `service-worker.js` final check on real phones, with app screenshots | The school approves both policies |
| **3.7 Final go-over** | **3.7.1** Real photos in place. **3.7.2** Wording and facts read by the school. **3.7.3** Full test of every page on phones and computers | No placeholder or old-site image link remains, and all targets are met |
| **3.8 Launch** | **3.8.1** Launch checklist and backup. **3.8.2** Move the domain. **3.8.3** Search Console and first-week checks. **3.8.4** Delete the old project after 30 days | The school domain shows version 3 securely |

After launch, content updates and small fixes are numbered 3.9.1, 3.9.2 and so on. A future redesign would be version 4. Every version is recorded in `CHANGELOG.md` with its date, what changed and who approved it.

### How one page moves from idea to approved

1. The page is built with current content and temporary images.
2. It is tested in Lighthouse and at the four screen sizes.
3. It is pushed to GitHub with a pull request, which is a request to review the change.
4. Netlify creates a preview link. Anyone who has the link can open it.
5. Kawil pulls the page into VSCode or opens the preview, then comments or approves.
6. The page joins the shared `develop` branch. When the whole phase is approved, it moves to `main` and gets its version number.

## Safe hosting switch

Do not delete the current Netlify project yet. Create the new project beside it. Deleting the old one early would take down the live site and the job form, which is open until 31 December 2026 at 5:00 PM. It could also lose stored applications and break every photo that version 3 borrows from the live site.


Until 31 December\
While we build\
Launch day\
30 days later\
Old\
project (v2)\
New\
project (v3)\
On the school domain · Taking applications\
On the school domain · Applications exported\
Domain removed · Kept as a backup\
Deleted after · final checks\
Created from GitHub · Netlify address\
Used for previews · Hidden from Google\
Takes over the · school domain\
The only · school website\
domain moves

### Before launch

1. In the current Netlify project, download a copy of the live site. Keep it with the original photos on a shared drive.
2. Create the new project from GitHub. It gets its own `netlify.app` address and is hidden from Google until launch.
3. After 5:00 PM on 31 December, open Forms in the old project and [download the applications as CSV](https://docs.netlify.com/manage/forms/submissions/). The CSV holds links to the attached files, so download every CV and certificate too.
4. Check the spam list as well, because the CSV contains only verified applications. Store everything privately, never in GitHub.
5. Replace every image link that points to the live site or placehold.co (step 3.7.1).

### Launch day

1. Export the form entries one last time, and save a screenshot of all Cloudflare DNS records.
2. In the old project, remove `giuliopastore.sc.ug` and `www.giuliopastore.sc.ug`.
3. In the new project, add both addresses.
4. In Cloudflare, set the two website records below. Leave all email (MX and TXT) records alone, or school email may stop.
5. Wait for Netlify to confirm the secure certificate, then test every page and both forms.
6. Remove the “hidden from Google” setting and submit the new sitemap.

| Type | Name | Target | Cloudflare proxy |
| --- | --- | --- | --- |
| CNAME | `@` | `apex-loadbalancer.netlify.com` | DNS only (grey cloud) |
| CNAME | `www` | The new project’s `netlify.app` address | DNS only (grey cloud) |

These targets follow [Netlify’s DNS guide](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/). Netlify [advises against Cloudflare’s orange-cloud proxy](https://answers.netlify.com/t/support-guide-why-not-proxy-to-netlify/8869) because it can slow the site and show mixed old and new pages. Expect a short interruption, so choose a quiet evening.

**If something goes wrong:** move the two addresses back to the old project and restore the saved Cloudflare records. This works only while the old project still exists.

### Netlify costs

On Netlify’s credit plans, each update to the live site [uses 15 credits, while previews use none](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/). The Free plan has [300 credits a month](https://www.netlify.com/pricing/), and visitor traffic uses them too. If they run out, every project on that account pauses until the next month. For this reason, daily work goes to previews and only approved phases go live. Accounts opened before 4 September 2025 may be on older rules, so check the plan in step 3.0.2.

## How to start

Work starts with step 3.0.1 once this plan is approved. The GitHub repository is ready and currently empty.

**Kawil lead**

- [ ] Read this plan, comment on anything to change, and give the go-ahead for 3.0
- [x] Leave the current Netlify project running
- [ ] Tell us which Netlify account and plan will hold the new project
- [ ] Send the “Facts to confirm” table to the headteacher
- [ ] Collect the original photos in a shared drive, using the folder names above
- [ ] List the team members and their GitHub usernames

**Team members**

- [ ] Follow “Set up your computer once” in the [team guide](team-guide.md)

**Claude, after the go-ahead**

- [ ] Push the folder structure, README, changelog and both documents to GitHub (3.0.1)
- [ ] Guide the Kawil lead through the new Netlify project (3.0.2)
- [x] Build two homepage samples to choose from (3.0.3)
- [x] Replace them with the "one school day" homepage (3.1.1)

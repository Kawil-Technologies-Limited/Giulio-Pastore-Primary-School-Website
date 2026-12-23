# Launch day, step by step

The Kawil lead does these steps, because they need the Netlify, Cloudflare and Google accounts. Choose a quiet evening after 5:00 pm on 31 December 2026. Before that, the version 2 website is still receiving job applications.

## 1. Before launch day

- [ ] The school has answered the fact sheet, and the corrections are on the website
- [ ] The school has approved the privacy and safeguarding pages in writing, and the draft notes are removed ([trust.md](trust.md))
- [ ] The new Netlify project exists ([team-guide.md](team-guide.md), "Set up the new Netlify project")
- [ ] `develop` is merged into `main`
- [ ] `npm run check:live https://your-project.netlify.app` passes, with your project's address
- [ ] One test message and one test application with small files have arrived in Getform. Tell the school that they are tests
- [ ] The app works on a real Android phone and a real iPhone ([school-app.md](school-app.md))
- [ ] A copy of the version 2 website is on the shared drive. In the old Netlify project, open Deploys, choose the newest one, and download it

## 2. Save the job applications

1. After 5:00 pm on 31 December, open Forms in the **old** Netlify project.
2. Open the job form and choose **Download as CSV**.
3. The CSV only links to CVs and certificates. Download every file as well.
4. Check the spam list too, because the CSV leaves it out.
5. Store everything privately. Never put it in GitHub.

## 3. Open the website

1. On a new branch, delete the line `X-Robots-Tag: noindex` in `site/_headers`. Run `npm run check:launch`. It should say "Ready to launch".
2. Merge the change into `develop`, then `develop` into `main`.
3. In Cloudflare, take a screenshot of **all** DNS records.
4. In the old Netlify project, open Domain management. Remove `giuliopastore.sc.ug` and `www.giuliopastore.sc.ug`. Do not delete the project.
5. In the new project, add `giuliopastore.sc.ug` and `www.giuliopastore.sc.ug`.
6. In Cloudflare, set these two records, with the grey cloud (DNS only). Netlify may show other targets on its screen. If so, use Netlify's.

| Type | Name | Target |
| --- | --- | --- |
| CNAME | `@` | `apex-loadbalancer.netlify.com` |
| CNAME | `www` | your new project's `netlify.app` address |

7. **Do not touch** the `portal` record or any MX or TXT record. The parent portal and school email use them.
8. In Netlify, wait until HTTPS shows a certificate for both addresses.
9. In Forminit (Getform), if the form lists allowed domains, check that `giuliopastore.sc.ug` is there.

## 4. Test it

- [ ] `npm run check:live` passes
- [ ] The website opens on a phone that has visited version 2 before, and shows the new design
- [ ] One message from the Contact page arrives
- [ ] The parent portal opens, and an email to admin@giuliopastore.sc.ug arrives

**If something is badly wrong:** remove the two addresses from the new project, add them to the old project, and put back the Cloudflare records from your screenshot. Version 2 is then live again.

## 5. Tell Google

1. Open [Google Search Console](https://search.google.com/search-console) for giuliopastore.sc.ug. The verification file is already in the website.
2. Open Sitemaps and submit `https://giuliopastore.sc.ug/sitemap.xml`.
3. Use URL inspection on the homepage and choose **Request indexing**.

## 6. The first month

| When | Check |
| --- | --- |
| Next day | Messages arrive. Forminit has space for files |
| After one week | In Search Console, open Pages and look for errors. In Netlify, look at the credits used |
| After 30 days | All job applications are safely saved, and nothing on the new website is missing. Then delete the old Netlify project |

Deleting the old project cannot be undone. It also deletes the forms and files inside it.

# Giulio Pastore Primary School website

Version 3 of the school website: plain HTML, CSS and JavaScript, hosted on Netlify.

**New to the team?** Read [docs/team-guide.md](docs/team-guide.md) first. It starts from an empty computer.

## See the website on your computer

1. Open this folder in VSCode and install the recommended Live Server extension.
2. Right-click `site/index.html` and choose **Open with Live Server**.

## Folders

| Folder | What is inside |
| --- | --- |
| `site/` | The public website. Netlify publishes only this folder |
| `partials/` | The header and footer shared by every page |
| `docs/` | Guides and records for the team |
| `tools/` | Helper commands |

## Change the header or footer

They are the same on every page, so never edit them inside a page.

1. Install [Node.js](https://nodejs.org) once. It is needed only for these helper commands.
2. Edit `partials/header.html` or `partials/footer.html`.
3. In the VSCode terminal, run `npm run sync`. It copies your change into every page.

## Check your work before you push

```bash
npm run check
```

It finds broken links, missing photo descriptions and pages with an old header. `npm run check:launch` lists what is left before the website can open. GitHub runs the first check, and Lighthouse, on every pull request.

## Guides

- [Team guide](docs/team-guide.md)
- [Upgrade plan](docs/upgrade-plan.md)
- [Build a new page](docs/new-page.md)
- [Forms: Getform now, Netlify Forms later](docs/forms.md)
- [Change fees and requirements](docs/fees.md)
- [Change the staff list](docs/staff.md)
- [Add a news story](docs/news.md)
- [Change events and term dates](docs/events.md)
- [Add a parent circular](docs/circulars.md)
- [Add photos to the gallery](docs/gallery.md)
- [Open and close vacancies](docs/vacancies.md)
- [Approve privacy and safeguarding, and count visits](docs/trust.md)
- [Launch day, step by step](docs/launch.md)
- [The school app and offline mode](docs/school-app.md)
- [Photos to take and replace](docs/image-list.md)

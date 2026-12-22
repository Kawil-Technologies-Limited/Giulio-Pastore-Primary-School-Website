# Giulio Pastore website team guide

Dec 22, 2026 · Kawil Technologies Limited

This guide takes someone who has never used GitHub from a new computer to their first approved change. Setup is done once. After that, every change follows the same seven steps.

The `develop` branch and the folders described here are created in step 3.0.1 of the upgrade plan. Before then the repository is empty, so you can install the tools but not practise.

## How the parts fit together

| Tool | What it does |
| --- | --- |
| VSCode | The program where you edit the website on your computer |
| Git | Records every change, so nothing is lost and mistakes can be undone |
| GitHub | The online home of the project, where the team shares and reviews changes |
| Netlify | Takes the files from GitHub and puts them on the internet |
| Cloudflare | Points the name giuliopastore.sc.ug to Netlify |

You edit in VSCode and send the change to GitHub. Netlify then makes a preview link by itself. You never drag files into Netlify.

### Words you will see

| Word | Meaning |
| --- | --- |
| Repository (repo) | The project folder on GitHub |
| Clone | Copy the repository to your computer the first time |
| Pull | Get the team’s latest changes |
| Branch | Your own safe copy, where you can work without affecting others |
| Commit | Save a named point in your work |
| Push | Send your commits to GitHub |
| Pull request (PR) | Ask the team to review your branch and accept it |
| Merge | Add an approved branch to the shared version |

### The branches

| Branch | Purpose | Who changes it |
| --- | --- | --- |
| `main` | The approved website | Kawil lead only, once per approved phase |
| `develop` | The latest team version | Changed only through approved pull requests |
| `page/about-us`, `fix/phone-number` | One person’s current task | You |

## Set up your computer once

1. Create a free account at [github.com](https://github.com). Turn on two-factor authentication under Settings, then Password and authentication.
2. Send your GitHub username to the Kawil lead. Accept the invitation that arrives by email.
3. Install [Git](https://git-scm.com/downloads). Keep the suggested options.
4. Install [VSCode](https://code.visualstudio.com). Open it, choose Extensions on the left, and install **Live Server** and **Prettier**.
5. In VSCode, open Terminal, then New Terminal. Type these two lines with your own details. Because the repository is public, use the private `noreply` email that GitHub shows under Settings, then Emails.

```bash
git config --global user.name "Your Name"
git config --global user.email "your-noreply-address@users.noreply.github.com"
```

6. Go to the folder where you keep your work, then copy the project:

```bash
cd Documents
git clone https://github.com/Kawil-Technologies-Limited/Giulio-Pastore-Primary-School-Website.git
```

7. In VSCode choose File, then Open Folder, and open the new folder. If a browser window asks you to sign in to GitHub, allow it.
8. Switch to the team version:

```bash
git switch develop
```

9. Right-click `site/index.html` and choose **Open with Live Server**. The website opens in your browser and refreshes when you save.

## Make a change: the seven steps

1. **Get the latest version.** Do this every time before you start.

```bash
git switch develop
git pull
```

2. **Create your branch.** Name it after the task.

```bash
git switch -c page/about-us
```

3. **Edit and check.** Save the file and look at it in Live Server. Press F12 and use the phone icon to see it at phone size.
4. **Test in Lighthouse.** In Chrome, press F12, open the Lighthouse tab, choose Mobile, then Analyze page load. Use an Incognito window so extensions do not affect the score. Aim for 95 or more in Performance and 100 in the others.
5. **Commit.** Start the message with the version step, then say what changed.

```bash
git add .
git commit -m "3.1.2 About us: add school timeline"
```

6. **Push.**

```bash
git push -u origin page/about-us
```

7. **Open a pull request.** On GitHub, choose **Compare & pull request**. Make sure the base branch is `develop`, not `main`. Describe the change and choose **Create pull request**. Netlify adds a preview link; open it on your phone and ask for a review.

If the reviewer asks for changes, stay on the same branch and repeat steps 3, 5 and 6. The pull request updates itself.

Prefer buttons to commands? In VSCode, the **Source Control** icon has Commit and Sync buttons. The branch name at the bottom left lets you switch or create branches.

## Check before you ask for review

- [ ] The page looks right at phone and computer size
- [ ] Every link and button works
- [ ] Names, phone numbers, dates and fees match what the school confirmed
- [ ] Every photo has a short description (`alt` text) and is compressed
- [ ] The school holds photo consent for any child shown
- [ ] Lighthouse meets the targets
- [ ] No passwords, applications or pupil records are in the files

## Where files live

```text
site/                 The public website. Only this folder is published
  index.html          Home page
  about-us.html       One file per page
  news/               One file per news story
  assets/css/         Colours, fonts and layout
  assets/js/          Interactive behaviour
  assets/vendor/      Libraries. Do not edit
  assets/img/         Compressed photos, in named folders
docs/                 Guides, image list and records. Not public on the website
tools/                Small helper scripts
CHANGELOG.md          What changed in each version
README.md             Start here
```

The header and footer are the same on every page. Edit them only in the shared file explained in `README.md`, then run its update command. Do not change them page by page.

## Rules that protect the website

- Never push straight to `main`. That is the live site after launch.
- Never upload original camera photos. Compress them first, for example with [Squoosh](https://squoosh.app).
- Never put passwords, job applications, pupil records or parents’ details in GitHub. The repository is public, and deleted files stay in its history.
- One task per branch. Small changes are easier to review and undo.
- Never use `git push --force`. Ask for help instead.

## When something goes wrong

| What you see | What to do |
| --- | --- |
| “Permission denied” or error 403 on push | Accept the GitHub invitation, then sign in again in VSCode |
| “Your local changes would be overwritten” on pull | Commit your work on your own branch first, then pull |
| “Merge conflict” | Two people changed the same lines. Do not guess. In VSCode choose the correct version with the other person, save, then commit |
| You edited `develop` by mistake, before committing | Run `git switch -c page/your-task`. Your edits move with you |
| You want to undo a file you have not committed | Run `git restore path/to/file`. This erases those edits permanently |
| The preview still shows the old page | Wait for the Netlify check on the pull request to turn green, then open the link in an Incognito window |
| A bad change is already merged | Open that pull request on GitHub and choose **Revert** |

## For the Kawil lead

### Set up GitHub

1. In the repository, open Settings, then Collaborators and teams. Invite each person with **Write** access.
2. After step 3.0.1, open Settings, then Rules, and protect `main` and `develop`. Require a pull request and one approval.
3. Turn on two-factor authentication for the whole organisation.

### Set up the new Netlify project

Do this in step 3.0.2, after the first files are in GitHub. Leave the current school project untouched.

1. In Netlify choose **Add new project**, then **Import an existing project**, then GitHub.
2. Allow access to this repository only, and select it.
3. Use these settings:

| Setting | Value |
| --- | --- |
| Branch to deploy | `main` |
| Build command | Leave empty |
| Publish directory | `site` |
| Branch deploys | Add `develop` |
| Deploy Previews | On for pull requests |

4. Turn on form detection under Forms.
5. Do not add giuliopastore.sc.ug yet. The domain moves on launch day, following the upgrade plan.

Team members do not need Netlify accounts. They see their work through the preview links on GitHub.

### Finish a phase

1. Check that every page in the phase is approved.
2. Update `CHANGELOG.md`.
3. Open a pull request from `develop` to `main` and merge it.
4. On GitHub choose Releases, then **Draft a new release**, and tag it with the version, such as `v3.1.3`.

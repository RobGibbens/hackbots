# Hackbots website

Public site for [FIRST](https://www.firstinspires.org/) Robotics Competition Team 3414, the Hackbots.

This guide is for a student who is taking over maintenance. Students graduate every year, so a new Programming Group should be able to start from this page: install the tools, run the site, find the docs in this repo, publish a change, and understand where the site is hosted.

The site has one job. A person who just met the Hackbots should be able to see how a student joins, and how to support the team with a Donation, a Sponsor, or time as a mentor.

Two kinds of work show up during a Season:

- A News story, an Event, a Season page, or a Sponsor is one Markdown file. The guides in [`docs/`](#read-the-local-docs) walk through those edits. Many of them can be done on the GitHub website.
- A change to layout, styles, or behavior needs the site running on your computer. The rest of this guide is that path.

Words for the team are defined in [`GLOSSARY.md`](GLOSSARY.md). Use those words on the site and in pull requests. A student is a person in grades 9–12 on the Hackbots. A mentor is an adult who gives time to the team.

## Start here

Do these in order the first time you touch the project.

1. Install [Node.js](#1-install-nodejs) and [Git](#2-install-git).
2. Ask a mentor to give your GitHub account collaborator access to [github.com/hackbots-3414/team_website](https://github.com/hackbots-3414/team_website).
3. [Clone the repository](#clone-the-site-from-github) and install Astro with `npm install`.
4. Copy `.env.example` to `.env`, ask a mentor for the Blue Alliance key, and [start the local site](#run-the-site-on-your-computer).
5. Read [`GLOSSARY.md`](GLOSSARY.md) and the four how-to guides in [`docs/`](#read-the-local-docs).
6. Open the live preview and the file behind one page, side by side. [General Motors](src/content/sponsors/gm.md) is the Sponsor file behind the [Sponsors](https://github.com/hackbots-3414/team_website/sponsors) page.

Unfinished content work is listed in [`TODO.md`](TODO.md).

## Install Astro

[Astro](https://astro.build) is the framework that builds this website. It reads the files in this repository and writes the HTML, CSS, and images visitors receive. The documentation home is [docs.astro.build](https://docs.astro.build).

This repository is already an Astro project. Astro is declared in `package.json`. Installing the project installs Astro.

### 1. Install Node.js

Astro runs on [Node.js](https://nodejs.org/). Install version **22.23.4 or newer**. `package.json` requires that same minimum. [Astro’s install guide](https://docs.astro.build/en/install-and-setup/) also requires an even-numbered major version, such as 22 or 24. Use one of those. Astro leaves odd-numbered releases, such as 23, unsupported.

Open a new terminal after installing, then check:

```bash
node -v
npm -v
```

`node -v` should print `v22.23.4` or a newer even major version.

### 2. Install Git

[Git](https://git-scm.com/downloads) copies the repository and sends your changes back to GitHub. Check with:

```bash
git --version
```

### 3. Use an editor with the Astro extension

Any editor works. [Astro’s editor setup](https://docs.astro.build/en/editor-setup/) recommends VS Code with the [official Astro extension](https://marketplace.visualstudio.com/items?itemName=astro-build.astro-vscode). The same extension runs in Cursor. It understands `.astro` files and the content collections in this repo.

### 4. Install Astro into this project

Clone the site first, then run the install from the `hackbots` folder. That step is [below](#clone-the-site-from-github). The command is:

```bash
npm install
```

npm reads `package.json` and `package-lock.json` and installs Astro 7, the version this site is written for, into `node_modules`. Confirm it:

```bash
npx astro --version
```

Day-to-day commands are already defined in `package.json`:

| Command | What it does |
| --- | --- |
| `npm install` | Install Astro and the other dependencies |
| `npm run dev` | Run the site on your computer while you edit |
| `npm test` | Run the tests in `src/data/` |
| `npm run build` | Build the site into the `dist/` folder |
| `npm run preview` | Serve the built site locally |
| `npm run astro -- --help` | Show Astro’s own command list |

### Practice project

A separate folder, used only for learning, starts with Astro’s installer:

```bash
npm create astro@latest
```

The wizard is documented in [Install Astro](https://docs.astro.build/en/install-and-setup/). Use it for the official tutorial. Inside the Hackbots folder, use `npm install` so the existing site stays intact.

## Clone the site from GitHub

The code is hosted on GitHub at [https://github.com/hackbots-3414/team_website](https://github.com/hackbots-3414/team_website).

That address is the current home of the repository. [`docs/adr/0001-publish-from-personal-github.md`](docs/adr/0001-publish-from-personal-github.md) records why v1 lives on a personal account. The later home is the team’s GitHub organization, `hackbots-3414`. Clone the address above until a mentor tells you the repository has moved.

### Access

You need a [GitHub account](https://github.com/signup) and permission to push branches. If GitHub refuses a new branch, ask a mentor to add you as a collaborator. The content guides say the same thing.

### Copy the repository

```bash
git clone https://github.com/hackbots-3414/team_website.git
cd hackbots
```

`git clone` copies the project and its history onto your computer. Later commands assume the terminal is inside `hackbots`.

A few words you will see in the guides and on GitHub:

- A **branch** is your own line of work, so your change stays off the live site until the team accepts it.
- A **commit** is a saved snapshot of that change, with a short message about what you did.
- A **pull request** is the request for the team to review your branch and add it to the live site.
- **`main`** is the branch that gets published. Put new work on a branch, then open a pull request into `main`.

GitHub’s [contributing guide](https://docs.github.com/en/get-started/quickstart/contributing-to-projects) shows the same flow with screenshots.

### Put your work on a branch

```bash
git checkout -b add-a-short-description
```

When the change is ready:

```bash
git status
git add path/to/the-file-you-changed
git commit -m "Say what the change is for"
git push -u origin HEAD
```

`git status` lists what changed. `git add` chooses which of those files go into the commit. After the push, GitHub prints a link to open a pull request. Ask another student or a mentor to review it.

Small content edits can skip the clone and follow the how-to guides on the GitHub website. Use a local clone when you want to see the page before it is published, or when you are changing the site itself.

## Run the site on your computer

From the `hackbots` folder:

```bash
npm install
cp .env.example .env
npm test
npm run dev
```

In Windows Command Prompt, create the file with `copy .env.example .env`.

Open the address the terminal prints. It looks like this:

[http://localhost:4321/hackbots/](http://localhost:4321/hackbots/)

The `/hackbots` path is required. `astro.config.mjs` sets `base` to `/hackbots`, so the same pages exist under that prefix locally and on the preview site. Opening `http://localhost:4321/` shows the wrong root.

Leave that terminal running while you edit. Saving a file reloads the browser. Stop the server with Ctrl+C in that terminal.

### The Blue Alliance key

Season pages load match results in the browser from [The Blue Alliance](https://www.thebluealliance.com/). Rankings on those pages come from [Statbotics](https://www.statbotics.io/). The Blue Alliance request needs a key.

`.env.example` names the variable:

```bash
PUBLIC_TBA_AUTH_KEY=
```

Ask a mentor for the value and paste it after the `=` in `.env`. Astro reads `.env` when the dev server or the build starts, and includes the key in the page so the browser can make the request. `.env` is listed in `.gitignore`, so a normal commit leaves it out. Start `npm run dev` again after you save the file.

The published build gets the same value from the GitHub Actions secret `TBA_AUTH_KEY`. You can work on News, Events, and Sponsors while you are waiting for the key. Season statistics stay empty until the key is present.

### See the built site

The dev server is for editing. The build is what gets published:

```bash
npm test
npm run build
npm run preview
```

`npm run build` writes the site into `dist/`. `npm run preview` serves that folder, again at [http://localhost:4321/hackbots/](http://localhost:4321/hackbots/). Stop a running `npm run dev` first so the port is free.

## Read the local docs

Guides for this site live in the [`docs/`](docs/) folder. Read these before changing a content type:

| Guide | Use it when you are |
| --- | --- |
| [`docs/how-to-add-news.md`](docs/how-to-add-news.md) | Adding a News story |
| [`docs/how-to-add-events.md`](docs/how-to-add-events.md) | Adding an Event to the calendar |
| [`docs/how-to-add-a-season.md`](docs/how-to-add-a-season.md) | Adding a Season |
| [`docs/how-to-add-a-sponsor.md`](docs/how-to-add-a-sponsor.md) | Adding a Sponsor |

A News item is a dated story. An Event is a scheduled competition or outreach appearance, with a date and a place. A Season is one competition year. A Sponsor is usually a company that gives the team money or materials.

Other files in the repo that maintainers keep:

| File | What it is |
| --- | --- |
| [`GLOSSARY.md`](GLOSSARY.md) | The words to use for the team, a Season, Outreach, and support |
| [`TODO.md`](TODO.md) | Content that still needs writing |
| [`docs/adr/0001-publish-from-personal-github.md`](docs/adr/0001-publish-from-personal-github.md) | Why the repository and the preview URL are on a personal GitHub account for now |
| [`docs/adr/0002-donations-through-education-foundation.md`](docs/adr/0002-donations-through-education-foundation.md) | Why a Donation goes through the Farmington/Farmington Hills Education Foundation |
| [`docs/Why update the site.md`](docs/Why%20update%20the%20site.md) | Speaker notes from the leadership review of this site |

An ADR is a decision record. Read it before proposing a different place to publish, or a payment form on the site.

## How the project is organized

```text
hackbots/
├── astro.config.mjs          Site URL, /hackbots base path, Markdown setup
├── package.json              Astro version and the npm scripts
├── docs/                     Guides and decision records for this site
├── public/                   Files copied into the site as-is, such as the favicon
├── assets/                   Shared photos, fonts, and PDFs
├── src/pages/                One file per page on the site
├── src/content/              Markdown the pages render
├── src/components/           Header, footer, cards, and other reused pieces
├── src/layouts/              The shared page shell
├── src/styles/               CSS
└── src/data/                 Shared facts, calendar helpers, and tests
```

`src/content.config.ts` defines four content collections. Each collection is a folder of Markdown files with a shared shape. Astro checks that shape when the site starts, which is why a missing field stops `npm run dev` and the deploy.

| Folder | Becomes |
| --- | --- |
| `src/content/news/` | [News](https://github.com/hackbots-3414/team_website/news) and the three newest stories on the home page |
| `src/content/calendar/` | [Calendar](https://github.com/hackbots-3414/team_websitecalendar) and the three soonest Events on the home page |
| `src/content/seasons/` | [Seasons](https://github.com/hackbots-3414/team_websiteseasons) and each Season’s page |
| `src/content/sponsors/` | [Sponsors](https://github.com/hackbots-3414/team_websitesponsors) |

A logo or photo that belongs to one story sits next to that Markdown file. `src/content/sponsors/gm.md` uses `./gm.png` in the same folder. Shared images live in `assets/`.

Pages live in `src/pages/`. The file path is the URL, under `/hackbots`:

| File | Page |
| --- | --- |
| `src/pages/index.astro` | Home |
| `src/pages/about.astro` | About |
| `src/pages/donate.astro` | Donate |
| `src/pages/news.astro` and `src/pages/news/[id].astro` | News list and one story |
| `src/pages/calendar.astro` and `src/pages/calendar/[id].astro` | Calendar and one Event |
| `src/pages/seasons/index.astro` and `src/pages/seasons/[id].astro` | Season list and one Season |
| `src/pages/sponsors.astro` | Sponsors |
| `src/pages/impact.astro` | Impact |
| `src/pages/contact.astro` | Contact |

`src/data/site.ts` holds the team facts those pages share: the team number, the email, the Groups, the Sponsor tiers, and the route list.

`astro.config.mjs` sets two values that have to stay in step with the published address:

- `site` is `https://github.com/hackbots-3414/`
- `base` is `/team_website`

The preview is therefore [https://github.com/hackbots-3414/team_website](https://github.com/hackbots-3414/team_website). Both values change when the site moves to the team’s GitHub organization or to its own domain. That move is recorded as future work in the ADR above.

## Learn more about Astro

Read these in order. The tutorial builds a small blog in a separate folder, which is the closest official lesson to this site: pages, Markdown, and a deploy. Come back to the Hackbots repo to apply it.

1. [Build a blog](https://docs.astro.build/en/tutorial/0-introduction/). Start with “Set up your development environment” if Node and the editor are already installed.
2. [Project structure](https://docs.astro.build/en/basics/project-structure/). Maps `src/pages`, `public`, and `src` onto what you see in this repo.
3. [Pages](https://docs.astro.build/en/basics/astro-pages/). Explains how a file in `src/pages` becomes a URL.
4. [Content collections](https://docs.astro.build/en/guides/content-collections/). Explains the folders under `src/content/` and the schema in `src/content.config.ts`.
5. [CLI reference](https://docs.astro.build/en/reference/cli-reference/). Explains `dev`, `build`, and `preview`.
6. [Install Astro](https://docs.astro.build/en/install-and-setup/). The full install reference, including `npm create astro@latest`.

The whole manual is at [https://docs.astro.build](https://docs.astro.build). Product news and the tutorial index are at [https://astro.build](https://astro.build).

When a page in this repo and a page in the tutorial disagree, follow this repo. The Hackbots site sets a `base` path, uses the content collections above, and publishes through the workflow in the next section.

## Deploy the site

Publishing is a pull request into `main`. Merging that pull request deploys the site. You build locally to check the work. The published copy is produced by GitHub.

### 1. Check the change locally

```bash
npm test
npm run dev
```

Click through the page you changed, including the home page when the change is News or an Event. The home page shows the three newest stories and the three soonest Events.

### 2. Open a pull request

Commit on a branch, push it, and open a pull request into `main`. Say what a visitor will see that they could not see before. A second person reviews the request. The content guides use this same review.

### 3. Merge into `main`

Merging starts the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). You can also run that workflow by hand from the **Actions** tab on GitHub. The file does this:

1. Checks out the repository.
2. Installs Node.js 22.
3. Installs dependencies with `npm ci`, a clean install from `package-lock.json`.
4. Runs `npm test`. A failing test stops the deploy, and the previous site stays up.
5. Runs `npm run build`. The workflow passes `PUBLIC_TBA_AUTH_KEY` from the repository secret `TBA_AUTH_KEY`, so Season pages in the published site can request results.
6. Uploads the `dist/` folder.
7. Publishes that folder with GitHub Pages.

### 4. Confirm the preview

When the **Deploy to GitHub Pages** workflow is green, refresh:

[https://github.com/hackbots-3414/team_website](https://github.com/hackbots-3414/team_website)

A red workflow is a failed build or a failed test. Open the run, read the first failing step, and fix it on a branch. `main` keeps serving the last successful build until a later run succeeds.

`package-lock.json` belongs in the commit whenever `npm install` changes it. The workflow installs from that lockfile.

## How the site is hosted

The public site will be hosted on **Cloudflare Workers**.

Hosting is the service that answers when someone opens the site. Cloudflare runs Workers on its network, close to the visitor. The shop computer can be off and the site stays up.

This project is a static Astro site. `npm run build` writes every page into `dist/` ahead of time: HTML, CSS, images, and scripts. The Worker stores that folder and returns the file for the URL the visitor requested. Cloudflare calls this [Workers static assets](https://developers.cloudflare.com/workers/static-assets/). The site has no database. Season results are requested by the visitor’s browser after the page loads.

Cloudflare’s guide for this setup is [Astro on Cloudflare Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/). Use the section **If you have a static site**. For a site that already builds into `dist/`, that section is a Wrangler config whose `assets.directory` is `./dist`, then a deploy of that folder. Wrangler is Cloudflare’s command-line tool. A static site like this one serves the built files directly. The build command to give any host is `npm run build`, and the folder to publish is `dist/`.

A mentor holds the Cloudflare account. Connecting the GitHub repository to the Worker is part of that account setup, together with a student who is ready to own the pipeline. After the connection exists, the student workflow stays the one above: a pull request merged into `main` builds the site and updates the Worker. News, an Event, a Season, and a Sponsor remain Markdown files and a review. The Cloudflare dashboard is for the hosting setup.

No Worker address is stored in this repository yet. Visitors use the GitHub Pages preview until a mentor shares the Worker address:

[https://github.com/hackbots-3414/team_website](https://github.com/hackbots-3414/team_website)

Pointing a team domain at the Worker is a separate launch step, after the Worker is serving the site. [`docs/adr/0001-publish-from-personal-github.md`](docs/adr/0001-publish-from-personal-github.md) is the record of the current preview.

More Cloudflare reading, when you are the person setting up the account:

- [Cloudflare Workers](https://developers.cloudflare.com/workers/) explains what a Worker is.
- [Workers static assets](https://developers.cloudflare.com/workers/static-assets/) explains serving a built site.
- [Astro on Cloudflare Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/) is the framework guide to follow for this repo.

## Fix common setup problems

Work down this list. The terminal message is the clue.

| What you see | What to do |
| --- | --- |
| The browser cannot find the page at `http://localhost:4321/` | Open [http://localhost:4321/hackbots/](http://localhost:4321/hackbots/). |
| `astro: command not found`, or npm says it cannot find Astro | Run `npm install` from the `hackbots` folder. |
| The error mentions the Node version | Install Node.js 22.23.4 or a newer even major version. Open a new terminal and check `node -v`. |
| A schema error names a file in `src/content/` | Compare that file with a working file in the same folder and with the matching guide in `docs/`. The first line of a content file is `---`. |
| Season pages load, and the record stays empty | Put the Blue Alliance key in `.env` and start `npm run dev` again. |
| GitHub rejects the push | Ask a mentor to add your account as a collaborator. |
| The Actions run is red | Open the failing step, fix it on a branch, and open a new pull request. |

## Hand the site to the next group

Before the Season ends, walk the next Programming Group through [Start here](#start-here). Confirm a mentor still has admin on the GitHub repository, the `TBA_AUTH_KEY` secret, and the Cloudflare account. The next group needs those three things on the first day.

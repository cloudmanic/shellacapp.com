<!--
  README.md
  shellacapp.com

  Created on 2026-12-13.
  Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
-->

# shellacapp.com

The website for [Shellac](https://shellacapp.com), the native Mac, iPhone and iPad app for terminals and coding agents. The app's code is at [cloudmanic/shellac-swift](https://github.com/cloudmanic/shellac-swift).

## Sponsored by Harbor

Shellac is sponsored by [Harbor](https://harbor.my/?utm_source=shellacapp&utm_medium=referral&utm_campaign=oss-sponsorship&utm_content=github-site-readme), the private notes app you own for life. Harbor makes Shellac possible, and is the reason it is free and open source.

We build Harbor in Shellac every day. If you like how Shellac feels, [give Harbor a try](https://harbor.my/?utm_source=shellacapp&utm_medium=referral&utm_campaign=oss-sponsorship&utm_content=github-site-readme-try).

Both are made by [Cloudmanic Labs](https://cloudmanic.com).

## About this site

The site is built with [Hugo](https://gohugo.io) and [Tailwind CSS](https://tailwindcss.com), and is hosted on GitHub Pages. Every push to `main` deploys it.

## Build it

You need Hugo (extended, 0.161 or later) and Node 22.

```bash
npm ci
hugo server        # preview at http://localhost:1313
npm run build      # the production build, into public/
```

## Where things are

| Path | What it holds |
|---|---|
| `content/` | Every page, as Markdown. |
| `layouts/` | The templates. |
| `assets/css/main.css` | The styles and the brand colors. |
| `assets/images/photos/` | The woodshop photos. |
| `assets/images/shots/` | The product pictures. |
| `mockups/` | The source of the product pictures. |
| `hugo.toml` | Site settings and the links that change. |

## Links that change

These live in `[params]` in `hugo.toml`, so nobody has to edit a template.

| Setting | What it does |
|---|---|
| `macDownloadURL` | The Mac download. While empty, the download buttons open a short note. |
| `iosAppStoreURL` | The App Store page. While empty, the iPhone buttons open an "in review" note. |
| `contactEndpoint` | Where the contact form posts, as JSON. While empty, the form opens the visitor's mail app. |
| `repoURL` | The app's source code. Empty hides the GitHub links. |
| `analyticsScript` | The address of an analytics script. Empty means none. |
| `version` | The app version shown on the download page. |

## Product pictures

The pictures of the app are drawn in HTML and CSS in `mockups/`, with sample data, then saved as images. This keeps them sharp and keeps real work out of them.

```bash
npm run shots              # save every picture
npm run shots mac-chat     # save one
```

The script uses the Chrome that is already on your computer. Open `mockups/index.html?scene=mac-main` in a browser to see one scene while you edit it.

## Writing

- A blog post is a file in `content/blog/`. Its file name is its address.
- A comparison is a file in `content/compare/`. The table, the lists and the questions come from its front matter.
- A help article is a file in `content/help/`, with a `group` that says where it is listed.
- A release is a file in `content/changelog/`. The Shellac app's release action writes it and pushes it to a `changelog/` branch, which `changelog-merge.yml` merges and deploys.

The voice is plain and calm. Short sentences. No hype words. Say what the app does not do.

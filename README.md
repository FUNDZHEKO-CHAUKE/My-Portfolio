# Fundzheko Chauke — Portfolio

My personal portfolio: a single-page site that introduces me as a software engineer (mostly backend)
and shows my projects, experience and skills.

Built with [Astro](https://astro.build), plain CSS and a little TypeScript.
Smooth scrolling uses [Lenis](https://github.com/darkroomengineering/lenis),
icons come from [Phosphor Icons](https://phosphoricons.com) (MIT) and the font
is [Satoshi](https://www.fontshare.com/fonts/satoshi) from Fontshare.

## Run it locally

```sh
npm install
npm run dev        # http://localhost:4321
```

Add `?intro` to the address to replay the intro screen.

## Commands

| Command          | What it does                                      |
| ---------------- | ------------------------------------------------- |
| `npm run dev`    | Start the local dev server                        |
| `npm run build`  | Build the site into `dist/`                       |
| `npm run preview`| Preview the built site                            |
| `npm run check`  | Type-check the project                            |
| `npm run images` | Optimise photos from `originals/` into `public/images/` |

## Where things live

- `src/data/content.ts` — all text, links and project details
- `src/components/` — the sections (Hero, WorkGallery, Experience, Skills, Contact) and pieces like the intro screen, navbar and code card
- `src/styles/global.css` — colours, font, text styles and buttons
- `public/images/` — optimised photos and screenshots

## Adding a project screenshot

1. Put the full-size image in `originals/` (for example `smart-campus-landing.png`).
2. Run `npm run images`.
3. In `src/data/content.ts`, give the project `image: "/images/smart-campus-landing"` and an `imageAlt`.

## Deploying on Netlify

The build settings live in `netlify.toml`.

1. In Netlify, choose **Add new project > Import an existing project** and pick this GitHub repository.
2. Click **Deploy**. Netlify runs `npm ci && npm run build` and serves `dist/`.

Netlify passes the site's address to the build, so links, the sitemap and
social previews update on their own. To pin it, set a `SITE_URL` environment
variable in the project's settings.

# Personal dashboard

Yahya Alsharif's public portfolio: one page, English and Arabic, light and dark, served as static files from GitHub Pages at <https://yahyaalsharif.github.io/personal-dashboard/>. React, TypeScript, Vite, Tailwind CSS.

This page holds only what is specific to this repository. How to work, design and verify comes from the author's own agent instructions.

## What it is for

It should be the portfolio other people want to copy. Craft is a requirement here, and the design may be bold. It must still open fast, read clearly and let a recruiter find the CV, the experience and the contact links at once.

## The look

Makkah at night: a black page, or a white one in light mode, never a tint. The first screen stays night in both; the footage is never inverted. Gold is the lamps of the Grand Mosque and marks things (the dot after a heading, bullets, checks). Cyan is what can be clicked. Experience comes right after the first screen, and the page stays short: cut detail, do not fold it.

## Facts

- **Content** lives in `src/data/content.ts`, once in English and once in Arabic. Change both in the same commit. The text of the interactive pieces is in `src/data/play.ts`, titles and link cards in `src/data/meta.ts`.
- **Claims must be true and checkable.** Numbers come from the project's own repository or report. Say which part was Yahya's in team work, and label unfinished work as unfinished.
- **The CV** is `public/cv/yahya_alsharif_cv.pdf`. The page and the CV must not contradict each other.
- **Images** have their source recorded in the `PROVENANCE.md` beside them.
- **`docs/` is private.** It is ignored by Git and holds notes, originals and the CV source. Never publish from it without being asked.

## Limits

- Static only: no server, database, sign-in or secret.
- Everything in this repository is public. No private data, and nothing from MawHub that its public site does not already show.
- Arabic is a real right-to-left layout, checked by eye, not a mirrored afterthought.
- Keyboard use, readable contrast in both themes, and a reduced-motion version that loses no content.
- Commits and pull requests carry Yahya's name only, without agent attribution.

## Commands

```bash
npm run dev
npm run lint
npm run build
```

There is no test suite. Check a visible change in the browser, in both languages, both themes and at phone width.

A push to `main` publishes the site. Work on a branch.

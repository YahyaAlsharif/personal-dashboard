# Personal Dashboard

This is Yahya Alsharif's personal dashboard / portfolio website. It introduces
his AI engineering and software engineering background, experience, projects,
certificates, CV, and contact links in a clean one-page static site, in
English and Arabic with light and dark themes.

Live site: https://yahyaalsharif.github.io/personal-dashboard/

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS

The project is frontend-only and static, with no backend, database or
authentication. English lives at `/` and Arabic at `/ar/`; `npm run build`
renders both to finished HTML (`scripts/prerender.mjs`) and writes the sitemap,
so search engines and link previews can read the page without running it.

## First-Time Setup

Run this after cloning the project, after deleting `node_modules/`, or when
dependencies change:

```bash
npm install
npm.cmd run dev
```

`npm install` is only needed to install dependencies locally. After that, normal
daily development can start directly from the dev command.

## Normal Daily Run

```bash
npm.cmd run dev
```

Open `http://127.0.0.1:5173/` or `http://localhost:5173/` while the dev server
is running. These local URLs stop working when the dev server is stopped.

## Validation

```bash
npm.cmd run build
npm.cmd run lint
```

## Titles, Descriptions and Link Cards

Page titles, search descriptions, the text of shared links and the structured
data are in `src/data/meta.ts`. To verify the site in Google Search Console,
add it as a **URL prefix** property, choose the HTML tag method and put the code
in `googleVerification` there.

The pictures shown with a shared link are `public/card-en.png` and
`public/card-ar.png`. They are photographs of `scripts/social-card.html`. After
changing it, start the dev server and take them again:

```bash
CARD=http://localhost:5173/personal-dashboard/scripts/social-card.html
chrome --headless --window-size=1200,630 --virtual-time-budget=2000 --screenshot="$PWD/public/card-en.png" "$CARD"
chrome --headless --window-size=1200,630 --virtual-time-budget=2000 --screenshot="$PWD/public/card-ar.png" "$CARD?ar"
```

## Project Structure

```txt
src/
  assets/      fonts and logos
  components/  reusable UI components
  data/        portfolio content, page metadata and the text of the interactive pieces
  demos/       pieces a visitor can use: Cohort, OnKith and the page's own test
  name/        the Arabic name: its strokes, its dots and how they are read back
  sections/    one-page dashboard sections
  styles/      global Tailwind and theme styles
public/
  cv/          public CV PDF for the website
```

Local content references and planning notes live in an untracked `docs/`
folder, which is intentionally kept out of the public repository.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site
and publishes `dist/` to GitHub Pages. `vite.config.ts` sets the base path to
`/personal-dashboard/`; change it if the site moves to another path or host.

## License

Released under the [MIT License](LICENSE). You are free to use, modify, and
distribute this code, including commercially, provided the copyright notice and
licence text are retained. The code is provided as is, without warranty of any
kind.

This was built as a personal learning project. It is not maintained as
production software, and the results reported here are specific to the setup
described above.

The MIT License covers the source code. Media assets are not covered by it and
keep their own terms:

- The large name and the heading typefaces come from Scheherazade New and Gentium
  Book Plus, under the SIL Open Font License (see `src/assets/fonts`).
- Personal material such as the profile photo, CV, and project documents remains
  the property of Yahya Alsharif and is not licensed for reuse.

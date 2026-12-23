/**
 * Runs after both Vite builds. Writes each language as finished HTML, so search
 * engines and link previews read the page without running it, plus the sitemap.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

import { render, siteUrl } from '../node_modules/.ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const base = new URL(siteUrl).pathname;
const assets = readdirSync('dist/assets');

const versions = [
  { language: 'en', dir: 'ltr', path: '', font: /^nuqta-latin.*\.woff2$/ },
  { language: 'ar', dir: 'rtl', path: 'ar/', font: /^nuqta-arabic.*\.woff2$/ },
];

for (const { language, dir, path, font } of versions) {
  const { head, page } = render(language);
  const headingFont = assets.find((file) => font.test(file));
  if (!headingFont) throw new Error(`No heading font for ${language} in dist/assets`);

  const preload = `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}assets/${headingFont}" />`;
  const html = [
    ['<html lang="en" dir="ltr">', `<html lang="${language}" dir="${dir}">`],
    ['<!--head-->', `${preload}\n    ${head}`],
    ['<!--page-->', page],
  ].reduce((text, [mark, value]) => {
    if (!text.includes(mark)) throw new Error(`index.html lost its ${mark} mark`);
    return text.replace(mark, () => value);
  }, template);

  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path}index.html`, html);
}

const alternates = [...versions.map(({ language, path }) => [language, path]), ['x-default', '']]
  .map(([code, path]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${siteUrl}${path}"/>`)
  .join('\n');

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${versions.map(({ path }) => `  <url>\n    <loc>${siteUrl}${path}</loc>\n${alternates}\n  </url>`).join('\n')}
</urlset>
`,
);

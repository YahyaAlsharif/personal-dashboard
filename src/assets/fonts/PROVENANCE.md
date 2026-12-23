# Font provenance

Self-hosted so the site renders the same typeface on every platform, without a
third-party font request. All are licensed under the SIL Open Font License 1.1;
the licence texts sit beside the files. Inter and Noto Sans Arabic are variable
(weights 100 to 900); the two heading faces are bold only.

| File | Family | Subset | Source |
| --- | --- | --- | --- |
| `inter-latin-var.woff2` | Inter | Latin | Google Fonts (`fonts.gstatic.com/s/inter/v20`) |
| `noto-sans-arabic-var.woff2` | Noto Sans Arabic | Arabic | Google Fonts (`fonts.gstatic.com/s/notosansarabic/v33`) |
| `nuqta-latin.woff2` | Gentium Book Plus Bold | Latin used in headings | [SIL](https://software.sil.org/gentium/) |
| `nuqta-arabic.woff2` | Scheherazade New Bold | Arabic used in headings | [SIL](https://software.sil.org/scheherazade/) |

"Gentium" and "Scheherazade" are Reserved Font Names, so the two subsets carry
the name Nuqta (Arabic for "dot"). The strokes and dots of the large name in
`src/name/lettering.ts` are outlines from Scheherazade New Bold.

Noto Sans Arabic carries the Arabic script only; Latin text inside Arabic copy
(names, tools, numbers) stays in Inter. The Arabic file is declared with a
`unicode-range`, so browsers download it only when Arabic text is on the page.

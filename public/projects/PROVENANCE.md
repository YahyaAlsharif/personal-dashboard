# Project visual provenance

The WebP files are optimized copies of original charts, screenshots and photos.
Thumbnail and preview files use the same sources as their full-size counterparts.

| File | Source | Original path |
| --- | --- | --- |
| `onkith-logo.svg` | https://onkith.online/ | `/onkith-favicon.svg` (official mark, unmodified) |
| `onkith-ood-comparison.webp` | https://github.com/YahyaAlsharif/OnKith | `research_results/figures/ood_model_comparison.png` |
| `flappy-evaluation.webp` | https://github.com/YahyaAlsharif/flappy_bird_challenge | `artifacts/ddqn_local_v2/evaluation_scores.png` |
| `cell-segmentation-leaderboard.webp` | https://github.com/YahyaAlsharif/kaust-cell-instance-segmentation | `pics/leaderboard.png` (final private leaderboard, uncropped) |
| `esas-home.webp` | ESAS graduation project | homepage screenshot |
| `esas-srs.pdf` | ESAS graduation project | Software Requirements Specification |
| `cohort-home.webp` | https://cohort.mawhub.io/ | Public homepage with the weekly work visualization |
| `cohort-talent.webp` | https://cohort.mawhub.io/talent | Public talent directory with track filters and work summaries |
| `makkah-uat-dashboard.webp` | Local Version 1 demo | Dashboard with synthetic test metrics and requests |
| `makkah-uat-request.webp` | Local Version 1 demo | New request form |
| `makkah-uat-execution.webp` | Local Version 1 demo | Test execution and sample results |
| `makkah-uat-issues.webp` | Local Version 1 demo | Issue tracking and re-testing |
| `makkah-uat-report.webp` | Local Version 1 demo | Report for a fictional completed request |
| `makkah-uat-overview-ar.webp` | Local Version 1 demo | Arabic request overview and RTL layout |
| `onkith-poster.pdf`, `onkith-poster.webp` | KAUST Academy Summer Program 2026 | Original A0 landscape PDF and a 4200-pixel-wide render |
| `onkith-presentation.webp` | KAUST Academy Summer Program 2026 | Yahya presenting the OnKith poster |
| `onkith-team.webp` | KAUST Academy Summer Program 2026 | OnKith team with the printed poster |

The Cohort images preserve the public content in Yahya's signed-out captures.
The UAT images show a local build using the application's synthetic demo fixtures.
The OnKith photo copies contain no camera or location metadata.

The OnKith sentences on the page (`recordings` in `src/data/play.ts`) are output of
the released INT8 model on invented text, run locally on 23 December 2026. A
sentence where it missed a number is not shown; the page says that it misses things.

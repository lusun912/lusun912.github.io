# Maintaining this academic website

## Publications

Edit `_data/publications.yml`. Each record has a stable `id`, `type` (`journal`, `conference`, or `preprint`), bibliographic `year`, `title`, `authors` (Markdown), and `venue`. Optional fields are `status` and `links` (each has `label` and `url`). Preserve author order and only add verified publication details. Keep accepted work explicitly marked until the final proceedings are available.

The publication page renders every record as HTML. JavaScript only adds local filtering. Research selections reference data IDs, so titles and years need updating in one place. When adding a selected paper, use its exact ID in `_pages/research.md`. Keep IDs stable because homepage links and external bookmarks may use them.

## Academic profile

- Home and news: `_pages/about.md`
- Appointments, education and service: `_pages/cv.md`
- Courses: `_pages/teaching.md`
- Historical ShanghaiTech alumni: `_pages/member.md`
- Navigation: `_data/navigation.yml`
- Public contact and profile links: `_config.yml`

The `futuresun912` GitHub profile is the research-code account. The website repository is `lusun912/lusun912.github.io`; these are intentionally different.

Alumni destinations describe positions taken after leaving the group. Confirm names and employers before changing them. As of 2026-12-08 the owner has asked to retain the original employer wording for Weijia Lin pending confirmation.

## Styling and scripts

Custom styles are in `assets/css/custom.css`; avoid editing generated `main.css`. Navigation and profile source scripts are in `assets/js/plugins/jquery.greedy-navigation.js` and `assets/js/_main.js`. Regenerate `assets/js/main.min.js` after editing those source files, preserving the original script input order defined in `package.json`.

Publication filtering is a separate dependency-free script: `assets/js/publications.js`. Its conditional include uses `publications_filter: true` in page front matter. Test search, combined filters, reset, no matches, and reading without JavaScript.

MathJax is opt-in with `math: true` front matter. Analytics is disabled because no tracking ID is configured. Template posts, sample papers/PDFs, demo portfolio pages and template policy text are excluded from publication in `_config.yml`. The old `/publications/` address redirects to `/publication/`.

## Before publishing

1. Check YAML, stable publication IDs, author order, dates and resource URLs.
2. Run `git diff --check` and syntax-check changed JavaScript.
3. Verify desktop and narrow-screen navigation, keyboard focus and publication filtering.
4. Update asset revision query strings when CSS or JavaScript changes.
5. Confirm the GitHub Pages Jekyll build and deployment succeed, then inspect the live pages.

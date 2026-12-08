# Maintaining this academic website

## Publications

Edit `_data/publications.yml`. Each record has a stable `id`, `type` (`journal`, `conference`, or `preprint`), grouping `year`, `title`, `authors` (Markdown), and `venue`. Optional fields are `status`, `citation_year`, and `links` (each has `label` and `url`). Preserve author order and only add verified publication details. Keep accepted work explicitly marked until the final proceedings are available.

Group conference papers by the year of the conference, including accepted papers for an upcoming edition. Group journals and preprints by bibliographic publication year. A publisher's copyright, recommended citation, first-online or database-addition year can differ from the conference year; do not use it to move a conference paper into another year. If a recommended citation year differs, retain it in `citation_year` and identify the conference edition in `venue` without appending an ambiguous second year. For example, the two PRICAI 2023 papers belong under 2023, while Springer recommends a 2024 citation year; its proceedings page is https://link.springer.com/book/10.1007/978-981-99-7022-3. S+SSPR 2022 and ICPR 2016 stay under their event years even when an online publication or database-addition date falls in the next year.

The publication page is a plain, year-grouped HTML list without counts or filtering controls. A simple inline [Conference], [Journal] or [Preprint] label precedes the venue. Publication links appear inline after the venue, pages and location; do not add code links. Research selections reference data IDs, so titles and years need updating in one place. When adding a selected paper, use its exact ID in `_pages/research.md`. Keep IDs stable because existing links and external bookmarks may use them. Prefer verified DOI or paper-specific publisher/proceedings URLs; do not guess identifiers or substitute a generic conference homepage for an unavailable paper.

## Academic profile

- Home: `_pages/about.md` (concise academic biography and contact details; no cards, buttons or news block)
- Appointments, education and service: `_pages/cv.md`
- Courses: `_pages/teaching.md`
- Historical ShanghaiTech alumni: `_pages/member.md`
- Navigation: `_data/navigation.yml`
- Public contact and profile links: `_config.yml`

The CV is accessed through the "Full academic CV" link in About Me. Keep it focused on Appointments, Education and Academic Service. The main navigation contains Publications, Research, Teaching, Alumni and Photos.

Keep academic service in two compact paragraphs for conferences and journals, preserving all confirmed venues and years from the owner's CV and updates. Do not replace the full history with only recent appointments, infer continuous year ranges across gaps, or format each venue as a separate list item.

The `futuresun912` GitHub profile is the research-code account. The website repository is `lusun912/lusun912.github.io`; these are intentionally different.

Alumni destinations describe positions taken after leaving the group. Confirm names and employers before changing them. As of 2026-12-08 the owner has asked to retain the original employer wording for Weijia Lin pending confirmation.

## Styling and scripts

Custom styles are in `assets/css/custom.css`; avoid editing generated `main.css`. Navigation and profile source scripts are in `assets/js/plugins/jquery.greedy-navigation.js` and `assets/js/_main.js`. Regenerate `assets/js/main.min.js` after editing those source files, preserving the original script input order defined in `package.json`.

Keep the visual style restrained: plain text, clear headings, ordinary links and whitespace. Publication reading does not require JavaScript. Use textual acceptance status rather than colored badges.

MathJax is opt-in with `math: true` front matter. Analytics is disabled because no tracking ID is configured. Template posts, sample papers/PDFs, demo portfolio pages and template policy text are excluded from publication in `_config.yml`. The old `/publications/` address redirects to `/publication/`.

## Before publishing

1. Check YAML, stable publication IDs, author order, dates and resource URLs.
2. Run `git diff --check` and syntax-check changed JavaScript.
3. Verify desktop and narrow-screen navigation, keyboard focus, publication links and stable anchors.
4. Update asset revision query strings when CSS or JavaScript changes.
5. Confirm the GitHub Pages Jekyll build and deployment succeed, then inspect the live pages.

# Noor-ul-Ain

**Live site:** https://noorulain-website.vercel.app

Author website for Urdu novelist Noor-ul-Ain: home, novels (with a page per book) and contact.

Plain static files, no build step. Open `index.html` or serve the folder with any static host (GitHub Pages works).

- Novel list, taglines and synopses: top of `site.js`
- Covers live in `covers/` (every book needs an `img`). Each novel links to its full text on Novel Studio.
- Contact is through Instagram: @noorulain_nn

## Adding episodes (no code)

Episodes come from a Google Sheet published as CSV (link in `EPISODES_CSV` at the top of `site.js`).
Row 1 headings: `Novel | Episode | Title | Link`. One row per episode:
- **Novel**: the book's Urdu title as on the site (for the Eid special write `داستانِ انکار عید اسپیشل`), or its English name
- **Episode**: a number
- **Title**: optional
- **Link**: the full https:// link

Rows with an unknown book, no number or no link are skipped. Changes show on the site within a few minutes.

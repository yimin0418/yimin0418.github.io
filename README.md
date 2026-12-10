# Yimin Wang (`yimin0418.github.io`)

Bilingual (`EN` / `中文`) personal academic homepage built with Apple Human Interface Guidelines in a light, monochrome editorial style.

## Features

- **Zero external dependencies**: Pure HTML, CSS, and vanilla JavaScript — no external font CDNs, icon requests, or build toolchains required.
- **Four focused views**: Tabbed navigation across **Home** (bio & recent updates), **Research** (filterable cards with Abstract/BibTeX modal sheets), **Notes** (inline expandable disclosure rows), and **Profile** (education, experience & contact).
- **Bilingual (`EN` / `中文`)**: Instant toggle via the top bar segmented control with `localStorage` persistence and `?lang=zh` / `?lang=en` query support.
- **Monochrome Apple HIG design**: Light-by-default carbon ink (`#1d1d1f`) on grouped Apple surfaces (`#f2f2f7` / `#ffffff`), Liquid Glass floating navigation (`>= 720px` top bar, `< 720px` bottom tab bar), and full support for Increased Contrast, Reduced Transparency, and Reduced Motion.
- **Single-file content editing**: All English and Chinese copy, placeholders, and links live in `content.js`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## How to Customize

Open `content.js`:
- **Avatar & Favicon**: Replace `assets/avatar.jpg` and `assets/favicon.png`.
- **CV & Google Scholar**: Add `assets/cv.pdf` and set `SITE_PROFILE.cvUrl` / `SITE_PROFILE.scholarUrl`.
- **Papers, Projects, Notes, Updates**: Edit the `en` and `zh-Hans` objects directly as real outputs mature.

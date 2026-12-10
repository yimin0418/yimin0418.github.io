# Yimin Wang (`yimin0418.github.io`)

Bilingual (`EN` / `中文`) personal academic homepage designed with Apple Human Interface Guidelines and harmonized with the `@yimin0418` GitHub Profile visual language.

## Features

- **Zero external dependencies**: Pure HTML, CSS, and vanilla JavaScript — no external font CDNs, icon requests, or build toolchains required.
- **Bilingual (`EN` / `中文`)**: Instant toggle via the toolbar segmented control with `localStorage` persistence and `?lang=zh` / `?lang=en` query support.
- **Light-by-default appearance**: Defaults to a crisp Apple Light aesthetic across all devices, with Increased Contrast (`prefers-contrast`), Reduced Transparency (`prefers-reduced-transparency`), and Reduced Motion (`prefers-reduced-motion`) support.
- **Two-layer Apple HIG layout**: Standard grouped surfaces for centered editorial content; Liquid Glass reserved strictly for floating navigation (top navigation bar on `>= 720px`, floating bottom Tab Bar on `< 720px`).
- **Single-file content editing**: All English and Chinese copy, research placeholders, notes, and links live in `content.js`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## How to Customize

Open `content.js`:
- **Avatar**: Place a square photo at `assets/avatar.jpg` and set `SITE_PROFILE.avatarUrl = "assets/avatar.jpg"`.
- **CV**: Place your resume at `assets/cv.pdf` and set `SITE_PROFILE.cvUrl = "assets/cv.pdf"`.
- **Papers, Projects, Notes, News**: Edit the `en` and `zh-Hans` objects directly and remove `placeholder: true` as items mature.

## Deploy to GitHub Pages

1. Create a public GitHub repository named `yimin0418.github.io`.
2. Push this directory to `main`.
3. Enable **Settings → Pages → Deploy from a branch (`main` / root)**.
4. Your site will go live at `https://yimin0418.github.io`.

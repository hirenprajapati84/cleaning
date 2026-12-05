# Altis Commercial Cleaning — Website V10

Complete static website package for the GitHub Pages project site: https://hirenprajapati84.github.io/cleaning/

## Package contents
- 116 HTML pages including 81 location pages, 16 service pages, 4 regional pages, resources and core company pages.
- Responsive CSS and predictable desktop/tablet/mobile navigation.
- Three optimised local WebP image variants (derived from one original illustrative generated scene).
- SEO metadata, canonical URLs for the currently published GitHub Pages URL, sitemap.xml, robots.txt and llms.txt.
- Structured data on relevant pages.
- Contact form with accessible validation and inline status feedback.
- Form configuration guide, photo transparency notes, V10 change log and launch checklist.

## Deploy to GitHub Pages
1. Download and extract the ZIP.
2. Replace the contents of repository `hirenprajapati84/cleaning` with the extracted contents. Keep the hidden `.git` folder if using GitHub Desktop.
3. Commit to the `main` branch and push.
4. Confirm GitHub Pages is configured to deploy from `main` / root.
5. Open https://hirenprajapati84.github.io/cleaning/ and hard-refresh (Ctrl+F5).

## Required before accepting real enquiries
Follow `FORM-CONFIGURATION.md` to connect Formspree. The form endpoint is deliberately blank until a verified endpoint is supplied. Update `privacy.html` after confirming the provider and legal details.

## Custom domain
Canonical URLs and sitemap currently use the live GitHub Pages project URL. If the custom domain `altiscommercialclean.com.au` is correctly connected and verified in GitHub Pages, update the canonical base URL in every page, `sitemap.xml`, `robots.txt`, JSON-LD and social metadata together. Do not change only one file.

## Image note
See `PHOTO-NOTES.md`. The website uses illustrative generated imagery, not verified photos of Altis staff or customer premises. Replace with genuine photos when available and authorised.

## QA checks completed
- All local HTML links and local assets resolve.
- HTML page titles and descriptions present.
- Sitemap excludes noindex privacy page and 404 page.
- No mailto-based form pop-ups or JavaScript alert/confirm/prompt calls.
- Navigation is keyboard dismissible with Escape and closes on outside click / link selection.
- Contact form reports setup state and submission outcome inline.

# Moataz Alderawi — Personal Website

A lightweight, bilingual personal portfolio and digital hub.

## Stack
- Semantic HTML, CSS, and vanilla JavaScript
- Arabic / English with RTL / LTR switching
- Responsive, mobile-first layout
- PWA foundation with web app manifest and service worker
- No framework or runtime dependencies

## Run locally
Open `index.html` in a browser. For service-worker/PWA testing, serve the folder over localhost or HTTPS.

## Current scope
- Portfolio landing page with bilingual content, project highlights, focus areas, theme toggle, and a privacy information page.
- Contact call-to-action currently points to the public GitHub profile; replace it only after a preferred public contact channel is supplied.
- Project cards are descriptive portfolio entries, not live product integrations.

## Customize
- Edit profile text and project entries in `assets/js/app.js`.
- Update colors, spacing, and typography in `assets/css/styles.css`.
- Replace the placeholder initials mark and add approved profile/project imagery under `assets/images/`.
- Update `sitemap.xml` and canonical metadata after the production domain is selected.

## Deployment
This repository is structured for static hosting (including Vercel). No build command is required; set the project root to the repository root and the output directory to `.`.

## Privacy and safety
Do not commit passwords, API keys, private contact details, or `.env` files.

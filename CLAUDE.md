# Grace & Nic wedding website

Static wedding website for Grace and Nic, October 22, 2027, Valley Green Inn, Philadelphia.
Theme: "The Nest", built around a duck and a goose (Grace's childhood nickname is Gracie Goose; Nic is the Duck).

## Read these first
- `docs/BUILD-BRIEF.md`: what to build, page by page, and what "done" means.
- `docs/DESIGN.md`: colors, fonts, artwork and design rules. Follow it exactly.
- `docs/CONTENT.md`: the real words for the site. Anything marked `[TBD]` stays as a visible placeholder; never invent details (times, hotels, names, prices).

## Stack and rules
- Plain HTML + one CSS file + minimal vanilla JS. No framework, no build step, no npm dependencies.
- Everything that is published lives in `site/`. GitHub Pages publishes that folder through `.github/workflows/deploy-pages.yml`.
- All colors and fonts come from the CSS variables at the top of `site/css/styles.css`. Never hard-code a hex value elsewhere.
- Shared header and footer markup is duplicated in each page. When you change one, change all of them.
- Mobile first. Every page must work at 375px wide.
- Accessibility: semantic HTML, real `<a>` and `<button>` elements, alt text on images, visible focus states, text contrast at least 4.5:1 (the palette pairings in DESIGN.md already pass).
- Keep pages light: SVG for artwork, compressed images (WebP, under 300 KB each) for photos in `site/images/photos/`.
- RSVP and Registry are external links (Zola). Don't build forms, logins or anything that stores guest data.
- No analytics, trackers or third-party scripts beyond Google Fonts.

## Local preview
From the project root: `python3 -m http.server 8000 --directory site`, then open http://localhost:8000

## Deploy
GitHub Pages deploys `site/` on every push to `main` using GitHub Actions. See README.md for one-time setup and custom-domain DNS instructions.

# Build brief

## Goal
A fast, beautiful, mobile-first wedding site that guests open from a save-the-date or a text message, find what they need in seconds (when, where, how to get there, how to RSVP), and leave smiling.

## Already done
- `site/index.html`: homepage starter with hero, event cards, story teaser, RSVP band and footer.
- `site/css/styles.css`: design tokens and base components.
- `site/images/`: artwork, favicon, link-preview image.
- `site/_headers`: optional security headers for hosts that support this file; GitHub Pages ignores it. `site/404.html`.

## Pages to build
Each page shares the header (nav) and footer from `index.html`.

1. **Home** (`index.html`): polish the starter. Add a countdown ("X days to go") with a few lines of vanilla JS that degrades to just the date without JS.
2. **Our Story** (`story.html`): how they met, the proposal, a short "Gracie Goose and her Duck" section explaining the theme. Room for 3–6 photos in a simple grid.
3. **Schedule** (`schedule.html`): timeline of the wedding day (ceremony, cocktail hour, reception, send-off) plus any welcome drinks or day-after brunch. Dress code. Weather note: late October in the Wissahickon is cool; suggest a layer and shoes for gravel paths.
4. **Travel** (`travel.html`): Valley Green Inn address and map link (link out to Google Maps, no embedded map), parking and shuttle notes, hotel blocks, nearest airport and train, things to do in Philadelphia.
5. **FAQ** (`faq.html`): use `<details>`/`<summary>` accordions. Kids, plus-ones, dress code, parking, accessibility, gifts, RSVP deadline, photos/unplugged ceremony.
6. **RSVP** and **Registry**: nav items that link out to the couple's Zola pages (URLs in CONTENT.md) in the same tab. No forms on this site.

## Navigation
Desktop: names/monogram left, links right, RSVP as a plum pill button. Mobile: a simple menu button that toggles the list (accessible: `aria-expanded`, works with keyboard, links still reachable without JS).

## Definition of done
- All pages built from DESIGN.md tokens; no stray hex values or fonts.
- Looks right at 375px, 768px and 1280px.
- Keyboard: every link and button reachable, visible focus ring.
- Lighthouse (Chrome DevTools): Accessibility 100, Performance 90+, SEO 90+.
- Every `[TBD]` from CONTENT.md is still visibly marked so the couple can find and fill it.
- `<title>` and meta description on every page; Open Graph tags (`og-image.png`) on every page.
- Add `<meta name="robots" content="noindex">` to every page so the site stays out of search results (the couple will share the link directly).

## Nice to have (only after the above)
- "Add to calendar" link (.ics file in `site/`) for the wedding day.
- Subtle hover/focus transitions; nothing that moves on its own. Respect `prefers-reduced-motion`.
- A tiny "Wild Goose Chase" page: a printable scavenger-hunt list for guests at the reception.

# Grace & Nic: wedding website

A free, static wedding site hosted on Cloudflare Pages, built with Claude Code.

```
grace-nic-wedding/
├── CLAUDE.md            ← Claude Code reads this automatically
├── docs/
│   ├── BUILD-BRIEF.md   ← what to build and what "done" means
│   ├── DESIGN.md        ← colors, fonts, artwork, rules
│   └── CONTENT.md       ← YOUR words: fill this in
├── design-reference/    ← banner, monogram, palette card (not published)
└── site/                ← everything Cloudflare publishes
    ├── index.html       ← homepage
    ├── story.html       ← Our Story
    ├── schedule.html    ← wedding day schedule
    ├── travel.html      ← travel and lodging
    ├── faq.html         ← guest questions
    ├── 404.html
    ├── _headers         ← security headers + noindex
    ├── css/styles.css   ← design tokens at the top
    ├── js/main.js
    └── images/
```

## 1. Open it and preview
1. Unzip, then in VS Code: File › Open Folder › `grace-nic-wedding`.
2. Preview locally: open the VS Code terminal and run
   `python3 -m http.server 8000 --directory site`
   then visit http://localhost:8000

## 2. Fill in your content
Open `docs/CONTENT.md` and replace as many `[TBD]`s as you can. Anything you leave stays highlighted in yellow on the site so you can find it later.

## 3. Personalize the site
The home, Our Story, Schedule, Travel, and FAQ pages are in `site/`. Replace
the visible `[TBD]` placeholders with details from `docs/CONTENT.md` as you
decide them. Add story photos to `site/images/photos/` and update their
placeholders on `site/story.html`. When your Zola pages are ready, add their
URLs to the RSVP and Registry links.

To change the type pairing, update `--font-heading` and `--font-body` in
`site/css/styles.css` using the options in `docs/DESIGN.md`.

## 4. Put it on GitHub
Create a private GitHub repo and push this folder (Claude Code can do this for you: "initialize git, commit, and push to a new private GitHub repo called grace-nic-wedding").

## 5. Deploy on Cloudflare Pages (free)
1. Cloudflare dashboard › Workers & Pages › Create › Pages › Connect to Git, and pick the repo.
2. Framework preset: **None**. Build command: **leave empty**. Build output directory: **`site`**.
3. Deploy. You get a `*.pages.dev` address right away.
4. Custom domain: in the Pages project, open **Custom domains** and add `graceandnic.com`. Follow Cloudflare's prompts to finish connecting the domain.

Every push to GitHub redeploys the site automatically, and each branch gets its own preview link, so you can try changes before they go live.

## Notes
- RSVP and Registry link out to Zola. Nothing on this site collects guest data.
- The site is set to `noindex`, so it stays out of Google. Share the link directly.
- To change colors or fonts, edit only the variables at the top of `site/css/styles.css`.

# Grace & Nic: wedding website

A free, static wedding site hosted on GitHub Pages.

```
grace-nic-wedding/
├── CLAUDE.md            ← Claude Code reads this automatically
├── docs/
│   ├── BUILD-BRIEF.md   ← what to build and what "done" means
│   ├── DESIGN.md        ← colors, fonts, artwork, rules
│   └── CONTENT.md       ← YOUR words: fill this in
├── design-reference/    ← banner, monogram, palette card (not published)
└── site/                ← everything GitHub Pages publishes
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

## 4. GitHub repository
The repository is `12nabrams/nicandgrace.com`. The source can remain private if the GitHub account plan supports Pages for private repositories; the published site itself is public.

## 5. Deploy on GitHub Pages
1. In the repository, open **Settings › Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`. The workflow in `.github/workflows/deploy-pages.yml` publishes `site/` with no build step.
3. The first deployment appears in the repository's **Actions** tab. The default URL is `https://12nabrams.github.io/nicandgrace.com/`.

Every push to `main` redeploys the site. If GitHub does not allow Pages from this private repository, check the account plan before changing repository visibility; published Pages are public.

## 6. Custom domain
To use `graceandnic.com`, add it under **Settings › Pages › Custom domain** and configure the DNS records GitHub shows at GoDaddy. For a custom domain deployed by Actions, include a `CNAME` file containing `graceandnic.com` in the published `site/` folder. Enable **Enforce HTTPS** after DNS verification succeeds.

## Notes
- RSVP and Registry link out to Zola. Nothing on this site collects guest data.
- The site is set to `noindex`, so it stays out of Google. Share the link directly.
- `site/_headers` is not read by GitHub Pages; the site's HTML metadata still sets `noindex`.
- To change colors or fonts, edit only the variables at the top of `site/css/styles.css`.

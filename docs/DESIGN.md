# Design: The Nest

## Colors
| Token | Name | Hex | Use |
|---|---|---|---|
| `--goose-egg` | Goose Egg | #F6F1E7 | Page background (about half the site) |
| `--duck-egg` | Duck Egg | #BCD4CF | Hero band, alternating sections, cards. Never for text. |
| `--moss` | Nest Moss | #4F5D3A | Headings, navigation, footer background |
| `--plum` | Wild Plum | #5A2D4C | Buttons, links, the "&" in names, RSVP. Use sparingly. |
| `--twig` | Twig | #6E5038 | Thin rules, small uppercase labels, the line artwork |
| `--ink` | Ink | #2B2722 | Body text |

Contrast-checked pairings (all pass WCAG AA for normal text):
- Moss, Plum, Twig or Ink text on Goose Egg or Duck Egg
- Goose Egg text on Moss or Plum

Rules:
- Plum is the jewel: roughly one plum element per screen (a button or the ampersand).
- Duck Egg is always a background, never text.
- No gradients, drop-shadow heavy cards or emoji.

## Fonts (Google Fonts)
- Headings: **Gloock** (400)
- Body: **Figtree** (400, 600)

The couple is still choosing between these pairings, so fonts live in two CSS variables (`--font-heading`, `--font-body`) and must be swappable in one place:
1. Gloock + Figtree (current)
2. Cormorant Garamond 600 + Lato
3. Playfair Display 500 + Nunito Sans
4. Fraunces + DM Sans
5. Libre Caslon Text + Work Sans
6. DM Serif Display + Karla

Optional script for the names only (never longer text): Pinyon Script, Mrs Saint Delafield, Great Vibes or Allura.

Type scale (desktop / mobile): names 96 / 56px, h2 40 / 30px, h3 24 / 22px, body 18 / 17px, small labels 13px uppercase with 0.2em letter-spacing.

## Artwork (in `site/images/`)
- `duck-goose.svg`: the outline duck and goose with a plum heart, drawn in Twig. Use on light backgrounds.
- `duck-goose-light.svg`: the same drawing in Goose Egg, for dark (Moss/Plum) backgrounds.
- `divider.svg`: a thin line with a small duck and goose in the middle, between sections.
- `favicon.svg`, `og-image.png` (link-preview image).
- `design-reference/` (not published) has the banner, monogram and palette card PNGs to compare against.

The artwork is outline-only: single-weight Twig lines, no fills. Don't add other illustrations, clip art or photos of ducks.

## Voice
Warm, a little playful, never cutesy overload. Bird puns are welcome in headings, sparingly ("Will you flock with us?", "Getting here", "Help us feather our nest"). Body copy stays plain and useful.

## Layout
- Max content width 1120px, generous whitespace, centered hero.
- Hero: Duck Egg band, duck-goose drawing, small label "Building our nest", names in the heading font with a plum "&", date and venue, then two buttons (RSVP in plum, "Travel & hotels" outlined in moss).
- Sections alternate Goose Egg and Duck Egg backgrounds, separated by `divider.svg` where it helps.
- Footer: Moss background, light drawing, "Gracie Goose & her Duck", date.

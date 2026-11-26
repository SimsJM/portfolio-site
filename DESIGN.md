# Nightfall: the design system

Quiet, near-black, lots of space. The words carry the page. Chosen from four options (vault ADR-005).

**Source of truth:** colours, fonts and type settings live in [`src/styles/tokens.css`](src/styles/tokens.css). Components live in [`src/styles/global.css`](src/styles/global.css) and use only those tokens. Change a value there, never in a component.

## Colour

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--bg` | `#111111` | `#f6f5f1` | Page background |
| `--fg` | `#ece9e2` | `#1a1a18` | Body text, headings |
| `--muted` | `#9a9a94` | `#6b6b66` | Intro text, captions, nav, meta |
| `--line` | `#2a2a28` | `#dddbd4` | Hairline dividers |
| `--accent` | `#a9c1ab` | `#4f6b52` | Sage. Link underlines, current-page underline, receipt status. Nothing else. |

Dark is the default, and light is used when the visitor's device prefers it. The **lamp** in the header overrides that: off is dark and on is light. The choice is saved in the browser (`public/theme.js` sets `data-theme` on `<html>` before first paint). `--lamp` (0 or 1) drives the lamp's light, so the icon always matches the theme.

## Type

| Role | Font | Size | Notes |
|---|---|---|---|
| Display (name, H1, company and project titles) | `--font-display`: Iowan Old Style, then Palatino, then Georgia | H1 `--h1` (36 to 54px); H2 24px | Weight 400, tracking -0.01em, `text-wrap: balance` |
| Body | `--font-body`: the system sans | 17px / 1.65 (16px under 700px) | Max width about 34em |
| Lede (title line) | body | 21px / 1.45 | `--fg` |
| Intro | body | 19px | `--muted` |
| Caption | body | 14px / 1.5 | `--muted`, 6px above |
| Meta (footer, tags, dates) | `--font-meta` | 12px | Uppercase, tracking 0.14em, `--muted` |
| Receipt (easter eggs) | system monospace | 14px | Only used for the receipts |

System fonts only, with no web fonts. The serif looks slightly different on Windows (Palatino) and Android (Georgia or the default serif), and that's accepted.

## Layout

- A single centred column, max 960px, with 24px side padding (22px on mobile).
- Header: the name on the left, the nav on the right, 24px vertical padding. Under 520px it drops GitHub and LinkedIn (they're in the footer) so the nav fits on one line. Not sticky.
- Hero: 96px above and 72px below (64 and 56 on mobile).
- **Rows** are the main component: a hairline above, 40px vertical padding, and a `240px 1fr` grid with a 48px gap. They stack to one column under 700px.
- Footer: a hairline above, the same links as the header (so long pages need no scroll back up; the header is not sticky), then "London, UK" and RSS in meta style.

## Components

| Component | Class | Used for |
|---|---|---|
| Row | `.row` with `.caption` and `.body` | Career roles, projects, blog list |
| Meta | `.meta` | Footer, tags, dates |
| Tags | `.tags.meta` | Project tags, as plain text with no pills |
| Links | `.links` | Project links (GitHub ↗, Read the post) |
| Prose | `.prose` | Blog post body, max 38em, 18px/1.7. Styles headings, lists (muted markers), quotes (serif, hairline left), inline code (hairline box), code blocks (Prism, accent for keywords only), tables (meta-style headers, hairline rows), images and captions. |
| Back link | `.back.meta` | "← All posts" at the top and bottom of each post |
| Receipt | `.receipt` (with `.receipt-pop` for the 4242 popup) | The 404 page and the test-card easter egg |
| Empty state | `.empty` | A list with nothing in it yet |
| Lamp | `.lamp` | Theme switch: a pendant lamp, an outline when off, with a sage-filled shade and rays when on. Hidden unless JS runs; `aria-pressed` and a label that says what a click does. |

## Rules

- **No cards, panels, shadows, gradients or rounded corners.** Separate things with hairlines and space.
- **One accent, used sparingly.** If something new needs emphasis, use size or `--fg` against `--muted` first.
- **Motion:** a colour transition on links and a soft cross-fade between pages (CSS view transitions). Both are off for visitors who prefer reduced motion.
- **No inline `<style>`, `style=""` or inline `<script>`.** The CSP in `public/_headers` blocks them. That's why code highlighting uses Prism (classes), not Shiki (inline styles).
- **Selection** is sage on the background colour.
- **Accessibility:** visible focus rings (2px accent), `aria-current` on the nav, `lang="en-GB"`, AA contrast in both themes.
- **External links** get a ↗ and open in a new tab with `rel="noopener"`.

## Copy

- British spelling and no em dashes.
- Role descriptions describe the role only: no revenue, volumes, percentages, team sizes, customer names or employment status.
- Run an AI-trope sweep before anything ships. Cut "not X but Y", lists of three added for rhythm, colon reveals, rhetorical questions, filler words (passionate, journey, leverage, seamless, robust, delve) and closing lines that repeat what was just said.

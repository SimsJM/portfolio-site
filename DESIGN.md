---
name: Nightfall
description: Jamie Sims' portfolio and blog. A dark, quiet, typeset site for a product leader who builds at the weekend.
colors:
  night-room: "#111111"
  lamplit-page: "#ece9e2"
  dim-pewter: "#9a9a94"
  shadow-seam: "#333331"
  lamplight-sage: "#a9c1ab"
  morning-paper: "#f6f5f1"
  ink: "#1a1a18"
  daylight-pewter: "#6b6b66"
  daylight-seam: "#d6d4cc"
  lamplight-sage-day: "#4f6b52"
typography:
  display:
    fontFamily: "Iowan Old Style, Palatino Linotype, Palatino, Georgia, serif"
    fontSize: "clamp(2.25rem, 6vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  statement:
    fontFamily: "Iowan Old Style, Palatino Linotype, Palatino, Georgia, serif"
    fontSize: "clamp(1.6rem, 3vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Iowan Old Style, Palatino Linotype, Palatino, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  prose:
    fontFamily: "-apple-system, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.7
  caption:
    fontFamily: "-apple-system, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "-apple-system, Helvetica Neue, Helvetica, Arial, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.14em"
  data:
    fontFamily: "ui-monospace, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    fontFeature: "tnum"
rounded:
  none: "0"
spacing:
  hairline-gap: "6px"
  tight: "12px"
  gutter: "24px"
  row: "40px"
  column-gap: "48px"
  section: "72px"
  arrival: "96px"
components:
  nav-link:
    textColor: "{colors.dim-pewter}"
    typography: "{typography.body}"
    padding: "8px 0"
  nav-link-active:
    textColor: "{colors.lamplit-page}"
    typography: "{typography.body}"
  career-row:
    padding: "32px 0"
    rounded: "{rounded.none}"
  career-row-current:
    padding: "44px 0 48px"
    rounded: "{rounded.none}"
  current-dates:
    textColor: "{colors.lamplight-sage}"
    typography: "{typography.data}"
  back-link:
    textColor: "{colors.dim-pewter}"
    typography: "{typography.caption}"
    padding: "10px 0"
  lamp-button:
    textColor: "{colors.dim-pewter}"
    size: "36px"
    padding: "6px"
  receipt:
    backgroundColor: "{colors.night-room}"
    textColor: "{colors.lamplit-page}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    padding: "20px 24px"
---

# Design System: Nightfall

The tokens above are normative; the live values are in `src/styles/tokens.css` and the components in `src/styles/global.css`. Change a value there, never in a component.

## Overview

**Creative North Star: "The Lamp After Hours"**

A desk lamp left on in a dark room. The site is somewhere Jamie works in the evening: calm, warm, focused, with things built after the day job. It should feel **quietly confident, unhurried and exact**. Nothing on the page asks for attention; the words and the work do the talking, and the details reward anyone who looks closely.

The room is dark by default (Night Room ground, Lamplit Page text) and turns to daylight when the visitor's device prefers it or when they switch the lamp on. Structure comes from typesetting rather than containers: a serif voice for names and headlines, the system sans for reading, monospace only for data, hairlines and space instead of boxes. One sage accent marks the single thing on a page that is live. The personality lives in small, honest details: the lamp, the receipts, dates set as data.

Tone was set by Jamie directly: confident, never self-promotional. A louder headline was tried and toned down.

**Key Characteristics:**
- Dark first, warm near-black, with a full daylight theme behind the lamp switch
- Serif display, system sans body, monospace for dates and receipts only
- Hairline rows and generous space; no cards, shadows, gradients or rounded corners
- One accent, Lamplight Sage, used once per page at most
- System fonts only: nothing to host, nothing third-party
- Small authored details (the lamp, the receipt) instead of decoration

## Colors

A warm, low-contrast room with one cool-green light source.

### Primary
- **Lamplight Sage** (`lamplight-sage` dark / `lamplight-sage-day` light): the one accent. On About it colours the current role's dates ("2023 to now"). Elsewhere it is only the underline colour of links and the current nav item, the focus ring, text selection, the lamp's light, code keywords and the receipt's status line.

### Neutral
- **Night Room** (`night-room`): the dark-theme ground. Warm near-black, never pure #000.
- **Lamplit Page** (`lamplit-page`): dark-theme text, a warm off-white.
- **Dim Pewter** (`dim-pewter`): dark-theme quiet text: intros, captions, nav, meta, the second half of the headline.
- **Shadow Seam** (`shadow-seam`): dark-theme hairlines between rows and around code.
- **Morning Paper** (`morning-paper`), **Ink** (`ink`), **Daylight Pewter** (`daylight-pewter`), **Daylight Seam** (`daylight-seam`): the same four roles in the light theme.

### Named Rules
**The One Lamp Rule.** Lamplight Sage appears as a solid colour at most once per page, on the one thing that is live or current. Everything else that needs emphasis uses size, or text colour against quiet text.

**The Two Rooms Rule.** Every colour exists in both themes with the same role. Dark is the default (`:root`); light comes from `prefers-color-scheme: light` or `data-theme="light"` set by the lamp, and both blocks carry identical light values.

## Typography

**Display Font:** Iowan Old Style (with Palatino Linotype, Palatino, Georgia, serif)
**Body Font:** the system sans (-apple-system, Helvetica Neue, Helvetica, Arial, system-ui)
**Data Font:** the system monospace (ui-monospace, Menlo, Consolas)

**Character:** a bookish serif that speaks in a normal voice, over a plain sans that gets out of the way. Weight never changes (400 throughout); hierarchy comes from size and colour. The serif varies by platform (Iowan on Apple, Palatino on Windows, Georgia elsewhere), and that is accepted.

### Hierarchy
- **Display** (400, 36 to 54px, 1.1): page headlines on Projects, Blog and posts.
- **Statement** (400, 26 to 34px, 1.3, max 28ch): the About headline, which is the title line itself, in two tones: the first sentence in text colour, "At home I'm a 'weekend engineer'" in quiet text. The name lives in the header, not in an H1.
- **Title** (400, 24px; the current role 26px): company and project names, post titles in lists (26px), Older/Newer links (20px).
- **Body** (17px, 1.65; 16px under 700px): everything else; max about 34em in rows.
- **Prose** (18px, 1.7; 17px under 700px, max 38em): blog posts. H2 30px, H3 22px, both serif.
- **Caption** (14px, 1.5, quiet text): role captions, dates in lists, back links. In career rows the job title is in text colour so seniority reads clearly.
- **Label** (12px, uppercase, 0.14em tracking, quiet text): footer meta, project tags, table headers. Never above a heading.
- **Data** (13px monospace, tabular numerals): dates. The receipts use 14px.

### Named Rules
**The No Eyebrow Rule.** Nothing small and uppercase sits above a heading. Dates go under titles; back links are sentence case.

**The Data Wears Monospace Rule.** Monospace is for dates, code and receipts, because they are data. It is never used to make something look technical.

## Layout

One centred column, max 960px, with 24px side padding (22px under 700px). Rows are the main structure: a hairline on top, then a `240px 1fr` grid with a 48px gap (company or project on the left, text on the right), stacking to one column under 700px. The current role gets more room (44px above, 48px below); earlier roles are tighter (32px). Blog lists and posts use a single column, max 38em.

Pages arrive with space: 96px above the headline (64px on phones), 72px below. The header is not sticky; the footer repeats every nav link so a long page never needs a scroll back up. Under 520px the header keeps About, Projects, Blog, CV and the lamp on one line, and GitHub and LinkedIn move to the footer, which becomes two rows of three. Tap areas are at least 34px tall without moving the layout (padding with a matching negative margin). Paragraphs, list items and captions use `text-wrap: pretty`; headings use `balance`.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth comes from tone (text colour against quiet text) and from hairlines; the only motion is a colour transition on links and a soft cross-fade between pages (CSS view transitions), both off for reduced motion.

### Named Rules
**The Set, Not Built Rule.** Components are typeset like a page, with lines and space, never boxes or chrome. If something seems to need a card, it needs a hairline and more space instead.

## Shapes

Square everything (`rounded.none`). Lines are 1px hairlines in the seam colour. The one exception to solid lines is the receipt's dashed 1px border in quiet text, which marks it as a printed slip. Underlines sit 3px below text (5px on the About headline) in Lamplight Sage.

## Components

### Navigation
Plain text links in quiet text; hover and the current page switch to text colour, and the current page gets a sage underline (`aria-current="page"`). External links (CV, GitHub, LinkedIn) carry a ↗ and open in a new tab. The lamp ends the header nav.

### Career rows
Set, not built. A hairline, the name in serif on the left with its caption below (job title in text colour, dates in monospace), the text on the right. The current role's dates are Lamplight Sage: the One Lamp on About. A role's text may carry one inline link.

### Projects ledger
A ledger index, chosen from three generated variants (2026-12-13). One ruled line per project in three columns (`200px | 1fr | 150px`, 40px gap, 28px vertical padding): the name in serif (22px), the summary with optional "GitHub ↗" and "Read the post" links, and the tags as a right-aligned column in label style. A closing hairline ends the list. Under 700px it stacks, with the tags in a row underneath. The page title stands alone: no intro line.

### Lamp (theme switch)
A pendant-lamp icon drawn as a 24px SVG in a 36px button. Off (dark theme) is an outline; on (light theme) fills the shade with sage at 35% and shows three rays in sage. A `--lamp` token (0 or 1) drives the light, so the icon always matches the theme. It is hidden unless its script runs, has `aria-pressed` and a label saying what a click does, and remembers the choice. The script loads before first paint, so there is no flash.

### Receipt (signature component)
A printed slip in 14px monospace with tabular numerals, a dashed quiet-text border, 20px by 24px padding and no fill beyond the ground. The status line ("APPROVED" or "DECLINED") is sage at 20px, then a two-column list of label and value. It appears on the 404 page ("DECLINED · 14 · No such page") and as the popup when someone types the test card 4242 4242 4242 4242 ("APPROVED · 00"). It stays a reward for the curious: never used as general decoration.

### Blog
The list is one column: serif title, description in quiet text, date in monospace. A post opens with a sentence-case "← All posts", the title, the description in quiet text and the date, then the prose. It ends with a hairline, Older/Newer links (caption plus serif title), a LinkedIn sign-off in quiet text and the back link. Code blocks and inline code sit in hairline boxes; tables use label-style headers and hairline rows and scroll inside themselves on narrow screens; quotes are serif at 22px behind a hairline on the left.

### Sign-offs
About ends with "The best way to reach me is on LinkedIn ↗" in quiet text above a hairline; posts end with a shorter version.

## Do's and Don'ts

### Do:
- **Do** separate things with hairlines (`shadow-seam` / `daylight-seam`) and space.
- **Do** keep Lamplight Sage to one solid use per page, on whatever is live or current.
- **Do** set dates, code and receipts in monospace with tabular numerals.
- **Do** put dates and metadata under titles, never above them.
- **Do** give every link a 3px sage underline in running text and a ↗ when it leaves the site.
- **Do** keep tap areas at least 34px tall and focus rings visible (2px sage, 3px offset).
- **Do** check both themes and a 390px width before shipping anything.

### Don't:
- **Don't** use cards, panels, shadows, gradients or rounded corners.
- **Don't** put a small uppercase label above a heading.
- **Don't** make the headline louder than the statement size; the tone is quietly confident.
- **Don't** add web fonts or any third-party resource (ADR-003).
- **Don't** add inline `<style>`, `style=""` or inline `<script>`: the CSP in `public/_headers` blocks them. Code highlighting uses Prism (classes), not Shiki (inline styles).
- **Don't** make the header sticky.
- **Don't** use the receipt as decoration on the main pages.

## Copy

Not visual, but it shapes every page, so it lives here too:
- British spelling and no em dashes.
- Role descriptions say what was delivered, organically, in one or two sentences: no revenue, volumes, percentages, team sizes, customer names or employment status.
- Run an AI-trope sweep before anything ships. Cut "not X but Y", lists of three added for rhythm, colon reveals, rhetorical questions, filler words (passionate, journey, leverage, seamless, robust, delve) and closing lines that repeat what was just said.

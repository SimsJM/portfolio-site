# portfolio-site

Jamie Sims' personal site. Astro + MDX, static, deployed on Cloudflare Pages. Decisions and docs live in the vault: `projects/portfolio-site/`.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm test
```

- **Career copy and links:** `src/data/site.ts`
- **Projects:** `src/data/projects.json`
- **Posts:** `src/content/blog/*.md(x)`. Draft in the vault first. To publish: set `draft: false`, run `npm run og` (renders `public/og/<slug>.png`, the post's share card), then commit both.
- **Design tokens:** `src/styles/tokens.css` (Nightfall)
- **CSP and headers:** `public/_headers`. No inline styles or scripts, or the CSP blocks them.

Cloudflare Workers (static assets, see `wrangler.jsonc`): build command `npm run build`, deploy command `npx wrangler deploy`. `_headers` and `404.html` work as on Pages.

## Social preview image

`public/og.png` (2400×1260) is the site card; post cards come from `npm run og`. Both use `design/og.html`. If the title line changes, edit that file and re-render:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=1200,630 --screenshot=public/og.png "file://$PWD/design/og.html"
```

The Apple touch icon (`public/apple-touch-icon.png`, 180×180) comes from `design/touch-icon.html`, rendered the same way at `--force-device-scale-factor=1 --window-size=180,180`.

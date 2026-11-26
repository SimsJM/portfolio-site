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
- **Posts:** `src/content/blog/*.md(x)`; set `draft: false` to publish. Draft in the vault first.
- **Design tokens:** `src/styles/tokens.css` (Nightfall)
- **CSP and headers:** `public/_headers`. No inline styles or scripts, or the CSP blocks them.

Cloudflare Workers (static assets, see `wrangler.jsonc`): build command `npm run build`, deploy command `npx wrangler deploy`. `_headers` and `404.html` work as on Pages.

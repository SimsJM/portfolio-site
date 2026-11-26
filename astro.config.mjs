import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://jamiemsims.com',
  integrations: [mdx()],
  // Prism uses classes; Shiki's inline style="" would be blocked by the CSP.
  markdown: { syntaxHighlight: 'prism' },
  // CSS ships as files, never inline, so the strict CSP in public/_headers holds.
  build: { inlineStylesheets: 'never' },
});

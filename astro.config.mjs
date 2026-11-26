import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  // shortcut: Pages' default URL until the domain is bought; change it then (RSS links use it).
  site: 'https://portfolio-site.pages.dev',
  integrations: [mdx()],
  // CSS ships as files, never inline, so the strict CSP in public/_headers holds.
  build: { inlineStylesheets: 'never' },
});

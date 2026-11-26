import { getCollection } from 'astro:content';

// Hand-rolled instead of @astrojs/sitemap: three pages plus posts doesn't need a dependency.
export async function GET({ site }) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const urls = ['/', '/projects/', '/blog/', ...posts.map((p) => `/blog/${p.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}

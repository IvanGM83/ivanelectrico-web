import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function GET() {
  const limite = Date.now() - 2 * 864e5;
  const items = [...(await getCollection('noticias')).map((n) => ({ u: `/noticias/${n.id}/`, d: n.data })), ...(await getCollection('publicaciones')).map((p) => ({ u: `/publicaciones/${p.id}/`, d: p.data }))]
    .filter((x) => +x.d.fecha >= limite);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items.map((x) => `<url><loc>${SITE.url}${x.u}</loc><news:news><news:publication><news:name>${SITE.nombre}</news:name><news:language>es</news:language></news:publication><news:publication_date>${x.d.fecha.toISOString()}</news:publication_date><news:title>${esc(x.d.titulo)}</news:title></news:news></url>`).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

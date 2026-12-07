import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';
export async function GET(context) {
  const pubs = (await getCollection('publicaciones')).map((p) => ({ title: p.data.titulo, description: p.data.resumen, pubDate: p.data.fecha, link: `/publicaciones/${p.id}/` }));
  const nots = (await getCollection('noticias')).map((n) => ({ title: n.data.titulo, description: n.data.resumen, pubDate: n.data.fecha, link: `/noticias/${n.id}/` }));
  return rss({ title: SITE.nombre, description: SITE.descripcion, site: context.site, items: [...pubs, ...nots].sort((a, b) => b.pubDate - a.pubDate), customData: '<language>es-es</language>' });
}

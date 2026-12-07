import { getCollection } from 'astro:content';
import { aMarkdown } from '../lib/markdown';
import { SITE } from '../lib/site';
export async function GET() {
  const guias = (await getCollection('guias')).map((g) => aMarkdown({ ...g.data, fecha: g.data.publicado, categoria: 'Guía', cuerpo: g.body, url: `/guias/${g.id}/` }));
  const nots = (await getCollection('noticias')).sort((a, b) => b.data.fecha - a.data.fecha).map((n) => aMarkdown({ ...n.data, cuerpo: n.body, url: `/noticias/${n.id}/` }));
  const pubs = (await getCollection('publicaciones')).sort((a, b) => b.data.fecha - a.data.fecha).map((p) => aMarkdown({ ...p.data, cuerpo: p.body, url: `/publicaciones/${p.id}/`, video: p.data.youtube }));
  const cab = `# ${SITE.nombre} — contenido completo\n\n> ${SITE.descripcion}\n\nTexto íntegro de noticias y publicaciones de ${SITE.url}. Puedes citarlo enlazando a la URL original de cada pieza.\n\n`;
  return new Response(cab + [...guias, ...nots, ...pubs].join('\n---\n\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

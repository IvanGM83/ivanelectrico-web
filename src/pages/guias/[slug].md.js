import { getCollection } from 'astro:content';
import { aMarkdown, respMd } from '../../lib/markdown';
export async function getStaticPaths() {
  return (await getCollection('guias')).map((g) => ({ params: { slug: g.id }, props: { g } }));
}
export function GET({ props: { g } }) {
  const d = g.data;
  return respMd(aMarkdown({ ...d, fecha: d.publicado, categoria: 'Guía', cuerpo: g.body, url: `/guias/${g.id}/` }));
}

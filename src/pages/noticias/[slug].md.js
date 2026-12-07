import { getCollection } from 'astro:content';
import { aMarkdown, respMd } from '../../lib/markdown';
export async function getStaticPaths() {
  return (await getCollection('noticias')).map((n) => ({ params: { slug: n.id }, props: { n } }));
}
export function GET({ props: { n } }) {
  const d = n.data;
  return respMd(aMarkdown({ ...d, cuerpo: n.body, url: `/noticias/${n.id}/` }));
}

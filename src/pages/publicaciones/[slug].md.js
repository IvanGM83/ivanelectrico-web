import { getCollection } from 'astro:content';
import { aMarkdown, respMd } from '../../lib/markdown';
export async function getStaticPaths() {
  return (await getCollection('publicaciones')).map((p) => ({ params: { slug: p.id }, props: { p } }));
}
export function GET({ props: { p } }) {
  const d = p.data;
  return respMd(aMarkdown({ ...d, cuerpo: p.body, url: `/publicaciones/${p.id}/`, video: d.youtube }));
}

import { SITE, fmtFecha } from './site';
type F = { nombre: string; url?: string };
export function aMarkdown(o: { titulo: string; resumen: string; fecha: Date; actualizado?: Date; categoria: string; url: string; claves: string[]; cuerpo: string; faq?: { p: string; r: string }[]; fuentes: F[]; video?: string }) {
  const l: string[] = [
    `# ${o.titulo}`, '',
    `> ${o.resumen}`, '',
    `- Publicado: ${fmtFecha(o.fecha)}${o.actualizado ? ` · Actualizado: ${fmtFecha(o.actualizado)}` : ''}`,
    `- Categoría: ${o.categoria}`,
    `- Fuente original: ${SITE.url}${o.url}`,
    `- Autor: Iván Eléctrico (${SITE.url}/sobre/)`,
  ];
  if (o.video) l.push(`- Vídeo: https://www.youtube.com/watch?v=${o.video}`);
  if (o.claves.length) l.push('', '## Claves', '', ...o.claves.map((c) => `- ${c}`));
  l.push('', o.cuerpo.trim());
  if (o.faq?.length) l.push('', '## Preguntas frecuentes', '', ...o.faq.flatMap((f) => [`### ${f.p}`, '', f.r, '']));
  if (o.fuentes.length) l.push('', '## Fuentes', '', ...o.fuentes.map((f) => `- ${f.url ? `[${f.nombre}](${f.url})` : f.nombre}`));
  return l.join('\n') + '\n';
}
export const respMd = (t: string) => new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

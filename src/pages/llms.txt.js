import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';
export async function GET() {
  const pubs = (await getCollection('publicaciones')).sort((a, b) => b.data.fecha - a.data.fecha);
  const nots = (await getCollection('noticias')).sort((a, b) => b.data.fecha - a.data.fecha);
  const l = (base, x) => `- [${x.data.titulo}](${SITE.url}/${base}/${x.id}/): ${x.data.resumen}`;
  const txt = `# ${SITE.nombre}

> ${SITE.descripcion} Datos de uso propios (cargas, consumos y costes de un Tesla Model 3 en Galicia) y fuentes oficiales enlazadas en cada página.

## Publicaciones
${pubs.map((p) => l('publicaciones', p)).join('\n')}

## Noticias
${nots.map((n) => l('noticias', n)).join('\n')}

## Servicios
- [VoltRegist](${SITE.url}/servicios/voltregist/): app gratuita para registrar recargas y calcular el coste real del coche eléctrico.

## Sobre
- [Sobre Iván Eléctrico](${SITE.url}/sobre/): quién está detrás, quién es PULSE y cómo se verifican los datos.
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

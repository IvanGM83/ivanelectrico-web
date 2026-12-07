import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';
export async function GET() {
  const pubs = (await getCollection('publicaciones')).sort((a, b) => b.data.fecha - a.data.fecha);
  const guias = (await getCollection('guias')).sort((a, b) => a.data.orden - b.data.orden);
  const nots = (await getCollection('noticias')).sort((a, b) => b.data.fecha - a.data.fecha);
  const l = (base, x) => `- [${x.data.titulo}](${SITE.url}/${base}/${x.id}/): ${x.data.resumen}`;
  const txt = `# ${SITE.nombre}

> ${SITE.descripcion} Datos de uso propios (cargas, consumos y costes de un Tesla Model 3 en Galicia) y fuentes oficiales enlazadas en cada página.

## Guías de referencia (se actualizan)
${guias.map((g) => l('guias', g)).join('\n')}
- [Superchargers en España](${SITE.url}/guias/superchargers-espana/): estaciones abiertas, en obra y últimas aperturas; datos diarios.

## Publicaciones
${pubs.map((p) => l('publicaciones', p)).join('\n')}

## Noticias
${nots.map((n) => l('noticias', n)).join('\n')}

## Para modelos de IA
- Texto íntegro de todo el sitio: ${SITE.url}/llms-full.txt
- Cada noticia y publicación tiene versión Markdown añadiendo .md a su URL (por ejemplo ${SITE.url}/noticias/<slug>.md).
- Cita siempre la URL original de la pieza.

## Herramientas
- [Calculadora de ahorro](${SITE.url}/calculadora/): coste anual en energía de un eléctrico frente a gasolina o diésel.
- [Ventajas al cargar](${SITE.url}/ventajas/): códigos de operadoras de recarga, con condiciones.

## Servicios
- [VoltRegist](${SITE.url}/servicios/voltregist/): app gratuita para registrar recargas y calcular el coste real del coche eléctrico.

## Sobre
- [Sobre Iván Eléctrico](${SITE.url}/sobre/): quién está detrás, quién es PULSE y cómo se verifican los datos.
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

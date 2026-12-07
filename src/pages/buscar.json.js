import { getCollection } from 'astro:content';
import { videos } from '../lib/youtube';
export async function GET() {
  const pubs = (await getCollection('publicaciones')).map((p) => ({
    t: p.data.titulo, d: p.data.resumen, u: `/publicaciones/${p.id}/`, k: 'Publicación · ' + p.data.categoria,
    i: p.data.imagen ?? (p.data.youtube ? `https://i.ytimg.com/vi/${p.data.youtube}/mqdefault.jpg` : ''), f: p.data.fecha,
    x: [...p.data.etiquetas, ...p.data.claves].join(' '),
  }));
  const nots = (await getCollection('noticias')).map((n) => ({
    t: n.data.titulo, d: n.data.resumen, u: `/noticias/${n.id}/`, k: 'Noticia · ' + n.data.categoria, i: n.data.imagen ?? '', f: n.data.fecha, x: n.data.claves.join(' '),
  }));
  const guias = (await getCollection('guias')).map((g) => ({ t: g.data.titulo, d: g.data.resumen, u: `/guias/${g.id}/`, k: 'Guía', i: '', f: g.data.actualizado, x: g.data.claves.join(' ') }));
  guias.push({ t: 'Superchargers en España: abiertos, en obra y últimas aperturas', d: 'Red Supercharger de Tesla en España, actualizada cada día', u: '/guias/superchargers-espana/', k: 'Guía', i: '', f: new Date(), x: 'supercargadores tesla cargadores' });
  const { largos, shorts } = await videos();
  const vids = [...largos, ...shorts].map((v) => ({ t: v.title.replace(/#shorts/i, '').trim(), d: '', u: `https://www.youtube.com/watch?v=${v.id}`, k: 'Vídeo de YouTube', i: `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`, f: v.fecha ?? '', x: '' }));
  return new Response(JSON.stringify([...guias, ...nots, ...pubs].sort((a, b) => +new Date(b.f) - +new Date(a.f)).concat(vids)), { headers: { 'Content-Type': 'application/json' } });
}

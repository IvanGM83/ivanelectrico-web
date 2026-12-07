import { getCollection } from 'astro:content';
export type Entrada = { id: string; tipo: 'noticia' | 'publicacion'; url: string; titulo: string; resumen: string; fecha: Date; categoria: string; imagen: string; claves: string[] };
export async function todo(): Promise<Entrada[]> {
  const pubs = (await getCollection('publicaciones')).map((p) => ({
    id: p.id, tipo: 'publicacion' as const, url: `/publicaciones/${p.id}/`, titulo: p.data.titulo, resumen: p.data.resumen, fecha: p.data.fecha,
    categoria: p.data.categoria, claves: p.data.claves,
    imagen: p.data.imagen ?? (p.data.youtube ? `https://i.ytimg.com/vi/${p.data.youtube}/hqdefault.jpg` : '/brand/avatar.png'),
  }));
  const nots = (await getCollection('noticias')).map((n) => ({
    id: n.id, tipo: 'noticia' as const, url: `/noticias/${n.id}/`, titulo: n.data.titulo, resumen: n.data.resumen, fecha: n.data.fecha,
    categoria: n.data.categoria, claves: n.data.claves, imagen: n.data.imagen ?? '/brand/avatar.png',
  }));
  return [...nots, ...pubs].sort((a, b) => +b.fecha - +a.fecha || (a.tipo === 'noticia' ? -1 : 1));
}
export const minutos = (texto = '') => Math.max(2, Math.round(texto.split(/\s+/).length / 210));
export function haceCuanto(d: Date, ahora = new Date()) {
  const dias = Math.floor((+ahora - +d) / 864e5);
  if (dias <= 0) return 'Hoy';
  if (dias === 1) return 'Ayer';
  if (dias < 7) return `Hace ${dias} días`;
  return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', timeZone: 'Europe/Madrid' });
}

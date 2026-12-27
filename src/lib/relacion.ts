import { getCollection } from 'astro:content';
// Qué guía da el contexto de cada pieza, y al revés: qué noticias amplían cada guía.
export const GUIAS: { id: string; corto: string; re: RegExp }[] = [
  { id: 'fsd-espana', corto: '¿Hay FSD en España?', re: /\bfsd\b|assisted driving|conducción supervisada/i },
  { id: 'actualizaciones-tesla', corto: 'Última actualización de Tesla', re: /actualización de (tesla|navidad)|\b2026\.\d\d|\b2027\.\d/i },
  { id: 'ayudas-coche-electrico', corto: 'Ayudas en vigor', re: /plan auto|\bayudas?\b|irpf|deducción/i },
  { id: 'superchargers-espana', corto: 'Superchargers en España', re: /supercharger|supercargador|puntos? de recarga/i },
  { id: 'cuanto-cuesta-cargar-coche-electrico', corto: 'Cuánto cuesta cargar', re: /cuánto cuesta|€\/kwh|ahorr|coste por k/i },
];
type D = { titulo: string; resumen: string };
const puntos = (d: D, re: RegExp) => (re.test(d.titulo) ? 3 : 0) + (re.test(d.resumen) ? 1 : 0);
export const guiasDe = (d: D, max = 2) =>
  GUIAS.map((g) => ({ g, s: puntos(d, g.re) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, max).map((x) => x.g);
export async function tituloGuia(id: string) {
  return (await getCollection('guias')).find((g) => g.id === id)?.data.titulo ?? 'Superchargers en España: abiertos, en obra y últimas aperturas';
}
export async function noticiasDeGuia(id: string, max = 4) {
  const re = GUIAS.find((g) => g.id === id)?.re;
  if (!re) return [];
  return (await getCollection('noticias')).map((n) => ({ n, s: puntos(n.data, re) })).filter((x) => x.s >= 1)
    .sort((a, b) => +b.n.data.fecha - +a.n.data.fecha || b.s - a.s).slice(0, max).map((x) => x.n);
}
/** Noticias relacionadas: mismo tema > misma categoría > más reciente. */
export function parecidas<T extends { id: string; data: any }>(n: T, todas: T[], max = 4): T[] {
  const mias = new Set(guiasDe(n.data).map((g) => g.id));
  return todas.filter((x) => x.id !== n.id).map((x) => ({ x, s: guiasDe(x.data).filter((g) => mias.has(g.id)).length * 2 + +(x.data.categoria === n.data.categoria) }))
    .sort((a, b) => b.s - a.s || +b.x.data.fecha - +a.x.data.fecha).slice(0, max).map((o) => o.x);
}

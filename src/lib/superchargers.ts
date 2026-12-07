type Sitio = { name: string; status: string; stallCount?: number; powerKilowatt?: number; statusDays?: number; dateOpened?: string; address?: { country?: string; city?: string; state?: string } };
export type ResumenSC = {
  ok: boolean; consultado: string; abiertas: number; puestos: number; obra: number; puestosObra: number; permiso: number; plan: number;
  ultima?: { nombre: string; fecha: string; dias: number }; aperturasAno: number; puestosAno: number;
  enObra: { nombre: string; dias: number; puestos: number; kw?: number }[];
  porComunidad: { comunidad: string; abiertas: number; puestos: number }[];
  recientes: { nombre: string; fecha: string; puestos: number }[];
};
const comunidades: Record<string, string> = {
  Andalusia: 'Andalucía', Aragon: 'Aragón', Asturias: 'Asturias', 'Balearic Islands': 'Islas Baleares', 'Basque Country': 'País Vasco',
  'Canary Islands': 'Canarias', Cantabria: 'Cantabria', 'Castile and León': 'Castilla y León', 'Castile-La Mancha': 'Castilla-La Mancha',
  Catalonia: 'Cataluña', Extremadura: 'Extremadura', Galicia: 'Galicia', 'La Rioja': 'La Rioja', Madrid: 'Madrid', Murcia: 'Murcia',
  Navarre: 'Navarra', Valencia: 'Comunidad Valenciana', 'Valencian Community': 'Comunidad Valenciana',
};
const limpia = (n: string) => n.replace(/, Spain/, '').replace(/ - /, ' · ');
let cache: ResumenSC | null = null;
export async function superchargers(): Promise<ResumenSC> {
  if (cache) return cache;
  const hoy = new Date();
  try {
    const r = await fetch('https://supercharge.info/service/supercharge/allSites');
    const todos: Sitio[] = await r.json();
    const es = todos.filter((s) => s.address?.country === 'Spain');
    const abiertas = es.filter((s) => s.status === 'OPEN' || s.status === 'EXPANDING');
    const obra = es.filter((s) => s.status === 'CONSTRUCTION');
    const conFecha = abiertas.filter((s) => s.dateOpened).sort((a, b) => b.dateOpened!.localeCompare(a.dateOpened!));
    const u = conFecha[0];
    const ano = String(hoy.getFullYear());
    const delAno = conFecha.filter((s) => s.dateOpened!.startsWith(ano));
    const mapa = new Map<string, { abiertas: number; puestos: number }>();
    for (const s of abiertas) {
      const c = comunidades[s.address?.state ?? ''] ?? s.address?.state ?? 'Otras';
      const m = mapa.get(c) ?? { abiertas: 0, puestos: 0 };
      m.abiertas++; m.puestos += s.stallCount ?? 0; mapa.set(c, m);
    }
    cache = {
      ok: true, consultado: hoy.toISOString(),
      abiertas: abiertas.length, puestos: abiertas.reduce((a, s) => a + (s.stallCount ?? 0), 0),
      obra: obra.length, puestosObra: obra.reduce((a, s) => a + (s.stallCount ?? 0), 0),
      permiso: es.filter((s) => s.status === 'PERMIT').length, plan: es.filter((s) => s.status === 'PLAN').length,
      ultima: u ? { nombre: limpia(u.name), fecha: u.dateOpened!, dias: Math.floor((+hoy - +new Date(u.dateOpened!)) / 864e5) } : undefined,
      aperturasAno: delAno.length, puestosAno: delAno.reduce((a, s) => a + (s.stallCount ?? 0), 0),
      enObra: obra.map((s) => ({ nombre: limpia(s.name), dias: s.statusDays ?? 0, puestos: s.stallCount ?? 0, kw: s.powerKilowatt })).sort((a, b) => b.dias - a.dias),
      porComunidad: [...mapa].map(([comunidad, v]) => ({ comunidad, ...v })).sort((a, b) => b.puestos - a.puestos),
      recientes: conFecha.slice(0, 8).map((s) => ({ nombre: limpia(s.name), fecha: s.dateOpened!, puestos: s.stallCount ?? 0 })),
    };
  } catch {
    cache = { ok: false, consultado: hoy.toISOString(), abiertas: 0, puestos: 0, obra: 0, puestosObra: 0, permiso: 0, plan: 0, aperturasAno: 0, puestosAno: 0, enObra: [], porComunidad: [], recientes: [] };
  }
  return cache;
}

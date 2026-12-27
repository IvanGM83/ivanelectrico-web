import { getCollection } from 'astro:content';
import { superchargers } from './superchargers';
export async function listaGuias() {
  const sc = await superchargers();
  return [
    ...(await getCollection('guias')).sort((a, b) => a.data.orden - b.data.orden).map((g) => ({ id: g.id, url: `/guias/${g.id}/`, titulo: g.data.titulo, respuesta: g.data.respuesta ?? g.data.resumen, act: g.data.actualizado })),
    { id: 'superchargers-espana', url: '/guias/superchargers-espana/', titulo: 'Superchargers en España: abiertos, en obra y últimas aperturas', respuesta: sc.ok ? `${sc.abiertas} estaciones abiertas con ${sc.puestos.toLocaleString('es-ES', { useGrouping: 'always' as any })} puestos y ${sc.obra} en obra.` : 'Estado de la red, actualizado cada día.', act: new Date(sc.consultado) },
  ];
}

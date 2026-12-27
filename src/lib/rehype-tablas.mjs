// Tablas de las guías y noticias: etiquetas por celda (en móvil se leen como fichas),
// cabeceras accesibles y plegado de historiales largos (el contenido sigue en el HTML).
const texto = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(texto).join(''));
const hijos = (n, t) => (n?.children ?? []).filter((c) => c.tagName === t);
function tabla(t) {
  const ths = hijos(hijos(hijos(t, 'thead')[0], 'tr')[0], 'th');
  const cab = ths.map((th) => texto(th).trim());
  ths.forEach((th, i) => {
    th.properties = { ...th.properties, scope: 'col' };
    if (!cab[i]) th.children = [{ type: 'element', tagName: 'span', properties: { className: ['vh'] }, children: [{ type: 'text', value: 'Concepto' }] }];
  });
  const filas = hijos(hijos(t, 'tbody')[0], 'tr');
  filas.forEach((tr, n) => {
    hijos(tr, 'td').forEach((td, i) => { td.properties = { ...td.properties, ...(cab[i] && i > 0 ? { dataLabel: cab[i] } : {}) }; });
    if (filas.length > 12 && n >= 8) tr.properties = { ...tr.properties, className: ['fila-extra'] };
  });
  t.properties = { ...t.properties, ...(cab.length > 2 ? { className: ['apilable'] } : {}), ...(filas.length > 12 ? { dataFilas: filas.length } : {}) };
}
const andar = (n) => { if (n.tagName === 'table') tabla(n); else (n.children ?? []).forEach(andar); };
export default () => (arbol) => andar(arbol);

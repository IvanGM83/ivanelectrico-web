import { SITE } from './site';
const u = (p: string) => new URL(p, SITE.url).href;
export const ID = { org: `${SITE.url}/#organizacion`, persona: `${SITE.url}/#ivan`, web: `${SITE.url}/#web` };
const temas = ['Tesla', 'coche eléctrico', 'recarga de vehículos eléctricos', 'Supercharger', 'FSD', 'conducción autónoma', 'ayudas al coche eléctrico en España', 'Plan Auto+', 'movilidad eléctrica'];
export const organizacion = {
  '@type': 'Organization', '@id': ID.org, name: SITE.nombre, url: SITE.url, email: SITE.email,
  logo: { '@type': 'ImageObject', url: u('/brand/avatar.png'), width: 800, height: 800 },
  sameAs: Object.values(SITE.redes), founder: { '@id': ID.persona }, knowsAbout: temas,
  areaServed: { '@type': 'Country', name: 'España' },
};
export const persona = {
  '@type': 'Person', '@id': ID.persona, name: 'Iván', alternateName: 'Iván Eléctrico', url: u('/sobre/'),
  image: u('/brand/avatar.png'), jobTitle: 'Creador de contenido sobre coche eléctrico',
  homeLocation: { '@type': 'Place', name: 'Galicia, España' }, sameAs: Object.values(SITE.redes), knowsAbout: temas,
  owns: { '@type': 'SoftwareApplication', name: 'VoltRegist', url: SITE.voltregist.web },
};
export const sitio = {
  '@type': 'WebSite', '@id': ID.web, name: SITE.nombre, alternateName: 'ivanelectrico.com', url: SITE.url, inLanguage: 'es-ES',
  publisher: { '@id': ID.org }, description: SITE.descripcion,
};
export const migas = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u(p) })),
});
export const grafo = (...nodos: object[]) => ({ '@context': 'https://schema.org', '@graph': nodos });
export const autor = { '@id': ID.persona };
export const editor = { '@id': ID.org };

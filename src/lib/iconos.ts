const s = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const I = {
  buscar: s('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  inicio: s('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>'),
  noticias: s('<path d="M4 5h13v14H6a2 2 0 0 1-2-2V5Z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M8 9h5M8 13h5"/>'),
  videos: s('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3V9Z"/>'),
  rayo: s('<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>'),
  whatsapp: s('<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-1.8-.8-.8.8a4 4 0 0 1-2.2-2.2l.8-.8-.8-1.8L9 9.5Z"/>'),
  x: s('<path d="M4 4l16 16M20 4 4 20"/>'),
  enlace: s('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  apple: s('<path d="M15 4c-1 .1-2.2.7-2.8 1.6-.6.7-1 1.8-.9 2.8 1.1 0 2.2-.6 2.8-1.5.6-.8 1-1.8.9-2.9Z"/><path d="M17.5 12.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.5-.4 6.1 1 8.1.7 1 1.5 2 2.5 2s1.4-.6 2.6-.6 1.5.6 2.6.6 1.7-1 2.4-2c.8-1.1 1.1-2.2 1.1-2.3 0 0-2.4-.9-2.4-3.2Z"/>'),
  android: s('<path d="M5 10h14v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8Z"/><path d="M5 10a7 7 0 0 1 14 0"/><path d="M9 19v2M15 19v2M8 4l1.5 2M16 4l-1.5 2"/>'),
};

// Iconos de la barra inferior (móvil): bitono, trazo fino, propios de la marca.
const t = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const T = {
  inicio: t('<path class="d" d="M12 3.2 4.4 9.1a1.6 1.6 0 0 0-.6 1.3v8.2c0 .9.7 1.6 1.6 1.6h13.2c.9 0 1.6-.7 1.6-1.6v-8.2c0-.5-.2-1-.6-1.3L12 3.2Z"/><path d="M12 3.2 4.4 9.1a1.6 1.6 0 0 0-.6 1.3v8.2c0 .9.7 1.6 1.6 1.6h13.2c.9 0 1.6-.7 1.6-1.6v-8.2c0-.5-.2-1-.6-1.3L12 3.2Z"/><path class="r" d="m12.9 9.6-2.6 3.7h2.4l-.9 3.3 2.7-3.9h-2.4l.8-3.1Z"/>'),
  noticias: t('<rect class="d" x="6.5" y="3.5" width="13" height="17" rx="2.6"/><path d="M6.5 7.5H5.2A1.7 1.7 0 0 0 3.5 9.2v8.7a2.6 2.6 0 0 0 2.6 2.6"/><rect x="6.5" y="3.5" width="13" height="17" rx="2.6"/><path d="M10 8h6"/><path class="r" d="M10 12h6M10 15.6h3.6"/>'),
  guias: t('<path class="d" d="M5 5.6A2.1 2.1 0 0 1 7.100 3.500H19v13.200H7.100A2.100 2.100 0 0 0 5 18.800Z"/><path d="M5 18.800V5.600a2.100 2.100 0 0 1 2.100-2.100H19v17H6.700A1.700 1.700 0 0 1 5 18.800a2.100 2.100 0 0 1 2.100-2.100H19"/><path class="r" d="m12.700 6.600-2.200 3.200h2.100l-.8 2.800 2.400-3.400h-2.100l.6-2.600Z"/>'),
  menu: t('<path d="M4.500 7.500h15M4.500 12h15"/><path class="r" d="M4.500 16.500h9"/>'),
  cerrar: t('<path d="m6 6 12 12M18 6 6 18"/>'),
  videos: t('<rect class="d" x="2.8" y="5.2" width="18.4" height="13.6" rx="4"/><rect x="2.8" y="5.2" width="18.4" height="13.6" rx="4"/><path class="r" d="M10.3 9.4v5.2a.6.6 0 0 0 .9.5l4.2-2.6a.6.6 0 0 0 0-1l-4.2-2.6a.6.6 0 0 0-.9.5Z"/>'),
  ahorro: t('<circle class="d" cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="8.6"/><path d="M12 3.4v1.6M12 19v1.6M3.4 12H5M19 12h1.6" opacity=".55"/><path class="r" d="m12.9 7.6-3.4 4.9h3l-1.1 3.9 3.6-5.2h-3l.9-3.6Z"/>'),
  buscar: t('<circle class="d" cx="10.6" cy="10.6" r="6.6"/><circle cx="10.6" cy="10.6" r="6.6"/><path d="m15.6 15.6 4.6 4.6"/><path class="r" d="M8.2 8.6a3.2 3.2 0 0 1 2.4-1.3"/>'),
};
export const TEMA = {
  sistema: t('<circle cx="12" cy="12" r="8.2"/><path class="r" d="M12 3.8a8.2 8.2 0 0 1 0 16.4Z" fill="currentColor" stroke="none"/>'),
  claro: t('<circle cx="12" cy="12" r="4"/><path class="r" d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/>'),
  oscuro: t('<path d="M19.6 14.6A8.2 8.2 0 0 1 9.4 4.4a8.2 8.2 0 1 0 10.2 10.2Z"/>'),
};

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

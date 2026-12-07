export type Ventaja = {
  id: string; marca: string; ambito: string; titulo: string;
  consigues: string; recibo: string; pasos: string[]; condiciones: string[];
  codigo?: string; tiendas?: { ios: string; android: string }; enlace?: { texto: string; url: string }; info?: { texto: string; url: string };
  comprobado: string; experiencia?: string;
};

// Para añadir una ventaja nueva: copia un bloque, rellena los campos y actualiza «comprobado».
export const ventajas: Ventaja[] = [
  {
    id: 'atlante',
    marca: 'Atlante',
    ambito: 'Red de recarga rápida',
    titulo: 'Puntos para tu primera carga en Atlante',
    consigues: '10 € en Green Gems (1.000 Green Gems) tras tu primera carga de al menos 10 € en una estación Atlante. Se convierten en crédito para tus siguientes cargas con myAtlante.',
    recibo: '500 Green Gems para la cuenta de Iván Eléctrico, cuando completes esa primera carga.',
    pasos: [
      'Descarga la app myAtlante (iPhone o Android) y regístrate.',
      'Antes de cargar, ve a «Green Gems & Rewards» › «Códigos promocionales» e introduce el código.',
      'Haz tu primera carga en una estación Atlante, de al menos 10 €.',
    ],
    condiciones: [
      'Solo para cuentas nuevas que no hayan cargado antes con myAtlante.',
      'No se puede combinar con otro código de recomendación.',
      'La cantidad de Green Gems puede cambiar según país, fecha o promoción; manda la que muestre la app.',
    ],
    codigo: 'IVN-2WNZE2',
    info: { texto: 'Condiciones del programa (PDF)', url: 'https://atlante.energy/wp-content/uploads/2026/06/myAtlante-Referral-Program-04.06.2026-ESP.pdf' },
    tiendas: { ios: 'https://apps.apple.com/app/myatlante/id6473838981', android: 'https://play.google.com/store/apps/details?id=com.atlante.charging' },
    comprobado: '2026-12-07',
  },
  {
    id: 'tesla',
    marca: 'Tesla',
    ambito: 'Compra de un Tesla nuevo',
    titulo: 'Enlace de recomendación de Tesla',
    consigues: 'La ventaja la fija Tesla y cambia con el tiempo. Al abrir el enlace, Tesla te muestra la que esté vigente antes de hacer el pedido.',
    recibo: 'La recompensa que Tesla asigne al recomendador según su programa en ese momento.',
    pasos: ['Abre el enlace antes de configurar el coche.', 'Comprueba en la página de Tesla la ventaja aplicada.', 'Haz el pedido desde esa misma sesión.'],
    condiciones: ['Las condiciones y la ventaja dependen exclusivamente de Tesla y pueden cambiar sin aviso.'],
    enlace: { texto: 'Abrir el enlace de Tesla', url: 'https://ts.la/ivn362321' },
    comprobado: '2026-12-07',
  },
];

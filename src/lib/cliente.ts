type Item = { t: string; d: string; u: string; k: string; i: string; x: string };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
let indice: Promise<Item[]> | null = null;
let globalListo = false;

async function cargarIndice() {
  indice ??= fetch('/buscar.json').then((r) => r.json()).catch(() => { indice = null; return []; });
  return indice;
}

function busqueda() {
  const dlg = document.getElementById('busca') as HTMLDialogElement | null;
  if (!dlg) return;
  const input = dlg.querySelector('input')!;
  const lista = dlg.querySelector('.busca-res')!;
  let sel = 0, turno = 0;
  const pintar = async () => {
    const mio = ++turno;
    const q = norm(input.value.trim());
    const todo = await cargarIndice();
    if (mio !== turno) return; // ya se ha escrito otra cosa
    const palabras = q.split(/\s+/).filter(Boolean);
    const res = (palabras.length
      ? todo.map((it) => {
          const h = norm(`${it.t} ${it.d} ${it.x} ${it.k}`), ti = norm(it.t);
          if (!palabras.every((p) => h.includes(p))) return null;
          return { it, s: palabras.reduce((a, p) => a + (ti.includes(p) ? 3 : 1), 0) };
        }).filter(Boolean).sort((a: any, b: any) => b.s - a.s).map((r: any) => r.it)
      : todo).slice(0, 8);
    sel = 0;
    lista.innerHTML = res.length
      ? res.map((r, n) => `<li><a href="${r.u}" ${n === 0 ? 'data-sel ' : ''}${r.u.startsWith('http') ? ' rel="noopener"' : ''}>${r.i ? `<img src="${r.i}" alt="" loading="lazy">` : '<span></span>'}<span><b>${esc(r.t)}</b><small>${esc(r.k)}</small></span></a></li>`).join('')
      : `<li class="busca-vacio">No hay resultados para «${esc(input.value)}». Prueba con FSD, ayudas, invierno o Supercharger.</li>`;
  };
  const abrir = () => { if (!dlg.open) { dlg.showModal(); input.value = ''; pintar(); input.focus(); } };
  document.querySelectorAll('[data-abrir-busca]').forEach((b) => b.addEventListener('click', abrir));
  input.oninput = pintar;
  input.onkeydown = (e) => {
    const as = [...lista.querySelectorAll('a')];
    if (!as.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length;
      as.forEach((a, n) => a.toggleAttribute('data-sel', n === sel));
      as[sel]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && as[sel]) { e.preventDefault(); as[sel].click(); }
  };
  lista.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) dlg.close(); });
  dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };
  if (!globalListo) {
    globalListo = true;
    document.addEventListener('keydown', (e) => {
      const t = e.target as HTMLElement;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !/INPUT|TEXTAREA/.test(t.tagName))) {
        e.preventDefault();
        (document.querySelector('[data-abrir-busca]') as HTMLElement)?.click();
      }
    });
  }
}

const TANDA_ATTR = 'data-tanda';
/** Listas largas: muestra N y un botón para ver más. El HTML lleva todo, así que sin JS se ve completo. */
function tanda(lista: HTMLElement, reiniciar = true) {
  const paso = Number(lista.dataset.tandas); if (!paso) return;
  if (reiniciar) lista.dataset.vistas = String(paso);
  const vistas = Number(lista.dataset.vistas);
  const items = [...lista.children].filter((el) => !el.hasAttribute('data-oculto')) as HTMLElement[];
  items.forEach((el, n) => el.toggleAttribute(TANDA_ATTR, n >= vistas));
  let b = lista.nextElementSibling as HTMLButtonElement | null;
  if (!b?.matches('.ver-mas')) {
    b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-s ver-mas';
    b.addEventListener('click', () => {
      const desde = Number(lista.dataset.vistas); lista.dataset.vistas = String(desde + paso); tanda(lista, false);
      ([...lista.children].filter((el) => !el.hasAttribute('data-oculto'))[desde] as HTMLElement | undefined)?.focus({ preventScroll: true });
    });
    lista.after(b);
  }
  b.hidden = items.length <= vistas;
  b.textContent = `Ver ${Math.min(paso, items.length - vistas)} más`;
}

function filtros() {
  document.querySelectorAll<HTMLElement>('[data-tandas]').forEach((l) => tanda(l));
  document.querySelectorAll<HTMLElement>('[data-filtros]').forEach((grupo) => {
    const objetivo = document.querySelector<HTMLElement>(grupo.dataset.filtros!);
    if (!objetivo) return;
    const botones = [...grupo.querySelectorAll('button')];
    const elegir = (b: HTMLButtonElement, animar = true) => {
      botones.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const c = b.dataset.cat;
      const aplicar = () => { objetivo.querySelectorAll<HTMLElement>('[data-cat]').forEach((el) => el.toggleAttribute('data-oculto', !!c && el.dataset.cat !== c)); tanda(objetivo); };
      animar && (document as any).startViewTransition ? (document as any).startViewTransition(aplicar) : aplicar();
      if (animar && 'url' in grupo.dataset) history.replaceState(history.state, '', c ? `?tema=${encodeURIComponent(c)}` : location.pathname);
    };
    botones.forEach((b) => b.addEventListener('click', () => elegir(b)));
    const tema = new URLSearchParams(location.search).get('tema');
    const ini = 'url' in grupo.dataset && tema && botones.find((b) => b.dataset.cat === tema);
    if (ini) elegir(ini, false);
  });
}

function historiales() {
  document.querySelectorAll<HTMLTableElement>('table[data-filas]').forEach((t) => {
    if (t.dataset.listo) return; t.dataset.listo = '1';
    t.classList.add('plegada');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-s ver-mas';
    b.textContent = `Ver las ${Number(t.dataset.filas) - 8} anteriores`;
    b.addEventListener('click', () => { t.classList.remove('plegada'); b.remove(); });
    t.after(b);
  });
}

/** «Hoy», «Ayer»… se recalculan en el navegador: la web es estática y el texto envejece. */
function hace() {
  const dia = (d: Date) => Math.floor((+d - d.getTimezoneOffset() * 6e4) / 864e5);
  document.querySelectorAll<HTMLTimeElement>('time[data-hace]').forEach((el) => {
    const f = new Date(el.dateTime), n = dia(new Date()) - dia(f);
    el.textContent = n <= 0 ? 'Hoy' : n === 1 ? 'Ayer' : n < 7 ? `Hace ${n} días` : f.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  });
}

function menu() {
  const m = document.getElementById('menu') as HTMLDialogElement | null; if (!m) return;
  document.querySelectorAll('[data-abrir-menu]').forEach((b) => b.addEventListener('click', () => { if (!m.open) m.showModal(); }));
  m.addEventListener('click', (e) => { const t = e.target as Element; if (t === m || t.closest('a,[data-cerrar-menu]')) m.close(); });
}

function railes() {
  document.querySelectorAll<HTMLElement>('[data-rail]').forEach((cont) => {
    const rail = cont.querySelector<HTMLElement>('.rail')!;
    cont.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => b.addEventListener('click', () =>
      rail.scrollBy({ left: Number(b.dataset.dir) * rail.clientWidth * 0.85, behavior: 'smooth' })));
  });
}

function lectura() {
  const art = document.querySelector<HTMLElement>('[data-lectura]');
  const barra = document.querySelector<HTMLElement>('.carga-lectura i');
  if (!art || !barra) return;
  const enlaces = [...document.querySelectorAll<HTMLAnchorElement>('.indice a')];
  const titulos = enlaces.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
  const total = Number(art.dataset.min) || 1;
  const chip = document.createElement('div');
  chip.className = 'autonomia'; chip.setAttribute('aria-hidden', 'true');
  chip.innerHTML = '<span class="bat"><i></i></span><b></b>';
  const lat = document.querySelector('.lateral');
  const enLateral = !!lat && matchMedia('(min-width: 1001px)').matches;
  if (enLateral) { chip.classList.add('en-lateral', 'ver'); lat!.prepend(chip); } else document.body.append(chip);
  const nivel = chip.querySelector('i') as HTMLElement, texto = chip.querySelector('b') as HTMLElement;
  document.addEventListener('astro:before-swap', () => chip.remove(), { once: true });
  const alScroll = () => {
    const r = art.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight * 0.6)));
    barra.style.width = p * 100 + '%';
    nivel.style.width = p * 100 + '%';
    const quedan = Math.ceil(total * (1 - p));
    chip.classList.toggle('llena', p > 0.98);
    texto.textContent = p > 0.98 ? 'Leído' : quedan <= 1 ? 'Queda 1 min' : `Quedan ${quedan} min`;
    if (!enLateral) chip.classList.toggle('ver', scrollY > 420 && p < 1);
    let actual = 0;
    titulos.forEach((h, n) => { if (h.getBoundingClientRect().top < 140) actual = n; });
    enlaces.forEach((a, n) => { a.classList.toggle('activo', n === actual); a.classList.toggle('hecho', n < actual); });
  };
  addEventListener('scroll', alScroll, { passive: true });
  document.addEventListener('astro:before-swap', () => removeEventListener('scroll', alScroll), { once: true });
  alScroll();
}

function copiarEnlace() {
  document.querySelectorAll<HTMLElement>('[data-copiar]').forEach((b) => b.addEventListener('click', async () => {
    const aviso = b.parentElement!.querySelector('.copiado')!;
    try { await navigator.clipboard.writeText(location.origin + location.pathname); aviso.textContent = 'Enlace copiado'; } catch { aviso.textContent = 'No se ha podido copiar'; }
    setTimeout(() => (aviso.textContent = ''), 2500);
  }));
}

const eur = (n: number, d = 0) => {
  const [e, f] = Math.abs(n).toFixed(d).split('.');
  return (n < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (f ? ',' + f : '');
};

function calculadora() {
  const f = document.querySelector<HTMLFormElement>('[data-calc]');
  if (!f) return;
  const v = (n: string) => Number((f.elements.namedItem(n) as HTMLInputElement).value.replace(',', '.')) || 0;
  const set = (sel: string, txt: string) => f.querySelectorAll(sel).forEach((el) => (el.textContent = txt));
  const calc = () => {
    const km = v('km'), ce = v('consumoE'), pe = v('precioE'), cc = v('consumoC'), pc = v('precioC');
    const rango = f.querySelector<HTMLInputElement>('input[name=km]')!;
    f.querySelector<HTMLElement>('.carretera')!.style.setProperty('--p', ((km - +rango.min) / (+rango.max - +rango.min)) * 100 + '%');
    const gE = (km * ce / 100) * pe, gC = (km * cc / 100) * pc, ah = gC - gE;
    set('[data-o=km]', eur(km) + ' km');
    // Si el eléctrico sale más caro, se dice.
    set('[data-o=frase]', ah >= 0 ? 'Te ahorrarías al año' : 'Gastarías de más al año');
    f.querySelector('.resultado')!.classList.toggle('peor', ah < 0);
    set('[data-o=ahorro]', eur(Math.abs(ah)));
    set('[data-o=gE]', eur(gE) + ' €');
    set('[data-o=gC]', eur(gC) + ' €');
    set('[data-o=kmE]', eur(km ? gE / km * 100 : 0, 1) + ' c€/km');
    set('[data-o=kmC]', eur(km ? gC / km * 100 : 0, 1) + ' c€/km');
    set('[data-o=cinco]', eur(Math.abs(ah) * 5) + ' €');
    set('[data-o=mes]', eur(Math.abs(ah) / 12) + ' €');
    const max = Math.max(gE, gC, 1);
    f.querySelector<HTMLElement>('.barra.e i')!.style.width = (gE / max) * 100 + '%';
    f.querySelector<HTMLElement>('.barra.c i')!.style.width = (gC / max) * 100 + '%';
  };
  const CAMPOS = ['km', 'consumoE', 'precioE', 'consumoC', 'precioC'];
  const campo = (n: string) => f.elements.namedItem(n) as HTMLInputElement;
  const luces = [...f.querySelectorAll<HTMLButtonElement>('[data-luz]')];
  const marcar = () => luces.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.luz! === v('precioE'))));
  luces.forEach((b) => b.addEventListener('click', () => { campo('precioE').value = b.dataset.luz!; marcar(); calc(); }));
  const q = new URLSearchParams(location.search);
  CAMPOS.forEach((n) => { const x = q.get(n), c = campo(n); if (x !== null && +x >= +c.min && +x <= +c.max) c.value = x; });
  f.querySelector<HTMLElement>('[data-compartir-calc]')?.addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLElement, txt = b.textContent!;
    const p = new URLSearchParams(CAMPOS.map((n) => [n, String(v(n))]));
    try { await navigator.clipboard.writeText(`${location.origin}/calculadora/?${p}`); b.textContent = 'Enlace copiado'; } catch { b.textContent = 'No se ha podido copiar'; }
    setTimeout(() => (b.textContent = txt), 2500);
  });
  f.addEventListener('input', () => { marcar(); calc(); });
  marcar(); calc();
}

function copiarCodigos() {
  document.querySelectorAll<HTMLButtonElement>('[data-copiar-codigo]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copiarCodigo!); b.textContent = 'Código copiado'; setTimeout(() => (b.textContent = 'Copiar código'), 2200); } catch {}
  }));
}

function boletin() {
  document.querySelectorAll<HTMLFormElement>('form[data-boletin]').forEach((f) => {
    if (f.dataset.listo) return; f.dataset.listo = '1';
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const est = f.querySelector('.boletin-estado') as HTMLElement; const b = f.querySelector('button') as HTMLButtonElement;
      b.disabled = true; est.className = 'boletin-estado'; est.textContent = 'Enviando…';
      try {
        await fetch(f.action, { method: 'POST', body: new FormData(f), mode: 'no-cors' });
        f.reset(); est.textContent = 'Listo. Te hemos enviado un correo: ábrelo y confirma la suscripción. Si no lo ves en unos minutos, mira en spam.';
      } catch { est.className = 'boletin-estado mal'; est.textContent = 'No se ha podido enviar. Inténtalo de nuevo en un momento.'; }
      b.disabled = false;
    });
  });
}

let tabbarListo = false;
function tabbar() {
  if (tabbarListo) return; tabbarListo = true;
  let ultimo = scrollY, acum = 0;
  addEventListener('scroll', () => {
    const t = document.querySelector('.tabbar'); if (!t) return;
    const y = scrollY, d = y - ultimo; ultimo = y;
    acum = Math.sign(d) === Math.sign(acum) ? acum + d : d;
    if (y < 80 || acum < -24) t.classList.remove('oculta');
    else if (acum > 48) t.classList.add('oculta');
  }, { passive: true });
}

function contar() {
  const nums = [...document.querySelectorAll<HTMLElement>('.tablero dd, [data-contar]')].filter((e) => /\d/.test(e.textContent ?? ''));
  if (!nums.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target as HTMLElement, txt = el.textContent ?? '';
    const m = txt.match(/[\d.]+(,\d+)?/); if (!m) return;
    const dec = m[1] ? m[1].length - 1 : 0;
    const fin = parseFloat(m[0].replace(/\./g, '').replace(',', '.'));
    const t0 = performance.now(), dur = 1100;
    const paso = (t: number) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      const v = (fin * e).toFixed(dec).split('.');
      el.textContent = txt.replace(m[0], v[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (v[1] ? ',' + v[1] : ''));
      if (k < 1) requestAnimationFrame(paso); else el.textContent = txt;
    };
    requestAnimationFrame(paso);
  }), { threshold: 0.6 });
  nums.forEach((n) => io.observe(n));
}

function brillo() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('.princ, .guia').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

const ETIQ: Record<string, string> = { sistema: 'Tema: según el sistema', claro: 'Tema: claro', oscuro: 'Tema: oscuro' };
function temaActual() { try { return localStorage.getItem('tema') || 'sistema'; } catch { return 'sistema'; } }
function aplicarTema(t: string) {
  const h = document.documentElement;
  if (t === 'claro' || t === 'oscuro') h.dataset.tema = t; else delete h.dataset.tema;
  try { t === 'sistema' ? localStorage.removeItem('tema') : localStorage.setItem('tema', t); } catch {}
  pintarTema();
}
function pintarTema() {
  const t = temaActual();
  document.querySelectorAll<HTMLElement>('[data-tema-btn]').forEach((b) => {
    b.setAttribute('aria-label', ETIQ[t] + '. Cambiar');
    b.title = ETIQ[t];
    b.querySelectorAll<HTMLElement>('[data-i]').forEach((i) => (i.hidden = i.dataset.i !== t));
  });
  document.querySelectorAll<HTMLElement>('[data-tema-op]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.temaOp === t)));
}
function tema() {
  pintarTema();
  document.querySelectorAll<HTMLElement>('[data-tema-btn]').forEach((b) => {
    if (b.dataset.listo) return; b.dataset.listo = '1';
    b.addEventListener('click', () => { const orden = ['sistema', 'claro', 'oscuro']; aplicarTema(orden[(orden.indexOf(temaActual()) + 1) % 3]); });
  });
  document.querySelectorAll<HTMLElement>('[data-tema-op]').forEach((b) => {
    if (b.dataset.listo) return; b.dataset.listo = '1';
    b.addEventListener('click', () => aplicarTema(b.dataset.temaOp!));
  });
}

export function initGlobal() {
  tabbar();
  document.addEventListener('astro:page-load', () => {
    busqueda(); filtros(); railes(); lectura(); calculadora(); copiarCodigos(); boletin(); contar(); brillo(); tema(); menu(); historiales(); hace(); copiarEnlace();
  });
}

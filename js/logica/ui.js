// Comportamiento común a todas las vistas: barra superior, menú móvil, secciones de la página
// en la barra lateral, aparición al bajar, enlaces de WhatsApp, carrito y año del pie.
import { obtenerConfig } from '../servicios/api.js';
import { clonar, enlaceWhatsapp } from './util.js';
import { mensajePedido } from './carrito.js';
import { obtenerItems } from '../servicios/carrito.js';

// Scroll: un solo cálculo por cuadro
const avance = document.getElementById('avance');
let pendiente = false;
function alDesplazar() {
  pendiente = false;
  document.body.classList.toggle('is-scrolled', window.scrollY > 24);
  if (avance) {
    const max = document.documentElement.scrollHeight - innerHeight;
    avance.style.transform = `scaleY(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
  }
}
window.addEventListener('scroll', () => {
  if (!pendiente) { pendiente = true; requestAnimationFrame(alDesplazar); }
}, { passive: true });
requestAnimationFrame(alDesplazar); // en el primer cuadro: no obliga a diseñar la página antes de tiempo

// Menú móvil
const botonMenu = document.querySelector('[data-menu-boton]');
const menu = document.querySelector('[data-menu]');
const ponerMenu = (abierto) => {
  document.body.classList.toggle('menu-abierto', abierto);
  botonMenu?.setAttribute('aria-expanded', String(abierto));
  if (menu) menu.inert = !abierto;
};
if (menu && innerWidth < 1024) menu.inert = true;
botonMenu?.addEventListener('click', () => ponerMenu(!document.body.classList.contains('menu-abierto')));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => ponerMenu(false)));
document.querySelector('[data-menu-velo]')?.addEventListener('click', () => ponerMenu(false));
document.addEventListener('keydown', (e) => e.key === 'Escape' && ponerMenu(false));

// Aparición suave al entrar en pantalla (una sola vez por elemento)
const observador = new IntersectionObserver(
  (entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-revealed');
      observador.unobserve(e.target);
    }
  },
  { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
);
export const observarReveal = (raiz = document) =>
  raiz.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => observador.observe(el));
observarReveal();

// Secciones de la página en la barra lateral: se marca la que estás leyendo
const secciones = [...document.querySelectorAll('main [data-seccion][id]')];
const espia = document.getElementById('espia');
if (espia && secciones.length > 1) {
  const listaEspia = document.getElementById('espia-lista');
  const puntos = new Map();
  for (const s of secciones) {
    const punto = clonar('plantilla-espia', { nombre: s.dataset.seccion, url: `#${s.id}` });
    punto.querySelector('a').setAttribute('aria-label', s.dataset.seccion);
    listaEspia.append(punto);
    puntos.set(s, punto.querySelector('a'));
  }
  espia.hidden = false;
  const marcar = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        puntos.forEach((a, s) => (a.dataset.actual = s === e.target ? 'si' : 'no'));
      }
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  secciones.forEach((s) => marcar.observe(s));
}

// Enlaces de WhatsApp: mensaje general o, si hay algo en el carrito, el pedido escrito
obtenerConfig().then((config) => {
  const enlazar = () => {
    const items = obtenerItems();
    document.querySelectorAll('[data-whatsapp]').forEach((a) => {
      a.href = enlaceWhatsapp(config, items.length ? mensajePedido(items) : config.mensajeWhatsapp);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  };
  enlazar();
  window.addEventListener('carrito', enlazar);
  document.querySelectorAll('[data-config]').forEach((el) => {
    const valor = config[el.dataset.config];
    if (!valor) return;
    if (el.tagName === 'A') el.href = el.dataset.config === 'correo' ? `mailto:${valor}` : valor;
    if (!el.dataset.soloEnlace) el.textContent = valor;
  });
});

document.querySelectorAll('[data-anio]').forEach((el) => (el.textContent = new Date().getFullYear()));

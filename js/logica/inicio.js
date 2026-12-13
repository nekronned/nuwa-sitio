// Inicio: carrusel con el portafolio y sección de kits.
import { obtenerCatalogo } from '../servicios/api.js';
import { tarjetaProducto } from './tarjetas.js';
import { destacadosPrimero, mayorDescuento } from './util.js';
import { observarReveal } from './ui.js';

const carrusel = document.getElementById('carrusel');
const { productos, categorias } = await obtenerCatalogo();

// Carrusel: primero lo que está en descuento (kits incluidos), luego los productos sueltos.
destacadosPrimero(productos).filter((p) => !p.kit || mayorDescuento(p) > 0).forEach((p, i) => {
  const t = tarjetaProducto(p, categorias, i);
  t.classList.add('snap-start', 'is-revealed'); // en el carrusel se muestran de una vez
  t.style.transitionDelay = '';
  carrusel.append(t);
});
document.getElementById('kits-lista')?.append(...productos.filter((p) => p.kit).map((p, i) => tarjetaProducto(p, categorias, i)));
observarReveal(document);

// Flechas del carrusel: avanzan una tarjeta
const paso = () => carrusel.firstElementChild?.getBoundingClientRect().width + 24 || 300;
document.querySelectorAll('[data-carrusel]').forEach((b) =>
  b.addEventListener('click', () => carrusel.scrollBy({ left: b.dataset.carrusel === 'sig' ? paso() : -paso(), behavior: 'smooth' }))
);
const barra = document.getElementById('progreso-carrusel');
const actualizar = () => {
  const max = carrusel.scrollWidth - carrusel.clientWidth;
  barra.style.setProperty('--avance', String(Math.max(0.08, max > 0 ? carrusel.scrollLeft / max : 1)));
};
carrusel.addEventListener('scroll', actualizar, { passive: true });
actualizar();

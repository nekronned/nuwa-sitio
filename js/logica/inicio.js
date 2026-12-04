// Inicio: accesos por categoría y carrusel con todo el portafolio.
import { obtenerCatalogo } from '../servicios/api.js';
import { clonar } from './util.js';
import { tarjetaProducto } from './tarjetas.js';
import { observarReveal } from './ui.js';

const carrusel = document.getElementById('carrusel');
const accesos = document.getElementById('accesos');
const { productos, categorias } = await obtenerCatalogo();

categorias.forEach((c, i) => {
  const total = productos.filter((p) => p.categoria === c.id).length;
  const nodo = clonar('plantilla-acceso', { nombre: c.nombre, total: `${total} ${total === 1 ? 'producto' : 'productos'}`, url: `/productos?categoria=${c.id}`, icono: c.icono });
  nodo.dataset.cat = c.id;
  nodo.style.transitionDelay = `${i * 80}ms`;
  accesos.append(nodo);
});

productos.forEach((p, i) => {
  const t = tarjetaProducto(p, categorias, i);
  t.classList.add('snap-start', 'is-revealed'); // en el carrusel se muestran de una vez
  t.style.transitionDelay = '';
  carrusel.append(t);
});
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

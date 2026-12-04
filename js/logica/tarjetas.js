// Construye tarjetas de producto a partir de <template id="plantilla-tarjeta">.
import { clonar, precioTarjeta, nombreCategoria } from './util.js';

export function tarjetaProducto(p, categorias, indice = 0) {
  const nodo = clonar('plantilla-tarjeta', {
    nombre: p.nombre,
    marca: p.marca,
    frase: p.frase,
    precio: precioTarjeta(p),
    categoria: nombreCategoria(categorias, p.categoria),
    url: `/producto?id=${p.id}`,
    imagen: p.imagenes[0],
    alt: p.nombre,
  });
  nodo.dataset.color = p.color;
  nodo.dataset.foto = p.imagenes.length ? 'si' : 'no';
  nodo.style.transitionDelay = `${(indice % 4) * 90}ms`;
  nodo.addEventListener('transitionend', () => (nodo.style.transitionDelay = ''), { once: true });
  nodo.querySelector('[data-ninos]')?.toggleAttribute('hidden', !p.ninos);
  nodo.querySelector('[data-variantes]')?.toggleAttribute('hidden', !p.opciones);
  if (!p.imagenes.length) nodo.querySelector('img[data-src]')?.remove();
  return nodo;
}

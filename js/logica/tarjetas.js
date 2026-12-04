// Construye tarjetas de producto a partir de <template id="plantilla-tarjeta">.
import { clonar, precioPartes, nombreCategoria } from './util.js';

export function tarjetaProducto(p, categorias, indice = 0) {
  const precio = precioPartes(p);
  const nodo = clonar('plantilla-tarjeta', {
    nombre: p.nombre,
    marca: p.marca,
    frase: p.frase,
    precio: precio.valor,
    etiquetaPrecio: precio.etiqueta,
    categoria: nombreCategoria(categorias, p.categoria),
    url: `/producto?id=${p.id}`,
    imagen: p.imagenes[0],
    alt: p.nombre,
  });
  nodo.dataset.color = p.color;
  nodo.dataset.cat = p.categoria;
  nodo.querySelector('[data-moneda]')?.toggleAttribute('hidden', !precio.moneda);
  nodo.dataset.foto = p.imagenes.length ? 'si' : 'no';
  nodo.style.transitionDelay = `${(indice % 4) * 90}ms`;
  nodo.addEventListener('transitionend', () => (nodo.style.transitionDelay = ''), { once: true });
  nodo.querySelector('[data-ninos]')?.toggleAttribute('hidden', !p.ninos);
  nodo.querySelector('[data-variantes]')?.toggleAttribute('hidden', !p.opciones);
  if (!p.imagenes.length) nodo.querySelector('img[data-src]')?.remove();
  return nodo;
}

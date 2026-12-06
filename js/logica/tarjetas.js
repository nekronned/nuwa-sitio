// Construye tarjetas de producto a partir de <template id="plantilla-tarjeta">.
import { clonar, precioPartes, nombreCategoria } from './util.js';
import { agregar } from '../servicios/carrito.js';
import { avisar } from './carrito.js';

export function tarjetaProducto(p, categorias, indice = 0) {
  const precio = precioPartes(p);
  const url = `/producto?id=${p.id}`;
  const nodo = clonar('plantilla-tarjeta', {
    nombre: p.nombre,
    marca: p.marca,
    descripcion: p.descripcion,
    precio: precio.valor,
    etiquetaPrecio: precio.etiqueta === 'Desde' ? 'Desde' : '',
    categoria: nombreCategoria(categorias, p.categoria),
    url,
    imagen: p.imagenes[0],
    alt: p.nombre,
  });
  nodo.dataset.color = p.color;
  nodo.dataset.cat = p.categoria;
  nodo.dataset.foto = p.imagenes.length ? 'si' : 'no';
  nodo.querySelector('[data-moneda]')?.toggleAttribute('hidden', !precio.moneda);
  nodo.querySelector('[data-ninos]')?.toggleAttribute('hidden', !p.ninos);
  nodo.querySelector('[data-variantes]')?.toggleAttribute('hidden', !p.opciones);
  if (!p.imagenes.length) nodo.querySelector('img[data-src]')?.remove();

  // Escalonado corto solo al aparecer; después las transiciones responden al instante
  nodo.style.transitionDelay = `${(indice % 4) * 70}ms`;
  nodo.addEventListener('transitionend', () => (nodo.style.transitionDelay = ''), { once: true });

  // Con variantes se elige en la ficha; sin variantes se agrega de una vez
  const boton = nodo.querySelector('[data-agregar]');
  if (p.opciones) {
    boton.querySelector('[data-agregar-texto]').textContent = `Elegir opciones de ${p.nombre}`;
    boton.addEventListener('click', () => (location.href = url));
  } else {
    boton.querySelector('[data-agregar-texto]').textContent = `Agregar ${p.nombre} al carrito`;
    boton.addEventListener('click', () => {
      agregar({ id: p.id, nombre: p.nombre, imagen: p.imagenes[0], precio: p.precio });
      avisar(`${p.nombre} quedó en tu pedido`);
    });
  }
  return nodo;
}

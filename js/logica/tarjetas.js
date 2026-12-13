// Construye tarjetas de producto a partir de <template id="plantilla-tarjeta">.
import { clonar, precioPartes, nombreCategoria, formatoPrecio, nombrePedido, opcionesFijas, miniatura, rebaja, mayorDescuento, textoDescuento } from './util.js';
import { agregar } from '../servicios/carrito.js';
import { avisar } from './carrito.js';

export function tarjetaProducto(p, categorias, indice = 0) {
  const precio = precioPartes(p);
  const antes = rebaja(p).antes;
  const porcentaje = mayorDescuento(p);
  const url = `/producto?id=${p.id}`;
  const nodo = clonar('plantilla-tarjeta', {
    nombre: p.nombre,
    marca: p.kit ? `Kit · ${p.kit.contenido.length} productos` : p.marca,
    descripcion: p.descripcion,
    precio: precio.valor,
    precioAntes: antes ? formatoPrecio(antes) : '',
    descuento: textoDescuento(porcentaje),
    etiquetaPrecio: precio.etiqueta === 'Desde' ? 'Desde' : '',
    categoria: nombreCategoria(categorias, p.categoria),
    url,
    imagen: miniatura(p.imagenes[0]),
    alt: p.kit ? `Kit ${p.nombre}: ${p.descripcion}` : p.nombre,
  });
  nodo.dataset.color = p.color;
  nodo.dataset.cat = p.categoria;
  nodo.dataset.foto = p.imagenes.length ? 'si' : 'no';
  nodo.querySelector('[data-ninos]')?.toggleAttribute('hidden', !p.ninos);
  nodo.querySelector('[data-destacado]')?.toggleAttribute('hidden', !porcentaje);
  const foto = nodo.querySelector('img[data-src]');
  if (!p.imagenes.length) foto?.remove();
  else {
    // 600 px en celular, 900 px donde la tarjeta es grande; las primeras se piden de una vez
    foto.srcset = `${miniatura(p.imagenes[0])} 600w, ${p.imagenes[0]} 900w`;
    if (indice < 4) foto.loading = 'eager';
    if (indice < 2) foto.fetchPriority = 'high';
  }

  // Con variantes (tamaño, aroma, sabor) se elige en la ficha; sin variantes se agrega de una vez
  const boton = nodo.querySelector('[data-agregar]');
  const texto = boton.querySelector('[data-agregar-texto]');
  if (p.opciones) {
    texto.textContent = 'Ver opciones';
    boton.setAttribute('aria-label', `Ver opciones de ${p.nombre}`);
    boton.addEventListener('click', () => (location.href = url));
  } else {
    texto.textContent = 'Agregar';
    boton.setAttribute('aria-label', `Agregar ${nombrePedido(p)} al pedido`);
    boton.addEventListener('click', () => {
      agregar({ id: p.id, nombre: nombrePedido(p), imagen: p.imagenes[0], precio: p.precio, opciones: opcionesFijas(p) });
      avisar(`${nombrePedido(p)} quedó en tu pedido`);
    });
  }
  return nodo;
}

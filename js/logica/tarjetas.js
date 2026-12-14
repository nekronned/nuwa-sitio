// Construye tarjetas de producto a partir de <template id="plantilla-tarjeta">.
import { clonar, precioPartes, nombreCategoria, formatoPrecio, nombrePedido, opcionesFijas, miniatura, rebaja, mayorDescuento, textoDescuento } from './util.js';
import { cantidadProducto } from '../servicios/carrito.js';
import { enlazarCompra } from './compra.js';

export function tarjetaProducto(p, categorias, indice = 0, plantilla = 'plantilla-tarjeta') {
  const precio = precioPartes(p);
  const antes = rebaja(p).antes;
  const porcentaje = mayorDescuento(p);
  const url = `/producto?id=${p.id}`;
  const nodo = clonar(plantilla, {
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
    // Mientras llega, la foto queda invisible y aparece suave (solo donde la plantilla lo pinta: el carrusel)
    if (!foto.complete) {
      foto.dataset.cargando = '';
      const lista = () => foto.removeAttribute('data-cargando');
      foto.addEventListener('load', lista, { once: true });
      foto.addEventListener('error', lista, { once: true });
    }
  }

  // Con el mouse encima (o el foco del teclado) se pide la foto grande de la ficha: al abrirla ya está en caché.
  // En celular no: tocar para desplazar no es intención de abrir y gastaría datos.
  if (p.imagenes.length) {
    let pedida = false;
    const precargar = (e) => {
      if (pedida || e.pointerType === 'touch') return;
      pedida = true;
      new Image().src = p.imagenes[0];
    };
    nodo.addEventListener('pointerenter', precargar);
    nodo.addEventListener('focusin', precargar);
  }

  // Con variantes (tamaño, aroma, sabor) se elige en la ficha; sin variantes se agrega de una vez y el botón
  // pasa a ser el contador de unidades en el pedido
  const compra = nodo.querySelector('[data-compra]');
  const boton = compra.querySelector('[data-agregar]');
  const texto = boton.querySelector('[data-agregar-texto]');
  if (p.opciones) {
    texto.textContent = 'Ver opciones';
    boton.setAttribute('aria-label', `Ver opciones de ${p.nombre}`);
    boton.addEventListener('click', () => (location.href = url));
    compra.querySelector('[data-contador]').remove();
    // Cuántas unidades de este producto (en cualquier opción) ya están en el pedido
    const marca = nodo.querySelector('[data-en-pedido-total]');
    let montada = false;
    const contar = () => {
      if (nodo.isConnected) montada = true;
      else if (montada) return removeEventListener('carrito', contar); // la tarjeta ya no está
      const n = cantidadProducto(p.id);
      marca.hidden = !n;
      marca.querySelector('[data-total]').textContent = n;
    };
    addEventListener('carrito', contar);
    contar();
  } else {
    nodo.querySelector('[data-en-pedido-total]').remove(); // el contador del botón ya dice cuántas hay
    texto.textContent = 'Agregar';
    boton.setAttribute('aria-label', `Agregar ${nombrePedido(p)} al pedido`);
    enlazarCompra(compra, () => ({ id: p.id, nombre: nombrePedido(p), imagen: p.imagenes[0], precio: p.precio, opciones: opcionesFijas(p) }));
  }
  return nodo;
}

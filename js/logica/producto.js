// Ficha de producto: lee ?id=, rellena la vista y maneja las variantes (tamaño, aroma).
import { obtenerProducto, obtenerCatalogo } from '../servicios/api.js';
import { clonar, rellenar, formatoPrecio, nombreCategoria, nombrePedido, opcionesFijas, miniatura, rebaja, textoDescuento } from './util.js';
import { tarjetaProducto } from './tarjetas.js';
import { observarReveal } from './ui.js';
import { enlazarCompra } from './compra.js';

const id = new URLSearchParams(location.search).get('id');
const ficha = document.getElementById('ficha');
const noEncontrado = document.getElementById('no-encontrado');
const $ = (sel) => document.getElementById(sel);

/**
 * Foto principal sin espera: primero la versión de 600 px (la tarjeta del catálogo ya la dejó en caché)
 * y, cuando la grande está decodificada, se cambia en el mismo cuadro, sin parpadeo ni salto.
 */
function mostrarFoto(src) {
  const img = $('imagen-principal');
  img.dataset.grande = src;
  const grande = new Image();
  grande.src = src;
  if (grande.complete && grande.naturalWidth) return (img.src = src); // ya estaba en caché
  img.src = miniatura(src);
  grande.decode().then(() => img.dataset.grande === src && (img.src = src), () => {});
}

const datos = id ? await obtenerProducto(id) : null;

if (!datos) {
  ficha.hidden = true;
  noEncontrado.hidden = false;
} else {
  const { producto: p, sellos, categorias } = datos;
  document.title = `${nombrePedido(p)} · Nuwa`;
  rellenar(ficha, {
    nombre: p.nombre,
    marca: p.marca,
    descripcion: p.descripcion,
    categoria: nombreCategoria(categorias, p.categoria),
    alt: p.nombre,
    urlCategoria: `/productos?categoria=${p.categoria}`,
  });

  ficha.dataset.color = p.color;
  ficha.dataset.cat = p.categoria;
  ficha.dataset.foto = p.imagenes.length ? 'si' : 'no';

  if (!p.imagenes.length) $('imagen-principal').remove();
  else mostrarFoto(p.imagenes[0]);

  // Galería
  const miniaturas = $('miniaturas');
  if (p.imagenes.length > 1) {
    p.imagenes.forEach((src, i) => {
      const b = clonar('plantilla-miniatura', { imagen: miniatura(src), alt: `${p.nombre}, vista ${i + 1}` });
      b.setAttribute('aria-pressed', String(i === 0));
      b.addEventListener('click', () => {
        mostrarFoto(src);
        miniaturas.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      });
      miniaturas.append(b);
    });
  }

  // Variantes: un grupo de botones por opción; el primero viene elegido
  const eleccion = {};
  const contOpciones = $('opciones');
  for (const op of p.opciones || []) {
    const grupo = clonar('plantilla-opcion', { nombre: op.nombre });
    const botones = grupo.querySelector('[data-valores]');
    op.valores.forEach((v, i) => {
      const b = clonar('plantilla-valor', { etiqueta: v.etiqueta, precio: v.precio != null ? `· ${formatoPrecio(v.precio)}` : '' });
      b.setAttribute('aria-pressed', String(i === 0));
      b.addEventListener('click', () => {
        eleccion[op.nombre] = v;
        botones.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        actualizarCompra();
        repintarCompra.forEach((f) => f());
      });
      botones.append(b);
    });
    eleccion[op.nombre] = op.valores[0];
    contOpciones.append(grupo);
  }

  const valorConPrecio = () => Object.values(eleccion).find((v) => v.precio != null);
  const precioActual = () => valorConPrecio()?.precio ?? p.precio;

  function actualizarCompra() {
    const valor = precioActual();
    $('precio').textContent = valor == null ? 'A consultar' : formatoPrecio(valor);
    $('moneda').hidden = valor == null;
    $('barra-precio').textContent = valor == null ? 'A consultar' : formatoPrecio(valor);
    // Descuento: porcentaje junto al precio y, debajo, el precio de antes y cuánto se ahorra
    const { antes, porcentaje } = rebaja(p, valorConPrecio());
    $('descuento').textContent = textoDescuento(porcentaje);
    $('descuento').hidden = !porcentaje;
    $('antes').hidden = !porcentaje;
    $('barra-descuento').textContent = textoDescuento(porcentaje);
    if (porcentaje) {
      $('precio-antes').textContent = formatoPrecio(antes);
      $('ahorro').textContent = `ahorras ${formatoPrecio(antes - valor)}`;
    }
  }

  // Lo que entra al pedido con las opciones elegidas ahora
  const articulo = () => ({
    id: p.id,
    nombre: nombrePedido(p),
    imagen: p.imagenes[0],
    precio: precioActual(),
    opciones: { ...opcionesFijas(p), ...Object.fromEntries(Object.entries(eleccion).map(([k, v]) => [k, v.etiqueta])) },
  });
  // «Agregar al pedido» se vuelve el contador de unidades de esa opción; abajo, el subtotal y acceso al pedido
  const repintarCompra = [
    enlazarCompra($('compra'), articulo, {
      alCambiar: (n, a) => {
        $('en-pedido').hidden = !n;
        $('subtotal').textContent = a.precio == null ? 'por confirmar' : formatoPrecio(a.precio * n);
      },
    }),
    // En la barra de abajo (celular) no hace falta el aviso: el botón mismo cambia a contador
    enlazarCompra($('barra-control'), articulo, { silencioso: true }),
  ];
  // Kits: mensaje, precio por separado y contenido
  if (p.kit) {
    $('kit-sorpresa').hidden = false;
    $('kit-contenido').hidden = false;
    $('kit-lista').replaceChildren(...p.kit.contenido.map((c) =>
      clonar('plantilla-contenido', { nombre: c.nombre, precio: formatoPrecio(c.precio), url: `/productos?categoria=${c.categoria}` })));
    $('kit-suma').textContent = formatoPrecio(p.precioRegular);
  }
  actualizarCompra();

  // Barra fija en celular cuando el botón principal sale de la pantalla
  const barra = $('barra-compra');
  document.body.append(barra); // fuera de contenedores con transform
  $('barra-nombre').textContent = nombrePedido(p);
  let cuadro = 0;
  const revisarBarra = () => {
    cuadro = 0;
    barra.toggleAttribute('data-visible', $('compra').getBoundingClientRect().bottom < 0);
  };
  addEventListener('scroll', () => { cuadro ||= requestAnimationFrame(revisarBarra); }, { passive: true });

  // Sello Nuwa del producto
  const pintarSellos = (tipo, idEl) => {
    const items = p.sellos.filter((s) => sellos[s]?.tipo === tipo);
    $(idEl).replaceChildren(...items.map((s) => clonar('plantilla-sello', { nombre: sellos[s].corto || sellos[s].nombre, imagen: sellos[s].img, alt: sellos[s].nombre })));
    $(`${idEl}-bloque`).hidden = items.length === 0;
  };
  pintarSellos('producto', 'sellos-producto');
  $('caracteristicas').replaceChildren(...(p.caracteristicas || []).map((texto) => clonar('plantilla-caracteristica', { texto })));
  $('caracteristicas').hidden = !(p.caracteristicas || []).length;
  if ($('caracteristicas').hidden) $('caracteristicas').classList.add('hidden');

  // Primero los de la misma categoría; si son pocos, se completa con otros
  const { productos } = await obtenerCatalogo();
  // (los kits no rellenan la lista de un producto suelto)
  const relacionados = [
    ...productos.filter((x) => x.id !== p.id && x.categoria === p.categoria),
    ...productos.filter((x) => x.id !== p.id && x.categoria !== p.categoria && x.categoria !== 'kits'),
  ].slice(0, 4);
  const mismos = productos.filter((x) => x.id !== p.id && x.categoria === p.categoria).length;
  if (mismos >= 2) $('rel-cat').textContent = nombreCategoria(categorias, p.categoria).toLowerCase();
  else $('rel-titulo').innerHTML = 'También te <em class="text-terracota">puede gustar</em>';
  $('rel-enlace').href = `/productos?categoria=${p.categoria}`;
  // Van al final de la página: se pintan cuando termina la foto principal para no quitarle velocidad
  const pintarRelacionados = () => {
    $('relacionados').replaceChildren(...relacionados.map((x) => tarjetaProducto(x, categorias, 99)));
    observarReveal(document);
  };
  const foto = $('imagen-principal');
  if (foto?.src && !foto.complete) {
    foto.addEventListener('load', pintarRelacionados, { once: true });
    foto.addEventListener('error', pintarRelacionados, { once: true });
  } else pintarRelacionados();
}

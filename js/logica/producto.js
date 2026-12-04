// Ficha de producto: lee ?id=, rellena la vista y maneja las variantes (tamaño, aroma).
import { obtenerProducto, obtenerConfig, obtenerCatalogo } from '../servicios/api.js';
import { clonar, rellenar, formatoPrecio, enlaceWhatsapp, nombreCategoria } from './util.js';
import { tarjetaProducto } from './tarjetas.js';
import { observarReveal } from './ui.js';
import { agregar } from '../servicios/carrito.js';
import { avisar } from './carrito.js';

const id = new URLSearchParams(location.search).get('id');
const ficha = document.getElementById('ficha');
const noEncontrado = document.getElementById('no-encontrado');
const $ = (sel) => document.getElementById(sel);

const [datos, config] = await Promise.all([id ? obtenerProducto(id) : null, obtenerConfig()]);

if (!datos) {
  ficha.hidden = true;
  noEncontrado.hidden = false;
} else {
  const { producto: p, sellos, categorias } = datos;
  document.title = `${p.nombre} · Nuwa`;
  rellenar(ficha, {
    nombre: p.nombre,
    marca: p.marca,
    frase: p.frase,
    descripcion: p.descripcion,
    categoria: nombreCategoria(categorias, p.categoria),
    formato: p.formato,
    aroma: p.aroma,
    modoUso: p.modoUso || 'Sigue las indicaciones del envase.',
    ingredientes: p.ingredientes,
    certificacionDetalle: p.certificacionDetalle,
    inci: p.inci == null ? '' : String(p.inci).replace('.', ','),
    imagen: p.imagenes[0],
    alt: p.nombre,
    urlCategoria: `/productos?categoria=${p.categoria}`,
  });
  ficha.dataset.color = p.color;
  ficha.dataset.cat = p.categoria;
  $('etiqueta-categoria').textContent = nombreCategoria(categorias, p.categoria);
  ficha.dataset.foto = p.imagenes.length ? 'si' : 'no';

  // Bloques opcionales
  $('bloque-inci').hidden = p.inci == null;
  if (p.inci != null) $('barra-inci').style.setProperty('--inci', String(p.inci / 20));
  $('acordeon-ingredientes').hidden = !p.ingredientes;
  if (!p.imagenes.length) $('imagen-principal').remove();

  // Galería
  const miniaturas = $('miniaturas');
  if (p.imagenes.length > 1) {
    p.imagenes.forEach((src, i) => {
      const b = clonar('plantilla-miniatura', { imagen: src, alt: `${p.nombre}, vista ${i + 1}` });
      b.setAttribute('aria-pressed', String(i === 0));
      b.addEventListener('click', () => {
        $('imagen-principal').src = src;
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
      const b = clonar('plantilla-valor', { etiqueta: v.etiqueta });
      b.setAttribute('aria-pressed', String(i === 0));
      b.addEventListener('click', () => {
        eleccion[op.nombre] = v;
        botones.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        actualizarCompra();
      });
      botones.append(b);
    });
    eleccion[op.nombre] = op.valores[0];
    contOpciones.append(grupo);
  }

  let cantidad = 1;
  const precioActual = () => {
    const conPrecio = Object.values(eleccion).find((v) => v.precio != null);
    return conPrecio ? conPrecio.precio : p.precio;
  };

  function actualizarCompra() {
    const valor = precioActual();
    $('precio').textContent = valor == null ? 'A consultar' : formatoPrecio(valor * cantidad);
    $('moneda').hidden = valor == null;
    $('cantidad').textContent = cantidad;
    const detalle = Object.entries(eleccion).map(([k, v]) => `${k.toLowerCase()}: ${v.etiqueta}`).join(', ');
    const texto = `${config.mensajeWhatsapp}${cantidad > 1 ? `${cantidad} × ` : ''}${p.nombre}${detalle ? ` (${detalle})` : ` (${p.formato})`}.`;
    $('comprar').href = enlaceWhatsapp(config, texto);
  }

  document.querySelectorAll('[data-cantidad]').forEach((b) =>
    b.addEventListener('click', () => {
      cantidad = Math.min(99, Math.max(1, cantidad + Number(b.dataset.cantidad)));
      actualizarCompra();
    })
  );

  $('agregar').addEventListener('click', () => {
    const opciones = Object.fromEntries(Object.entries(eleccion).map(([k, v]) => [k, v.etiqueta]));
    agregar({ id: p.id, nombre: p.nombre, imagen: p.imagenes[0], precio: precioActual(), opciones }, cantidad);
    avisar(`${cantidad > 1 ? `${cantidad} × ` : ''}${p.nombre} quedó en tu pedido`);
    cantidad = 1;
    actualizarCompra();
  });
  actualizarCompra();

  const lista = (idEl, plantilla, items) => $(idEl).replaceChildren(...items.map((texto) => clonar(plantilla, { texto })));
  lista('resumen', 'plantilla-punto', p.ingredientesResumen || []);
  lista('alertas', 'plantilla-alerta', p.alertas || []);
  lista('certificaciones', 'plantilla-chip', p.certificaciones || []);

  // Sellos Nuwa separados en producto y empresa, como en el manual
  const pintarSellos = (tipo, idEl) => {
    const items = p.sellos.filter((s) => sellos[s]?.tipo === tipo);
    $(idEl).replaceChildren(...items.map((s) => clonar('plantilla-sello', { nombre: sellos[s].corto || sellos[s].nombre, imagen: sellos[s].img, alt: sellos[s].nombre })));
    $(`${idEl}-bloque`).hidden = items.length === 0;
  };
  pintarSellos('producto', 'sellos-producto');
  pintarSellos('empresa', 'sellos-empresa');

  // Relacionados: misma categoría primero
  const { productos } = await obtenerCatalogo();
  const relacionados = [
    ...productos.filter((x) => x.id !== p.id && x.categoria === p.categoria),
    ...productos.filter((x) => x.id !== p.id && x.categoria !== p.categoria),
  ].slice(0, 4);
  const cont = $('relacionados');
  relacionados.forEach((x, i) => cont.append(tarjetaProducto(x, categorias, i)));
  observarReveal(document);
}

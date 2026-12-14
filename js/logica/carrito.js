// Panel del carrito: lista, cantidades, total y salida a WhatsApp con el pedido escrito.
import { obtenerItems, cambiarCantidad, quitar, contar, totales, actualizarPrecios } from '../servicios/carrito.js';
import { obtenerConfig, catalogoEnVivo } from '../servicios/api.js';
import { clonar, formatoPrecio, enlaceWhatsapp, miniatura } from './util.js';

const panel = document.getElementById('carrito');
const lista = document.getElementById('carrito-lista');
const aviso = document.getElementById('aviso');
let ultimoFoco = null;

export function abrirCarrito() {
  ultimoFoco = document.activeElement;
  document.body.classList.remove('menu-abierto');
  document.body.classList.add('carrito-abierto');
  aviso.classList.remove('is-visible');
  panel.inert = false;
  panel.querySelector('button[data-carrito-cerrar]')?.focus({ preventScroll: true });
}

function cerrarCarrito() {
  if (!document.body.classList.contains('carrito-abierto')) return;
  document.body.classList.remove('carrito-abierto');
  panel.inert = true;
  ultimoFoco?.focus?.({ preventScroll: true });
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-carrito-abrir]')) abrirCarrito();
  else if (e.target.closest('[data-carrito-cerrar]')) cerrarCarrito();
});
document.addEventListener('keydown', (e) => e.key === 'Escape' && cerrarCarrito());

const detalleOpciones = (opciones) => Object.entries(opciones).map(([k, v]) => `${k}: ${v}`).join(' · ');

let cuentaAnterior = null;
function pintar() {
  const items = obtenerItems();
  const cantidad = contar();

  // El número de la bolsa salta un poco cuando entra algo al pedido
  const salta = cuentaAnterior != null && cantidad > cuentaAnterior && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  cuentaAnterior = cantidad;
  document.querySelectorAll('[data-carrito-cuenta]').forEach((el) => {
    el.textContent = cantidad;
    el.hidden = cantidad === 0;
    if (salta) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.45)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' });
  });
  panel.toggleAttribute('data-vacio', items.length === 0);
  document.getElementById('carrito-resumen').textContent =
    cantidad === 0 ? 'Aún sin productos' : `${cantidad} ${cantidad === 1 ? 'unidad' : 'unidades'}`;

  lista.replaceChildren(...items.map((item) => {
    const nodo = clonar('plantilla-item-carrito', {
      nombre: item.nombre,
      detalle: detalleOpciones(item.opciones),
      cantidad: item.cantidad,
      precio: item.precio == null ? 'Por confirmar' : formatoPrecio(item.precio * item.cantidad),
      imagen: miniatura(item.imagen) || '/assets/img/recursos/piedras.png',
      url: `/producto?id=${item.id}`,
    });
    nodo.querySelector('[data-menos]').addEventListener('click', () => cambiarCantidad(item.clave, item.cantidad - 1));
    nodo.querySelector('[data-mas]').addEventListener('click', () => cambiarCantidad(item.clave, item.cantidad + 1));
    nodo.querySelector('[data-quitar]').addEventListener('click', () => quitar(item.clave));
    return nodo;
  }));

  const { total, pendientes } = totales();
  document.getElementById('carrito-total').textContent = formatoPrecio(total);
  document.getElementById('carrito-pendiente').hidden = !pendientes;

  // Envío gratis desde cierto valor (ciudades principales)
  const falta = Math.max(0, envioGratisDesde - total);
  document.getElementById('envio-texto').textContent = falta
    ? `Te faltan ${formatoPrecio(falta)} para el envío gratis en ciudades principales.`
    : '¡Tu pedido tiene envío gratis en ciudades principales!';
  document.getElementById('envio-barra').style.transform = `scaleX(${Math.min(1, total / envioGratisDesde)})`;
}

let envioGratisDesde = 250000;
obtenerConfig().then((c) => {
  envioGratisDesde = c.envioGratisDesde ?? envioGratisDesde;
  pintar();
});

/** Texto del pedido tal como llega a WhatsApp: cambia según lo que haya en el carrito. */
export function mensajePedido(items) {
  const unidades = items.reduce((s, i) => s + i.cantidad, 0);
  const lineas = items.map((i, n) => {
    const opciones = Object.values(i.opciones).join(', ');
    const precio = i.precio == null
      ? 'precio por confirmar'
      : i.cantidad > 1
        ? `${i.cantidad} × ${formatoPrecio(i.precio)} = ${formatoPrecio(i.precio * i.cantidad)}`
        : formatoPrecio(i.precio);
    return `${n + 1}. ${i.nombre}${opciones ? ` (${opciones})` : ''}\n    ${precio}`;
  });
  const { total, pendientes } = totales();
  const saludo = items.length === 1 && unidades === 1
    ? 'Hola Nuwa, quiero pedir este producto:'
    : `Hola Nuwa, quiero hacer este pedido (${unidades} ${unidades === 1 ? 'producto' : 'productos'}):`;
  const totalTxt = total
    ? `Total estimado: ${formatoPrecio(total)} COP${pendientes ? ' + productos por confirmar' : ''}`
    : 'Total: por confirmar';
  return [
    saludo,
    '',
    ...lineas,
    '',
    totalTxt,
    '',
    '¿Me confirman disponibilidad y el costo del envío? Gracias.',
  ].join('\n');
}

document.getElementById('carrito-enviar').addEventListener('click', async () => {
  const items = obtenerItems();
  if (!items.length) return;
  const config = await obtenerConfig();
  window.open(enlaceWhatsapp(config, mensajePedido(items)), '_blank', 'noopener');
});

let temporizador;
/** Mensaje corto abajo de la pantalla con acceso al carrito. */
export function avisar(texto) {
  document.getElementById('aviso-texto').textContent = texto;
  aviso.classList.add('is-visible');
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.classList.remove('is-visible'), 3200);
}

window.addEventListener('carrito', pintar);
pintar();

// Si hay productos en el pedido, sus precios se ponen al día con el catálogo de Supabase
if (obtenerItems().length) catalogoEnVivo().then((c) => c && actualizarPrecios(c));

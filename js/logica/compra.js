// Botón de compra que se vuelve contador: «Agregar» pone una unidad en el pedido y desde ahí el mismo lugar
// muestra cuántas hay, con − y +. Lo que se ve es siempre lo que hay en el pedido (tarjetas, ficha y barra).
import { agregar, cambiarCantidad, cantidadDe, claveDe } from '../servicios/carrito.js';
import { avisar } from './carrito.js';

const enlazados = new Set();

/** Cambia el número con un pequeño giro hacia arriba o hacia abajo. */
function cambiarNumero(el, n) {
  const antes = Number(el.textContent) || 0;
  if (antes === n) return;
  el.textContent = n;
  if (!antes || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dir = n > antes ? 1 : -1;
  el.animate(
    [{ transform: `translateY(${dir * 70}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
    { duration: 240, easing: 'cubic-bezier(.2,.7,.2,1)' }
  );
}

function pintar(e) {
  const { raiz, articulo, alCambiar } = e;
  const a = articulo();
  const n = cantidadDe(claveDe(a.id, a.opciones));
  raiz.toggleAttribute('data-en-pedido', n > 0);
  raiz.querySelector('[data-agregar]').inert = n > 0;
  raiz.querySelector('[data-contador]').inert = n === 0;
  if (n) raiz.querySelectorAll('[data-numero]').forEach((el) => cambiarNumero(el, n));
  alCambiar?.(n, a);
}

addEventListener('carrito', () => {
  for (const e of enlazados) {
    if (e.raiz.isConnected) {
      e.montado = true;
      pintar(e);
    } else if (e.montado) enlazados.delete(e); // tarjeta que ya no está (filtros del catálogo)
  }
});

/**
 * raiz: elemento con [data-agregar] (botón) y [data-contador] (que trae [data-menos], [data-numero] y [data-mas]).
 * articulo(): lo que entra al pedido según lo elegido ahora: { id, nombre, imagen, precio, opciones }.
 * alCambiar(n, articulo): avisa cuántas unidades quedaron, para textos como el subtotal.
 * silencioso: sin el aviso de abajo (cuando el propio botón ya está abajo, como en la barra del celular).
 * Devuelve una función para volver a pintar (por ejemplo, cuando se elige otro tamaño).
 */
export function enlazarCompra(raiz, articulo, { alCambiar, silencioso = false } = {}) {
  const e = { raiz, articulo, alCambiar, montado: raiz.isConnected };
  enlazados.add(e);
  const clave = () => {
    const a = articulo();
    return claveDe(a.id, a.opciones);
  };
  raiz.querySelector('[data-agregar]').addEventListener('click', () => {
    const a = articulo();
    agregar(a);
    if (!silencioso) avisar(`${a.nombre} quedó en tu pedido`);
    raiz.querySelector('[data-mas]')?.focus({ preventScroll: true });
  });
  raiz.querySelector('[data-mas]').addEventListener('click', () => agregar(articulo()));
  raiz.querySelector('[data-menos]').addEventListener('click', () => {
    const c = clave();
    cambiarCantidad(c, cantidadDe(c) - 1);
    if (!cantidadDe(c)) raiz.querySelector('[data-agregar]').focus({ preventScroll: true });
  });
  pintar(e);
  return () => pintar(e);
}

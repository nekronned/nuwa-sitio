// Inicio: carrusel de vidrio con una escena de la naturaleza en cada tarjeta, y la sección de kits.
import { obtenerCatalogo } from '../servicios/api.js';
import { tarjetaProducto } from './tarjetas.js';
import { destacadosPrimero, mayorDescuento } from './util.js';
import { observarReveal } from './ui.js';

const carrusel = document.getElementById('carrusel');
const seccion = document.getElementById('productos');
const { productos, categorias } = await obtenerCatalogo();

// Tono de la luz y de la escena según el color del producto
const TONOS = { verde: '126 158 140', salvia: '146 172 182', arena: '220 170 118', rosa: '222 144 150' };
// Escena de cada producto: lluvia, neblina, sol, fuego... En el orden del carrusel ninguna se repite.
// Un producto nuevo toma la de su categoría (o la primera libre, para no repetir la de su vecino).
const ESCENAS = {
  'kit-para-empezar': 'piedras',
  'kit-esenciales-de-viaje': 'nubes',
  'kit-para-la-cartera': 'luciernagas',
  'crema-dental-dr-bronners': 'lluvia',
  'jabon-dr-bronners-almendra': 'burbujas',
  'jabon-liquido-dr-bronners-18-en-1': 'olas',
  'gel-dental-ninos-weleda': 'arcoiris',
  'balsamo-labial-weleda-everon': 'petalos',
  'skin-food-weleda': 'brote',
  'crema-manos-sin-perfume-weleda': 'neblina',
  'crema-manos-espino-amarillo-weleda': 'fuego',
  'protector-solar-badger-sport': 'sol',
  'protector-solar-badger-baby': 'amanecer',
  'desodorante-toms-sin-olor': 'brisa',
  'mini-desodorante-wild': 'cascada',
};
const POR_CATEGORIA = { kits: 'piedras', dental: 'lluvia', cuerpo: 'burbujas', manos: 'brote', labios: 'petalos', solar: 'sol' };
const DISPONIBLES = [...document.querySelectorAll('template[id^="escena-"]')].map((t) => t.id.slice(7));
const usadas = new Set();
function escenaDe(p, anterior) {
  let e = ESCENAS[p.id] || POR_CATEGORIA[p.categoria];
  if (!DISPONIBLES.includes(e) || e === anterior || usadas.has(e)) {
    e = DISPONIBLES.find((k) => !usadas.has(k) && k !== anterior) || DISPONIBLES.find((k) => k !== anterior);
  }
  usadas.add(e);
  return e;
}

// Primero lo que está en descuento (kits incluidos), luego los productos sueltos.
const lista = destacadosPrimero(productos).filter((p) => !p.kit || mayorDescuento(p) > 0);
const INICIAL = Math.min(1, lista.length - 1); // empieza en la segunda: hay tarjetas a ambos lados

// Piezas de cada tarjeta que se mueven, y lo último que se les escribió (para no repetir escrituras)
const piezas = [];
// Al abrir solo llevan escena las tarjetas que se ven; las demás la reciben con calma o cuando se acercan
const pendientes = new Set();
let serie = 0; // para nombrar los dibujos de cada escena copiada
let anterior = '';
const tarjetas = lista.map((p, i) => {
  const t = tarjetaProducto(p, categorias, i, 'plantilla-vidrio');
  t.style.setProperty('--tinte', TONOS[p.color] || TONOS.arena);
  anterior = escenaDe(p, anterior);
  t.dataset.escena = anterior;
  piezas.push({ paralaje: t.querySelector('[data-paralaje]'), brillo: t.querySelector('[data-brillo]'), inercia: [], escrito: {} });
  if (Math.abs(i - INICIAL) <= 1) ponerEscena(t, i);
  else pendientes.add(i);
  return t;
});

// Copia la escena en la tarjeta. Los dibujos de SVG que se repiten (lluvia, chorro, llama) se nombran con id:
// cada copia lleva el suyo para no chocar con otra.
function ponerEscena(t, i) {
  const plantilla = document.getElementById(`escena-${t.dataset.escena}`);
  if (!plantilla) return;
  const escena = plantilla.content.firstElementChild.cloneNode(true);
  serie += 1;
  escena.querySelectorAll('[id]').forEach((el) => {
    const id = `${el.id}-${serie}`;
    escena.querySelectorAll(`[fill="url(#${el.id})"]`).forEach((u) => u.setAttribute('fill', `url(#${id})`));
    el.id = id;
  });
  t.querySelector('.escena').append(escena);
  piezas[i].inercia = [...escena.querySelectorAll('[data-inercia]')];
}
function ponerPendiente(i) {
  if (pendientes.delete(i)) ponerEscena(tarjetas[i], i);
}
// Cada tarjeta va en una ranura quieta: la ranura es el «imán» del desplazamiento y la tarjeta se mueve adentro,
// así el carrusel siempre se detiene derecho aunque las tarjetas estén giradas.
const ranuras = tarjetas.map((t) => {
  const r = document.createElement('div');
  r.className = 'ranura relative flex w-[var(--w)] shrink-0 snap-center [perspective:1000px]';
  r.append(t);
  return r;
});
carrusel.append(...ranuras);
document.getElementById('kits-lista')?.append(...productos.filter((p) => p.kit).map((p, i) => tarjetaProducto(p, categorias, i)));
observarReveal(document);

// ---------------------------------------------------------------------------------------------------------
// Movimiento. El desplazamiento es el nativo del navegador (dedo, rueda, teclado e imán de cada ranura). En cada
// cuadro se mide qué tan lejos del centro está cada tarjeta: las de los lados se achican, se giran hacia el centro
// y bajan un poco, sin montarse nunca sobre la del centro. La del centro queda derecha y a tamaño real (foto nítida).
// Para que vaya fluido en cualquier celular, en cada cuadro solo se escribe el transform de cada tarjeta, y solo si
// cambió: nada de variables CSS que obliguen a recalcular cientos de piezas. El reflejo del vidrio, el paralaje de la
// foto y la barrita los mueve el navegador solo, pegados al desplazamiento (CSS con línea de tiempo de scroll); donde
// no se puede, se mueven desde aquí.
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const conMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const scrollNativo = CSS.supports?.('animation-timeline: view()') ?? false;
const barraNativa = CSS.supports?.('(animation-timeline: --a) and (timeline-scope: --a)') ?? false;
const luces = [...document.querySelectorAll('#carrusel-luz > span')];
const actual = document.getElementById('carrusel-actual');
const pista = document.getElementById('carrusel-pista');
const riel = document.getElementById('carrusel-riel');
const [flechaAnt, flechaSig] = ['ant', 'sig'].map((k) => document.querySelector(`[data-carrusel="${k}"]`));
const dosCifras = (n) => String(n).padStart(2, '0');
document.getElementById('carrusel-total').textContent = dosCifras(tarjetas.length);
document.getElementById('carrusel-pie').toggleAttribute('data-listo', tarjetas.length > 0);

const memoBarra = {};
function poner(el, propiedad, valor, memo, clave = propiedad) {
  if (!el || memo[clave] === valor) return;
  memo[clave] = valor;
  el.style[propiedad] = valor;
}

let centros = [];
let mitad = 0;
let paso = 1;
let ancho = 1;
let maximo = 0;
function medir() {
  centros = ranuras.map((r) => r.offsetLeft + r.offsetWidth / 2);
  mitad = carrusel.clientWidth / 2;
  ancho = ranuras[0]?.offsetWidth || 1;
  paso = ranuras.length > 1 ? centros[1] - centros[0] : ancho;
  maximo = carrusel.scrollWidth - carrusel.clientWidth;
  const anchoPulgar = Math.max(28, pista.clientWidth / Math.max(1, tarjetas.length));
  pista.style.setProperty('--pulgar', `${anchoPulgar.toFixed(1)}px`);
}

const suave = (t) => 1 - (1 - t) ** 3;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
let activo = -1;
let entrada = reducir ? 1 : 0; // 0 → 1 mientras las tarjetas suben a su lugar
let inicioEntrada = 0;
const inclinacion = { x: 0, y: 0, ox: 0, oy: 0 }; // con mouse: la tarjeta del centro sigue al puntero
const vaiven = { a: 0, v: 0 }; // la escena del centro se inclina al deslizar y se mece hasta quedar quieta
let velocidad = 0;
let xAnterior = null;
let cuadroAnterior = 0;

/** Pinta un cuadro. Devuelve true si todavía hay algo moviéndose (y hace falta otro cuadro). */
function pintar(ahora) {
  if (!centros.length) return false;
  const x = carrusel.scrollLeft;
  const dt = cuadroAnterior ? limitar(ahora - cuadroAnterior, 8, 64) : 16.7;
  cuadroAnterior = ahora;
  const v = xAnterior == null ? 0 : ((x - xAnterior) * 16.7) / dt; // píxeles por cuadro de 60 Hz
  xAnterior = x;
  velocidad += (v - velocidad) * 0.35;
  if (Math.abs(velocidad) < 0.02) velocidad = 0;

  // Resorte con algo de rebote: persigue la inclinación que pide la velocidad y luego se mece hasta quedar quieto
  const meta = reducir ? 0 : limitar(-velocidad * 0.75, -13, 13);
  vaiven.v += (meta - vaiven.a) * 0.07 - vaiven.v * 0.15;
  vaiven.a += vaiven.v;
  if (Math.abs(vaiven.a) < 0.05 && Math.abs(vaiven.v) < 0.05) vaiven.a = vaiven.v = 0;
  let sigue = vaiven.a !== 0 || velocidad !== 0;

  if (!reducir && inicioEntrada && entrada < 1) {
    entrada = Math.min(1, (ahora - inicioEntrada) / 1300);
    sigue = true;
  }
  inclinacion.x += (inclinacion.ox - inclinacion.x) * 0.14;
  inclinacion.y += (inclinacion.oy - inclinacion.y) * 0.14;
  if (Math.abs(inclinacion.ox - inclinacion.x) + Math.abs(inclinacion.oy - inclinacion.y) > 0.003) sigue = true;
  else {
    inclinacion.x = inclinacion.ox;
    inclinacion.y = inclinacion.oy;
  }

  const centro = x + mitad;
  const lejos = mitad / paso + 1.2; // más allá de esto no se ve: ni se pinta
  const inercia = reducir ? 0 : limitar(velocidad * 0.35, -7, 7); // al deslizar se inclinan un poco, como en el agua
  let cerca = 0;
  let menor = Infinity;
  for (let i = 0; i < tarjetas.length; i++) {
    const t = tarjetas[i];
    const { escrito, paralaje, brillo } = piezas[i];
    const d = (centros[i] - centro) / paso;
    const ad = Math.abs(d);
    if (ad < menor) {
      menor = ad;
      cerca = i;
    }
    // Las que quedan fuera de la vista ni se pintan ni mueven su reflejo
    const fuera = ad > lejos;
    if (escrito.fuera !== fuera) {
      escrito.fuera = fuera;
      t.style.visibility = fuera ? 'hidden' : '';
      t.toggleAttribute('data-lejos', fuera);
      if (!fuera) ponerPendiente(i);
    }
    if (fuera) continue;
    const a = limitar(d, -2.6, 2.6);
    const aa = Math.abs(a);

    // Llegada: la del centro ya está; las de los lados suben desde abajo, una detrás de otra
    const orden = Math.abs(i - Math.max(activo, 0));
    const e = entrada >= 1 || orden === 0 ? 1 : suave(limitar((entrada * 1300 - orden * 130) / 800, 0, 1));

    const escala = (1 - Math.min(aa, 1.6) * 0.12) * (0.9 + 0.1 * e);
    const giro = limitar(-a * 15, -24, 24) + inercia * Math.min(1, aa + 0.35);
    const fondo = -Math.min(aa, 2.5) * 70;
    const baja = Math.min(aa, 2.5) * 12 + (1 - e) * 90;
    const peso = conMouse && !reducir ? Math.max(0, 1 - aa) : 0; // cuánto le toca de la inclinación del mouse
    const inclina = peso > 0
      ? ` rotateX(${(-inclinacion.y * 6 * peso).toFixed(2)}deg) rotateY(${(inclinacion.x * 8 * peso).toFixed(2)}deg)`
      : '';
    poner(t, 'transform', `translate3d(0,${baja.toFixed(1)}px,${fondo.toFixed(1)}px) rotateY(${giro.toFixed(2)}deg)${inclina} scale(${escala.toFixed(3)})`, escrito);
    poner(t, 'opacity', (Math.max(0, aa <= 0.6 ? 1 : 1 - (aa - 0.6) * 0.42) * e).toFixed(3), escrito);
    poner(t, 'zIndex', String(100 - Math.round(aa * 10)), escrito);

    // Foto y reflejo: si el navegador no los mueve solo con el scroll, se mueven aquí. El mouse suma lo suyo aparte.
    if (!scrollNativo && !reducir) {
      poner(paralaje, 'transform', `translate3d(${(-a * 14).toFixed(1)}px,0,0)`, escrito, 'paralaje');
      poner(brillo, 'transform', `translate3d(${(-a * 0.57 * ancho).toFixed(1)}px,0,0)`, escrito, 'brillo');
    }
    if (conMouse) {
      poner(paralaje, 'translate', peso > 0 ? `${(-inclinacion.x * 10 * peso).toFixed(1)}px ${(-inclinacion.y * 8 * peso).toFixed(1)}px` : '', escrito, 'paralajeMouse');
      poner(brillo, 'translate', peso > 0 ? `${(inclinacion.x * 0.25 * peso * ancho).toFixed(1)}px 0` : '', escrito, 'brilloMouse');
    }
  }

  // La barrita sigue al desplazamiento (donde el navegador no la mueve solo)
  if (!barraNativa) poner(riel, 'transform', `translate3d(${(maximo > 0 ? limitar(x / maximo, 0, 1) * 100 : 0).toFixed(2)}%,0,0)`, memoBarra);

  if (cerca !== activo) {
    const antes = activo;
    activo = cerca;
    actual.textContent = dosCifras(activo + 1);
    if (antes >= 0 && !reducir) {
      const s = activo > antes ? 1 : -1;
      actual.animate([{ transform: `translateY(${s * 55}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.7,.2,1)' });
      // La escena que se va queda derecha
      piezas[antes].inercia.forEach((el, k) => poner(el, 'transform', '', piezas[antes].escrito, `inercia${k}`));
    }
    cambiarLuz(TONOS[lista[activo]?.color] || TONOS.arena);
    tarjetas.forEach((t, i) => t.toggleAttribute('data-activa', i === activo));
    flechaAnt.disabled = activo <= 0;
    flechaSig.disabled = activo >= tarjetas.length - 1;
  }

  // La escena del centro siente el movimiento: la lluvia y el viento se ladean, las olas se mecen
  if (!reducir && activo >= 0) {
    const { inercia: partes, escrito } = piezas[activo];
    partes.forEach((el, k) => {
      const valor = vaiven.a === 0 ? '' : el.dataset.inercia === 'giro'
        ? `rotate(${vaiven.a.toFixed(2)}deg)`
        : `skewX(${limitar(-vaiven.a * 0.6, -8, 8).toFixed(2)}deg)`;
      poner(el, 'transform', valor, escrito, `inercia${k}`);
    });
  }
  return sigue;
}

// La luz de atrás toma el color del producto del centro: se enciende una luz y se apaga la otra
let luzEncendida = 0;
let tonoLuz = '';
function cambiarLuz(tono) {
  if (tono === tonoLuz || luces.length < 2) return;
  tonoLuz = tono;
  luzEncendida = 1 - luzEncendida;
  luces[luzEncendida].style.color = `rgb(${tono})`;
  luces[luzEncendida].style.opacity = '.8';
  luces[1 - luzEncendida].style.opacity = '0';
}

let cuadro = 0;
const pedir = () => {
  cuadro ||= requestAnimationFrame((ahora) => {
    cuadro = 0;
    if (pintar(ahora)) pedir();
  });
};
carrusel.addEventListener('scroll', pedir, { passive: true });
new ResizeObserver(() => {
  medir();
  pedir();
}).observe(carrusel);
// Se mide y se ubica en el primer cuadro (antes de pintarlo): una sola pasada de diseño, sin salto visible
requestAnimationFrame((ahora) => {
  medir();
  carrusel.scrollLeft = centros[INICIAL] - mitad;
  pintar(ahora);
});

// La escena aparece cuando el carrusel se ve: primero la del centro y luego las vecinas
function llenar() {
  tarjetas.forEach((t, i) => {
    const orden = Math.abs(i - Math.max(activo, 0));
    if (reducir || orden > 4) t.toggleAttribute('data-lleno', true);
    else setTimeout(() => t.toggleAttribute('data-lleno', true), 220 + orden * 170);
  });
}

// Cuando la página ya cargó, las fotos y escenas del resto del carrusel se preparan en segundo plano, de a una
// y en los ratos libres: al deslizar ya están
const enCalma = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 80);
function ponerResto() {
  const [i] = pendientes;
  if (i == null) return;
  ponerPendiente(i);
  enCalma(ponerResto);
}
const pedirResto = () => {
  tarjetas.forEach((t) => {
    const img = t.querySelector('img[loading="lazy"]');
    if (img) img.loading = 'eager';
  });
  enCalma(ponerResto);
};
if (document.readyState === 'complete') setTimeout(pedirResto, 1200);
else addEventListener('load', () => setTimeout(pedirResto, 1200), { once: true });

function irA(i) {
  const destino = limitar(i, 0, tarjetas.length - 1);
  carrusel.scrollTo({ left: centros[destino] - mitad, behavior: reducir ? 'auto' : 'smooth' });
}

// Flechas, teclado y clic en una tarjeta de los lados: la traen al centro (la del centro abre el producto)
[flechaAnt, flechaSig].forEach((b) =>
  b.addEventListener('click', () => {
    ultimoGesto = performance.now();
    irA(activo + (b === flechaSig ? 1 : -1));
  })
);
carrusel.addEventListener('keydown', (e) => {
  if (e.target !== carrusel || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  e.preventDefault();
  irA(activo + (e.key === 'ArrowRight' ? 1 : -1));
});
carrusel.addEventListener('click', (e) => {
  const t = e.target.closest('.vidrio');
  const i = tarjetas.indexOf(t);
  if (i < 0 || i === activo) return;
  e.preventDefault();
  e.stopPropagation();
  irA(i);
}, true);

// Con mouse, la tarjeta del centro se inclina hacia el puntero y el reflejo del vidrio lo sigue
if (conMouse && !reducir) {
  carrusel.addEventListener('pointermove', (e) => {
    const r = tarjetas[activo]?.getBoundingClientRect();
    const dentro = r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    inclinacion.ox = dentro ? ((e.clientX - r.left) / r.width) * 2 - 1 : 0;
    inclinacion.oy = dentro ? ((e.clientY - r.top) / r.height) * 2 - 1 : 0;
    pedir();
  });
}

// Pasa solo, cada tanto, mientras se ve y nadie lo está usando; al llegar a un extremo cambia de sentido.
// Fuera de la pantalla todo se detiene (escenas y luces de fondo).
let visible = false;
let encima = false;
let ultimoGesto = -Infinity;
const gesto = () => (ultimoGesto = performance.now());
['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((ev) => carrusel.addEventListener(ev, gesto, { passive: true }));
carrusel.addEventListener('pointerenter', (e) => (encima = e.pointerType === 'mouse'));
carrusel.addEventListener('pointerleave', () => {
  encima = false;
  inclinacion.ox = inclinacion.oy = 0;
  pedir();
});
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  if (visible && !inicioEntrada) {
    inicioEntrada = performance.now();
    llenar();
    pedir();
  }
}, { threshold: 0.3 }).observe(carrusel);
new IntersectionObserver(([e]) => seccion.toggleAttribute('data-quieto', !e.isIntersecting)).observe(seccion);
let sentido = 1;
if (!reducir && tarjetas.length > 1) {
  setInterval(() => {
    const tapado = document.body.classList.contains('menu-abierto') || document.body.classList.contains('carrito-abierto');
    const ocupado = tapado || encima || document.hidden || carrusel.contains(document.activeElement) || performance.now() - ultimoGesto < 9000;
    if (!visible || ocupado) return;
    if (activo + sentido < 0 || activo + sentido >= tarjetas.length) sentido = -sentido; // ida y vuelta
    irA(activo + sentido);
  }, 5000);
}

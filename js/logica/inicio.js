// Inicio: carrusel de vidrio con agua viva adentro y la sección de kits.
import { obtenerCatalogo } from '../servicios/api.js';
import { tarjetaProducto } from './tarjetas.js';
import { destacadosPrimero, mayorDescuento } from './util.js';
import { observarReveal } from './ui.js';

const carrusel = document.getElementById('carrusel');
const { productos, categorias } = await obtenerCatalogo();

// Tono del agua y de la luz según el color del producto, y el elemento natural que vive en su vidrio
const TONOS = { verde: '126 158 140', salvia: '146 172 182', arena: '220 170 118', rosa: '222 144 150' };
const ELEMENTO = { cuerpo: 'agua', dental: 'agua', manos: 'hojas', labios: 'hojas', solar: 'sol', kits: 'piedras' };

// Primero lo que está en descuento (kits incluidos), luego los productos sueltos.
const lista = destacadosPrimero(productos).filter((p) => !p.kit || mayorDescuento(p) > 0);
const tarjetas = lista.map((p, i) => {
  const t = tarjetaProducto(p, categorias, i, 'plantilla-vidrio');
  t.style.setProperty('--tinte', TONOS[p.color] || TONOS.arena);
  t.dataset.elemento = ELEMENTO[p.categoria] || 'agua';
  return t;
});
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
// Movimiento. El desplazamiento es el nativo del navegador (dedo, rueda, teclado e imán de cada ranura); en cada
// cuadro se mide qué tan lejos del centro está cada tarjeta: las de los lados se achican, se giran hacia el centro
// y bajan un poco, sin montarse nunca sobre la del centro. La del centro queda derecha y a tamaño real (foto nítida).
// La velocidad mueve el agua de adentro: se inclina al deslizar y se mece hasta quedar quieta.
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const conMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const luz = document.getElementById('carrusel-luz');
const actual = document.getElementById('carrusel-actual');
const pista = document.getElementById('carrusel-pista');
const pulgar = document.getElementById('carrusel-pulgar');
const [flechaAnt, flechaSig] = ['ant', 'sig'].map((k) => document.querySelector(`[data-carrusel="${k}"]`));
const dosCifras = (n) => String(n).padStart(2, '0');
document.getElementById('carrusel-total').textContent = dosCifras(tarjetas.length);
document.getElementById('carrusel-pie').toggleAttribute('data-listo', tarjetas.length > 0);

let centros = [];
let mitad = 0;
let paso = 1;
let anchoPista = 0;
let anchoPulgar = 0;
function medir() {
  centros = ranuras.map((r) => r.offsetLeft + r.offsetWidth / 2);
  mitad = carrusel.clientWidth / 2;
  paso = ranuras.length > 1 ? centros[1] - centros[0] : ranuras[0]?.offsetWidth || 1;
  anchoPista = pista.clientWidth;
  anchoPulgar = Math.max(28, anchoPista / Math.max(1, tarjetas.length));
  pulgar.style.width = `${anchoPulgar}px`;
}

const suave = (t) => 1 - (1 - t) ** 3;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
let activo = -1;
let entrada = reducir ? 1 : 0; // 0 → 1 mientras las tarjetas suben a su lugar
let inicioEntrada = 0;
const inclinacion = { x: 0, y: 0, ox: 0, oy: 0 }; // con mouse: la tarjeta del centro sigue al puntero
const agua = { a: 0, v: 0 }; // inclinación del agua (grados) y su velocidad: un resorte con algo de rebote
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

  // El agua persigue la inclinación que pide la velocidad y luego se mece hasta quedar quieta
  const meta = reducir ? 0 : limitar(-velocidad * 0.75, -13, 13);
  agua.v += (meta - agua.a) * 0.07 - agua.v * 0.15;
  agua.a += agua.v;
  if (Math.abs(agua.a) < 0.02 && Math.abs(agua.v) < 0.02) agua.a = agua.v = 0;
  carrusel.style.setProperty('--inclina', `${agua.a.toFixed(2)}deg`);
  let sigue = agua.a !== 0 || velocidad !== 0;

  if (!reducir && inicioEntrada && entrada < 1) {
    entrada = Math.min(1, (ahora - inicioEntrada) / 1300);
    sigue = true;
  }
  inclinacion.x += (inclinacion.ox - inclinacion.x) * 0.14;
  inclinacion.y += (inclinacion.oy - inclinacion.y) * 0.14;
  if (Math.abs(inclinacion.ox - inclinacion.x) + Math.abs(inclinacion.oy - inclinacion.y) > 0.003) sigue = true;

  const centro = x + mitad;
  const lejos = mitad / paso + 1.2; // más allá de esto no se ve: ni se pinta
  const inercia = reducir ? 0 : limitar(velocidad * 0.35, -7, 7); // al deslizar se inclinan un poco, como en el agua
  let cerca = 0;
  let menor = Infinity;
  tarjetas.forEach((t, i) => {
    const d = (centros[i] - centro) / paso;
    const ad = Math.abs(d);
    if (ad < menor) {
      menor = ad;
      cerca = i;
    }
    if (ad > lejos) {
      t.style.visibility = 'hidden';
      t.toggleAttribute('data-cerca', false);
      return;
    }
    t.style.visibility = '';
    const a = limitar(d, -2.6, 2.6);
    const aa = Math.abs(a);

    // Llegada: la del centro ya está; las de los lados suben desde abajo, una detrás de otra
    const orden = Math.abs(i - Math.max(activo, 0));
    const e = entrada >= 1 || orden === 0 ? 1 : suave(limitar((entrada * 1300 - orden * 130) / 800, 0, 1));

    const escala = (1 - Math.min(aa, 1.6) * 0.12) * (0.9 + 0.1 * e);
    const giro = limitar(-a * 15, -24, 24) + inercia * Math.min(1, aa + 0.35);
    const fondo = -Math.min(aa, 2.5) * 70;
    const baja = Math.min(aa, 2.5) * 12 + (1 - e) * 90;
    const peso = Math.max(0, 1 - aa); // cuánto le toca a esta tarjeta la inclinación del mouse
    const inclina = peso > 0 && conMouse && !reducir
      ? ` rotateX(${(-inclinacion.y * 6 * peso).toFixed(2)}deg) rotateY(${(inclinacion.x * 8 * peso).toFixed(2)}deg)`
      : '';
    t.style.transform = `translate3d(0,${baja.toFixed(1)}px,${fondo.toFixed(1)}px) rotateY(${giro.toFixed(2)}deg)${inclina} scale(${escala.toFixed(4)})`;
    t.style.opacity = String(Math.max(0, aa <= 0.6 ? 1 : 1 - (aa - 0.6) * 0.42) * e);
    t.style.zIndex = String(100 - Math.round(aa * 10));
    t.style.setProperty('--d', a.toFixed(3));
    t.style.setProperty('--brillo', (a * 0.85 - inclinacion.x * peso * 0.6).toFixed(3));
    if (peso > 0 || t.style.getPropertyValue('--px')) {
      t.style.setProperty('--px', `${(-inclinacion.x * 10 * peso).toFixed(1)}px`);
      t.style.setProperty('--py', `${(-inclinacion.y * 8 * peso).toFixed(1)}px`);
    }
    t.toggleAttribute('data-cerca', aa < 1.6);
  });

  // La barrita sigue al desplazamiento exacto de este cuadro y se estira un poco con la velocidad, como una gota
  const max = carrusel.scrollWidth - carrusel.clientWidth;
  const avance = max > 0 ? limitar(x / max, 0, 1) : 0;
  const estira = 1 + Math.min(Math.abs(velocidad) / 22, 0.9);
  pulgar.style.transform = `translate3d(${(avance * (anchoPista - anchoPulgar)).toFixed(1)}px,0,0) scaleX(${estira.toFixed(3)})`;

  if (cerca !== activo) {
    const antes = activo;
    activo = cerca;
    actual.textContent = dosCifras(activo + 1);
    if (antes >= 0 && !reducir) {
      const s = activo > antes ? 1 : -1;
      actual.animate([{ transform: `translateY(${s * 60}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    luz.style.color = `rgb(${TONOS[lista[activo]?.color] || TONOS.arena})`;
    tarjetas.forEach((t, i) => t.toggleAttribute('data-activa', i === activo));
    flechaAnt.disabled = activo <= 0;
    flechaSig.disabled = activo >= tarjetas.length - 1;
  }
  return sigue;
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
medir();
const INICIAL = Math.min(1, tarjetas.length - 1);
carrusel.scrollLeft = centros[INICIAL] - mitad; // empieza en la segunda: hay tarjetas a ambos lados
pintar(performance.now());

// El agua se llena cuando el carrusel aparece: primero la del centro y luego las vecinas
function llenar() {
  tarjetas.forEach((t, i) => {
    const orden = Math.abs(i - Math.max(activo, 0));
    if (reducir || orden > 4) t.toggleAttribute('data-lleno', true);
    else setTimeout(() => t.toggleAttribute('data-lleno', true), 220 + orden * 170);
  });
}

// Cuando la página ya cargó, las fotos del resto del carrusel se piden en segundo plano: al deslizar ya están
const pedirResto = () => tarjetas.forEach((t) => {
  const img = t.querySelector('img[loading="lazy"]');
  if (img) img.loading = 'eager';
});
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

// Pasa solo, cada tanto, mientras se ve y nadie lo está usando; al llegar a un extremo cambia de sentido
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

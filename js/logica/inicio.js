// Inicio: carrusel 3D de vidrio con el portafolio y sección de kits.
import { obtenerCatalogo } from '../servicios/api.js';
import { tarjetaProducto } from './tarjetas.js';
import { destacadosPrimero, mayorDescuento } from './util.js';
import { observarReveal } from './ui.js';

const carrusel = document.getElementById('carrusel');
const { productos, categorias } = await obtenerCatalogo();

// Primero lo que está en descuento (kits incluidos), luego los productos sueltos.
const lista = destacadosPrimero(productos).filter((p) => !p.kit || mayorDescuento(p) > 0);
const tarjetas = lista.map((p, i) => tarjetaProducto(p, categorias, i, 'plantilla-vidrio'));
carrusel.append(...tarjetas);
document.getElementById('kits-lista')?.append(...productos.filter((p) => p.kit).map((p, i) => tarjetaProducto(p, categorias, i)));
observarReveal(document);

// ---------------------------------------------------------------------------------------------------------
// Carrusel. El desplazamiento es el nativo del navegador (dedo, rueda, teclado y el «imán» de cada tarjeta);
// en cada cuadro se calcula qué tan lejos del centro está cada tarjeta y con eso se gira, se aleja y se
// apaga en 3D. La del centro queda derecha y a tamaño real, para que la foto se vea nítida.
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const conMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const TONOS = { verde: '126 158 140', salvia: '146 172 182', arena: '220 170 118', rosa: '222 144 150' };
const luz = document.getElementById('carrusel-luz');
const actual = document.getElementById('carrusel-actual');
const pista = document.getElementById('carrusel-pista');
const pulgar = document.getElementById('carrusel-pulgar');
const dosCifras = (n) => String(n).padStart(2, '0');
document.getElementById('carrusel-total').textContent = dosCifras(tarjetas.length);

// El «imán» de cada tarjeta va en una marca invisible que no gira: el navegador mide el imán con la caja ya
// transformada en 3D y, si fuera la tarjeta misma, el carrusel podría quedar detenido a mitad de camino.
const imanes = tarjetas.map(() => {
  const m = document.createElement('span');
  m.setAttribute('aria-hidden', 'true');
  m.className = 'pointer-events-none absolute top-0 h-px snap-center';
  return m;
});
carrusel.append(...imanes);

let centros = [];
let mitad = 0;
let paso = 1;
let ancho = 1;
let anchoPista = 0;
let anchoPulgar = 0;
function medir() {
  centros = tarjetas.map((t, i) => {
    imanes[i].style.left = `${t.offsetLeft}px`;
    imanes[i].style.width = `${t.offsetWidth}px`;
    return t.offsetLeft + t.offsetWidth / 2;
  });
  mitad = carrusel.clientWidth / 2;
  ancho = tarjetas[0]?.offsetWidth || 1;
  paso = tarjetas.length > 1 ? centros[1] - centros[0] : ancho;
  anchoPista = pista.clientWidth;
  anchoPulgar = Math.max(26, anchoPista / Math.max(1, tarjetas.length));
  pulgar.style.width = `${anchoPulgar}px`;
}

const suave = (t) => 1 - (1 - t) ** 3;
let activo = -1;
let entrada = reducir ? 1 : 0; // 0 → 1 mientras las tarjetas llegan desde el fondo
let inicioEntrada = 0;
const inclinacion = { x: 0, y: 0, ox: 0, oy: 0 }; // con mouse: la tarjeta del centro sigue al puntero

/** Pinta un cuadro. Devuelve true si todavía hay algo animándose (y hace falta otro cuadro). */
function pintar(ahora) {
  if (!centros.length) return false;
  const x = carrusel.scrollLeft + mitad;
  const angosto = ancho < 260;
  let sigue = false;

  if (!reducir && inicioEntrada && entrada < 1) {
    entrada = Math.min(1, (ahora - inicioEntrada) / 1100);
    sigue = true;
  }
  inclinacion.x += (inclinacion.ox - inclinacion.x) * 0.14;
  inclinacion.y += (inclinacion.oy - inclinacion.y) * 0.14;
  if (Math.abs(inclinacion.ox - inclinacion.x) + Math.abs(inclinacion.oy - inclinacion.y) > 0.003) sigue = true;

  let cerca = 0;
  let menor = Infinity;
  tarjetas.forEach((t, i) => {
    const d = (centros[i] - x) / paso;
    const ad = Math.abs(d);
    if (ad < menor) {
      menor = ad;
      cerca = i;
    }
    const a = Math.max(-3.4, Math.min(3.4, d));
    const aa = Math.abs(a);
    const s = Math.sign(a);
    if (aa > (angosto ? 2.6 : 3.3)) {
      t.style.visibility = 'hidden';
      return;
    }
    t.style.visibility = '';

    // Llegada: primero la del centro y luego las de los lados, desde el fondo
    const orden = Math.abs(i - Math.max(activo, 0));
    const e = entrada >= 1 || orden === 0 ? 1 : suave(Math.max(0, Math.min(1, (entrada * 1100 - orden * 110) / 700)));

    const giro = s * (Math.min(aa, 1) * 38 + Math.max(0, Math.min(aa - 1, 1.6)) * 9);
    const fondo = -Math.min(aa, 3) * (angosto ? 120 : 150) - (1 - e) * 460;
    const acerca = -s * (Math.min(aa, 1) * ancho * (angosto ? 0.3 : 0.2) + Math.max(0, aa - 1) * ancho * (angosto ? 0.52 : 0.36));
    const escala = 1 - Math.min(aa, 2.6) * 0.035;
    const peso = Math.max(0, 1 - aa); // cuánto le toca a esta tarjeta la inclinación del mouse
    const inclina = peso > 0 && conMouse && !reducir
      ? ` rotateX(${(-inclinacion.y * 7 * peso).toFixed(2)}deg) rotateY(${(inclinacion.x * 9 * peso).toFixed(2)}deg)`
      : '';
    t.style.transform = `translate3d(${acerca.toFixed(1)}px,0,${fondo.toFixed(1)}px) rotateY(${(-giro).toFixed(2)}deg)${inclina} scale(${escala.toFixed(4)})`;
    const lejos = angosto ? 1.5 : 2.2;
    t.style.opacity = String(Math.max(0, aa <= lejos ? 1 : 1 - (aa - lejos) / (angosto ? 0.9 : 1.1)) * e);
    t.style.zIndex = String(100 - Math.round(aa * 10));
    t.style.setProperty('--brillo', (a * 0.85 - inclinacion.x * peso * 0.6).toFixed(3));
    if (peso > 0 || t.style.getPropertyValue('--px')) {
      t.style.setProperty('--px', `${(-inclinacion.x * 10 * peso).toFixed(1)}px`);
      t.style.setProperty('--py', `${(-inclinacion.y * 8 * peso).toFixed(1)}px`);
    }
  });

  // La barrita sigue al desplazamiento exacto de este cuadro (sin transiciones que la hagan ir detrás)
  const max = carrusel.scrollWidth - carrusel.clientWidth;
  const avance = max > 0 ? Math.min(1, Math.max(0, carrusel.scrollLeft / max)) : 0;
  pulgar.style.transform = `translate3d(${(avance * (anchoPista - anchoPulgar)).toFixed(1)}px,0,0)`;

  if (cerca !== activo) {
    activo = cerca;
    actual.textContent = dosCifras(activo + 1);
    luz.style.color = `rgb(${TONOS[lista[activo]?.color] || TONOS.arena})`;
    tarjetas.forEach((t, i) => t.toggleAttribute('data-activa', i === activo));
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

// Cuando la página ya cargó, las fotos del resto del carrusel se piden en segundo plano: al deslizar ya están
const pedirResto = () => tarjetas.forEach((t) => {
  const img = t.querySelector('img[loading="lazy"]');
  if (img) img.loading = 'eager';
});
if (document.readyState === 'complete') setTimeout(pedirResto, 1200);
else addEventListener('load', () => setTimeout(pedirResto, 1200), { once: true });

function irA(i) {
  const destino = Math.max(0, Math.min(tarjetas.length - 1, i));
  carrusel.scrollTo({ left: centros[destino] - mitad, behavior: reducir ? 'auto' : 'smooth' });
}

// Flechas, teclado y clic en una tarjeta de los lados: la traen al centro (la del centro abre el producto)
document.querySelectorAll('[data-carrusel]').forEach((b) =>
  b.addEventListener('click', () => {
    ultimoGesto = performance.now();
    irA(activo + (b.dataset.carrusel === 'sig' ? 1 : -1));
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
    pedir();
  }
}, { threshold: 0.3 }).observe(carrusel);
let sentido = 1;
if (!reducir && tarjetas.length > 1) {
  setInterval(() => {
    const ocupado = encima || document.hidden || carrusel.contains(document.activeElement) || performance.now() - ultimoGesto < 9000;
    if (!visible || ocupado) return;
    if (activo + sentido < 0 || activo + sentido >= tarjetas.length) sentido = -sentido; // ida y vuelta
    irA(activo + sentido);
  }, 4600);
}

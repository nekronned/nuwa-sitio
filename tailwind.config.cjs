/** Tailwind de Nuwa: colores y tipografías del manual de marca.
 *  Los colores salen de variables CSS (assets/css/entrada.css) para que el sitio
 *  la paleta se ajuste en un solo lugar. */
const plugin = require('tailwindcss/plugin');
const c = (nombre) => `rgb(var(--c-${nombre}) / <alpha-value>)`;

module.exports = {
  content: ['./*.html', './js/**/*.js'],
  // En celular el «hover» queda pegado después de tocar: los efectos de hover solo donde hay mouse
  future: { hoverOnlyWhenSupported: true },
  darkMode: 'class', // el sitio usa solo los colores del manual, sin modo oscuro
  theme: {
    extend: {
      colors: {
        terracota: c('terracota'),
        arcilla: c('arcilla'),
        marfil: c('marfil'), // fondo de página
        crema: c('crema'), // superficies elevadas
        verde: c('verde'), // tinta principal
        salvia: c('salvia'),
        tierra: c('tierra'),
        bosque: c('bosque'), // verde de marca para bloques oscuros (siempre oscuro)
        hueso: c('hueso'), // texto sobre bloques de color (siempre claro)
        tinta: { tierra: c('tinta-tierra'), malva: c('tinta-malva') },
        sello: { verde: '#566B57', azul: '#567690', cafe: '#A07058', malva: c('malva') },
      },
      fontFamily: {
        logo: ['"Instrument Serif"', 'Georgia', 'serif'],
        titulo: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        impacto: ['"Climate Crisis"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Formas de piedra: contornos suaves e irregulares, como las piedras apiladas del manual
        piedra: '62% 38% 54% 46% / 55% 45% 55% 45%',
        'piedra-2': '45% 55% 40% 60% / 60% 50% 50% 40%',
        'piedra-3': '55% 45% 60% 40% / 45% 60% 40% 55%',
      },
      transitionTimingFunction: { suave: 'cubic-bezier(.2,.7,.2,1)' },
      keyframes: {
        trazo: { from: { strokeDashoffset: '1' }, to: { strokeDashoffset: '0' } },
        girar: { to: { transform: 'rotate(360deg)' } },
        aparecer: { from: { opacity: '0', transform: 'translateY(6px) scale(.96)' }, to: { opacity: '1', transform: 'none' } },
        // Luz de color detrás del carrusel de vidrio
        deriva: { from: { transform: 'translate3d(-7%,-5%,0) scale(1)' }, to: { transform: 'translate3d(8%,7%,0) scale(1.14)' } },
        // Sombras de hojas movidas por la brisa
        brisa: { from: { transform: 'rotate(-2.5deg) translate3d(0,0,0)' }, to: { transform: 'rotate(2deg) translate3d(2%,1.5%,0)' } },
        // Agua dentro del vidrio: olas que corren, burbujas que suben, gotas que caen, hojas que flotan
        ola: { from: { transform: 'translate3d(0,0,0)' }, to: { transform: 'translate3d(-50%,0,0)' } },
        burbuja: {
          '0%': { transform: 'translate3d(0,0,0) scale(.35)', opacity: '0' },
          '14%': { opacity: '.9' },
          '55%': { transform: 'translate3d(5px,calc(var(--sube,-10rem)*.55),0) scale(.8)' },
          '100%': { transform: 'translate3d(-3px,var(--sube,-10rem),0) scale(1)', opacity: '0' },
        },
        gota: {
          '0%': { transform: 'translate3d(0,-1.4rem,0) scale(.5,.8)', opacity: '0' },
          '6%': { opacity: '.95' },
          '22%': { transform: 'translate3d(0,0,0) scale(.85,1.15)', opacity: '.95' },
          '25%, 100%': { transform: 'translate3d(0,.3rem,0) scale(.3)', opacity: '0' },
        },
        onda: { '0%, 22%': { transform: 'scale(.15)', opacity: '0' }, '26%': { opacity: '.85' }, '75%, 100%': { transform: 'scale(1.5)', opacity: '0' } },
        flota: { '0%, 100%': { transform: 'translate3d(0,0,0) rotate(-9deg)' }, '50%': { transform: 'translate3d(4px,3px,0) rotate(11deg)' } },
        destello: { '0%, 100%': { transform: 'scale(.2) rotate(0deg)', opacity: '0' }, '45%': { transform: 'scale(1) rotate(45deg)', opacity: '1' } },
        reflejo: { '0%, 100%': { transform: 'scaleX(.3)', opacity: '0' }, '50%': { transform: 'scaleX(1)', opacity: '.9' } },
        equilibrio: { '0%, 100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
        respira: { '0%, 100%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(0,-5px,0)' } },
        // Gotitas que saltan cuando la gota toca el agua (mismo ciclo que «gota»)
        salpica: {
          '0%, 21%': { transform: 'translate3d(0,0,0) scale(.4)', opacity: '0' },
          '23%': { opacity: '1' },
          '31%': { transform: 'translate3d(var(--sx,6px),-9px,0) scale(1)', opacity: '1' },
          '42%, 100%': { transform: 'translate3d(calc(var(--sx,6px)*1.7),3px,0) scale(.4)', opacity: '0' },
        },
        // Una hoja que la brisa lleva de un lado al otro del agua
        travesia: { from: { transform: 'translate3d(12%,0,0)' }, to: { transform: 'translate3d(88%,0,0)' } },
        // Rayos de sol que entran al agua y titilan
        rayos: { '0%, 100%': { transform: 'skewX(-6deg) translate3d(-4%,0,0)', opacity: '.45' }, '50%': { transform: 'skewX(5deg) translate3d(4%,0,0)', opacity: '.95' } },
        // Luz que se mueve bajo la superficie
        luzagua: { '0%, 100%': { transform: 'translate3d(-14%,0,0) scale(1,.8)', opacity: '.35' }, '50%': { transform: 'translate3d(14%,5px,0) scale(1.2,1)', opacity: '.85' } },
        // ---- Escenas del carrusel: una por producto. Todo es transform y opacity (lo mueve la tarjeta gráfica).
        // Lluvia: el dibujo de gotas se repite cada 84 y 60 px, así que correrlo esa distancia da la vuelta sin salto
        lluvia: { to: { transform: 'translate3d(0,84px,0)' } },
        'lluvia-lejos': { to: { transform: 'translate3d(0,60px,0)' } },
        // Gotas pegadas al vidrio: esperan, resbalan y se secan
        resbala: {
          '0%': { transform: 'translate3d(0,0,0) scale(.6)', opacity: '0' },
          '8%, 35%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '1' },
          '85%': { transform: 'translate3d(0,64px,0) scale(.9,1.1)', opacity: '1' },
          '100%': { transform: 'translate3d(0,72px,0) scale(.7)', opacity: '0' },
        },
        // Neblina que se corre entre los pinos
        neblina: { from: { transform: 'translate3d(-14%,0,0)' }, to: { transform: 'translate3d(10%,0,0)' } },
        // Sol que palpita, motas de luz que suben y un amanecer que sube y baja
        late: { '0%, 100%': { transform: 'scale(1)', opacity: '.8' }, '50%': { transform: 'scale(1.1)', opacity: '1' } },
        mota: {
          '0%': { transform: 'translate3d(0,0,0)', opacity: '0' },
          '20%': { opacity: '.9' },
          '100%': { transform: 'translate3d(var(--dx,6px),-90px,0)', opacity: '0' },
        },
        amanece: { from: { transform: 'translate3d(0,30px,0)' }, to: { transform: 'translate3d(0,-4px,0)' } },
        planea: {
          '0%': { transform: 'translate3d(-30px,0,0)' },
          '25%': { transform: 'translate3d(60px,-6px,0)' },
          '50%': { transform: 'translate3d(150px,2px,0)' },
          '75%': { transform: 'translate3d(240px,-5px,0)' },
          '100%': { transform: 'translate3d(320px,0,0)' },
        },
        aletea: { '0%, 100%': { transform: 'scaleY(1)' }, '50%': { transform: 'scaleY(.35)' } },
        // Brisa: ráfagas que cruzan, hojas que vuelan y pasto que se mece
        rafaga: {
          '0%': { transform: 'translate3d(-70%,0,0)', opacity: '0' },
          '25%': { opacity: '.95' },
          '75%': { opacity: '.8' },
          '100%': { transform: 'translate3d(70%,0,0)', opacity: '0' },
        },
        vuela: {
          '0%': { transform: 'translate3d(-40px,0,0) rotate(0deg)' },
          '25%': { transform: 'translate3d(60px,-14px,0) rotate(110deg)' },
          '50%': { transform: 'translate3d(150px,6px,0) rotate(200deg)' },
          '75%': { transform: 'translate3d(240px,-10px,0) rotate(310deg)' },
          '100%': { transform: 'translate3d(330px,4px,0) rotate(400deg)' },
        },
        mece: { '0%, 100%': { transform: 'skewX(-5deg)' }, '50%': { transform: 'skewX(6deg)' } },
        // Fuego: brasas que respiran, llama que titila y chispas que suben
        brasa: { '0%, 100%': { transform: 'scale(1)', opacity: '.75' }, '40%': { transform: 'scale(1.06)', opacity: '1' }, '70%': { transform: 'scale(.97)', opacity: '.82' } },
        llama: {
          '0%, 100%': { transform: 'scale(1,1) skewX(0deg)' },
          '25%': { transform: 'scale(.95,1.07) skewX(-3deg)' },
          '50%': { transform: 'scale(1.05,.94) skewX(2deg)' },
          '75%': { transform: 'scale(.98,1.04) skewX(-1deg)' },
        },
        chispa: {
          '0%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translate3d(var(--dx,6px),-150px,0) scale(.4)', opacity: '0' },
        },
        // Un brote que crece y abre sus hojas; una flor que se abre
        crece: { from: { transform: 'scaleY(0)' }, to: { transform: 'scaleY(1)' } },
        abre: { from: { transform: 'scale(0) rotate(-30deg)' }, to: { transform: 'scale(1) rotate(0deg)' } },
        florece: { from: { transform: 'scale(0) rotate(-40deg)' }, to: { transform: 'scale(1) rotate(0deg)' } },
        // Una hoja seca que cae despacio junto a las piedras
        cae: {
          '0%': { transform: 'translate3d(0,-20px,0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '50%': { transform: 'translate3d(-24px,60px,0) rotate(160deg)' },
          '88%': { opacity: '1' },
          '100%': { transform: 'translate3d(10px,130px,0) rotate(300deg)', opacity: '0' },
        },
        // Pompas de jabón que suben bailando y se revientan
        pompa: {
          '0%': { transform: 'translate3d(0,0,0) scale(.4)', opacity: '0' },
          '10%': { transform: 'translate3d(2px,calc(var(--sube,-15rem)*.08),0) scale(1)', opacity: '1' },
          '35%': { transform: 'translate3d(9px,calc(var(--sube,-15rem)*.35),0) scale(1)' },
          '65%': { transform: 'translate3d(-8px,calc(var(--sube,-15rem)*.65),0) scale(1)' },
          '92%': { transform: 'translate3d(4px,calc(var(--sube,-15rem)*.92),0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate3d(4px,var(--sube,-15rem),0) scale(1.35)', opacity: '0' },
        },
        // Pétalos que caen girando
        petalo: {
          '0%': { transform: 'translate3d(0,0,0) rotate(0deg)', opacity: '0' },
          '8%': { opacity: '.95' },
          '25%': { transform: 'translate3d(16px,140px,0) rotate(90deg)' },
          '50%': { transform: 'translate3d(-10px,280px,0) rotate(180deg)' },
          '75%': { transform: 'translate3d(14px,420px,0) rotate(280deg)' },
          '92%': { opacity: '.95' },
          '100%': { transform: 'translate3d(-4px,560px,0) rotate(360deg)', opacity: '0' },
        },
        arcoiris: { '0%, 100%': { opacity: '.5' }, '50%': { opacity: '.9' } },
        // Nubes que pasan y un avión de papel
        boya: { '0%, 100%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(5px,-3px,0)' } },
        nube: { from: { transform: 'translate3d(300px,0,0)' }, to: { transform: 'translate3d(-90px,0,0)' } },
        avion: {
          '0%': { transform: 'translate3d(-40px,10px,0) rotate(6deg)' },
          '25%': { transform: 'translate3d(50px,-8px,0) rotate(-8deg)' },
          '50%': { transform: 'translate3d(140px,6px,0) rotate(8deg)' },
          '75%': { transform: 'translate3d(230px,-10px,0) rotate(-6deg)' },
          '100%': { transform: 'translate3d(320px,4px,0) rotate(4deg)' },
        },
        // Luciérnagas que pasean y titilan
        luciernaga: {
          '0%, 100%': { transform: 'translate3d(0,0,0)', opacity: '.2' },
          '20%': { transform: 'translate3d(10px,-12px,0)', opacity: '1' },
          '40%': { transform: 'translate3d(18px,-4px,0)', opacity: '.4' },
          '60%': { transform: 'translate3d(6px,-18px,0)', opacity: '1' },
          '80%': { transform: 'translate3d(-6px,-8px,0)', opacity: '.3' },
        },
        // Cascada: el chorro se repite cada 48 px; abajo, bruma
        cascada: { to: { transform: 'translate3d(0,48px,0)' } },
        bruma: { '0%, 100%': { transform: 'scale(.9)', opacity: '.6' }, '50%': { transform: 'scale(1.1)', opacity: '1' } },
      },
      animation: {
        trazo: 'trazo 1.6s ease-out forwards',
        girar: 'girar 40s linear infinite',
        aparecer: 'aparecer .35s cubic-bezier(.2,.7,.2,1) both',
      },
    },
  },
  plugins: [
    // Estados que el JS activa con una sola clase; los estilos quedan en el HTML.
    plugin(({ addVariant }) => {
      addVariant('revealed', '&.is-revealed');
      addVariant('scrolled', '.is-scrolled &');
      addVariant('menu-open', '.menu-abierto &');
      addVariant('carrito-open', '.carrito-abierto &');
      addVariant('activo', '&[aria-current="page"]');
      addVariant('pressed', '&[aria-pressed="true"]');
      addVariant('vacio', '[data-vacio] &');
    }),
  ],
};

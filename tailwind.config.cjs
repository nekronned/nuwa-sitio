/** Tailwind de Nuwa: colores y tipografías del manual de marca.
 *  Los colores salen de variables CSS (assets/css/entrada.css) para que el sitio
 *  la paleta se ajuste en un solo lugar. */
const plugin = require('tailwindcss/plugin');
const c = (nombre) => `rgb(var(--c-${nombre}) / <alpha-value>)`;

module.exports = {
  content: ['./*.html', './js/**/*.js'],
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

// Catálogo Nuwa: COPIA DE RESPALDO.
// Los precios, descuentos y productos se editan en Supabase (proyecto «nuwa», tablas productos,
// variantes, kit_contenido y categorias). Esta copia solo se usa si Supabase no responde.
// Basado en "Breves descripciones_Productos Nuwa.docx" y en la revisión del 11.12.2026 (kits, sabores, fotos).
// precio en pesos colombianos; null = "Consultar precio".
// opciones: variantes que elige el cliente (tamaño, aroma, sabor). Si un valor trae precio, reemplaza al precio base.
// kit: { contenido: [{ nombre, precio, categoria }] }. precioRegular = suma de los productos por separado.

export const categorias = [
  { id: 'kits', nombre: 'Kits', icono: '/assets/img/recursos/piedras.png' },
  { id: 'dental', nombre: 'Cuidado dental', icono: '/assets/img/recursos/molecula.png' },
  { id: 'cuerpo', nombre: 'Cuerpo', icono: '/assets/img/recursos/hoja-2.png' },
  { id: 'manos', nombre: 'Manos', icono: '/assets/img/recursos/hoja-1.png' },
  { id: 'labios', nombre: 'Labios', icono: '/assets/img/recursos/hoja-2.png' },
  { id: 'solar', nombre: 'Protección solar', icono: '/assets/img/recursos/piedras.png' },
];

// Sellos de verificación Nuwa (manual de marca): uno para productos y tres para empresas.
export const sellos = {
  'libre-disruptores': { tipo: 'producto', nombre: 'Producto libre de disruptores', img: '/assets/img/sellos/libre-disruptores-verde.png' },
  'b-corp': { tipo: 'empresa', nombre: 'Empresa certificada con impacto positivo a la sociedad y al medio ambiente', corto: 'B Corp', img: '/assets/img/sellos/b-corp-verde.png' },
  'practicas-laborales': { tipo: 'empresa', nombre: 'Empresa con prácticas laborales responsables', corto: 'Prácticas laborales responsables', img: '/assets/img/sellos/practicas-laborales-verde.png' },
  mujeres: { tipo: 'empresa', nombre: 'Empresa creada y liderada por mujeres', corto: 'Liderada por mujeres', img: '/assets/img/sellos/mujeres-verde.png' },
};

export const productos = [
  {
    "id": "crema-dental-dr-bronners",
    "nombre": "Crema dental Dr. Bronner's",
    "marca": "Dr. Bronner's",
    "categoria": "dental",
    "ninos": false,
    "precio": 38000,
    "descripcion": "Crema dental de 140 g en sabor menta o hierbabuena, con aceite de coco, aloe vera y aceites esenciales puros. Refresca el aliento y ayuda a eliminar la placa, sin lauril sulfato de sodio ni flúor. Vegana, con al menos 70% de ingredientes orgánicos certificados.",
    "caracteristicas": [
      "Sin flúor",
      "Sin lauril sulfato de sodio",
      "Vegana",
      "70 % orgánico certificado"
    ],
    "opciones": [
      {
        "nombre": "Sabor",
        "valores": [
          {
            "etiqueta": "Menta"
          },
          {
            "etiqueta": "Hierbabuena"
          }
        ]
      }
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/crema-dental-dr-bronners.webp",
      "/assets/img/productos/crema-dental-dr-bronners-2.webp"
    ],
    "color": "salvia"
  },
  {
    "id": "jabon-dr-bronners-almendra",
    "nombre": "Jabón en barra Dr. Bronner's (almendra)",
    "marca": "Dr. Bronner's",
    "categoria": "cuerpo",
    "ninos": false,
    "precio": 50000,
    "descripcion": "Barra de jabón de castilla de 140 g con delicado aroma a almendra. Espuma cremosa que limpia la piel del cuerpo y del rostro y es de fácil enjuague. Hecho con aceites orgánicos, enriquecido con aceites de jojoba y cáñamo para mayor suavidad. Es vegano y EWG Verified, lo que certifica la transparencia en sus ingredientes.",
    "caracteristicas": [
      "Aceites orgánicos",
      "Vegano",
      "EWG Verified",
      "Cuerpo y rostro"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/jabon-dr-bronners-almendra.webp"
    ],
    "color": "verde"
  },
  {
    "id": "jabon-liquido-dr-bronners-18-en-1",
    "nombre": "Jabón líquido Dr. Bronner's 18 en 1",
    "marca": "Dr. Bronner's",
    "categoria": "cuerpo",
    "ninos": false,
    "precio": 30000,
    "descripcion": "Jabón líquido de castilla 18 en 1, en presentaciones de 100 y 473 ml. Tiene hasta 18 usos diferentes, que incluyen la limpieza del cuerpo, la cara, el pelo, el hogar, las mascotas e incluso los vegetales. Hecho solo con aceites vegetales orgánicos, vegano y biodegradable, sin ftalatos ni parabenos. EWG Verified.",
    "caracteristicas": [
      "18 usos",
      "Vegano",
      "Biodegradable",
      "Sin ftalatos ni parabenos",
      "EWG Verified"
    ],
    "opciones": [
      {
        "nombre": "Tamaño",
        "valores": [
          {
            "etiqueta": "100 ml",
            "precio": 30000
          },
          {
            "etiqueta": "473 ml",
            "precio": 95000
          }
        ]
      },
      {
        "nombre": "Aroma",
        "valores": [
          {
            "etiqueta": "Sin olor"
          },
          {
            "etiqueta": "Almendra"
          },
          {
            "etiqueta": "Cítrico"
          },
          {
            "etiqueta": "Eucalipto"
          },
          {
            "etiqueta": "Lavanda"
          },
          {
            "etiqueta": "Menta"
          },
          {
            "etiqueta": "Rosa"
          },
          {
            "etiqueta": "Árbol de té"
          }
        ]
      }
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/jabon-liquido-dr-bronners-18-en-1.webp"
    ],
    "color": "verde"
  },
  {
    "id": "gel-dental-ninos-weleda",
    "nombre": "Crema dental para niños Weleda",
    "marca": "Weleda",
    "categoria": "dental",
    "ninos": true,
    "precio": 35000,
    "descripcion": "Gel dental infantil de 50 ml con sabor suave a menta e hinojo, creado con odontólogas(os) para dientes de leche y en desarrollo. Limpia con suavidad con sílice y caléndula. Certificado natural NATRUE, vegano, sin edulcorantes ni colorantes sintéticos y sin flúor.",
    "caracteristicas": [
      "Sin flúor",
      "Vegano",
      "Certificado NATRUE",
      "Creado con odontólogas(os)"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/gel-dental-ninos-weleda.webp"
    ],
    "color": "arena"
  },
  {
    "id": "balsamo-labial-weleda-everon",
    "nombre": "Bálsamo labial Weleda Everon",
    "marca": "Weleda",
    "categoria": "labios",
    "ninos": false,
    "precio": 30000,
    "descripcion": "Bálsamo labial de 4,8 g con cera de abejas, manteca de karité y aceite de jojoba. Protege contra la pérdida de humedad y deja un brillo ligero para labios secos y delicados. Suave aroma a vainilla y rosa. Sin colorantes ni conservantes sintéticos.",
    "caracteristicas": [
      "Cera de abejas y karité",
      "Sin colorantes sintéticos",
      "Sin conservantes sintéticos"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/balsamo-labial-weleda-everon.webp"
    ],
    "color": "rosa"
  },
  {
    "id": "skin-food-weleda",
    "nombre": "Crema de manos Weleda Skin Food",
    "marca": "Weleda",
    "categoria": "manos",
    "ninos": false,
    "precio": 75000,
    "descripcion": "Esta crema de 75 ml contiene extractos vegetales que nutren intensamente la piel seca y áspera de manos, codos, rodillas, talones e inclusive puede utilizarse en el rostro. Tiene un aroma a naranja, lavanda y vainilla. Es el producto más vendido de Weleda desde 1926, tiene el certificado NATRUE y es elaborada sin crueldad animal.",
    "caracteristicas": [
      "Certificado NATRUE",
      "Sin crueldad animal",
      "Manos, cuerpo y rostro"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/skin-food-weleda.webp"
    ],
    "color": "verde"
  },
  {
    "id": "crema-manos-sin-perfume-weleda",
    "nombre": "Crema de manos Weleda sin perfume",
    "marca": "Weleda",
    "categoria": "manos",
    "ninos": false,
    "precio": 65000,
    "descripcion": "Crema de manos sin perfume de 50 ml, de rápida absorción, con aceites de jojoba, borraja y coco. Hidrata suavemente y deja las manos suaves como la seda. Para manos sensibles, propensas a la irritación. Certificado NATRUE, sin parabenos ni ftalatos.",
    "caracteristicas": [
      "Sin perfume",
      "Certificado NATRUE",
      "Sin parabenos ni ftalatos",
      "Piel sensible"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/crema-manos-sin-perfume-weleda.webp"
    ],
    "color": "rosa"
  },
  {
    "id": "crema-manos-espino-amarillo-weleda",
    "nombre": "Crema de manos Weleda espino amarillo",
    "marca": "Weleda",
    "categoria": "manos",
    "ninos": false,
    "precio": 65000,
    "descripcion": "Crema de manos de 50 ml con aceite de espino amarillo, rico en vitaminas, y aceite de sésamo. Se absorbe rápido sin dejar residuo aceitoso y deja las manos suaves y flexibles. Aroma fresco a pomelo, mandarina y sándalo. Certificado NATRUE.",
    "caracteristicas": [
      "Certificado NATRUE",
      "Rápida absorción",
      "Sin residuo aceitoso"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/crema-manos-espino-amarillo-weleda.webp"
    ],
    "color": "arena"
  },
  {
    "id": "protector-solar-badger-sport",
    "nombre": "Bloqueador solar Badger SPF 40 (adultos)",
    "marca": "Badger",
    "categoria": "solar",
    "ninos": false,
    "precio": 95000,
    "descripcion": "Bloqueador solar mineral SPF 40 de 87 ml para cara y cuerpo, con solo cuatro ingredientes y óxido de zinc no nano. Amplio espectro UVA/UVB, resistente al agua 80 minutos, sin aroma. Certificado orgánico NSF, amigable con los arrecifes y con certificación Leaping Bunny.",
    "caracteristicas": [
      "Mineral, óxido de zinc no nano",
      "Resistente al agua 80 min",
      "Orgánico NSF",
      "Amigable con los arrecifes",
      "Leaping Bunny"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/protector-solar-badger-sport.webp"
    ],
    "color": "salvia"
  },
  {
    "id": "protector-solar-badger-baby",
    "nombre": "Bloqueador solar Badger SPF 40 (bebés y niños)",
    "marca": "Badger",
    "categoria": "solar",
    "ninos": true,
    "precio": 98000,
    "descripcion": "Bloqueador solar mineral SPF 40 para bebés y niños, de 87 ml y solo siete ingredientes, probado por pediatras. Protege con óxido de zinc y calma la piel delicada con manzanilla y caléndula. 98 % orgánico, hipoalergénico y amigable con los arrecifes.",
    "caracteristicas": [
      "Mineral, óxido de zinc",
      "Probado por pediatras",
      "98 % orgánico",
      "Hipoalergénico",
      "Amigable con los arrecifes"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/protector-solar-badger-baby.webp"
    ],
    "color": "verde"
  },
  {
    "id": "desodorante-toms-sin-olor",
    "nombre": "Desodorante Tom's of Maine sin olor",
    "marca": "Tom's of Maine",
    "categoria": "cuerpo",
    "ninos": false,
    "precio": 40000,
    "descripcion": "Desodorante en barra de 92 g, sin olor y sin aluminio, con aloe vera orgánico. Protege contra el olor hasta 48 horas, sin tintes, conservantes ni bicarbonato. Envase 100 % reciclado.",
    "caracteristicas": [
      "Sin aluminio",
      "Sin olor",
      "48 horas",
      "Envase 100 % reciclado"
    ],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/desodorante-toms-sin-olor.webp"
    ],
    "color": "salvia"
  },
  {
    "id": "mini-desodorante-wild",
    "nombre": "Mini desodorante Wild",
    "marca": "Wild",
    "categoria": "cuerpo",
    "ninos": false,
    "precio": 30000,
    "descripcion": "Mini desodorante en barra de 16 g, ideal para viajes, sin aluminio, parabenos ni sulfatos. Hasta 24 horas de protección, con 97% de ingredientes naturales y aceites de oliva y lavanda. Vegano certificado y libre de crueldad animal.",
    "caracteristicas": [
      "Sin aluminio",
      "Vegano certificado",
      "Libre de crueldad animal",
      "Tamaño viaje"
    ],
    "opciones": [
      {
        "nombre": "Aroma",
        "valores": [
          {
            "etiqueta": "Jazmín y flor de mandarina"
          },
          {
            "etiqueta": "Coco y vainilla"
          },
          {
            "etiqueta": "Algodón y sal marina"
          }
        ]
      }
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/mini-desodorante-wild.webp"
    ],
    "color": "rosa"
  },
  {
    "id": "kit-para-empezar",
    "nombre": "Para empezar",
    "marca": "Kit Nuwa",
    "categoria": "kits",
    "ninos": false,
    "precio": 173700,
    "precioRegular": 193000,
    "descripcion": "Incluye crema de dientes, desodorante, jabón en barra y crema de manos.",
    "caracteristicas": [],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "kit": {
      "contenido": [
        {
          "nombre": "Crema de dientes",
          "precio": 38000,
          "categoria": "dental"
        },
        {
          "nombre": "Desodorante",
          "precio": 40000,
          "categoria": "cuerpo"
        },
        {
          "nombre": "Jabón en barra",
          "precio": 50000,
          "categoria": "cuerpo"
        },
        {
          "nombre": "Crema de manos",
          "precio": 65000,
          "categoria": "manos"
        }
      ]
    },
    "imagenes": [
      "/assets/img/productos/kit-para-empezar.webp"
    ],
    "color": "verde"
  },
  {
    "id": "kit-esenciales-de-viaje",
    "nombre": "Esenciales de viaje",
    "marca": "Kit Nuwa",
    "categoria": "kits",
    "ninos": false,
    "precio": 81000,
    "precioRegular": 90000,
    "descripcion": "Incluye mini desodorante, jabón líquido pequeño y bálsamo labial.",
    "caracteristicas": [],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "kit": {
      "contenido": [
        {
          "nombre": "Mini desodorante",
          "precio": 30000,
          "categoria": "cuerpo"
        },
        {
          "nombre": "Jabón líquido pequeño",
          "precio": 30000,
          "categoria": "cuerpo"
        },
        {
          "nombre": "Bálsamo labial",
          "precio": 30000,
          "categoria": "labios"
        }
      ]
    },
    "imagenes": [
      "/assets/img/productos/kit-esenciales-de-viaje.webp"
    ],
    "color": "arena"
  },
  {
    "id": "kit-para-la-cartera",
    "nombre": "Para la cartera",
    "marca": "Kit Nuwa",
    "categoria": "kits",
    "ninos": false,
    "precio": 54000,
    "precioRegular": 60000,
    "descripcion": "Incluye mini desodorante y jabón líquido pequeño.",
    "caracteristicas": [],
    "opciones": null,
    "sellos": [
      "libre-disruptores"
    ],
    "kit": {
      "contenido": [
        {
          "nombre": "Mini desodorante",
          "precio": 30000,
          "categoria": "cuerpo"
        },
        {
          "nombre": "Jabón líquido pequeño",
          "precio": 30000,
          "categoria": "cuerpo"
        }
      ]
    },
    "imagenes": [
      "/assets/img/productos/kit-para-la-cartera.webp"
    ],
    "color": "rosa"
  }
];

// Catálogo Nuwa: fuente única de datos.
// Basado en "Ficha productos.xlsx" y "Breves descripciones_Productos Nuwa.docx".
// precio en pesos colombianos; null = "Consultar precio".
// opciones: variantes que elige el cliente (tamaño, aroma). Si un valor trae precio, reemplaza al precio base.

export const categorias = [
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
    "formato": "5 oz / 140 g",
    "aroma": "Menta",
    "frase": "Aliento fresco, sin flúor ni SLS.",
    "descripcion": "Crema dental de menta de 140 g, con aceite de coco, aloe vera y aceites esenciales puros. Refresca el aliento y ayuda a eliminar la placa, sin lauril sulfato de sodio ni flúor. Vegana, con al menos 70 % de ingredientes orgánicos certificados.",
    "modoUso": null,
    "ingredientesResumen": [
      "Base vegetal: aceite de coco, aloe vera y glicerina orgánica.",
      "Limpieza: sílice hidratada, carbonato de calcio y bicarbonato de sodio.",
      "Fórmula sencilla, sin los espumantes sintéticos tradicionales."
    ],
    "ingredientes": "Glicerina orgánica, jugo de aloe vera orgánico, sílice hidratada, carbonato de calcio, goma xantana, bicarbonato de sodio, cocoato de potasio, aceite esencial de menta piperita orgánico, cristales de mentol orgánico, harina de coco orgánica, aceite de coco orgánico, vitamina E (tocoferol), ácido cítrico, extracto orgánico de hojas y tallos de estevia.",
    "certificaciones": [
      "NSF/ANSI 305",
      "Vegana",
      "70 % orgánica"
    ],
    "certificacionDetalle": "Certificación NSF/ANSI 305 para productos de cuidado personal con ingredientes orgánicos, verificada por Oregon Tilth: contiene al menos un 70 % de ingredientes orgánicos certificados.",
    "inci": 19.6,
    "alertas": [
      "No contiene flúor, por lo que no ofrece la protección anticaries comprobada de una crema dental fluorada.",
      "La menta y el mentol pueden generar irritación en personas sensibles.",
      "Que tenga ingredientes orgánicos no significa que todos sean necesariamente más seguros o suaves."
    ],
    "sellos": [
      "libre-disruptores",
      "practicas-laborales"
    ],
    "imagenes": [
      "/assets/img/productos/crema-dental-dr-bronners.webp",
      "/assets/img/productos/crema-dental-dr-bronners-2.webp"
    ],
    "color": "salvia",
    "opciones": null
  },
  {
    "id": "gel-dental-ninos-weleda",
    "nombre": "Crema dental para niños Weleda",
    "marca": "Weleda",
    "categoria": "dental",
    "ninos": true,
    "precio": 35000,
    "formato": "Tubo de 50 ml",
    "aroma": "Sabor suave a menta y hinojo",
    "frase": "Suave para los dientes de leche.",
    "descripcion": "Gel dental infantil de 50 ml con sabor suave a menta e hinojo, creado con odontólogas y odontólogos para dientes de leche y en desarrollo. Limpia con suavidad con sílice y caléndula. Certificado natural NATRUE, vegano, sin edulcorantes ni colorantes sintéticos y sin flúor.",
    "modoUso": "Aplicar una pequeña cantidad (½ a 1 cm de gel) en un cepillo seco y cepillar dientes y encías. Se recomienda cepillar dos veces al día.",
    "ingredientesResumen": [
      "Sílice suave para limpiar sin raspar.",
      "Caléndula y aceite de almendra dulce.",
      "Sin sacarina ni edulcorantes artificiales."
    ],
    "ingredientes": "Glycerin, Water (Aqua), Silica, Algin, Calendula Officinalis Flower Extract, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Esculin, Flavor (Aroma), Limonene.",
    "certificaciones": [
      "NATRUE",
      "Vegana",
      "Sin flúor"
    ],
    "certificacionDetalle": "Certificada natural por NATRUE. Sin sacarina ni edulcorantes artificiales, tensioactivos, conservantes, sabores o colorantes sintéticos, ni derivados de aceites minerales. Apta para veganos y sin ingredientes dañinos si se traga.",
    "inci": 19.9,
    "alertas": [
      "Contiene aceite de almendra dulce (cuidado con alergia a frutos secos) y limoneno.",
      "Es sin flúor: te sugerimos consultar con el odontopediatra cuál es la mejor opción para tu hijo o hija, porque las recomendaciones sobre flúor en niños varían según la edad y el riesgo de caries."
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/gel-dental-ninos-weleda.webp"
    ],
    "color": "arena",
    "opciones": null
  },
  {
    "id": "jabon-dr-bronners-almendra",
    "nombre": "Jabón en barra Dr. Bronner's de almendra",
    "marca": "Dr. Bronner's",
    "categoria": "cuerpo",
    "ninos": false,
    "precio": 50000,
    "formato": "Barra de 5 oz (140 g), envoltorio de papel 100 % reciclado",
    "aroma": "Cálido y ligeramente dulce, como mazapán",
    "frase": "Un jabón verdadero para cuerpo, cara y cabello.",
    "descripcion": "Barra de jabón de castilla de 140 g con delicado aroma a almendra. Espuma cremosa que limpia la piel del cuerpo y del rostro y es de fácil enjuague. Hecho con aceites orgánicos, enriquecido con aceites de jojoba y cáñamo para mayor suavidad. Es vegano y EWG Verified, lo que certifica la transparencia en sus ingredientes.",
    "modoUso": "Funciona como gel de ducha, limpiador facial, barra de champú o jabón de manos. Apto para cuerpo, cara y cabello.",
    "ingredientesResumen": [
      "Aceites orgánicos de coco, palma y oliva.",
      "Sobreengrasado con jojoba y cáñamo.",
      "Fragancia natural de almendra."
    ],
    "ingredientes": "Aceite de coco orgánico, aceite de palma orgánico, hidróxido de sodio, agua, aceite de oliva orgánico, aceite de jojoba, aceite de cáñamo y fragancia natural de almendra.",
    "certificaciones": [
      "EWG Verified®",
      "Orgánico",
      "Comercio justo",
      "Leaping Bunny",
      "Vegano"
    ],
    "certificacionDetalle": "Vegano, orgánico (OTCO), de comercio justo, Non-GMO y EWG Verified®. La no experimentación en animales está respaldada por el programa Leaping Bunny, con auditoría independiente.",
    "inci": 20,
    "alertas": [
      "Es un jabón saponificado de pH alcalino: puede resecar o irritar pieles muy sensibles. Evita el contacto con los ojos.",
      "Ante alergia a frutos secos, verifica el origen de la fragancia natural de almendra.",
      "Lleva aceite de palma de origen certificado, sin deforestación."
    ],
    "sellos": [
      "libre-disruptores",
      "practicas-laborales"
    ],
    "imagenes": [
      "/assets/img/productos/jabon-dr-bronners-almendra.webp"
    ],
    "color": "verde",
    "opciones": null
  },
  {
    "id": "jabon-liquido-dr-bronners-18-en-1",
    "nombre": "Jabón líquido Dr. Bronner's 18 en 1",
    "marca": "Dr. Bronner's",
    "categoria": "cuerpo",
    "ninos": false,
    "precio": 30000,
    "formato": "100 ml o 473 ml",
    "aroma": "Sin olor, almendra, cítrico, eucalipto, lavanda, menta, rosa y té verde",
    "frase": "Un jabón, 18 usos: cuerpo, cara, pelo y hogar.",
    "descripcion": "Jabón líquido de castilla 18 en 1, en presentaciones de 100 y 473 ml. Tiene hasta 18 usos diferentes, que incluyen la limpieza del cuerpo, la cara, el pelo, el hogar, las mascotas e incluso los vegetales. Hecho solo con aceites vegetales orgánicos, vegano y biodegradable, sin ftalatos ni parabenos. EWG Verified.",
    "modoUso": "Diluir según el uso: unas gotas en las manos húmedas para cuerpo y cara, o mezclado con agua para la limpieza del hogar.",
    "ingredientesResumen": [
      "Aceites vegetales orgánicos.",
      "Vegano y biodegradable.",
      "Sin ftalatos ni parabenos."
    ],
    "ingredientes": null,
    "certificaciones": [
      "EWG Verified®",
      "Vegano",
      "Biodegradable"
    ],
    "certificacionDetalle": "EWG Verified® certifica la transparencia de sus ingredientes. Hecho solo con aceites vegetales orgánicos, vegano y biodegradable.",
    "inci": null,
    "alertas": [
      "Es un jabón saponificado concentrado: dilúyelo y evita el contacto con los ojos."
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
            "etiqueta": "Té verde"
          }
        ]
      }
    ],
    "imagenes": [],
    "color": "verde",
    "sellos": [
      "libre-disruptores",
      "practicas-laborales"
    ]
  },
  {
    "id": "desodorante-toms-sin-olor",
    "nombre": "Desodorante Tom's of Maine sin olor",
    "marca": "Tom's of Maine",
    "categoria": "cuerpo",
    "ninos": false,
    "precio": 40000,
    "formato": "Barra de 3,25 oz (92 g), envase de plástico 100 % reciclado",
    "aroma": "Sin olor",
    "frase": "48 horas sin olor, sin aluminio.",
    "descripcion": "Desodorante en barra de 92 g, sin olor y sin aluminio, con aloe vera orgánico. Protege contra el olor hasta 48 horas, sin tintes, conservantes ni bicarbonato. Envase 100 % reciclado.",
    "modoUso": "Aplicar sobre las axilas limpias y secas.",
    "ingredientesResumen": [
      "Aloe vera orgánico.",
      "Sin aluminio: no es antitranspirante.",
      "Sin fragancias artificiales, tintes ni bicarbonato."
    ],
    "ingredientes": "Verificar la lista de ingredientes de la versión sin olor en el empaque.",
    "certificaciones": [
      "B Corp",
      "Vegano",
      "Dermatológicamente probado",
      "No probado en animales"
    ],
    "certificacionDetalle": "Tom's of Maine es una empresa certificada B Corporation y destina el 10 % de sus ganancias anuales a obras de caridad. B Corp certifica a la empresa, no al producto. Dermatológicamente probado y no probado en animales.",
    "inci": null,
    "alertas": [
      "Al no tener aluminio, no bloquea la sudoración como un antitranspirante."
    ],
    "sellos": [
      "libre-disruptores",
      "b-corp"
    ],
    "imagenes": [
      "/assets/img/productos/desodorante-toms.webp"
    ],
    "color": "salvia",
    "opciones": null
  },
  {
    "id": "mini-desodorante-wild",
    "nombre": "Mini desodorante Wild",
    "marca": "Wild",
    "categoria": "cuerpo",
    "ninos": false,
    "precio": 30000,
    "formato": "Barra de 16 g, ideal para viajes",
    "aroma": "Jazmín y flor de mandarina; coco y vainilla; algodón y sal marina",
    "frase": "Tamaño viaje, 24 horas de protección.",
    "descripcion": "Mini desodorante en barra de 16 g, ideal para viajes, sin aluminio, parabenos ni sulfatos. Hasta 24 horas de protección, con 97 % de ingredientes naturales y aceites de oliva y lavanda. Vegano certificado y libre de crueldad animal.",
    "modoUso": "Aplicar sobre las axilas limpias y secas.",
    "ingredientesResumen": [
      "97 % de ingredientes naturales.",
      "Aceites de oliva y lavanda.",
      "Sin aluminio, parabenos ni sulfatos."
    ],
    "ingredientes": null,
    "certificaciones": [
      "Vegano certificado",
      "Libre de crueldad animal"
    ],
    "certificacionDetalle": "Vegano certificado y libre de crueldad animal.",
    "inci": null,
    "alertas": [
      "Al no tener aluminio, no bloquea la sudoración como un antitranspirante."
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
    "imagenes": [],
    "color": "rosa",
    "sellos": [
      "libre-disruptores"
    ]
  },
  {
    "id": "balsamo-labial-weleda-everon",
    "nombre": "Bálsamo labial Weleda Everon",
    "marca": "Weleda",
    "categoria": "labios",
    "ninos": false,
    "precio": 30000,
    "formato": "Barra de 0,17 oz (4,8 g)",
    "aroma": "Notas suaves de vainilla y rosa, sin sabor añadido",
    "frase": "Labios protegidos, con un brillo ligero.",
    "descripcion": "Bálsamo labial de 4,8 g con cera de abejas, manteca de karité y aceite de jojoba. Protege contra la pérdida de humedad y deja un brillo ligero para labios secos y delicados. Suave aroma a vainilla y rosa. Sin colorantes ni conservantes sintéticos.",
    "modoUso": "Aplicar una capa fina sobre los labios. Reaplicar cuando haga falta.",
    "ingredientesResumen": [
      "Jojoba, karité y cera de abejas.",
      "Ceras vegetales de candelilla, rosa y carnauba.",
      "Sin conservantes ni colorantes sintéticos."
    ],
    "ingredientes": "Simmondsia Chinensis (Jojoba) Seed Oil, Beeswax (Cera Alba), Butyrospermum Parkii (Shea) Butter, Euphorbia Cerifera (Candelilla) Wax, Rosa Damascena Flower Wax, Copernicia Cerifera (Carnauba) Wax, Fragrance (Parfum), Limonene, Linalool, Citronellol, Benzyl Alcohol, Geraniol, Citral, Eugenol, Farnesol.",
    "certificaciones": [
      "Cosmética natural",
      "Sin derivados minerales"
    ],
    "certificacionDetalle": "Libre de conservantes, fragancias y colorantes sintéticos y de materias primas derivadas de aceites minerales. Weleda es una marca de cosmética natural certificada por NATRUE.",
    "inci": 18.2,
    "alertas": [
      "Contiene cera de abejas: no es vegano.",
      "Su fragancia natural incluye alérgenos (limoneno, linalol, citronelol, geraniol, citral, eugenol, farnesol)."
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/balsamo-labial-weleda-everon.webp"
    ],
    "color": "rosa",
    "opciones": null
  },
  {
    "id": "skin-food-weleda",
    "nombre": "Crema de manos Weleda Skin Food",
    "marca": "Weleda",
    "categoria": "manos",
    "ninos": false,
    "precio": 75000,
    "formato": "Tubo de 75 ml",
    "aroma": "Naranja dulce, lavanda y vainilla suave de benjuí",
    "frase": "Nutrición intensa para piel seca y áspera.",
    "descripcion": "Esta crema de 75 ml contiene extractos vegetales que nutren intensamente la piel seca y áspera de manos, codos, rodillas y talones, e incluso puede usarse en el rostro. Tiene aroma a naranja, lavanda y vainilla. Es el producto más vendido de Weleda desde 1926, tiene certificado NATRUE y es elaborada sin crueldad animal.",
    "modoUso": "Aplicar una pequeña cantidad en la piel seca o áspera y masajear hasta que se absorba; puede quedar una película protectora ligera. Para manos muy secas, aplicar generosamente, cubrir con guantes de algodón y dejar actuar toda la noche.",
    "ingredientesResumen": [
      "Aceites de girasol y almendra dulce.",
      "Lanolina y cera de abejas.",
      "Extractos vegetales."
    ],
    "ingredientes": "Water, Sunflower Seed Oil, Wool Wax (lanolina), Sweet Almond Oil, Beeswax, Alcohol, Polyglyceryl-3 Polyricinoleate, Glycerin, Limonene, Arginine, Zinc Sulfate, Fragrance, Linalool, Geraniol, Citral, Coumarin.",
    "certificaciones": [
      "NATRUE",
      "Aprobada por dermatólogos",
      "Sin crueldad animal"
    ],
    "certificacionDetalle": "Certificada como cosmética natural según los estándares NATRUE, aprobada por dermatólogos y sin crueldad animal.",
    "inci": 14.2,
    "alertas": [
      "Contiene lanolina, cera de abejas, aceite de almendra, alcohol y fragancia con alérgenos (limoneno, linalol, geraniol, citral). Cuidado si hay alergia a la lana, a los frutos secos o a las fragancias.",
      "Apta para vegetarianos, no vegana.",
      "Contiene sulfato de zinc, un ingrediente regulado."
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/skin-food-weleda.webp"
    ],
    "color": "verde",
    "opciones": null
  },
  {
    "id": "crema-manos-granada-weleda",
    "nombre": "Crema de manos Weleda granada",
    "marca": "Weleda",
    "categoria": "manos",
    "ninos": false,
    "precio": null,
    "formato": "Tubo de 50 ml",
    "aroma": "Naranja, davana y vainilla",
    "frase": "Reparadora, pensada para manos maduras.",
    "descripcion": "Crema de manos de 50 ml de rápida absorción con aceite orgánico de granada, manteca de karité y aceite de sésamo. Protege del resecamiento del agua y el aire seco, ideal para manos maduras. Aroma a naranja, davana y vainilla. Certificado NATRUE.",
    "modoUso": "Aplicar una pequeña cantidad en las manos y masajear hasta que se absorba por completo, todos los días. Repetir cuando haga falta.",
    "ingredientesResumen": [
      "Aceite orgánico de semilla de granada.",
      "Manteca de karité y aceite de sésamo.",
      "Extracto de mijo dorado."
    ],
    "ingredientes": "Water (Aqua), Sesamum Indicum (Sesame) Seed Oil, Glycerin, Alcohol, Glyceryl Stearate SE, Butyrospermum Parkii (Shea Butter), Helianthus Annuus (Sunflower) Seed Oil, Stearic Acid, Punica Granatum (Pomegranate) Seed Oil, extracto de mijo dorado, Limonene, Linalool, Geraniol, Coumarin, Eugenol.",
    "certificaciones": [
      "NATRUE",
      "UEBT",
      "Dermatológicamente probada",
      "Sin pruebas en animales"
    ],
    "certificacionDetalle": "Certificada como natural por NATRUE, dermatológicamente probada, sin pruebas en animales y fabricada en Alemania. Ingredientes con abastecimiento ético UEBT.",
    "inci": 16.3,
    "alertas": [
      "Contiene alcohol y fragancia natural con alérgenos (limoneno, linalol, geraniol, citral, eugenol, cumarina).",
      "Lleva aceite de sésamo. Puede no ser buena opción para piel muy reactiva o con alergias a fragancias o sésamo."
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/crema-manos-granada-weleda.webp"
    ],
    "color": "terracota",
    "opciones": null
  },
  {
    "id": "crema-manos-sin-perfume-weleda",
    "nombre": "Crema de manos Weleda sin perfume",
    "marca": "Weleda",
    "categoria": "manos",
    "ninos": false,
    "precio": 65000,
    "formato": "Tubo de 50 ml",
    "aroma": "Sin fragancia ni alcohol etílico",
    "frase": "Para manos sensibles que se irritan fácil.",
    "descripcion": "Crema de manos sin perfume de 50 ml, de rápida absorción, con aceites de jojoba, borraja y coco. Hidrata suavemente y deja las manos suaves como la seda. Para manos sensibles, propensas a la irritación. Certificado NATRUE, sin parabenos ni ftalatos.",
    "modoUso": "Aplicar una pequeña cantidad en las manos y masajear hasta que se absorba por completo, todos los días. Repetir cuando haga falta.",
    "ingredientesResumen": [
      "Aceites de jojoba, borraja y coco.",
      "Escualano y trehalosa.",
      "Sin perfume ni alcohol etílico."
    ],
    "ingredientes": "Water, Simmondsia Chinensis (Jojoba) Seed Oil, Glycerin, Cocos Nucifera (Coconut) Oil, Behenyl Alcohol, Tapioca Starch, Pentylene Glycol, Squalane, Betaine, Sorbitan Stearate, Microcrystalline Cellulose, Borago Officinalis (Borage) Seed Oil, Trehalose, Lactic Acid, Xanthan Gum, Glyceryl Caprylate, Sucrose Cocoate.",
    "certificaciones": [
      "NATRUE",
      "UEBT",
      "Sin parabenos ni ftalatos"
    ],
    "certificacionDetalle": "Certificada como natural por NATRUE y libre de parabenos, ftalatos y conservantes sintéticos. Abastecimiento certificado por la Union for Ethical BioTrade (UEBT), que verifica que los ingredientes naturales se obtengan respetando la biodiversidad y a las comunidades que los cultivan.",
    "inci": 20,
    "alertas": [
      "Contiene aceite de coco y ácido láctico (un alfa-hidroxiácido suave). Cuidado si hay alergia al coco o piel muy reactiva."
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/crema-manos-sin-perfume-weleda.webp"
    ],
    "color": "rosa",
    "opciones": null
  },
  {
    "id": "crema-manos-espino-amarillo-weleda",
    "nombre": "Crema de manos Weleda espino amarillo",
    "marca": "Weleda",
    "categoria": "manos",
    "ninos": false,
    "precio": 65000,
    "formato": "Tubo de 50 ml",
    "aroma": "Fresco, frutal y cítrico: pomelo, mandarina y sándalo",
    "frase": "Se absorbe rápido y no deja residuo.",
    "descripcion": "Crema de manos de 50 ml con aceite de espino amarillo, rico en vitaminas, y aceite de sésamo. Se absorbe rápido sin dejar residuo aceitoso y deja las manos suaves y flexibles. Aroma fresco a pomelo, mandarina y sándalo. Certificado NATRUE.",
    "modoUso": "Aplicar una pequeña cantidad en las manos y masajear hasta que se absorba por completo, todos los días. Repetir cuando haga falta.",
    "ingredientesResumen": [
      "Aceite de espino amarillo rico en vitaminas.",
      "Aceite de sésamo ligero.",
      "Más de 80 % de materias primas orgánicas."
    ],
    "ingredientes": "Agua, aceite de sésamo, alcohol, cera de abeja hidrolizada, almidón de tapioca, lisolecitina, cera de abeja, estearato de glicerilo, aceite de espino amarillo, goma xantana, extracto de romero y fragancia natural.",
    "certificaciones": [
      "NATRUE",
      "100 % natural",
      "Sin microplásticos"
    ],
    "certificacionDetalle": "Certificada por NATRUE como cosmética 100 % natural, con más del 80 % de materias primas de cultivo orgánico. Libre de microplásticos, transgénicos, ingredientes derivados del petróleo y conservantes, fragancias o colorantes sintéticos.",
    "inci": 16.3,
    "alertas": [
      "Contiene fragancia con alérgenos declarados (limoneno, linalol, citronelol, geraniol, citral y otros).",
      "Contiene aceite de sésamo y cera de abeja: no es vegana y puede no servir a personas alérgicas al sésamo."
    ],
    "sellos": [
      "libre-disruptores"
    ],
    "imagenes": [
      "/assets/img/productos/crema-manos-espino-amarillo-weleda.webp"
    ],
    "color": "arena",
    "opciones": null
  },
  {
    "id": "protector-solar-badger-sport",
    "nombre": "Bloqueador solar Badger SPF 40 adultos",
    "marca": "Badger",
    "categoria": "solar",
    "ninos": false,
    "precio": 95000,
    "formato": "Tubo de 2,9 fl oz (87 ml), 50 % plástico reciclado",
    "aroma": "Sin aroma",
    "frase": "Protección mineral con solo 4 ingredientes.",
    "descripcion": "Bloqueador solar mineral SPF 40 de 87 ml para cara y cuerpo, con solo cuatro ingredientes y óxido de zinc no nano. Amplio espectro UVA/UVB, resistente al agua 80 minutos, sin aroma. Certificado orgánico NSF, amigable con los arrecifes y con certificación Leaping Bunny.",
    "modoUso": "Reaplicar después de 80 minutos de nadar o sudar, inmediatamente después de secarse con la toalla y al menos cada 2 horas.",
    "ingredientesResumen": [
      "Activo: óxido de zinc sin recubrimiento al 22,5 %.",
      "Aceite de girasol y cera de abejas orgánicos.",
      "Vitamina E de girasol."
    ],
    "ingredientes": "Activo: óxido de zinc sin recubrimiento 22,5 %. Inactivos: aceite de semilla de girasol orgánico (Helianthus annuus), cera de abejas orgánica (Cera alba), tocoferol (vitamina E de girasol).",
    "certificaciones": [
      "NSF orgánico",
      "Non-GMO",
      "Protect Land + Sea",
      "Leaping Bunny",
      "B Corp"
    ],
    "certificacionDetalle": "Certificado orgánico NSF/ANSI 305 (98 % orgánico auditado) y no transgénico. Primera fórmula con la certificación Protect Land + Sea, que verifica en laboratorio independiente que no contiene contaminantes tóxicos para arrecifes. Leaping Bunny garantiza que ni la marca ni sus proveedores prueban en animales. Badger es una empresa B Corp.",
    "inci": 18.9,
    "alertas": [
      "Contiene cera de abejas: no es vegano.",
      "Debe reaplicarse como indica la etiqueta y no reemplaza otras medidas de protección solar."
    ],
    "sellos": [
      "libre-disruptores",
      "b-corp"
    ],
    "imagenes": [
      "/assets/img/productos/protector-solar-badger-sport.webp"
    ],
    "color": "salvia",
    "opciones": null
  },
  {
    "id": "protector-solar-badger-baby",
    "nombre": "Bloqueador solar Badger SPF 40 bebés y niños",
    "marca": "Badger",
    "categoria": "solar",
    "ninos": true,
    "precio": 98000,
    "formato": "Tubo de 2,9 oz (87 ml), 50 % plástico reciclado",
    "aroma": "Aroma suave, herbal y cerado",
    "frase": "Para la piel delicada de bebés y niños.",
    "descripcion": "Bloqueador solar mineral SPF 40 para bebés y niños, de 87 ml y solo siete ingredientes, probado por pediatras. Protege con óxido de zinc y calma la piel delicada con manzanilla y caléndula. 98 % orgánico, hipoalergénico y amigable con los arrecifes.",
    "modoUso": "Aplicar una capa generosa sobre la piel seca antes de la exposición solar. Reaplicar después de 40 minutos de nadar o sudar, inmediatamente después de secarse con toalla y como mínimo cada 2 horas.",
    "ingredientesResumen": [
      "Activo: óxido de zinc sin recubrir al 22,5 %.",
      "Manzanilla y caléndula orgánicas.",
      "98 % de ingredientes orgánicos."
    ],
    "ingredientes": "Activo: óxido de zinc sin recubrir 22,5 %. Base: aceite de girasol orgánico, cera de abeja orgánica, aceite de jojoba orgánico, vitamina E de girasol, extracto de flor de caléndula orgánico, aceite de manzanilla orgánico, extracto de fruto de espino amarillo orgánico.",
    "certificaciones": [
      "Non-GMO (NSF)",
      "Cruelty-free",
      "Reef friendly",
      "Probado por pediatras"
    ],
    "certificacionDetalle": "Certificado Non-GMO por NSF (True North) y cruelty-free. 98 % orgánico, amigable con los arrecifes y biodegradable. Hipoalergénico y probado por pediatras.",
    "inci": 18.6,
    "alertas": [
      "Contiene cera de abeja: no es vegano.",
      "Resistente al agua solo 40 minutos; no es a prueba de agua. Reaplicar es obligatorio.",
      "En menores de 6 meses, consulta al médico."
    ],
    "sellos": [
      "libre-disruptores",
      "b-corp"
    ],
    "imagenes": [
      "/assets/img/productos/protector-solar-badger-baby.webp"
    ],
    "color": "verde",
    "opciones": null
  }
];

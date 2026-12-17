/* =========================================================
   DATOS: DEPARTAMENTOS Y MUNICIPIOS DE HONDURAS
========================================================= */
const HONDURAS = {
  "Atlántida": ["La Ceiba","El Porvenir","Esparta","Jutiapa","La Masica","San Francisco","Tela","Arizona"],
  "Colón": ["Trujillo","Balfate","Bonito Oriental","Iriona","Limón","Sabá","Santa Fe","Santa Rosa de Aguán","Sonaguera","Tocoa"],
  "Comayagua": ["Comayagua","Ajuterique","El Rosario","Esquías","Humuya","La Libertad","La Trinidad","Lamaní","Lejamaní","Meámbar","Minas de Oro","Ojos de Agua","San Jerónimo","San José de Comayagua","San José del Potrero","San Luis","San Sebastián","Siguatepeque","Villa de San Antonio","Las Lajas","Taulabé"],
  "Copán": ["Santa Rosa de Copán","Cabañas","Concepción","Copán Ruinas","Corquín","Cucuyagua","Dolores","Dulce Nombre","El Paraíso","Florida","La Jigua","La Unión","Nueva Arcadia","San Agustín","San Antonio","San Jerónimo","San José","San Juan de Opoa","San Nicolás","San Pedro de Copán","Santa Rita","Trinidad de Copán","Veracruz"],
  "Cortés": ["San Pedro Sula","Choloma","La Lima","Omoa","Pimienta","Potrerillos","Puerto Cortés","San Antonio de Cortés","San Francisco de Yojoa","San Manuel","Santa Cruz de Yojoa","Villanueva"],
  "El Paraíso": ["Yuscarán","Alauca","Danlí","El Paraíso","Güinope","Jacaleapa","Liure","Morocelí","Oropolí","Potrerillos","San Antonio de Flores","San Lucas","San Matías","Soledad","Teupasenti","Texiguat","Vado Ancho","Yauyupe","Trojes"],
  "Francisco Morazán": ["Distrito Central (Tegucigalpa)","Alubarén","Cedros","Curarén","El Porvenir","Guaimaca","Lepaterique","Maraita","Marale","Nueva Armenia","Ojojona","Orica","Reitoca","Sabanagrande","San Antonio de Oriente","San Buenaventura","San Ignacio","San Juan de Flores","San Miguelito","Santa Ana","Santa Lucía","Talanga","Tatumbla","Valle de Ángeles","Vallecillo","Villa de San Francisco"],
  "Gracias a Dios": ["Puerto Lempira","Brus Laguna","Ahuas","Juan Francisco Bulnes","Ramón Villeda Morales","Wampusirpi"],
  "Intibucá": ["La Esperanza","Camasca","Colomoncagua","Concepción","Dolores","Intibucá","Jesús de Otoro","Magdalena","Masaguara","San Antonio","San Isidro","San Juan","San Marcos de la Sierra","Santa Lucía","Yamaranguila","San Francisco de Opalaca"],
  "Islas de la Bahía": ["Roatán","Guanaja","José Santos Guardiola","Utila"],
  "La Paz": ["La Paz","Aguanqueterique","Cabañas","Cane","Chinacla","Guajiquiro","Lauterique","Marcala","Mercedes de Oriente","Opatoro","San Antonio del Norte","San José","San Juan","San Pedro de Tutule","Santa Ana","Santa Elena","Santa María","Santiago de Puringla","Yarula"],
  "Lempira": ["Gracias","Belén","Candelaria","Cololaca","Erandique","Gualcince","Guarita","La Campa","La Iguala","Las Flores","La Unión","La Virtud","Lepaera","Mapulaca","Piraera","San Andrés","San Francisco","San Juan Guarita","San Manuel Colohete","San Rafael","San Sebastián","Santa Cruz","Talgua","Tambla","Tomalá","Valladolid","Virginia","San Marcos de Caiquín"],
  "Ocotepeque": ["Nueva Ocotepeque","Belén Gualcho","Concepción","Dolores Merendón","Fraternidad","La Encarnación","La Labor","Lucerna","Mercedes","San Fernando","San Francisco del Valle","San Jorge","San Marcos","Santa Fe","Sensenti","Sinuapa"],
  "Olancho": ["Juticalpa","Campamento","Catacamas","Concordia","Dulce Nombre de Culmí","El Rosario","Esquipulas del Norte","Gualaco","Guarizama","Guata","Guayape","Jano","La Unión","Mangulile","Manto","Salamá","San Esteban","Santa María del Real","Silca","Yocón","Patuca"],
  "Santa Bárbara": ["Santa Bárbara","Arada","Atima","Azacualpa","Ceguaca","Concepción del Norte","Concepción del Sur","Chinda","El Níspero","Gualala","Ilama","Macuelizo","Naranjito","Nuevo Celilac","Petoa","Protección","Quimistán","San Francisco de Ojuera","San José de Colinas","San Luis","San Marcos","San Nicolás","San Pedro Zacapa","San Vicente Centenario","Santa Rita","Trinidad","Nueva Frontera"],
  "Valle": ["Nacaome","Alianza","Amapala","Aramecina","Caridad","Goascorán","Langue","San Francisco de Coray","San Lorenzo"],
  "Yoro": ["Yoro","Arenal","El Negrito","El Progreso","Jocón","Morazán","Olanchito","Santa Rita","Sulaco","Victoria","Yorito"]
};

/* =========================================================
   PRODUCTOS
========================================================= */
const products = [
  {
    id: 1,
    title: "Faja Reductora Térmica Colombiana",
    category: "FITNESS",
    badge: "Más Vendido",
    originalPrice: 890,
    price: 650,
    imagen: "images/faja-reductora-termica-colombiana-1.webp",
    benefits: [
      "Moldea la figura al instante",
      "Tejido térmico transpirable",
      "Reduce hasta 2 tallas visualmente",
      "Cómoda para uso diario"
    ]
  },
  {
    id: 5,
    title: "Banda Body Gym del Pedal",
    category: "FITNESS",
    badge: "Oferta",
    originalPrice: 850,
    price: 550,
    imagen: "images/ofertas/oferta-1.jpg",
    /* Producto con selector de ofertas: cada opción trae su propia foto,
       precio y contenido. La página de producto cambia la imagen, el
       precio y la lista de "incluye" según la oferta seleccionada. */
    offers: [
      {
        id: 1,
        label: "Oferta #1",
        price: 550,
        imagen: "images/ofertas/oferta-1.jpg",
        items: [
          "1 Banda de pedal",
          "1 Banda para ejercitar brazos"
        ]
      },
      {
        id: 2,
        label: "Oferta #2",
        badge: "Ideal para regalar · 2x",
        price: 790,
        imagen: "images/ofertas/oferta-2.jpg",
        items: [
          "2 Bandas de pedal",
          "2 Bandas para ejercitar brazos Gratis"
        ]
      },
      {
        id: 3,
        label: "Oferta #3",
        subLabel: "Kit #3",
        price: 650,
        imagen: "images/ofertas/oferta-3.jpg",
        items: [
          "1 Banda de pedal",
          "1 Banda para ejercitar los brazos",
          "1 Banda para ejercitar las piernas"
        ]
      },
      {
        id: 4,
        label: "Oferta #4",
        subLabel: "Set Completo",
        price: 1099,
        imagen: "images/ofertas/oferta-4.jpg",
        items: [
          "1 Banda de pedal",
          "1 Banda para ejercitar brazos",
          "1 Banda para ejercitar piernas",
          "1 Alfombra de ejercicio"
        ]
      }
    ],
    benefits: [],
    /* Rutinas de entrenamiento: sección persuasiva exclusiva de este
       producto, debajo de las ofertas y beneficios clave. */
    routines: [
      {
        title: "Rutina para fortalecer todo el cuerpo",
        description: "Abdomen, Espalda y brazos, Piernas, Brazos — 3 series de 30 repeticiones",
        imagen: "images/rutinas/rutina-todo-el-cuerpo.webp"
      },
      {
        title: "Rutina en casa de abdominales y cuerpo completo",
        description: "8 ejercicios: crunch con resistencia, remo sentado, giros rusos, elevación de piernas, abdominal en V, remo inclinado, extensión de brazos y pullover en el suelo — 3 series de 15 repeticiones",
        imagen: "images/rutinas/rutina-abdominales.webp"
      }
    ]
  },
  {
    id: 6,
    title: "Alfombra para Ejercicios (Yoga, Pilates y Fitness)",
    category: "FITNESS",
    badge: "Oferta",
    originalPrice: 750,
    price: 570,
    description: "Tu espacio, tu bienestar. Ideal para yoga, pilates, fitness y estiramientos, en casa o en el gimnasio.",
    imagen: "images/alfombra-yoga-ejercicios-1.webp",
    benefits: [
      "Ideal para yoga, pilates, fitness y estiramientos",
      "Material de alta calidad: suave, resistente y duradera",
      "Superficie antideslizante para mayor estabilidad",
      "Ligera y portátil, incluye cinta de transporte"
    ]
  },
  {
    id: 7,
    title: "Masajeador Recargable para Cólicos Menstruales",
    category: "BIENESTAR CORPORAL",
    badge: "Oferta",
    originalPrice: 950,
    price: 700,
    description: "Alivio, comodidad y bienestar en tus días difíciles. Terapia de calor y vibración en un diseño ligero y portátil.",
    imagen: "images/masajeador-colicos-menstruales-1.webp",
    benefits: [
      "3 niveles de calor y vibración",
      "Recargable y práctico",
      "Reduce la tensión y mejora la circulación",
      "Ligero, cómodo y portátil para usar en casa o donde quieras"
    ]
  },
  {
    id: 8,
    title: "Parches Kinoki para Pies",
    category: "BIENESTAR CORPORAL",
    badge: "Oferta",
    originalPrice: 650,
    price: 350,
    description: "10 almohadillas adhesivas para usar durante la noche. Fáciles y cómodas de colocar, ideales para complementar tu rutina de bienestar.",
    imagen: "images/parches-kinoki-pies-1.webp",
    benefits: [
      "Incluye 10 almohadillas adhesivas",
      "Úsalos durante la noche",
      "Fáciles y cómodos de colocar",
      "Ideal para complementar tu rutina de bienestar"
    ]
  },
  {
    id: 9,
    title: "Tabla de Flexiones Multifunción",
    category: "FITNESS",
    badge: "Oferta",
    originalPrice: 850,
    price: 650,
    description: "Entrena cuerpo completo desde casa: pecho, brazos, abdomen y espalda con un solo equipo.",
    imagen: "images/tabla-flexiones-multifuncion-1.webp",
    benefits: [
      "Fortalece y tonifica pecho, brazos, abdomen y espalda",
      "Ideal para entrenar en casa",
      "Diferentes posiciones de entrenamiento",
      "Práctica, resistente y portátil"
    ]
  },
  {
    id: 11,
    title: "Banda de Pedal de 4 Cuerdas",
    category: "FITNESS",
    badge: "Oferta",
    originalPrice: 870,
    price: 850,
    description: "Entrena todo tu cuerpo desde casa con 4 cuerdas de alta resistencia. Fácil de usar y transportar.",
    imagen: "images/body-gym-4-cuerdas-1.jpg",
    benefits: [
      "Ideal para abdominales y glúteos",
      "Tonifica brazos y piernas",
      "4 cuerdas de alta resistencia",
      "Fácil de usar y transportar"
    ]
  },
  {
    id: 12,
    title: "Faja Moldeadora Reloj de Arena",
    category: "FITNESS",
    badge: "Oferta",
    originalPrice: 750,
    price: 650,
    description: "Define tu figura, realza tu belleza. Moldea tu cintura con efecto reloj de arena.",
    imagen: "images/faja-moldeadora-reloj-arena-1.webp",
    benefits: [
      "Moldea y define tu cintura",
      "Ayuda a estilizar tu silueta",
      "Cierre de ganchos ajustables",
      "Disponible en color negro, tallas S a 4XL"
    ]
  },
  {
    id: 13,
    title: "Cuerda para Entrenar Brazos, Espalda y Pecho",
    category: "FITNESS",
    badge: "Oferta",
    originalPrice: 450,
    price: 350,
    description: "Entrena desde casa y define brazos, espalda y pecho de forma práctica y sencilla.",
    imagen: "images/cuerda-entrenar-brazos-espalda-pecho-1.webp",
    benefits: [
      "Ayuda a definir brazos, espalda y pecho",
      "Ideal para entrenar desde casa",
      "Práctica y fácil de usar"
    ]
  },
  {
    id: 14,
    title: "Máquina de Boxeo Inteligente",
    category: "FITNESS",
    badge: "Oferta",
    originalPrice: 1700,
    price: 1500,
    description: "Con conexión Bluetooth y música integrada. Entrena velocidad, coordinación y reflejos. Ideal para toda la familia.",
    imagen: "images/maquina-boxeo-inteligente-1.webp",
    benefits: [
      "Conexión Bluetooth con música integrada",
      "Entrena velocidad, coordinación y reflejos",
      "Ideal para toda la familia: niños y adultos",
      "Diversión y ejercicio desde casa"
    ]
  },
  {
    id: 15,
    title: "Colchoneta de Masaje con Calor",
    category: "BIENESTAR CORPORAL",
    badge: "Oferta",
    originalPrice: 1300,
    price: 950,
    description: "Relájate desde casa y disfruta de un descanso renovador con 9 zonas de masaje, calor relajante y diseño reversible 2 en 1.",
    imagen: "images/colchoneta-masaje-calor-1.webp",
    benefits: [
      "9 zonas de masaje",
      "Calor relajante",
      "Diseño reversible 2 en 1",
      "Control práctico incluido"
    ]
  },
  {
    id: 16,
    title: "Corrector de Juanetes Ajustable",
    category: "BIENESTAR CORPORAL",
    badge: "Oferta",
    originalPrice: 400,
    price: 400,
    description: "Ayuda a mejorar la alineación del dedo gordo, reduce las molestias y brinda mayor comodidad al caminar. Diseño suave y ajustable.",
    imagen: "images/corrector-juanetes-1.webp",
    benefits: [
      "Alivia el dolor de juanetes",
      "Ayuda a corregir la posición del dedo",
      "Diseño suave y confortable",
      "Ajuste de ángulo personalizable"
    ]
  },
  {
    id: 17,
    title: "Ejercitador de Muslos 4 en 1",
    category: "FITNESS",
    badge: "Oferta",
    originalPrice: 550,
    price: 450,
    description: "Tonifica y fortalece tu cuerpo desde casa. Ideal para ejercitar brazos, pecho, espalda, piernas y glúteos, sin necesidad de ir al gimnasio.",
    imagen: "images/ejercitador-muslos-4en1-1.webp",
    benefits: [
      "Tonifica brazos, pecho y espalda",
      "Moldea piernas y glúteos",
      "Fortalece muslos y zona interna",
      "Define y mejora tu postura"
    ]
  }
];

/* Número de WhatsApp Business (solo dígitos, con código de país); se usa como
   contacto general y como respaldo manual si el pedido no se pudo enviar. */
const WHATSAPP_NUMBER = "50487353593";

/* Apps Script (Google Sheets) que guarda el pedido en la hoja y envía la
   alerta a Telegram. Los pedidos del formulario se envían aquí. */
const ORDER_ENDPOINT_URL = "https://script.google.com/macros/s/AKfycbzBUHD--xe7p4Z0gPSice3aNfMEcUEJ7qdykyAUYNxCHzWDu9QdlChpx6oVhf77U4s1og/exec";

/* Descuentos por cantidad: 1 = normal, 2 = L.200 de descuento fijo */
const QTY_TIERS = [
  { qty: 1, label: "1 unidad", discountAmount: 0 },
  { qty: 2, label: "2 unidades", discountAmount: 200 }
];

function formatL(n) {
  return "L. " + n.toLocaleString("es-HN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* =========================================================
   RESEÑAS: plantillas por categoría para la página de producto
   ({producto} se reemplaza por el nombre real del producto)
========================================================= */
const CATEGORY_REVIEWS = {
  "FITNESS": [
    { name: "María José Flores", text: "Ya llevo un mes usando {producto} y los resultados se notan. Fácil de usar y no ocupa espacio en casa." },
    { name: "Carlos Martínez", text: "Excelente calidad, uso {producto} todos los días para entrenar. Llegó rápido y el pago contra entrega fue súper fácil." },
    { name: "Daniela Reyes", text: "{producto} me ayudó a retomar la rutina de ejercicio sin ir al gimnasio. 100% recomendado." },
    { name: "Luis Fernando Paz", text: "Buen material, bien resistente. {producto} superó mis expectativas por el precio." }
  ],
  "BIENESTAR CORPORAL": [
    { name: "Gabriela Mejía", text: "Uso {producto} en las noches y siento un alivio increíble. Vale cada lempira." },
    { name: "Fátima Cálix", text: "{producto} llegó a mi casa sin problema y es tal cual la foto. Muy conforme con la compra." },
    { name: "José Antonio Lagos", text: "Mi esposa está encantada con {producto}, se lo recomienda a todas sus amigas." },
    { name: "Karla Núñez", text: "Fácil de usar y {producto} realmente ayuda a relajar el cuerpo después de un día largo." }
  ],
  "SUPLEMENTOS": [
    { name: "Óscar Hernández", text: "Empecé a tomar {producto} hace unas semanas y ya siento más energía en el día a día." },
    { name: "Ana Lucía Rodríguez", text: "{producto} es fácil de incorporar a mi rutina diaria y el envío fue muy rápido." },
    { name: "Jorge Alberto Zelaya", text: "Buena calidad, se nota la diferencia desde las primeras semanas usando {producto}." },
    { name: "Pedro Martínez", text: "Recomiendo {producto}, el pago contra entrega me dio mucha confianza para comprar." }
  ]
};

function getProductReviews(product) {
  const templates = CATEGORY_REVIEWS[product.category] || CATEGORY_REVIEWS["FITNESS"];
  return templates.map(t => ({
    name: t.name,
    rating: 5,
    text: t.text.replace(/\{producto\}/g, product.title)
  }));
}

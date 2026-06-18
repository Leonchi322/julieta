/* ================================================================
   JULIETA'S HUB — script.js
   ---------------------------------------------------------------
   CÓMO PERSONALIZAR:
   1. Editá los arrays de datos abajo (universidades, tartas, pistas).
   2. Para agregar un ítem nuevo, simplemente copiá un objeto del
      array y pegalo con los datos nuevos. El HTML se genera solo.
   3. Para las imágenes, reemplazá las URLs de Unsplash por las
      tuyas propias. Tamaño recomendado: 800x500 px.
================================================================ */


/* ================================================================
   DATOS: SECCIÓN 1 — PSICOLOGÍA
   Cada objeto representa una universidad o lugar de estudio.
================================================================ */
const universidades = [
  {
    id: "uba",
    emoji: "🏛️",
    nombre: "UBA – Fac. de Psicología",
    ubicacion: "Independencia 3065, CABA",
    descripcion: "Una de las facultades de psicología más grandes de América Latina.",
    // ↓ Reemplazá esta URL por una imagen real de la universidad
    imagen: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    datoDestacado: "Tiene más de 30.000 estudiantes activos y su biblioteca especializada es referencia en toda la región."
  },
  {
    id: "unc",
    emoji: "🌿",
    nombre: "UNC – Córdoba",
    ubicacion: "Enrique Barros s/n, Córdoba Capital",
    descripcion: "Universidad Nacional de Córdoba, con tradición centenaria en humanidades.",
    imagen: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80",
    datoDestacado: "Fundada en 1613, es la universidad más antigua de Argentina y pionera en reformas académicas."
  },
  {
    id: "unlp",
    emoji: "🏫",
    nombre: "UNLP – La Plata",
    ubicacion: "Calle 51 entre 123 y 124, La Plata",
    descripcion: "Fuerte enfoque clínico y orientación psicoanalítica de renombre.",
    imagen: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
    datoDestacado: "Su cátedra de Psicoanálisis es referente en toda Latinoamérica, con una producción académica muy activa."
  },
  {
    id: "austral",
    emoji: "✨",
    nombre: "Universidad Austral",
    ubicacion: "Av. Juan de Garay 125, CABA",
    descripcion: "Privada, con programa de Psicología enfocado en la dimensión humanista.",
    imagen: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    datoDestacado: "Ofrece una especialización en Neuropsicología muy valorada en el mercado laboral actual."
  },
  {
    id: "palermo",
    emoji: "🎨",
    nombre: "Universidad de Palermo",
    ubicacion: "Mario Bravo 1259, CABA",
    descripcion: "Diseño curricular moderno con orientación en Psicología social y organizacional.",
    imagen: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
    datoDestacado: "Cuenta con centros de práctica propios y convenios internacionales para intercambios estudiantiles."
  },
  {
    id: "favaloro",
    emoji: "🔬",
    nombre: "Univ. Favaloro",
    ubicacion: "Solís 453, CABA",
    descripcion: "Enfoque en neurociencias y psicología cognitiva integrada con medicina.",
    imagen: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80",
    datoDestacado: "Es una de las pocas universidades que integra psicología clínica con tecnología de neuroimagen desde el grado."
  }
];


/* ================================================================
   DATOS: SECCIÓN 2 — REPOSTERÍA (TARTAS DULCES)
   Cada objeto incluye receta completa e ingredientes.
================================================================ */
const tartas = [
  {
    id: "lemon-pie",
    emoji: "🍋",
    nombre: "Lemon Pie",
    subtitulo: "Clásica y tentadora",
    imagen: "https://images.unsplash.com/photo-1621236378699-8597faf6a176?w=800&q=80",
    ingredientes: [
      "200 g de galletitas de vainilla",
      "80 g de manteca derretida",
      "4 yemas de huevo",
      "1 lata de leche condensada (395 g)",
      "120 ml de jugo de limón fresco (aprox. 4 limones)",
      "Ralladura de 2 limones",
      "4 claras de huevo",
      "150 g de azúcar para el merengue",
      "Una pizca de cremor tártaro"
    ],
    pasos: [
      "Triturá las galletitas hasta obtener un polvo fino y mezclá con la manteca derretida.",
      "Formas la base en un molde de 24 cm y refrigerá 30 minutos.",
      "Batí las yemas con la leche condensada, el jugo y la ralladura de limón hasta integrar.",
      "Volcá el relleno sobre la base fría y horneá a 170°C por 20 minutos.",
      "Preparás el merengue: batí las claras con cremor tártaro hasta picos firmes, agregá el azúcar de a poco.",
      "Cubrí la tarta con el merengue formando picos y gratinás 3–4 minutos hasta dorar.",
      "Dejá enfriar completamente antes de desmoldar."
    ],
    tip: "🔑 Secreto: usá limones a temperatura ambiente y exprimí a mano — rendís más jugo. El relleno tiene que quedar apenas tembloroso al salir del horno, se termina de cuajar al enfriar."
  },
  {
    id: "frutillas",
    emoji: "🍓",
    nombre: "Tarta de Frutillas",
    subtitulo: "Fresca y primaveral",
    imagen: "https://images.unsplash.com/photo-1488477181228-c1d6bf9dce14?w=800&q=80",
    ingredientes: [
      "230 g de harina 0000",
      "120 g de manteca fría en cubos",
      "50 g de azúcar impalpable",
      "1 yema + 2 cucharadas de agua fría",
      "500 g de frutillas frescas",
      "250 g de crema de leche",
      "200 g de queso crema",
      "70 g de azúcar",
      "1 cdita de extracto de vainilla",
      "3 hojas de gelatina sin sabor"
    ],
    pasos: [
      "Hacé la masa quebrada: mezclá harina, azúcar y manteca fría hasta obtener textura de arena.",
      "Agregá la yema y agua fría, uní sin amasar demasiado. Envolvé y refrigerá 1 hora.",
      "Estirá la masa, formas el molde y cociná a blanco (con papel y peso) a 180°C por 15 min.",
      "Para la crema: hidratá la gelatina en agua fría, disolven a baño María.",
      "Batí la crema a punto chantilly, integrá el queso crema, azúcar y vainilla.",
      "Incorporá la gelatina tibia a la crema con movimientos envolventes.",
      "Volcá la crema sobre la base fría y acomodá las frutillas cortadas en mitades.",
      "Refrigerá mínimo 3 horas antes de servir."
    ],
    tip: "🔑 Secreto: antes de colocar las frutillas, pasalas por un almíbar liviano de azúcar y un chorrito de limón — quedan brillantes y no se oxidan. La masa queda mucho más crocante si la refrigerás la noche anterior."
  },
  {
    id: "toffee",
    emoji: "🍯",
    nombre: "Tarta Toffee",
    subtitulo: "Irresistiblemente caramelizada",
    imagen: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80",
    ingredientes: [
      "200 g de galletitas de chocolate",
      "80 g de manteca derretida",
      "1 lata de leche condensada (para el dulce de leche tipo toffee)",
      "300 ml de crema de leche",
      "3 bananas (opcional, combinan perfecto)",
      "100 g de chocolate semiamargo",
      "Sal marina en escamas para decorar"
    ],
    pasos: [
      "Hacé la base triturando las galletitas con la manteca derretida, presioná en molde y refrigerá.",
      "Para el toffee casero: herví la lata de leche condensada sumergida en agua por 2.5 horas (o usá dulce de leche repostero).",
      "Volcá el toffee/dulce de leche sobre la base y refrigerá 30 minutos.",
      "Si usás bananas, colocás rodajas sobre el toffee antes de la crema.",
      "Batí la crema a punto chantilly y cubrí generosamente la tarta.",
      "Derretí el chocolate a baño María y hacé hilos decorativos por encima.",
      "Terminá con unas escamas de sal marina — el contraste es mágico."
    ],
    tip: "🔑 Secreto: la sal marina sobre el chocolate no es decoración, es el truco que equilibra el dulzor y hace que todo el mundo pida receta. Serví bien fría, casi congelada en verano."
  },
  {
    id: "chocolate",
    emoji: "🍫",
    nombre: "Tarta de Chocolate",
    subtitulo: "Para las emergencias serias",
    imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    ingredientes: [
      "180 g de chocolate semiamargo al 70%",
      "100 g de manteca",
      "3 huevos",
      "150 g de azúcar",
      "80 g de harina 0000",
      "1 cdita de esencia de vainilla",
      "Pizca de sal",
      "200 ml de crema para la ganache",
      "150 g de chocolate extra para la ganache"
    ],
    pasos: [
      "Derretí el chocolate con la manteca a baño María, dejá entibiar.",
      "Batí los huevos con el azúcar hasta que estén espumosos y tripliquen volumen.",
      "Integrá el chocolate derretido con movimientos envolventes.",
      "Incorporá la harina tamizada, vainilla y sal.",
      "Volcá en molde enmantecado y horneá a 175°C por 22–25 minutos (el centro debe quedar húmedo).",
      "Para la ganache: calentá la crema hasta antes de hervir, volcá sobre el chocolate picado, mezclá hasta sedoso.",
      "Cubrí la tarta fría con la ganache y decorá con berries frescos o cacao."
    ],
    tip: "🔑 Secreto: el chocolate debe ser de calidad (mínimo 60% cacao). El centro del bizcochuelo tiene que estar apenas húmedo al sacar — si sale completamente seco, se secó de más. ¡Mejor poco que mucho!"
  },
  {
    id: "manzana",
    emoji: "🍎",
    nombre: "Tarta de Manzana",
    subtitulo: "La de siempre, perfecta siempre",
    imagen: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=800&q=80",
    ingredientes: [
      "250 g de harina",
      "125 g de manteca fría",
      "1 huevo",
      "30 g de azúcar",
      "Pizca de sal",
      "4–5 manzanas verdes Granny Smith",
      "60 g de azúcar morena",
      "1 cdita de canela molida",
      "Jugo de medio limón",
      "1 cdita de fécula de maíz",
      "Mermelada de damasco para pintar"
    ],
    pasos: [
      "Hacé la masa sablée, formas el molde y refrigerá 30 minutos.",
      "Pelá y cortá las manzanas en láminas finas. Mezclá con azúcar morena, canela, limón y fécula.",
      "Cociná las manzanas 5 minutos en sartén para quitarles parte del líquido.",
      "Volcá el relleno sobre la masa y acomodá las láminas en espiral para que quede bonita.",
      "Horneá a 190°C por 40–45 minutos hasta que la masa esté dorada.",
      "En caliente, pintá con mermelada de damasco caliente para que quede brillante.",
      "Dejá enfriar sobre una rejilla antes de cortar."
    ],
    tip: "🔑 Secreto: usar mitad manzana Granny Smith (ácida) + mitad Red Delicious (dulce) da una profundidad de sabor que la hace diferente. El almíbar de damasco al final no es opcional — hace toda la diferencia visual y de sabor."
  }
];


/* ================================================================
   DATOS: SECCIÓN 3 — PATINAJE ARTÍSTICO
   Cada objeto representa un club, pista o lugar de práctica.
================================================================ */
const pistas = [
  {
    id: "club-hielo-baires",
    emoji: "⛸️",
    nombre: "Club de Hielo Buenos Aires",
    ubicacion: "Hipódromo de Palermo, CABA",
    descripcion: "La pista más icónica de la ciudad, referente del patinaje artístico porteño.",
    imagen: "https://images.unsplash.com/photo-1548484352-ea579e5233a8?w=800&q=80",
    datoUtil: "Tipo de pista: hielo natural refrigerado. Tiene clases para adultos los lunes, miércoles y viernes por la tarde. Ambiente cálido y muy técnico."
  },
  {
    id: "skating-zona-norte",
    emoji: "🌟",
    nombre: "Skating Club Zona Norte",
    ubicacion: "Av. del Libertador 16500, San Isidro",
    descripcion: "Club familiar con excelentes profes de artístico y buen ambiente entre las chicas.",
    imagen: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80",
    datoUtil: "Ofrecen clases individuales y grupales. La pista tiene 1800 m² y climatización perfecta. Ideal para retomar después de un tiempo sin patinar."
  },
  {
    id: "hielo-total",
    emoji: "🏆",
    nombre: "Hielo Total",
    ubicacion: "Panamericana Km. 36, Tortuguitas",
    descripcion: "Moderno centro de hielo con categorías competitivas y recreativas.",
    imagen: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
    datoUtil: "Una de las pocas pistas del GBA con medidas olímpicas (30×60 m). Tienen programa de adultos retomadores muy organizado y profes muy pacientes."
  },
  {
    id: "dream-ice",
    emoji: "💫",
    nombre: "Dream Ice & Sports",
    ubicacion: "Av. Cabildo 3200, CABA",
    descripcion: "Centro deportivo especializado en patinaje, con coreógrafas de primer nivel.",
    imagen: "https://images.unsplash.com/photo-1541882183-b6a0508a396c?w=800&q=80",
    datoUtil: "Realizan shows y exhibiciones internas trimestrales donde las alumnas pueden presentarse. Excelente para quien quiere el aspecto artístico más desarrollado."
  },
  {
    id: "metroice",
    emoji: "🎵",
    nombre: "MetroIce",
    ubicacion: "Lavalle 838, CABA (Galería)",
    descripcion: "La histórica pista del microcentro porteño, compacta y con mucho ambiente.",
    imagen: "https://images.unsplash.com/photo-1570652680849-6ba1bde311d9?w=800&q=80",
    datoUtil: "Pista más pequeña pero con mucha historia. Es perfecta para practicar elementos técnicos. Suelen poner música de shows y exhibiciones durante la tarde libre."
  }
];


/* ================================================================
   MOTOR: Generación de Tarjetas (función genérica reutilizable)
================================================================ */

/**
 * Crea y renderiza tarjetas en un contenedor dado.
 * @param {string}   containerId  - ID del elemento div contenedor
 * @param {Array}    dataArray    - Array de objetos de datos
 * @param {string}   type         - "universidad" | "tarta" | "pista"
 */
function renderCards(containerId, dataArray, type) {
  const container = document.getElementById(containerId);
  if (!container) return;

  dataArray.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Ver detalles de ${item.nombre}`);

    // Generá el texto del subtítulo según el tipo
    let subtitleText = "";
    if (type === "universidad") subtitleText = item.ubicacion;
    if (type === "tarta")       subtitleText = item.subtitulo;
    if (type === "pista")       subtitleText = item.ubicacion;

    card.innerHTML = `
      <span class="card-emoji" aria-hidden="true">${item.emoji}</span>
      <h3 class="card-title">${item.nombre}</h3>
      <p class="card-subtitle">${subtitleText}</p>
      <span class="card-cta">Ver más</span>
    `;

    // Animación de entrada con stagger
    card.style.opacity = "0";
    setTimeout(() => {
      card.style.opacity = "";
      card.classList.add("is-visible");
    }, 80 * index);

    // Evento clic → abre modal con datos del item
    card.addEventListener("click", () => openModal(item, type));

    // También permite abrir con Enter (accesibilidad)
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item, type);
      }
    });

    container.appendChild(card);
  });
}


/* ================================================================
   MODAL: Apertura y cierre
================================================================ */
const modal        = document.getElementById("modal");
const modalImg     = document.getElementById("modal-img");
const modalContent = document.getElementById("modal-content");
const modalClose   = document.getElementById("modal-close");

/**
 * Abre el modal con el contenido dinámico correcto según el tipo.
 * @param {Object} item  - Objeto de datos (universidad, tarta o pista)
 * @param {string} type  - "universidad" | "tarta" | "pista"
 */
function openModal(item, type) {
  // Imagen
  modalImg.src  = item.imagen;
  modalImg.alt  = item.nombre;

  // Contenido HTML dinámico según el tipo
  let html = "";

  if (type === "universidad") {
    html = `
      <span class="modal-label">📍 ${item.ubicacion}</span>
      <h3>${item.nombre}</h3>
      <p style="font-size:0.95rem; color:var(--color-text-muted); margin-top:0.7rem; line-height:1.65;">
        ${item.descripcion}
      </p>
      <div class="modal-fact">
        ✨ <strong>Dato destacado:</strong> ${item.datoDestacado}
      </div>
    `;
  }

  else if (type === "tarta") {
    // Genera lista de ingredientes y pasos de la receta
    const ingredientesHTML = item.ingredientes
      .map(i => `<li>${i}</li>`)
      .join("");

    const pasosHTML = item.pasos
      .map((p, idx) => `<li>${p}</li>`)
      .join("");

    html = `
      <span class="modal-label">${item.subtitulo}</span>
      <h3>${item.nombre}</h3>

      <div class="recipe-section">
        <h4>🧾 Ingredientes</h4>
        <ul>${ingredientesHTML}</ul>
      </div>

      <div class="recipe-section">
        <h4>👩‍🍳 Preparación paso a paso</h4>
        <ol>${pasosHTML}</ol>
      </div>

      <div class="recipe-tip">${item.tip}</div>
    `;
  }

  else if (type === "pista") {
    html = `
      <span class="modal-label">📍 ${item.ubicacion}</span>
      <h3>${item.nombre}</h3>
      <p style="font-size:0.95rem; color:var(--color-text-muted); margin-top:0.7rem; line-height:1.65;">
        ${item.descripcion}
      </p>
      <div class="modal-fact">
        ⛸️ <strong>Dato útil:</strong> ${item.datoUtil}
      </div>
    `;
  }

  modalContent.innerHTML = html;

  // Abre el modal
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden"; // previene scroll del fondo
  modalClose.focus();
}

/** Cierra el modal */
function closeModal() {
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
}

// Botón ✕
modalClose.addEventListener("click", closeModal);

// Clic en el overlay (fuera del box) → cierra
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// Tecla Escape → cierra
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});


/* ================================================================
   INICIALIZACIÓN: renderizar las 3 secciones
================================================================ */
document.addEventListener("DOMContentLoaded", () => {

  // Sección 1: Psicología
  renderCards("psicologia-grid", universidades, "universidad");

  // Sección 2: Repostería
  renderCards("reposteria-grid", tartas, "tarta");

  // Sección 3: Patinaje
  renderCards("patinaje-grid", pistas, "pista");

  // Año actual en el footer
  document.getElementById("year").textContent = new Date().getFullYear();

});
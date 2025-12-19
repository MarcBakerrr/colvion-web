// ============================================
// COLVION - CONTENIDO EDITABLE
// ============================================
// Este archivo contiene TODO el copy de la landing.
// Modifica aquí para cambiar textos sin tocar componentes.
// Ideal para 21.dev, Cursor o Claude.
// ============================================

export const siteConfig = {
  name: "COLVION",
  tagline: "Ingeniería de Carga para Maquinaria Pesada",
  domain: "https://colvion.com",
  locale: "es_ES",
  twitterHandle: "@colvion",
  whatsapp: {
    number: "34XXXXXXXXX", // TODO: Cambiar por número real
    message: "Hola, vi la web de Robot Sprint 14D.\n\nQuiero saber si mi zona sigue disponible.\n\nOpero en: \nTengo: ",
  },
};

// Genera la URL de WhatsApp con mensaje prellenado
export const getWhatsAppUrl = () => {
  const encodedMessage = encodeURIComponent(siteConfig.whatsapp.message);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodedMessage}`;
};

export const seoConfig = {
  title: "Robot Sprint 14D™ | 3 Citas Técnicas en 14 Días | COLVION",
  description: "Tu robot fresador de 80.000€ no se compró para estar parado. 3 oportunidades de intervención técnica validadas en 14 días o devolución del 100%. Exclusivo para empresas de pocería sin zanja en Madrid.",
  keywords: [
    "pocería sin zanja",
    "rehabilitación tuberías",
    "fresado robotizado",
    "CCTV tuberías",
    "manga continua",
    "packers tuberías",
    "desatascos Madrid",
    "rehabilitación bajantes",
  ],
  ogImage: "/og-image.jpg",
};

export const hero = {
  badge: "Robot Sprint 14D™",
  title: "Tu robot fresador de 80.000€",
  titleHighlight: "no se compró para estar parado.",
  subtitle: "3 citas técnicas validadas en 14 días. O devolución del 100%.",
  description: "En 14 días te entregamos 3 oportunidades de intervención técnica de entre 3.000€ y 15.000€ cada una. Propietarios particulares en la Comunidad de Madrid que ya tienen un problema estructural real.",
  secondaryText: "Sin perder tiempo en desatascos de 80€ que no escalan.",
  checklist: [
    "Solo tecnología Sin Zanja (CCTV / fresado / packer / manga)",
    "Exclusividad: 1 empresa por zona en la Comunidad de Madrid",
    "Garantía: 14 días → 3 citas técnicas o devolución 100%",
  ],
  cta: {
    text: "💬 Ver si mi zona sigue disponible",
    href: "whatsapp",
  },
  scarcity: "Quedan 4 zonas disponibles en la Comunidad de Madrid",
  steps: "Me escribes → te confirmo disponibilidad → si hay hueco, agendamos 15 min",
};

export const storySection = {
  title: "Cuando el movimiento",
  titleHighlight: "no se traduce en margen",
  story: {
    time: "7:00 de la mañana.",
    content: "Tu técnico cruza Madrid por un \"atasco\". 90 minutos después: 120€ facturados. El robot fresador sigue parado en la nave.",
    conclusion: "Dices \"hay movimiento\". El Excel dice",
    highlight: "margen bajo",
  },
};

export const problemsSection = {
  title: "Esto suele significar tres cosas:",
  problems: [
    {
      title: "Tecnología infrautilizada",
      description: "Invertiste en maquinaria de alto nivel. Pero trabaja muy por debajo de su capacidad real.",
    },
    {
      title: "Ruido constante",
      description: "La mayoría de avisos son problemas simples. No justifican diagnóstico ni obra técnica.",
    },
    {
      title: "Dependencia del azar",
      description: "Si el teléfono no suena, el mes se cae. No hay control. No hay previsión.",
    },
  ],
  quote: "Imagina saber el lunes qué obras cerrarás el viernes.",
};

export const demandSection = {
  title: "El problema no es la demanda.",
  titleHighlight: "Es el filtrado.",
  stat: "40%",
  statContext: "de las urgencias por atasco esconden algo grave. Raíces. Roturas. Colapsos. Tramos mal ejecutados.",
  problems: [
    "El propietario no sabe explicarlo.",
    "El fontanero común no sabe detectarlo.",
    "Y la obra acaba en la empresa equivocada.",
  ],
  conclusion: "Esas patologías solo se resuelven con diagnóstico y tecnología Sin Zanja.",
};

export const robotflowSection = {
  badge: "CENTRAL DE VALIDACIÓN ROBOTFLOW™",
  title: "No nos basamos en suerte.",
  intro: "Funciona porque el 40% de las urgencias esconden patología estructural. Nosotros detectamos esas señales antes de que muevas un dedo.",
  listTitle: "Nuestra Central de Validación identifica:",
  symptoms: [
    "Atascos recurrentes",
    "Humedades persistentes",
    "Olores constantes",
    "Hundimientos o pérdidas de pendiente",
  ],
  outcome: "Cuando esos síntomas se cruzan, el caso deja de ser un desatasco. Se convierte en una oportunidad de intervención técnica.",
  tagline: "Filtramos el ruido. Tú solo mueves el camión cuando la obra lo merece.",
};

export const guaranteeSection = {
  title: "La garantía existe porque el sistema funciona",
  description: "RobotFlow™ está construido sobre datos reales. Patrones de búsqueda. Síntomas recurrentes. Comportamiento de propietarios con problemas estructurales.",
  intro: "Por eso ofrecemos esto:",
  numbers: [
    { value: "14", label: "Días" },
    { value: "3", label: "Citas técnicas" },
    { value: "100%", label: "Devolución" },
  ],
  footer: "Sin letra pequeña. Sin excusas.",
};

export const exclusivitySection = {
  title: "Solo trabajamos con una empresa por zona.",
  lines: [
    "Si saturamos el sistema, deja de funcionar.",
    "Preferimos rechazar 10 empresas que fallar a 1.",
  ],
};

export const deliverablesSection = {
  title: "Qué recibes en 14 días",
  intro: "3 oportunidades de intervención técnica, cada una con:",
  items: [
    {
      icon: "📍",
      title: "Cita confirmada con propietario particular",
      description: "Contacto directo, sin intermediarios.",
    },
    {
      icon: "🏠",
      title: "Dirección exacta",
      description: "Ubicación precisa del inmueble.",
    },
    {
      icon: "📋",
      title: "Descripción del problema y por qué es estructural",
      description: "Validación técnica previa.",
    },
    {
      icon: "✓",
      title: "Lista para diagnosticar y presupuestar",
      description: "Sin filtrado adicional necesario.",
    },
  ],
  footer: "No son avisos. Son casos con lógica técnica.",
};

export const processSection = {
  title: "Cómo funciona",
  steps: [
    {
      number: 1,
      title: "Detección",
      description: "Encontramos propietarios en tu zona con síntomas de rotura grave.",
    },
    {
      number: 2,
      title: "Filtrado",
      description: "Descartamos todo lo que no requiere tu tecnología.",
    },
    {
      number: 3,
      title: "Entrega",
      description: "Recibes 3 citas listas para presupuestar.",
    },
  ],
  tagline: "Filtramos el ruido. Tú solo mueves el camión cuando la obra lo merece.",
};

export const sprintSection = {
  badge: "ROBOT SPRINT 14D™",
  title: "En 14 días te entregamos 3 oportunidades de intervención técnica validadas con el Método RobotFlow™.",
  highlight: "Cada oportunidad representa una obra potencial de entre 3.000€ y 15.000€.",
  guarantee: "Garantía total: Si no recibes estas 3 citas, devolución del 100%.",
  vision: "Imagina ser la empresa de tu zona que rechaza desatascos porque tiene la agenda llena de rehabilitaciones.",
};

export const requirementsSection = {
  title: "Requisitos para trabajar juntos",
  items: [
    "Unidad de inspección CCTV",
    "Al menos un sistema de rehabilitación (fresador, packers o manga)",
    "Capacidad para absorber 10+ obras técnicas al mes",
    "Facturación superior a 300.000€",
  ],
  warning: "Si no cumples esto, no seguimos adelante.",
};

export const auditSection = {
  title: "Qué incluye la auditoría gratuita",
  cards: [
    {
      title: "Mapa de Obras Ocultas",
      description: "Volumen real de búsquedas mensuales en tu zona que indican patología estructural.",
    },
    {
      title: "Auditoría de Lucro Cesante",
      description: "Cuánto dinero estás dejando de facturar por tener maquinaria parada.",
    },
    {
      title: "Reporte de Competencia",
      description: "Qué empresas están captando mal la demanda y cómo quitarles las obras de alto margen.",
    },
  ],
  note: "Si no hay encaje, te lo decimos. Y te llevas la información igualmente.",
};

export const finalCtaSection = {
  title: "Cada semana con el robot parado es facturación que no vuelve.",
  urgency: "Tu competencia ya está mirando esto. La diferencia es quién pregunta primero.",
  cta: {
    text: "💬 ¿Mi zona sigue disponible?",
    href: "whatsapp",
  },
  steps: [
    "Me escribes por WhatsApp",
    "Te confirmo disponibilidad en menos de 2 horas",
    "Si hay hueco, agendamos la auditoría (15 min)",
  ],
  meta: "15 minutos · Sin compromiso · 1 empresa por zona",
  guaranteeBadge: "3 citas técnicas validadas en 14 días. O devolución del 100%.",
};

export const psSection = {
  items: [
    {
      label: "P.D.",
      text: "Varias zonas de la Comunidad de Madrid ya están reservadas. Si quieres saber si la tuya sigue libre, escríbeme. Te confirmo en menos de 2 horas.",
    },
    {
      label: "P.P.D.",
      text: "¿Tienes la tecnología pero dudas si encajas? Escríbeme igual. En 2 minutos de chat lo sabrás.",
    },
  ],
};

export const footer = {
  copyright: `© ${new Date().getFullYear()} COLVION. Todos los derechos reservados.`,
};

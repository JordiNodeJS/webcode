import { precios } from "@/lib/precios";

export interface Servicio {
  slug: string;
  ruta: string;
  nombre: string;
  tituloSeo: string;
  descripcionSeo: string;
  titular: string;
  apoyo: string;
  precio: string;
  paraTi: string[];
  incluye: string[];
  subePrecio: string[];
  preguntas: { pregunta: string; respuesta: string }[];
  relacionados: string[];
}

export const servicios: Servicio[] = [
  {
    slug: "web-development",
    ruta: "/soluciones/web-development",
    nombre: "Web para tu negocio",
    tituloSeo: `Página web para tu negocio ${precios.desarrollo.etiqueta} | webcode`,
    descripcionSeo:
      `Diseño web a medida en Barcelona para pequeños negocios, ${precios.desarrollo.etiqueta} sin IVA. Una sola persona, trato directo y precios a la vista.`,
    titular: "Una web hecha para tu negocio, no una plantilla con tu logo",
    apoyo:
      "Presento tu negocio como es, con tus servicios, tus horarios y una forma clara de contactarte. Pensada para que te encuentren en Google y para que se entienda en el móvil.",
    precio: precios.desarrollo.etiqueta,
    paraTi: [
      "Tienes un comercio o servicio de barrio y aún no tienes web, o la que tienes no te representa.",
      "Eres artista o artesano y quieres enseñar tu obra con el cuidado que merece.",
      "Sois una cooperativa o entidad y necesitáis una web clara para vuestra gente."
    ],
    incluye: [
      "Diseño a medida con tu identidad, sin plantillas forzadas",
      "Páginas de servicios, quién eres y contacto con formulario",
      "Versión móvil cuidada y carga rápida",
      "SEO técnico de base: estructura y textos que Google entiende",
      "Te enseño a cambiar textos y fotos sin depender de mí para todo"
    ],
    subePrecio: [
      "Muchas secciones o idiomas adicionales",
      "Funciones a medida: catálogo con pedidos, área privada, integraciones",
      "Textos o fotografía que haya que producir desde cero"
    ],
    preguntas: [
      {
        pregunta: "¿Qué necesitas de mí?",
        respuesta:
          "Que me cuentes tu negocio y me pases los textos y fotos que ya tengas. Si no tienes material, lo vemos juntos: te digo qué hace falta y cómo conseguirlo sin complicarte."
      },
      {
        pregunta: "¿La web es mía?",
        respuesta:
          "Sí. El dominio se registra a tu nombre y la web es tuya; si un día quieres cambiar de proveedor, te llevas todo."
      }
    ],
    relacionados: ["mantenimiento", "seo", "reservas"]
  },
  {
    slug: "mantenimiento",
    ruta: "/soluciones/mantenimiento",
    nombre: "Mantenimiento",
    tituloSeo: `Mantenimiento web ${precios.mantenimiento.etiqueta} | webcode`,
    descripcionSeo:
      `Mantenimiento de tu página web ${precios.mantenimiento.etiqueta} sin IVA: actualizaciones, copias de seguridad y cambios pequeños, hablando siempre conmigo.`,
    titular: "Tu web al día sin que tengas que pensar en ella",
    apoyo:
      "Actualizaciones, copias de seguridad y cambios pequeños hechos por la misma persona que hizo tu web. Sin tickets ni intermediarios.",
    precio: precios.mantenimiento.etiqueta,
    paraTi: [
      "Tu web funciona pero nadie la actualiza y te da miedo tocarla.",
      "Quieres cambiar horarios, precios o fotos sin pelearte con un panel.",
      "Prefieres pagar una cuota clara a sustos cuando algo se rompe."
    ],
    incluye: [
      "Actualizaciones y revisión de seguridad",
      "Copias de seguridad periódicas",
      "Cambios pequeños de textos, fotos y horarios",
      "Revisión de que el formulario y los enlaces siguen funcionando"
    ],
    subePrecio: [
      "Tiendas con mucho catálogo o funciones a medida",
      "Cambios grandes de diseño o secciones nuevas, que se presupuestan aparte"
    ],
    preguntas: [
      {
        pregunta: "¿Aceptas webs que no hiciste tú?",
        respuesta:
          "Sí, si la tecnología lo permite. Primero la reviso y te digo con honestidad si puedo mantenerla o si compensa rehacerla."
      },
      {
        pregunta: "¿Qué cuenta como cambio pequeño?",
        respuesta:
          "Textos, fotos, horarios, precios y ajustes menores de estilo. Una sección nueva o una función nueva es un proyecto aparte, con su precio cerrado antes de empezar."
      }
    ],
    relacionados: ["web-development", "seo", "rediseno"]
  },
  {
    slug: "e-commerce",
    ruta: "/soluciones/e-commerce",
    nombre: "Tienda online",
    tituloSeo: `Tienda online para tu negocio ${precios.ecommerce.etiqueta} | webcode`,
    descripcionSeo:
      `Tienda online para pequeños negocios y cooperativas ${precios.ecommerce.etiqueta} sin IVA: catálogo, pagos, pedidos y envíos desde tu barrio o tu comarca.`,
    titular: "Tu tienda también vende cuando bajas la persiana",
    apoyo:
      "Catálogo, pagos y envíos pensados para un negocio pequeño: que comprar sea fácil y que gestionar pedidos no te coma el día.",
    precio: precios.ecommerce.etiqueta,
    paraTi: [
      "Vendes productos en tu tienda y quieres vender también online.",
      "Eres productor o cooperativa y vendes desde tu comarca.",
      "Vendes por mensajes y quieres pedidos ordenados con pago hecho."
    ],
    incluye: [
      "Catálogo con fichas claras y buscador sencillo",
      "Pago con tarjeta y pasarela segura",
      "Pedidos, avisos por correo y gestión de stock básica",
      "Gastos de envío por zona y recogida en tienda si la ofreces"
    ],
    subePrecio: [
      "Muchos productos o variantes complejas",
      "Integraciones con tu programa de gestión o de envíos",
      "Varios idiomas o monedas"
    ],
    preguntas: [
      {
        pregunta: "¿Cómo se cobra?",
        respuesta:
          "Con tarjeta a través de una pasarela de pago segura; el dinero va a tu cuenta. Vemos juntos qué pasarela te conviene según tus comisiones y tu banco."
      },
      {
        pregunta: "¿Y los envíos y devoluciones?",
        respuesta:
          "Configuramos zonas y precios de envío según cómo trabajes, y dejamos las condiciones de devolución escritas y claras en la tienda."
      }
    ],
    relacionados: ["web-development", "seo", "mantenimiento"]
  },
  {
    slug: "landing-pages",
    ruta: "/soluciones/landing-pages",
    nombre: "Página de campaña",
    tituloSeo: `Landing page ${precios.landing.etiqueta} | webcode`,
    descripcionSeo:
      `Una landing page para tu campaña, colección o evento por ${precios.landing.etiqueta} sin IVA. Una página, un objetivo, hecha a medida en Barcelona.`,
    titular: "Una página, un objetivo",
    apoyo:
      "Para una colección, un evento o una promoción: una sola página que explica, convence y recoge contactos o reservas.",
    precio: precios.landing.etiqueta,
    paraTi: [
      "Lanzas algo concreto y no necesitas una web entera.",
      "Quieres probar una idea antes de invertir en la web completa.",
      "Necesitas una página para compartir en redes o en un cartel con QR."
    ],
    incluye: [
      "Diseño a medida centrado en una sola acción",
      "Formulario de contacto o reserva",
      "Carga rápida en el móvil, que es donde llegará la gente",
      "Medición básica de visitas si la quieres"
    ],
    subePrecio: [
      "Pago online dentro de la página",
      "Varias versiones para campañas distintas"
    ],
    preguntas: [
      {
        pregunta: "¿Cuándo no basta una landing?",
        respuesta:
          "Si necesitas enseñar muchos servicios, vender un catálogo o que Google te encuentre por varias búsquedas, compensa la web completa. Te lo digo antes de que pagues."
      }
    ],
    relacionados: ["web-development", "seo", "consulting"]
  },
  {
    slug: "rediseno",
    ruta: "/soluciones/rediseno",
    nombre: "Rediseño web",
    tituloSeo: `Rediseño de tu web ${precios.rediseno.etiqueta} | webcode`,
    descripcionSeo:
      `Rediseño de tu página web antigua ${precios.rediseno.etiqueta} sin IVA: como nueva, sin perder tus textos, tu dominio ni tu posicionamiento.`,
    titular: "Tu web vieja, como nueva",
    apoyo:
      "Si tu web se ve antigua, no se entiende en el móvil o nadie te contacta desde ella, la rehago conservando lo que ya funciona.",
    precio: precios.rediseno.etiqueta,
    paraTi: [
      "Tu web tiene años y ya no representa a tu negocio.",
      "En el móvil se ve mal y la gente se va sin contactar.",
      "Cambiaste de local, de servicios o de imagen y la web quedó atrás."
    ],
    incluye: [
      "Diseño nuevo a medida, con tu identidad actual",
      "Migración de textos y fotos que merezca la pena conservar",
      "Redirecciones para no perder las páginas que Google ya conoce",
      "Formulario y contacto funcionando desde el primer día"
    ],
    subePrecio: [
      "Añadir tienda, reservas o funciones nuevas",
      "Reescribir todos los textos o hacer fotografía nueva"
    ],
    preguntas: [
      {
        pregunta: "¿Qué pasa con mi dominio y mi correo?",
        respuesta:
          "Se quedan como están: el dominio sigue a tu nombre y el correo no se toca. Solo cambia la web que se ve."
      },
      {
        pregunta: "¿Perderé mi posición en Google?",
        respuesta:
          "Trabajo para que no: conservo las direcciones importantes y redirijo las que cambien, para que Google entienda que es la misma web mejorada."
      }
    ],
    relacionados: ["web-development", "seo", "mantenimiento"]
  },
  {
    slug: "reservas",
    ruta: "/soluciones/reservas",
    nombre: "Reservas y citas",
    tituloSeo: `Reservas online para tu negocio ${precios.reservas.etiqueta} | webcode`,
    descripcionSeo:
      `Sistema de reservas online para peluquerías y servicios de barrio ${precios.reservas.etiqueta} sin IVA: tu agenda en la web, sin llamadas constantes.`,
    titular: "Tu agenda en la web",
    apoyo:
      "Que tus clientes pidan cita desde la web viendo tus huecos reales, y tú recibas la reserva ordenada sin estar pendiente del teléfono.",
    precio: precios.reservas.etiqueta,
    paraTi: [
      "Peluquerías, barberías y servicios que trabajan con cita.",
      "Recibes las reservas por llamadas y mensajes y a veces se cruzan.",
      "Quieres que te reserven también fuera de tu horario de atención."
    ],
    incluye: [
      "Agenda online con tus servicios, duración y horarios",
      "Avisos de reserva para ti y para el cliente",
      "Recordatorios para reducir plantones",
      "Cancelación por el cliente según tus reglas"
    ],
    subePrecio: [
      "Varios profesionales o locales con agendas distintas",
      "Pago de señal al reservar"
    ],
    preguntas: [
      {
        pregunta: "¿El cliente puede cancelar?",
        respuesta:
          "Sí, con el margen que tú marques. Las reglas las pones tú y quedan escritas en la página de reserva."
      },
      {
        pregunta: "¿Puedo pedir una señal?",
        respuesta:
          "Sí, si tu servicio lo necesita: se puede cobrar una parte al reservar con pasarela segura."
      }
    ],
    relacionados: ["web-development", "mantenimiento", "seo"]
  },
  {
    slug: "seo",
    ruta: "/soluciones/seo",
    nombre: "SEO técnico",
    tituloSeo: `SEO técnico ${precios.seo.etiqueta}, sin comprar enlaces | webcode`,
    descripcionSeo:
      `SEO técnico para pequeños negocios ${precios.seo.etiqueta} sin IVA: velocidad, estructura y que Google entienda tu web. Sin comprar enlaces ni guest posting.`,
    titular: "Que Google te entienda",
    apoyo:
      "El SEO que hago es técnico: que tu web cargue rápido, esté bien estructurada y Google entienda qué vendes y dónde. No compro enlaces ni hago guest posting.",
    precio: precios.seo.etiqueta,
    paraTi: [
      "Tu web existe pero no aparece cuando buscan lo que haces.",
      "Carga lenta en el móvil y la gente se va antes de verla.",
      "Quieres una base sólida antes de gastar en publicidad."
    ],
    incluye: [
      "Revisión técnica completa: velocidad, estructura y errores",
      "Títulos y descripciones pensados para tus búsquedas",
      "Enlazado interno y datos estructurados honestos",
      "Informe en llano de qué se ha hecho y qué vigilar"
    ],
    subePrecio: [
      `Seguimiento mensual opcional ${precios.seoSeguimiento.etiqueta}`,
      "Reescribir textos de muchas páginas"
    ],
    preguntas: [
      {
        pregunta: "¿Cuándo se notan los resultados?",
        respuesta:
          "El SEO no es inmediato: lo habitual es notar cambios en 3-6 meses, y depende de tu competencia. Quien te prometa la primera posición en semanas te está vendiendo humo."
      },
      {
        pregunta: "¿Haces también SEO local?",
        respuesta:
          "Sí: ficha de Google, que te encuentren en tu zona y reseñas. Tiene su propia página porque es lo que más busca el comercio de barrio."
      }
    ],
    relacionados: ["seo-local", "web-development", "mantenimiento"]
  },
  {
    slug: "seo-local",
    ruta: "/soluciones/seo/local",
    nombre: "SEO local",
    tituloSeo: "SEO local en Barcelona: que te encuentren en tu zona | webcode",
    descripcionSeo:
      "SEO local para comercios de Barcelona y comarcas: ficha de Google cuidada y web preparada para que te encuentren en tu barrio.",
    titular: "Que te encuentren en tu barrio",
    apoyo:
      "Cuando alguien busca «peluquería cerca de mí» o tu tipo de tienda en tu zona, Google decide en segundos. Preparo tu ficha y tu web para que salgas tú.",
    precio: precios.seo.etiqueta,
    paraTi: [
      "Tu clientela viene de tu barrio o tu comarca.",
      "Tu ficha de Google está incompleta, desactualizada o ni existe.",
      "Competidores de tu calle salen antes que tú en el mapa."
    ],
    incluye: [
      "Ficha de Google Business completa y coherente con tu web",
      "Nombre, dirección, teléfono y horarios iguales en todas partes",
      "Página de servicio preparada para tu búsqueda local",
      "Sistema sencillo para pedir reseñas a clientes reales"
    ],
    subePrecio: [
      "Varios locales con fichas distintas",
      "Seguimiento mensual de posiciones y reseñas"
    ],
    preguntas: [
      {
        pregunta: "¿Las reseñas las consigues tú?",
        respuesta:
          "No invento reseñas ni las compro. Te dejo el sistema para pedirlas a clientes reales, que es lo único que funciona y lo único honesto."
      },
      {
        pregunta: "¿Necesito web para el SEO local?",
        respuesta:
          "La ficha sola ayuda, pero la web es lo que convierte la búsqueda en llamada o visita. Lo ideal es que ambas digan lo mismo."
      }
    ],
    relacionados: ["seo", "web-development", "reservas"]
  },
  {
    slug: "consulting",
    ruta: "/soluciones/consulting",
    nombre: "Consultoría",
    tituloSeo: `Consultoría web ${precios.consultoria.etiqueta}, primera llamada gratuita | webcode`,
    descripcionSeo:
      `Consultoría web para pequeños negocios ${precios.consultoria.etiqueta} sin IVA, con primera llamada gratuita: qué haría yo con tu web y en qué orden.`,
    titular: "Antes de construir, lo pensamos",
    apoyo:
      "Si no sabes qué necesitas —web nueva, tienda, reservas, SEO o nada de eso— lo miramos juntos y sales con un plan claro y ordenado.",
    precio: precios.consultoria.etiqueta,
    paraTi: [
      "Tienes presupuesto pero no quieres gastarlo en lo que no toca.",
      "Te han hecho propuestas que no entiendes o que se contradicen.",
      "Tu negocio crece y la parte online se te ha quedado pequeña."
    ],
    incluye: [
      "Primera llamada gratuita para entender tu caso",
      "Revisión de tu web y tu presencia actual",
      "Informe con qué haría yo, en qué orden y con qué coste orientativo",
      "Sesión para resolver dudas sobre el informe"
    ],
    subePrecio: [
      "Acompañamiento durante la ejecución con otro proveedor",
      "Varias líneas de negocio o locales"
    ],
    preguntas: [
      {
        pregunta: "¿Qué me llevo exactamente?",
        respuesta:
          "Un informe escrito en llano: estado actual, qué cambiaría, en qué orden y qué costaría hacerlo conmigo o con quien quieras. Sin compromiso de contratarme después."
      }
    ],
    relacionados: ["web-development", "seo", "e-commerce"]
  }
];

export function servicioPorSlug(slug: string) {
  return servicios.find((s) => s.slug === slug);
}

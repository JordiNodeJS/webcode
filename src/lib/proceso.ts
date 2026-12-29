// Fuente única de las 6 fases del proceso.
// La home, soluciones y las subpáginas de proyecto leen de aquí.
// Las páginas /proceso y /briefing tienen su propio detalle por fase,
// pero los títulos deben coincidir con esta lista.
export const fasesProceso = [
  {
    numero: "01",
    titulo: "Hablamos",
    descripcion:
      "Hablamos de tu negocio, de qué quieres conseguir con la web y de quién te va a visitar. De ahí sale el briefing que guía todo lo demás.",
    detalles: [
      "Entrevistas y cuestionarios",
      "Tu negocio y tu público",
      "Objetivos claros desde el principio",
      "Contenidos y material que ya tienes"
    ]
  },
  {
    numero: "02",
    titulo: "Decido la estructura",
    descripcion:
      "Decido la estructura de la web y la parte técnica antes de diseñar nada: secciones, funcionalidades y herramientas que hacen falta.",
    detalles: [
      "Arquitectura de información",
      "Especificación de funcionalidades",
      "La parte técnica, decidida",
      "Funcionalidades que necesitas"
    ]
  },
  {
    numero: "03",
    titulo: "Diseño",
    descripcion:
      "Diseño cómo se ve y cómo se usa tu web, y lo revisamos juntos antes de programar.",
    detalles: [
      "Sistema de diseño propio",
      "Wireframes y mockups",
      "Prototipo navegable",
      "Pruebas de usabilidad"
    ]
  },
  {
    numero: "04",
    titulo: "Programo",
    descripcion:
      "Programo la web a medida y conecto lo que necesites: formularios, catálogo, reservas o lo que pida tu negocio.",
    detalles: [
      "Programación a medida",
      "Formularios y correo",
      "Funcionalidades principales",
      "Optimización de rendimiento"
    ]
  },
  {
    numero: "05",
    titulo: "Pruebo y revisamos",
    descripcion:
      "Pruebo la web en distintos dispositivos y navegadores, corrijo lo que falle y la dejo rápida antes de publicarla.",
    detalles: [
      "Pruebas funcionales completas",
      "Rendimiento y Core Web Vitals",
      "Compatibilidad con navegadores y móvil",
      "Revisión contigo antes de publicar"
    ]
  },
  {
    numero: "06",
    titulo: "Publico y te enseño",
    descripcion:
      "Publico la web, te enseño a gestionarla y me quedo cerca por si necesitas ajustes después del lanzamiento.",
    detalles: [
      "Publicación en producción",
      "Revisión final contigo",
      "Te explico cómo gestionarla",
      "Soporte y mantenimiento"
    ]
  }
];

// Fuente única de las 6 fases del proceso.
// La home, soluciones y las subpáginas de proyecto leen de aquí.
// Las páginas /proceso y /briefing tienen su propio detalle por fase,
// pero los títulos y las duraciones deben coincidir con esta lista.
export const fasesProceso = [
  {
    numero: "01",
    titulo: "Discovery & Briefing",
    duracion: "Semana 1",
    descripcion:
      "Hablamos de tu negocio, de qué quieres conseguir con la web y de quién te va a visitar. De ahí sale el briefing que guía todo lo demás.",
    detalles: [
      "Entrevistas y cuestionarios",
      "Análisis de competencia y mercado",
      "Objetivos claros desde el principio",
      "Contenidos y material que ya tienes"
    ]
  },
  {
    numero: "02",
    titulo: "Estrategia & Arquitectura",
    duracion: "Semana 1-2",
    descripcion:
      "Decido la estructura de la web y la parte técnica antes de diseñar nada: secciones, funcionalidades y herramientas que hacen falta.",
    detalles: [
      "Arquitectura de información",
      "Especificación de funcionalidades",
      "Stack tecnológico",
      "Integraciones necesarias"
    ]
  },
  {
    numero: "03",
    titulo: "Diseño UX/UI",
    duracion: "Semana 2-3",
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
    titulo: "Desarrollo & Integración",
    duracion: "Semana 3-5",
    descripcion:
      "Programo la web con Next.js 16 y conecto lo que necesites: formularios, pagos, reservas o lo que pida tu negocio.",
    detalles: [
      "Desarrollo con Next.js 16",
      "Integración de APIs y servicios",
      "Funcionalidades principales",
      "Optimización de rendimiento"
    ]
  },
  {
    numero: "05",
    titulo: "Testing & Optimización",
    duracion: "Semana 5-6",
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
    titulo: "Launch & Soporte",
    duracion: "Semana 6+",
    descripcion:
      "Publico la web, te enseño a gestionarla y me quedo cerca por si necesitas ajustes después del lanzamiento.",
    detalles: [
      "Publicación en producción",
      "Analítica configurada",
      "Formación para que la gestiones tú",
      "Soporte y mantenimiento"
    ]
  }
];

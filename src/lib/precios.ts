// Fuente única de precios base.
// La FAQ, el índice de soluciones y la página de cada servicio leen de aquí:
// un único «desde» por servicio, para que las cifras no se desincronicen.
// Todos los precios son sin IVA.
export const precios = {
  desarrollo: { desde: 1500, etiqueta: "desde 1.500 €" },
  mantenimiento: { desde: 49, etiqueta: "desde 49 €/mes" },
  ecommerce: { desde: 2500, etiqueta: "desde 2.500 €" },
  landing: { desde: 800, etiqueta: "desde 800 €" },
  rediseno: { desde: 1200, etiqueta: "desde 1.200 €" },
  reservas: { desde: 49, etiqueta: "desde 49 €/mes" },
  seo: { desde: 400, etiqueta: "desde 400 €" },
  seoSeguimiento: { desde: 150, etiqueta: "desde 150 €/mes" },
  consultoria: { desde: 1500, etiqueta: "desde 1.500 €" }
} as const;

export const notaPrecios =
  "Precios sin IVA. El precio final lo cerramos tras hablar de tu caso, antes de empezar.";

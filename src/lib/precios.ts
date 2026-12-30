// Fuente única de precios base.
// La FAQ, el índice de soluciones y la página de cada servicio leen de aquí:
// un único «desde» por servicio, para que las cifras no se desincronicen.
// Todos los precios son sin IVA.
export const precios = {
  desarrollo: { desde: 1050, etiqueta: "desde 1.050 €" },
  mantenimiento: { desde: 35, etiqueta: "desde 35 €/mes" },
  ecommerce: { desde: 1750, etiqueta: "desde 1.750 €" },
  landing: { desde: 560, etiqueta: "desde 560 €" },
  rediseno: { desde: 840, etiqueta: "desde 840 €" },
  reservas: { desde: 35, etiqueta: "desde 35 €/mes" },
  seo: { desde: 280, etiqueta: "desde 280 €" },
  seoSeguimiento: { desde: 105, etiqueta: "desde 105 €/mes" },
  consultoria: { desde: 1050, etiqueta: "desde 1.050 €" }
} as const;

export const notaPrecios =
  "Precios sin IVA. El precio final lo cerramos tras hablar de tu caso, antes de empezar.";

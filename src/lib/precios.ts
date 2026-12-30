// Fuente única de precios base.
// La FAQ, el índice de soluciones y la página de cada servicio leen de aquí:
// un único precio base por servicio, para que las cifras no se desincronicen.
// La página de campaña es precio cerrado (199 €); el resto parte de un «desde».
// Todos los precios son sin IVA.
export const precios = {
  desarrollo: { desde: 500, etiqueta: "desde 500 €" },
  mantenimiento: { desde: 35, etiqueta: "desde 35 €/mes" },
  ecommerce: { desde: 1750, etiqueta: "desde 1.750 €" },
  landing: { desde: 199, etiqueta: "199 €" },
  rediseno: { desde: 270, etiqueta: "desde 270 €" },
  reservas: { desde: 35, etiqueta: "desde 35 €/mes" },
  seo: { desde: 199, etiqueta: "desde 199 €" },
  seoSeguimiento: { desde: 105, etiqueta: "desde 105 €/mes" },
  consultoria: { desde: 30, etiqueta: "desde 30 €" }
} as const;

export const notaPrecios =
  "Precios sin IVA. El precio final lo cerramos tras hablar de tu caso, antes de empezar.";

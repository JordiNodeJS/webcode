import { describe, expect, it } from "vitest";
import { precios } from "@/lib/precios";
import { servicios } from "@/lib/servicios";

describe("servicios", () => {
  it("hay 9 páginas: 8 servicios y SEO local", () => {
    expect(servicios).toHaveLength(9);
    expect(new Set(servicios.map((s) => s.ruta)).size).toBe(9);
  });
  it("cada servicio tiene precio, titular SEO y preguntas", () => {
    for (const s of servicios) {
      // Precio cerrado en la página de campaña; «desde» en el resto.
      expect(s.precio).toContain("€");
      if (s.slug !== "landing-pages") expect(s.precio).toContain("desde");
      expect(s.tituloSeo.length).toBeLessThanOrEqual(75);
      expect(s.descripcionSeo.length).toBeGreaterThan(80);
      expect(s.preguntas.length).toBeGreaterThan(0);
    }
  });
  it("los precios de los textos SEO salen de la fuente única", () => {
    // Si un título o descripción lleva precio, es la etiqueta del propio
    // servicio en precios.ts: si el precio cambia allí, el SEO lo sigue.
    for (const s of servicios) {
      for (const texto of [s.tituloSeo, s.descripcionSeo]) {
        if (texto.includes("€")) expect(texto).toContain(s.precio);
      }
    }
    const seo = servicios.find((s) => s.slug === "seo");
    expect(seo?.subePrecio.join(" ")).toContain(
      precios.seoSeguimiento.etiqueta
    );
  });
  it("sin 24/7 ni jerga en los textos", () => {
    const texto = JSON.stringify(servicios);
    expect(texto).not.toContain("24/7");
    expect(texto).not.toMatch(/\b(LCP|INP|CLS|stakeholders|KPIs)\b/);
  });
});

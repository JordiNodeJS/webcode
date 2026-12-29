import { describe, expect, it } from "vitest";
import { soporteIncluido } from "@/lib/garantia";
import { notaPrecios, precios } from "@/lib/precios";
import { fasesProceso } from "@/lib/proceso";

// Estos tests protegen las decisiones comerciales cerradas del usuario:
// precios únicos sin IVA, proceso de 6 fases y garantía única.
describe("precios", () => {
  it("mantiene los precios acordados de los 8 servicios", () => {
    expect(precios.desarrollo.desde).toBe(1500);
    expect(precios.mantenimiento.desde).toBe(49);
    expect(precios.ecommerce.desde).toBe(2500);
    expect(precios.landing.desde).toBe(800);
    expect(precios.rediseno.desde).toBe(1200);
    expect(precios.reservas.desde).toBe(49);
    expect(precios.seo.desde).toBe(400);
    expect(precios.seoSeguimiento.desde).toBe(150);
    expect(precios.consultoria.desde).toBe(1500);
  });

  it("cada etiqueta dice «desde» y coincide con la cifra", () => {
    for (const precio of Object.values(precios)) {
      expect(precio.etiqueta.startsWith("desde ")).toBe(true);
      expect(precio.etiqueta).toContain("€");
    }
    expect(precios.desarrollo.etiqueta).toBe("desde 1.500 €");
    expect(precios.mantenimiento.etiqueta).toBe("desde 49 €/mes");
  });

  it("la nota dice que los precios son sin IVA", () => {
    expect(notaPrecios).toContain("sin IVA");
  });
});

describe("proceso", () => {
  it("tiene 6 fases numeradas en orden", () => {
    expect(fasesProceso).toHaveLength(6);
    expect(fasesProceso.map((f) => f.numero)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06"
    ]);
  });

  it("ninguna fase promete 24/7 ni plazos", () => {
    const texto = JSON.stringify(fasesProceso);
    expect(texto).not.toContain("24/7");
    expect(texto).not.toMatch(/\b\d+\s*(días|semanas)\b/);
  });
});

describe("garantía", () => {
  it("es la única regla acordada", () => {
    expect(soporteIncluido).toBe(
      "30 días de soporte incluido tras el lanzamiento"
    );
  });
});

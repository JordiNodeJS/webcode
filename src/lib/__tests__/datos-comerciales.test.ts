import { describe, expect, it } from "vitest";
import { soporteIncluido } from "@/lib/garantia";
import { notaPrecios, precios } from "@/lib/precios";
import { fasesProceso } from "@/lib/proceso";

// Estos tests protegen las decisiones comerciales cerradas del usuario:
// precios únicos sin IVA, proceso de 6 fases y garantía única.
describe("precios", () => {
  it("mantiene los precios acordados de los 8 servicios", () => {
    expect(precios.desarrollo.desde).toBe(500);
    expect(precios.mantenimiento.desde).toBe(35);
    expect(precios.ecommerce.desde).toBe(1750);
    expect(precios.landing.desde).toBe(199);
    expect(precios.rediseno.desde).toBe(399);
    expect(precios.reservas.desde).toBe(35);
    expect(precios.seo.desde).toBe(199);
    expect(precios.seoSeguimiento.desde).toBe(105);
    expect(precios.consultoria.desde).toBe(1050);
  });

  it("cada etiqueta coincide con la cifra y el «desde» donde corresponde", () => {
    for (const precio of Object.values(precios)) {
      expect(precio.etiqueta).toContain("€");
    }
    // La página de campaña es precio cerrado; el resto parte de un «desde».
    expect(precios.landing.etiqueta).toBe("199 €");
    expect(precios.rediseno.etiqueta).toBe("desde 399 €");
    expect(precios.desarrollo.etiqueta).toBe("desde 500 €");
    expect(precios.mantenimiento.etiqueta).toBe("desde 35 €/mes");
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

import { describe, expect, it } from "vitest";
import { contactoSchema } from "@/lib/contacto";

const valido = {
  nombre: "Ana",
  negocio: "Peluquería Ana",
  email: "ana@ejemplo.es",
  telefono: "",
  mensaje: "Quiero una web con reservas para mi peluquería.",
  gdprConsent: true,
  website: ""
};

describe("formulario de contacto", () => {
  it("acepta una consulta completa sin teléfono", () => {
    expect(contactoSchema.safeParse(valido).success).toBe(true);
  });
  it("acepta teléfono opcional", () => {
    expect(contactoSchema.safeParse({ ...valido, telefono: "600 000 000" }).success).toBe(true);
  });
  it("rechaza email inválido, sin consentimiento y con honeypot relleno", () => {
    expect(contactoSchema.safeParse({ ...valido, email: "no-es-email" }).success).toBe(false);
    expect(contactoSchema.safeParse({ ...valido, gdprConsent: false }).success).toBe(false);
    expect(contactoSchema.safeParse({ ...valido, website: "spam" }).success).toBe(false);
  });
  it("pide nombre y negocio", () => {
    expect(contactoSchema.safeParse({ ...valido, nombre: "" }).success).toBe(false);
    expect(contactoSchema.safeParse({ ...valido, negocio: "" }).success).toBe(false);
  });
});

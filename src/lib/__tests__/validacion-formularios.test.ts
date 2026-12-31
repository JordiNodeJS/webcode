import { describe, expect, it } from "vitest";
import { briefingSchema } from "@/lib/briefing";
import { contactoSchema } from "@/lib/contacto";
import { validarBriefing, validarContacto } from "@/lib/validacion-formularios";

// La validación de cliente replica a mano los esquemas Zod del servidor
// para que Zod no viaje al navegador. Estos tests comparan ambas vías caso
// a caso: mismo éxito o fracaso, mismos datos ya recortados y mismo primer
// mensaje de error por campo, que es lo que el formulario muestra.

const contactoValido = {
  nombre: "Ana",
  negocio: "Peluquería Ana",
  email: "ana@ejemplo.es",
  telefono: "",
  mensaje: "Quiero una web con reservas para mi peluquería.",
  gdprConsent: true,
  website: ""
};

const briefingValido = {
  nombre: "Ana",
  negocio: "Peluquería Ana",
  email: "ana@ejemplo.es",
  telefono: "",
  servicio: "reservas",
  queVendes: "Cortes y color para el barrio.",
  queTienes: "",
  presupuesto: "1000-3000",
  gdprConsent: true,
  website: ""
};

function primerErrorPorCampo(issues: { path: PropertyKey[]; message: string }[]) {
  const mapa: Record<string, string> = {};
  for (const issue of issues) {
    const clave = String(issue.path[0] ?? "general");
    if (!mapa[clave]) mapa[clave] = issue.message;
  }
  return mapa;
}

function esperaEquivalenteContacto(datos: Record<string, unknown>) {
  const servidor = contactoSchema.safeParse(datos);
  const cliente = validarContacto(datos);
  expect(cliente.success).toBe(servidor.success);
  if (servidor.success && cliente.success) {
    expect(cliente.data).toEqual(servidor.data);
  }
  if (!servidor.success && !cliente.success) {
    expect(cliente.errores).toEqual(primerErrorPorCampo(servidor.error.issues));
  }
}

function esperaEquivalenteBriefing(datos: Record<string, unknown>) {
  const servidor = briefingSchema.safeParse(datos);
  const cliente = validarBriefing(datos);
  expect(cliente.success).toBe(servidor.success);
  if (servidor.success && cliente.success) {
    expect(cliente.data).toEqual(servidor.data);
  }
  if (!servidor.success && !cliente.success) {
    expect(cliente.errores).toEqual(primerErrorPorCampo(servidor.error.issues));
  }
}

describe("validación de cliente equivalente al esquema del servidor", () => {
  it("contacto: casos válidos, con recorte de espacios incluido", () => {
    esperaEquivalenteContacto(contactoValido);
    esperaEquivalenteContacto({ ...contactoValido, telefono: " 600 000 000 " });
    esperaEquivalenteContacto({
      ...contactoValido,
      nombre: "  Ana  ",
      email: " ana@ejemplo.es "
    });
    const sinOpcionales: Record<string, unknown> = { ...contactoValido };
    delete sinOpcionales.telefono;
    delete sinOpcionales.website;
    esperaEquivalenteContacto(sinOpcionales);
  });

  it("contacto: cada regla rechazando con su mensaje", () => {
    esperaEquivalenteContacto({ ...contactoValido, nombre: "   " });
    esperaEquivalenteContacto({ ...contactoValido, nombre: "x".repeat(121) });
    esperaEquivalenteContacto({ ...contactoValido, negocio: "" });
    esperaEquivalenteContacto({ ...contactoValido, negocio: "x".repeat(161) });
    esperaEquivalenteContacto({ ...contactoValido, email: "no-es-email" });
    esperaEquivalenteContacto({ ...contactoValido, email: "ana@ejemplo" });
    esperaEquivalenteContacto({
      ...contactoValido,
      email: `${"x".repeat(245)}@ejemplo.es`
    });
    esperaEquivalenteContacto({ ...contactoValido, telefono: "1".repeat(31) });
    esperaEquivalenteContacto({ ...contactoValido, mensaje: "corto" });
    esperaEquivalenteContacto({ ...contactoValido, mensaje: "x".repeat(1501) });
    esperaEquivalenteContacto({ ...contactoValido, gdprConsent: false });
    esperaEquivalenteContacto({ ...contactoValido, website: "spam" });
    esperaEquivalenteContacto({ ...contactoValido, website: " ".repeat(201) });
  });

  it("contacto: todo mal a la vez, un error por campo", () => {
    esperaEquivalenteContacto({
      nombre: "",
      negocio: "",
      email: "mal",
      telefono: "1".repeat(31),
      mensaje: "corto",
      gdprConsent: false,
      website: "spam"
    });
  });

  it("briefing: casos válidos", () => {
    esperaEquivalenteBriefing(briefingValido);
    esperaEquivalenteBriefing({ ...briefingValido, queTienes: " Una web vieja. " });
    const sinOpcionales: Record<string, unknown> = { ...briefingValido };
    delete sinOpcionales.telefono;
    delete sinOpcionales.queTienes;
    delete sinOpcionales.website;
    esperaEquivalenteBriefing(sinOpcionales);
  });

  it("briefing: cada regla rechazando con su mensaje", () => {
    esperaEquivalenteBriefing({ ...briefingValido, servicio: "otra-cosa" });
    esperaEquivalenteBriefing({ ...briefingValido, presupuesto: "mucho" });
    esperaEquivalenteBriefing({ ...briefingValido, queVendes: "poco" });
    esperaEquivalenteBriefing({ ...briefingValido, queVendes: "x".repeat(1001) });
    esperaEquivalenteBriefing({ ...briefingValido, queTienes: "x".repeat(1001) });
    esperaEquivalenteBriefing({ ...briefingValido, email: "mal" });
    esperaEquivalenteBriefing({ ...briefingValido, gdprConsent: false });
    esperaEquivalenteBriefing({ ...briefingValido, website: "spam" });
  });
});

import { describe, expect, it } from "vitest";
import {
  comprobarLimiteFormularios,
  crearContadorMemoria,
  ipDePeticion,
  LIMITE_ENVIOS,
  VENTANA_SEGUNDOS
} from "@/lib/rate-limit";
import { contactoSchema } from "@/lib/contacto";
import { briefingSchema } from "@/lib/briefing";
import type { NextRequest } from "next/server";

function peticion(cabeceras: Record<string, string>): NextRequest {
  return { headers: new Headers(cabeceras) } as NextRequest;
}

describe("límite de envíos en memoria", () => {
  it("permite hasta el límite y bloquea el siguiente", () => {
    const contador = crearContadorMemoria();
    const ahora = 1_000_000;
    for (let i = 0; i < LIMITE_ENVIOS; i++) {
      expect(contador.contar("1.2.3.4", ahora).permitido).toBe(true);
    }
    const bloqueado = contador.contar("1.2.3.4", ahora);
    expect(bloqueado.permitido).toBe(false);
    expect(bloqueado.restantes).toBe(0);
    expect(bloqueado.reiniciaEn).toBe(ahora + VENTANA_SEGUNDOS * 1000);
  });

  it("cada IP tiene su propio contador", () => {
    const contador = crearContadorMemoria();
    for (let i = 0; i < LIMITE_ENVIOS; i++) contador.contar("1.2.3.4", 0);
    expect(contador.contar("5.6.7.8", 0).permitido).toBe(true);
  });

  it("la ventana se reinicia al pasar una hora", () => {
    const contador = crearContadorMemoria();
    for (let i = 0; i < LIMITE_ENVIOS; i++) contador.contar("1.2.3.4", 0);
    expect(contador.contar("1.2.3.4", 1000).permitido).toBe(false);
    const despues = VENTANA_SEGUNDOS * 1000 + 1;
    expect(contador.contar("1.2.3.4", despues).permitido).toBe(true);
  });

  it("sin variables de Upstash, el helper usa memoria y no se cae", async () => {
    const ip = `test-${Math.random()}`;
    const resultado = await comprobarLimiteFormularios(ip);
    expect(resultado.permitido).toBe(true);
    expect(resultado.restantes).toBe(LIMITE_ENVIOS - 1);
  });
});

describe("IP de la petición", () => {
  it("prioriza la cabecera de Netlify", () => {
    const req = peticion({
      "x-nf-client-connection-ip": "9.9.9.9",
      "x-forwarded-for": "1.1.1.1, 2.2.2.2"
    });
    expect(ipDePeticion(req)).toBe("9.9.9.9");
  });

  it("usa el primer valor de x-forwarded-for y luego x-real-ip", () => {
    expect(
      ipDePeticion(peticion({ "x-forwarded-for": "1.1.1.1, 2.2.2.2" }))
    ).toBe("1.1.1.1");
    expect(ipDePeticion(peticion({ "x-real-ip": "3.3.3.3" }))).toBe("3.3.3.3");
    expect(ipDePeticion(peticion({}))).toBe("desconocida");
  });
});

describe("límites de tamaño en los esquemas", () => {
  const contacto = {
    nombre: "Ana",
    negocio: "Peluquería Ana",
    email: "ana@ejemplo.es",
    mensaje: "Quiero una web con reservas para mi peluquería.",
    gdprConsent: true,
    website: ""
  };
  const briefing = {
    nombre: "Ana",
    negocio: "Peluquería Ana",
    email: "ana@ejemplo.es",
    servicio: "reservas",
    queVendes: "Cortes y color para el barrio.",
    presupuesto: "1000-3000",
    gdprConsent: true,
    website: ""
  };

  it("rechaza nombre, negocio y email desmesurados", () => {
    const largo = "x".repeat(500);
    expect(contactoSchema.safeParse({ ...contacto, nombre: largo }).success).toBe(false);
    expect(contactoSchema.safeParse({ ...contacto, negocio: largo }).success).toBe(false);
    expect(
      contactoSchema.safeParse({ ...contacto, email: `${largo}@ejemplo.es` }).success
    ).toBe(false);
    expect(briefingSchema.safeParse({ ...briefing, nombre: largo }).success).toBe(false);
    expect(briefingSchema.safeParse({ ...briefing, negocio: largo }).success).toBe(false);
    expect(
      briefingSchema.safeParse({ ...briefing, email: `${largo}@ejemplo.es` }).success
    ).toBe(false);
  });

  it("sigue aceptando envíos normales", () => {
    expect(contactoSchema.safeParse(contacto).success).toBe(true);
    expect(briefingSchema.safeParse(briefing).success).toBe(true);
  });
});

"use client";

import Link from "next/link";
import { useState, type CSSProperties, type FormEvent } from "react";
import { contactoSchema } from "@/lib/contacto";

type Estado = "idle" | "enviando" | "ok" | "error";

const campo =
  "w-full rounded-xl border border-borde bg-papel px-4 py-3 text-verde placeholder:text-texto-suave focus:outline-none focus:ring-[3px] focus:ring-verde/40";
const etiqueta = "mb-1.5 block text-sm font-semibold text-verde";


const coloresConfeti = ["#C8552E", "#E3A72F", "#1E4634", "#A8431F"];

/** Papelitos en colores de la paleta, solo tras un envío correcto. */
function Confeti() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 36 }, (_, i) => (
        <span
          key={i}
          className="confeti-papelito absolute top-0 block h-2.5 w-1.5 rounded-[2px]"
          style={
            {
              left: `${(i * 37) % 100}%`,
              background: coloresConfeti[i % coloresConfeti.length],
              "--deriva": `${((i * 53) % 90) - 45}px`,
              "--giro": `${240 + ((i * 71) % 360)}deg`,
              "--retraso": `${(i % 9) * 0.09}s`
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function ContactForm() {
  const [estado, setEstado] = useState<Estado>("idle");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [errorGeneral, setErrorGeneral] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const datos = Object.fromEntries(new FormData(event.currentTarget).entries());
    const parsed = contactoSchema.safeParse({
      ...datos,
      gdprConsent: datos.gdprConsent === "on"
    });
    if (!parsed.success) {
      const mapa: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const clave = String(issue.path[0] ?? "general");
        if (!mapa[clave]) mapa[clave] = issue.message;
      }
      setErrores(mapa);
      const orden = ["nombre", "negocio", "email", "mensaje", "gdprConsent"];
      const primero = orden.find((clave) => mapa[clave]);
      if (primero) {
        const id = primero === "gdprConsent" ? "contacto-consent" : primero;
        requestAnimationFrame(() => document.getElementById(id)?.focus());
      }
      return;
    }
    setErrores({});
    setEstado("enviando");
    setErrorGeneral("");
    try {
      const respuesta = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          consentTimestamp: new Date().toISOString(),
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent
        })
      });
      if (!respuesta.ok) throw new Error("envio");
      setEstado("ok");
    } catch {
      setEstado("error");
      setErrorGeneral(
        "No se ha podido enviar. Inténtalo de nuevo en un rato."
      );
    }
  }

  if (estado === "ok") {
    return (
      <div role="status" className="relative overflow-hidden rounded-3xl border border-borde bg-papel p-8">
        <Confeti />
        <p className="font-display text-2xl text-verde">Mensaje enviado. Gracias.</p>
        <p className="mt-2 text-texto-suave">
          Lo leo yo y te respondo al email que me has dejado. Sin compromiso.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-borde bg-papel p-6 shadow-[0_8px_24px_rgb(30_70_52/0.08)] md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className={etiqueta}>Tu nombre</label>
          <input id="nombre" name="nombre" autoComplete="name" className={campo} placeholder="Cómo te llamas" aria-invalid={Boolean(errores.nombre)} aria-describedby={errores.nombre ? "error-nombre" : undefined} />
          {errores.nombre && <p id="error-nombre" className="mt-1 text-sm text-[#B3261E]">{errores.nombre}</p>}
        </div>
        <div>
          <label htmlFor="negocio" className={etiqueta}>Tu negocio</label>
          <input id="negocio" name="negocio" autoComplete="organization" className={campo} placeholder="Peluquería, tienda, taller…" aria-invalid={Boolean(errores.negocio)} aria-describedby={errores.negocio ? "error-negocio" : undefined} />
          {errores.negocio && <p id="error-negocio" className="mt-1 text-sm text-[#B3261E]">{errores.negocio}</p>}
        </div>
        <div>
          <label htmlFor="email" className={etiqueta}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={campo} placeholder="tu@email.es" aria-invalid={Boolean(errores.email)} aria-describedby={errores.email ? "error-email" : undefined} />
          {errores.email && <p id="error-email" className="mt-1 text-sm text-[#B3261E]">{errores.email}</p>}
        </div>
        <div>
          <label htmlFor="telefono" className={etiqueta}>
            Teléfono <span className="font-normal text-texto-suave">(opcional)</span>
          </label>
          <input id="telefono" name="telefono" type="tel" autoComplete="tel" className={campo} placeholder="Solo si prefieres que te llame" />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="mensaje" className={etiqueta}>Qué necesitas</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          className={campo}
          placeholder="Cuéntame qué negocio tienes y qué quieres conseguir con la web."
          aria-invalid={Boolean(errores.mensaje)}
          aria-describedby={errores.mensaje ? "error-mensaje" : undefined}
        />
        {errores.mensaje && <p id="error-mensaje" className="mt-1 text-sm text-[#B3261E]">{errores.mensaje}</p>}
      </div>
      {/* Honeypot anti-spam */}
      <div className="hidden" aria-hidden="true">
        <label>
          No rellenar
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm text-texto-suave">
        <input id="contacto-consent" type="checkbox" name="gdprConsent" aria-invalid={Boolean(errores.gdprConsent)} aria-describedby={errores.gdprConsent ? "error-gdprConsent" : undefined} className="mt-0.5 h-5 w-5 accent-[#1E4634]" />
        <span>
          Acepto que uses estos datos para responder a mi consulta, según la{" "}
          <Link href="/politica-privacidad" className="font-medium text-terracota-oscuro underline underline-offset-2">
            política de privacidad
          </Link>
          .
        </span>
      </label>
      {errores.gdprConsent && <p id="error-gdprConsent" className="mt-1 text-sm text-[#B3261E]">{errores.gdprConsent}</p>}
      {errorGeneral && (
        <p role="alert" className="mt-4 rounded-xl bg-[#B3261E]/10 px-4 py-3 text-sm text-[#B3261E]">
          {errorGeneral}
        </p>
      )}
      <button
        type="submit"
        disabled={estado === "enviando"}
        className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-terracota-oscuro px-6 font-semibold text-crema transition hover:bg-[#8F3718] disabled:opacity-60 sm:w-auto"
      >
        {estado === "enviando" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}

export default ContactForm;

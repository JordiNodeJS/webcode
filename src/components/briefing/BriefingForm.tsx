"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { briefingSchema } from "@/lib/briefing";

const campo =
  "w-full rounded-xl border border-borde bg-papel px-4 py-3 text-verde placeholder:text-texto-suave focus:outline-none focus:ring-[3px] focus:ring-verde/40";
const etiqueta = "mb-1.5 block text-sm font-semibold text-verde";

export function BriefingForm() {
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");
  const [errores, setErrores] = useState<Record<string, string>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const datos = Object.fromEntries(new FormData(event.currentTarget).entries());
    const parsed = briefingSchema.safeParse({ ...datos, gdprConsent: datos.gdprConsent === "on" });
    if (!parsed.success) {
      const mapa: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const clave = String(issue.path[0] ?? "general");
        if (!mapa[clave]) mapa[clave] = issue.message;
      }
      setErrores(mapa);
      const orden: Record<string, string> = {
        nombre: "b-nombre",
        negocio: "b-negocio",
        email: "b-email",
        queVendes: "b-vendes",
        gdprConsent: "b-consent"
      };
      const primero = Object.keys(orden).find((clave) => mapa[clave]);
      if (primero) requestAnimationFrame(() => document.getElementById(orden[primero])?.focus());
      return;
    }
    setErrores({});
    setEstado("enviando");
    try {
      const respuesta = await fetch("/api/briefing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data)
      });
      if (!respuesta.ok) throw new Error("envio");
      setEstado("ok");
    } catch {
      setEstado("error");
    }
  }

  if (estado === "ok") {
    return (
      <div role="status" className="rounded-3xl border border-borde bg-papel p-8">
        <p className="font-display text-2xl text-verde">Briefing enviado. Gracias.</p>
        <p className="mt-2 text-texto-suave">Lo leo yo y te respondo al email que me has dejado.</p>
      </div>
    );
  }

  const error = (clave: string) =>
    errores[clave] ? (
      <p id={`error-b-${clave}`} className="mt-1 text-sm text-[#B3261E]">
        {errores[clave]}
      </p>
    ) : null;
  const enlaza = (clave: string) => ({
    "aria-invalid": Boolean(errores[clave]),
    "aria-describedby": errores[clave] ? `error-b-${clave}` : undefined
  });

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-borde bg-papel p-6 shadow-[0_8px_24px_rgb(30_70_52/0.08)] md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="b-nombre" className={etiqueta}>Tu nombre</label>
          <input id="b-nombre" name="nombre" autoComplete="name" className={campo} {...enlaza("nombre")} />
          {error("nombre")}
        </div>
        <div>
          <label htmlFor="b-negocio" className={etiqueta}>Tu negocio</label>
          <input id="b-negocio" name="negocio" autoComplete="organization" className={campo} placeholder="Peluquería, tienda, taller…" {...enlaza("negocio")} />
          {error("negocio")}
        </div>
        <div>
          <label htmlFor="b-email" className={etiqueta}>Email</label>
          <input id="b-email" name="email" type="email" autoComplete="email" className={campo} {...enlaza("email")} />
          {error("email")}
        </div>
        <div>
          <label htmlFor="b-telefono" className={etiqueta}>Teléfono <span className="font-normal text-texto-suave">(opcional)</span></label>
          <input id="b-telefono" name="telefono" type="tel" autoComplete="tel" className={campo} />
        </div>
        <div>
          <label htmlFor="b-servicio" className={etiqueta}>Qué necesitas</label>
          <select id="b-servicio" name="servicio" className={campo} defaultValue="no-lo-se">
            <option value="web-development">Web para mi negocio</option>
            <option value="mantenimiento">Mantenimiento</option>
            <option value="e-commerce">Tienda online</option>
            <option value="landing-pages">Página de campaña</option>
            <option value="rediseno">Rehacer mi web</option>
            <option value="reservas">Reservas y citas</option>
            <option value="seo">SEO / que me encuentren</option>
            <option value="consulting">Consultoría</option>
            <option value="no-lo-se">No lo sé, ayúdame a decidir</option>
          </select>
        </div>
        <div>
          <label htmlFor="b-presupuesto" className={etiqueta}>Presupuesto orientativo</label>
          <select id="b-presupuesto" name="presupuesto" className={campo} defaultValue="no-lo-se">
            <option value="menos-1000">Menos de 1.000 €</option>
            <option value="1000-3000">1.000–3.000 €</option>
            <option value="3000-6000">3.000–6.000 €</option>
            <option value="mas-6000">Más de 6.000 €</option>
            <option value="no-lo-se">No lo sé todavía</option>
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="b-vendes" className={etiqueta}>Qué vendes y a quién</label>
        <textarea id="b-vendes" name="queVendes" rows={4} className={campo} placeholder="Qué ofreces, quién te compra y qué quieres conseguir con la web." {...enlaza("queVendes")} />
        {error("queVendes")}
      </div>
      <div className="mt-5">
        <label htmlFor="b-tienes" className={etiqueta}>Qué tienes ya <span className="font-normal text-texto-suave">(opcional)</span></label>
        <textarea id="b-tienes" name="queTienes" rows={3} className={campo} placeholder="Web actual, dominio, logo, fotos, textos, redes…" />
      </div>
      <div className="hidden" aria-hidden="true">
        <label>No rellenar<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm text-texto-suave">
        <input id="b-consent" type="checkbox" name="gdprConsent" {...enlaza("gdprConsent")} className="mt-0.5 h-5 w-5 accent-[#1E4634]" />
        <span>
          Acepto que uses estos datos para responder a mi consulta, según la{" "}
          <Link href="/politica-privacidad" className="font-medium text-terracota-oscuro underline underline-offset-2">
            política de privacidad
          </Link>.
        </span>
      </label>
      {error("gdprConsent")}
      {estado === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-[#B3261E]/10 px-4 py-3 text-sm text-[#B3261E]">
          No se ha podido enviar. Inténtalo de nuevo en un rato.
        </p>
      )}
      <button
        type="submit"
        disabled={estado === "enviando"}
        className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-terracota-oscuro px-6 font-semibold text-crema transition hover:bg-[#8F3718] disabled:opacity-60 sm:w-auto"
      >
        {estado === "enviando" ? "Enviando…" : "Enviar briefing"}
      </button>
    </form>
  );
}

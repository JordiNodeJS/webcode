import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { AwningSymbol } from "@/components/brand/Logo";
import { CalleBarrio } from "@/components/home/CalleBarrio";
import { soporteIncluido } from "@/lib/garantia";
import { servicios } from "@/lib/servicios";

export const metadata: Metadata = {
  title: "Quién soy: una sola persona detrás de webcode | webcode",
  description:
    "Detrás de webcode hay una sola persona en Barcelona, con más de 5 años haciendo webs para pequeños negocios. Trato directo, sin intermediarios.",
  alternates: { canonical: "https://webcode.es/quien-soy" }
};

export default function QuienSoyPage() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracota-oscuro">Quién soy</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium leading-tight text-verde md:text-6xl">
          Detrás de webcode hay <em className="text-terracota">una persona</em>.
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-borde bg-crema-2">
              <div className="flex flex-col items-center px-8 pt-10 text-center">
                <AwningSymbol className="w-32" />
                <p className="mt-5 font-display text-3xl text-verde">webcode.</p>
                <p className="mt-1 text-texto-suave">estudio web en Barcelona</p>
                <p className="mt-5 max-w-xs font-display text-xl leading-snug text-verde">
                  Hago webs para tu negocio.{" "}
                  <em className="text-terracota">Desde tu barrio hasta donde vendas.</em>
                </p>
              </div>
              <dl className="mx-8 mt-8 space-y-4 border-t border-dashed border-borde pt-7 text-left">
                {[
                  ["Experiencia", "Más de 5 años haciendo webs"],
                  ["Trato", "Directo conmigo, sin intermediarios: diseño, programo y mantengo yo"],
                  ["Zona", "Barcelona y comarcas próximas"],
                  [
                    "Para quién",
                    "Pequeño comercio de barrio —peluquería, colmado, tienda de ropa—, quien vende sus productos y artistas y artesanos que enseñan su obra"
                  ],
                  ["Lo que más hago", "Desarrollo web y mantenimiento"],
                  ["Garantía", soporteIncluido]
                ].map(([termino, detalle]) => (
                  <div key={termino} className="grid grid-cols-[7.5rem_1fr] gap-3">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-terracota-oscuro">
                      {termino}
                    </dt>
                    <dd className="leading-relaxed text-texto-suave">{detalle}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mx-8 mt-7 flex flex-wrap gap-2" aria-label="Servicios">
                {servicios
                  .filter((s) => s.slug !== "seo-local")
                  .map((s) => (
                    <li
                      key={s.slug}
                      className="rounded-full border border-borde bg-papel px-3 py-1 text-sm text-verde"
                    >
                      {s.nombre}
                    </li>
                  ))}
              </ul>
              <CalleBarrio className="mt-auto block h-auto w-full pt-8" />
            </div>
          </Reveal>
          <Reveal>
            <div className="space-y-4 text-lg leading-relaxed text-texto-suave">
              <p>
                Soy el único desarrollador, creativo y técnico de webcode.
                Llevo más de 5 años haciendo webs y trabajo sobre todo con
                pequeño comercio de barrio, con gente de Barcelona y comarcas
                que vende sus productos y con artistas y artesanos que
                quieren enseñar su obra.
              </p>
              <p>
                Cuando me escribes, te respondo yo. Cuando hay que diseñar,
                programar o arreglar algo, lo hago yo. Sin intermediarios,
                sin voz de equipo y sin pasarte de un departamento a otro.
              </p>
              <p>
                Mi forma de trabajar es sencilla: precios a la vista, proceso
                en llano y nada de promesas que no pueda cumplir. Si algo no
                te conviene, te lo digo antes de que pagues.
              </p>
            </div>
            <div className="mt-8 rounded-[1.75rem] border border-borde bg-papel p-7">
              <h2 className="font-display text-2xl text-verde">Mi caso real</h2>
              <div className="mt-4 overflow-hidden rounded-3xl border border-borde">
                <Image
                  src="/images/mudanzasandy-preview.webp"
                  alt="Captura de la web de Mudanzas Andy, empresa de mudanzas de Barcelona"
                  width={1200}
                  height={750}
                  className="h-auto w-full"
                />
              </div>
              <p className="mt-4 leading-relaxed text-texto-suave">
                Mudanzas Andy es el único caso real que enseño, porque es el
                que he hecho. Los demás trabajos que puedas ver son ejemplos
                y van marcados como tal.
              </p>
              <a
                href="https://mudanzasandy.es"
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-verde px-5 font-semibold text-crema transition hover:bg-verde-oscuro"
              >
                Ver su web
              </a>
            </div>
            <Link
              href="/contacto"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-terracota-oscuro px-6 font-semibold text-crema transition hover:bg-[#8F3718]"
            >
              Cuéntame tu negocio
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

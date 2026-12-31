import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { GuirnaldaBanderines, MacetaFlores } from "@/components/home/AdornosBarrio";
import { notaPrecios, precios } from "@/lib/precios";
import { servicios } from "@/lib/servicios";

export const metadata: Metadata = {
  title: "Servicios y precios de diseño web en Barcelona | webcode",
  description:
    `Qué hago y cuánto cuesta: web ${precios.desarrollo.etiqueta}, tienda online ${precios.ecommerce.etiqueta}, mantenimiento ${precios.mantenimiento.etiqueta}. Precios sin IVA y trato directo en Barcelona.`,
  alternates: { canonical: "https://webcode.es/soluciones" }
};

export default function SolucionesPage() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pt-20">
        <p className="text-sm font-semibold text-terracota-oscuro">
          Servicios y precios
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-6xl">
          Qué hago y cuánto <em className="text-terracota-oscuro">cuesta</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-texto-suave">
          Desarrollo web y mantenimiento son lo que más hago; el resto,
          cuando tu negocio lo necesita. {notaPrecios}
        </p>
        <div className="relative mt-6" aria-hidden>
          <GuirnaldaBanderines className="block h-14 w-full md:h-16" />
          <MacetaFlores className="pointer-events-none absolute -top-10 right-0 hidden w-20 md:block" />
        </div>
        <ul className="mt-4 divide-y divide-borde rounded-[1.75rem] border border-borde bg-papel px-6">
          {servicios.map((s) => (
            <li key={s.slug}>
              <Reveal>
                <Link
                  href={s.ruta}
                  className="group flex flex-wrap items-baseline gap-x-4 gap-y-1 py-6"
                >
                  <span className="font-display text-2xl text-verde group-hover:text-terracota-oscuro">
                    {s.nombre}
                  </span>
                  <span className="font-semibold text-terracota-oscuro">{s.precio}</span>
                  <span className="w-full text-texto-suave md:w-auto md:flex-1">{s.titular}</span>
                  <ArrowRight aria-hidden className="h-5 w-5 shrink-0 text-terracota-oscuro transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-verde p-7 text-crema">
          <p className="max-w-xl font-display text-2xl">
            ¿Eres una entidad, cooperativa o institución? También hago webs para vosotros.
          </p>
          <Link
            href="/contacto"
            className="inline-flex min-h-12 items-center rounded-full bg-mostaza px-6 font-semibold text-verde transition hover:bg-crema"
          >
            Cuéntame tu caso
          </Link>
        </div>
      </div>
    </section>
  );
}

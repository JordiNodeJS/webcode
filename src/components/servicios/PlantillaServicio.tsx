import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { StructuredData } from "@/components/seo/StructuredData";
import { soporteIncluido } from "@/lib/garantia";
import { notaPrecios } from "@/lib/precios";
import { servicioPorSlug, type Servicio } from "@/lib/servicios";

export function PlantillaServicio({ servicio }: { servicio: Servicio }) {
  const relacionados = servicio.relacionados
    .map((slug) => servicioPorSlug(slug))
    .filter((s): s is Servicio => Boolean(s));

  return (
    <>
      <StructuredData
        type="Service"
        data={{
          name: servicio.nombre,
          description: servicio.descripcionSeo,
          url: `https://webcode.es${servicio.ruta}`,
          offers: {
            "@type": "Offer",
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "PriceSpecification",
              // Precio cerrado (página de campaña) frente a «desde» del resto.
              ...(servicio.precio.startsWith("desde ")
                ? { minPrice: Number(servicio.precio.replace(/[^0-9]/g, "")) }
                : { price: Number(servicio.precio.replace(/[^0-9]/g, "")) }),
              priceCurrency: "EUR",
              valueAddedTaxIncluded: false
            }
          }
        }}
      />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mostaza/25" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-14 md:px-8 md:pt-20">
          <nav aria-label="Migas de pan" className="text-sm text-texto-suave">
            <Link href="/soluciones" className="underline-offset-4 hover:underline">Qué hago</Link>
            {" · "}
            <span aria-current="page">{servicio.nombre}</span>
          </nav>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.1] text-verde md:text-6xl">
            {servicio.titular}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-texto-suave">{servicio.apoyo}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <p className="font-display text-3xl text-terracota-oscuro">{servicio.precio}</p>
            <Link
              href="/contacto"
              className="inline-flex min-h-12 items-center rounded-full bg-terracota-oscuro px-6 font-semibold text-crema transition hover:bg-[#8F3718]"
            >
              Cuéntame tu caso
            </Link>
          </div>
          <p className="mt-3 text-sm text-texto-suave">{notaPrecios}</p>
        </div>
      </section>

      <section className="bg-crema-2/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-medium text-verde">¿Esto es para ti?</h2>
            <ul className="mt-5 space-y-3">
              {servicio.paraTi.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-texto-suave">
                  <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-terracota-oscuro" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-3xl font-medium text-verde">Qué incluye</h2>
            <ul className="mt-5 space-y-3">
              {servicio.incluye.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-texto-suave">
                  <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-terracota-oscuro" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
          <Reveal>
            <h2 className="font-display text-2xl font-medium text-verde">Qué puede subir el precio</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-texto-suave">
              {servicio.subePrecio.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-texto-suave">
              Todo se cierra antes de empezar: sin sorpresas a mitad de camino.
            </p>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-2xl font-medium text-verde">Lo que me preguntan antes de decidir</h2>
            <div className="mt-5 space-y-5">
              {servicio.preguntas.map((p) => (
                <div key={p.pregunta}>
                  <h3 className="font-display text-xl text-verde">{p.pregunta}</h3>
                  <p className="mt-1 leading-relaxed text-texto-suave">{p.respuesta}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-verde text-crema">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[1.75rem] bg-crema/10 p-7 md:p-9">
            <div>
              <p className="font-display text-4xl">
                {servicio.nombre} {servicio.precio}
              </p>
              <p className="mt-2 text-crema/80">
                {notaPrecios} {soporteIncluido}.
              </p>
            </div>
            <Link
              href="/contacto"
              className="inline-flex min-h-14 items-center rounded-full bg-mostaza px-8 text-lg font-semibold text-verde transition hover:bg-crema"
            >
              Cuéntame tu caso
            </Link>
          </div>
          {relacionados.length > 0 && (
            <nav aria-label="Servicios relacionados" className="mt-10 border-t border-crema/15 pt-6">
              <p className="text-sm font-semibold text-mostaza">También te puede interesar</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-crema/85">
                {relacionados.map((s) => (
                  <li key={s.slug}>
                    <Link href={s.ruta} className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                      {s.nombre} {s.precio} <ArrowRight aria-hidden className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}

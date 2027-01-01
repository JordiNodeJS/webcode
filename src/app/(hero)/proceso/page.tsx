import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { VinetaProceso } from "@/components/home/VinetasProceso";
import { soporteIncluido } from "@/lib/garantia";
import { fasesProceso } from "@/lib/proceso";

export const metadata: Metadata = {
  title: "Cómo trabajo: de la primera llamada a tu web publicada | webcode",
  description:
    "Así hago tu web en Barcelona: hablamos, decido la estructura, diseño, programo, pruebo contigo y publico. Una sola persona y precios a la vista.",
  alternates: { canonical: "https://webcode.es/proceso" }
};

export default function ProcesoPage() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pt-20">
        {/* Portada: título a la izquierda e ilustración de la tienda de
            esquina a la derecha en escritorio; en móvil la imagen va tras
            la entradilla y antes de las fases. Solo la imagen, sin texto. */}
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
          <div>
            <p className="text-sm font-semibold text-terracota-oscuro">Cómo trabajo</p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-6xl">
              Así de <em className="text-terracota-oscuro">sencillo</em>, paso a paso.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-texto-suave">
              Seis pasos y una sola persona en todos ellos. Sabes en qué punto
              estamos y qué viene después, sin jerga ni sorpresas.
            </p>
          </div>
          <Reveal>
            <figure className="mx-auto w-full max-w-[560px] overflow-hidden rounded-[2rem] border border-borde bg-papel shadow-[0_18px_40px_rgb(30_70_52/0.16)] md:mx-0 md:justify-self-end">
              <Image
                src="/images/ilustracion-tienda-esquina-webcode.svg"
                alt="Ilustración de una tienda de esquina con toldo a rayas, balcones con plantas y un gato en la puerta"
                width={1100}
                height={1000}
                sizes="(max-width: 768px) calc(100vw - 40px), 560px"
                priority
                unoptimized
                className="h-auto w-full"
              />
            </figure>
          </Reveal>
        </div>
        <ol className="mt-12 space-y-5">
          {fasesProceso.map((fase, i) => (
            <li key={fase.numero}>
              {i === 3 && (
                <Reveal className="mb-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] border border-dashed border-terracota-oscuro/50 bg-crema-2/60 p-6">
                    <p className="max-w-xl font-display text-2xl text-verde">
                      ¿Ya lo ves claro? No hace falta llegar al final.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Link href="/briefing" className="inline-flex min-h-12 items-center rounded-full bg-terracota-oscuro px-6 font-semibold text-crema transition hover:bg-[#8F3718]">
                        Contar mi proyecto
                      </Link>
                      <Link href="/contacto" className="inline-flex min-h-12 items-center rounded-full border-2 border-verde px-6 font-semibold text-verde transition hover:bg-verde hover:text-crema">
                        Solo preguntar
                      </Link>
                    </div>
                  </div>
                </Reveal>
              )}
              <Reveal>
                <article className="grid gap-4 rounded-[1.75rem] border border-borde bg-papel p-7 md:grid-cols-[auto_auto_1fr_1fr] md:gap-8">
                  <p className="font-display text-4xl text-terracota">{fase.numero}</p>
                  <div className="overflow-hidden rounded-3xl border border-borde md:w-52 md:self-start lg:w-60">
                    <VinetaProceso fase={i} className="block aspect-[8/5] h-auto w-full" />
                  </div>
                  <div>
                    <h2 className="font-display text-3xl text-verde">{fase.titulo}</h2>
                    <p className="mt-2 leading-relaxed text-texto-suave">{fase.descripcion}</p>
                  </div>
                  <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-texto-suave">
                    {fase.detalles.map((detalle) => (
                      <li key={detalle}>{detalle}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-verde p-7 text-crema">
          <p className="max-w-xl font-display text-2xl">
            {soporteIncluido}. ¿Empezamos por el paso uno?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/briefing" className="inline-flex min-h-12 items-center rounded-full bg-mostaza px-6 font-semibold text-verde transition hover:bg-crema">
              Contar mi proyecto
            </Link>
            <Link href="/contacto" className="inline-flex min-h-12 items-center rounded-full border-2 border-crema px-6 font-semibold text-crema transition hover:bg-crema hover:text-verde">
              Solo preguntar
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { BriefingForm } from "@/components/briefing/BriefingForm";

export const metadata: Metadata = {
  title: "Cuéntame tu proyecto: briefing corto | webcode",
  description:
    "Briefing corto para tu web en Barcelona: qué vendes, a quién y qué necesitas. Lo leo yo y te respondo con los siguientes pasos.",
  alternates: { canonical: "https://webcode.es/briefing" }
};

export default function BriefingPage() {
  return (
    <section>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-14 md:grid-cols-[0.85fr_1.15fr] md:px-8 md:pt-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracota-oscuro">Briefing</p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-6xl">
            Cuéntame tu <em className="text-terracota">proyecto</em>.
          </h1>
          <p className="mt-4 leading-relaxed text-texto-suave">
            Ocho preguntas cortas para entender tu negocio antes de hablar.
            Con esto te respondo con qué haría yo y qué costaría, sin
            compromiso.
          </p>
          <p className="mt-4 leading-relaxed text-texto-suave">
            ¿Prefieres algo más breve?{" "}
            <Link href="/contacto" className="font-semibold text-terracota-oscuro underline-offset-4 hover:underline">
              Escríbeme por contacto
            </Link>
            .
          </p>
        </div>
        <BriefingForm />
      </div>
    </section>
  );
}

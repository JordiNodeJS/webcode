import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/features/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contacto: cuéntame tu negocio | webcode",
  description:
    "Cuéntame qué negocio tienes y qué quieres conseguir con tu web en Barcelona. Te respondo yo, sin compromiso y sin intermediarios.",
  alternates: { canonical: "https://webcode.es/contacto" }
};

export default function ContactoPage() {
  return (
    <section>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-14 md:grid-cols-[0.85fr_1.15fr] md:px-8 md:pt-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracota-oscuro">Contacto</p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-6xl">
            Cuéntame tu <em className="text-terracota">idea</em>.
          </h1>
          <p className="mt-4 leading-relaxed text-texto-suave">
            Cuéntame qué negocio tienes y qué quieres conseguir con la web.
            Te respondo yo, sin compromiso.
          </p>
          <p className="mt-4 leading-relaxed text-texto-suave">
            ¿Ya lo tienes claro y quieres contarme el proyecto con detalle?
            Usa el{" "}
            <Link href="/briefing" className="font-semibold text-terracota-oscuro underline-offset-4 hover:underline">
              briefing corto
            </Link>
            .
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

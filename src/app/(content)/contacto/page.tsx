import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, ShoppingBag } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { GuirnaldaBanderines, MacetaFlores } from "@/components/home/AdornosBarrio";
import { Balanceo } from "@/components/home/AnimacionesScroll";
import { CartelAbierto } from "@/components/home/ObjetosBarrio";
import { soporteIncluido } from "@/lib/garantia";

export const metadata: Metadata = {
  title: "Contacto: cuéntame tu negocio | webcode",
  description:
    "Cuéntame qué negocio tienes y qué quieres conseguir con tu web en Barcelona. Te respondo yo, sin compromiso y sin intermediarios.",
  alternates: { canonical: "https://webcode.es/contacto" }
};

export default function ContactoPage() {
  return (
    <section>
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pt-20">
        <GuirnaldaBanderines className="pointer-events-none absolute inset-x-5 top-2 block h-12 md:inset-x-8 md:h-14" />
        <div className="relative grid gap-10 pt-10 md:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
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
          <ul className="mt-6 space-y-3 text-texto-suave">
            <li className="flex gap-2.5"><ShoppingBag aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-terracota-oscuro" /> ¿Vendes productos? Cuéntame qué y cómo los envías.</li>
            <li className="flex gap-2.5"><CalendarCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-terracota-oscuro" /> ¿Trabajas con citas? Dime cómo te las piden ahora.</li>
          </ul>
          <p className="mt-6 inline-flex rounded-full bg-crema-2 px-4 py-2 text-sm font-semibold text-verde">
            {soporteIncluido}
          </p>
          <div className="mt-8 flex items-end gap-6">
            <Balanceo className="w-36 md:w-44">
              <CartelAbierto className="h-auto w-full drop-shadow-[0_10px_16px_rgb(30_70_52/0.18)]" />
            </Balanceo>
            <MacetaFlores className="hidden w-20 sm:block" />
          </div>
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";
import { AwningSymbol } from "@/components/brand/Logo";
import { CalleBarrio } from "@/components/home/CalleBarrio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HeroHome() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.from("[data-hero-toldo]", { scaleY: 0, transformOrigin: "top", duration: 0.45 })
        .from("[data-hero-linea]", { opacity: 0, y: 22, stagger: 0.12, duration: 0.55 }, "-=0.15")
        .from("[data-hero-tarjeta]", { opacity: 0, y: 18, stagger: 0.1, duration: 0.45 }, "-=0.25");

      // La calle del barrio en capas: parallax scrubbed estilo Firewatch.
      // Cada capa se desplaza a su velocidad al salir el hero; en móvil
      // el recorrido se reduce. Solo transform.
      const movil = window.matchMedia("(max-width: 767px)").matches;
      const factor = movil ? 0.45 : 1;
      const capas: Array<[string, number]> = [
        ["cielo", 26],
        ["tejados", 48],
        ["fachadas", 78],
        ["acera", 118]
      ];
      for (const [nombre, recorrido] of capas) {
        gsap.to(`[data-capa="${nombre}"]`, {
          y: recorrido * factor,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 }
        });
      }
      // El subrayado a mano se dibuja siguiendo el scroll, no de golpe.
      gsap.fromTo(
        "[data-hero-subrayado]",
        { scaleX: 0.25, transformOrigin: "left" },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "45% top", scrub: 0.4 }
        }
      );
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mostaza/25" aria-hidden />
      <div className="pointer-events-none absolute -left-32 top-64 h-72 w-72 rounded-full bg-terracota/10" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-6 pt-14 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:pb-10 md:pt-20">
        <div>
          <p data-hero-linea className="text-xs font-semibold uppercase tracking-[0.14em] text-terracota-oscuro">
            Diseño web en Barcelona · Una sola persona
          </p>
          <div data-hero-toldo className="mt-6 w-28">
            <AwningSymbol className="w-full" />
          </div>
          <h1 className="mt-2 font-display text-[clamp(2.75rem,6vw,4.5rem)] font-medium leading-[1.05] text-verde">
            <span data-hero-linea className="block">Hago webs para tu</span>
            <span data-hero-linea className="block">
              <em className="relative inline-block text-terracota">
                negocio
                <svg data-hero-subrayado viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full" aria-hidden>
                  <path d="M3 9 C 60 3, 140 3, 197 7" fill="none" stroke="#E3A72F" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </em>
              .
            </span>
          </h1>
          <p data-hero-linea className="mt-6 max-w-xl text-lg leading-relaxed text-texto-suave">
            Desde tu barrio hasta donde vendas. Soy una sola persona y hablas
            conmigo de principio a fin: hago páginas web para el pequeño
            comercio, para quien vende sus productos y para artistas y
            artesanos de Barcelona y comarcas. Más de 5 años haciendo webs,
            con los precios a la vista.
          </p>
          <div data-hero-linea className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#contacto"
              className="inline-flex min-h-12 items-center rounded-full bg-terracota-oscuro px-6 font-semibold text-crema transition hover:bg-[#8F3718]"
            >
              Cuéntame tu negocio
            </Link>
            <Link
              href="#que-hago"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-verde px-6 font-semibold text-verde transition hover:bg-verde hover:text-crema"
            >
              Qué hago y cuánto cuesta
            </Link>
          </div>
          <ul data-hero-linea className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-verde">
            <li>Barcelona y comarcas</li>
            <li>Trato directo conmigo</li>
            <li>Precios a la vista</li>
          </ul>
        </div>
        <div className="relative grid content-center gap-4" aria-label="Tipos de negocio para los que trabajo">
          {[
            { titulo: "Tienda de barrio", texto: "Tu catálogo y tus pedidos, también online.", clase: "rotate-[-1.5deg]" },
            { titulo: "Peluquería y servicios", texto: "Reservas y citas sin que te llamen a cada rato.", clase: "rotate-[1.2deg] md:ml-10" },
            { titulo: "Taller artesano", texto: "Tu obra bien enseñada y, si quieres, a la venta.", clase: "rotate-[-0.8deg]" }
          ].map((tarjeta) => (
            <div
              key={tarjeta.titulo}
              data-hero-tarjeta
              className={`rounded-[1.75rem] border border-borde bg-papel p-6 shadow-[0_8px_24px_rgb(30_70_52/0.08)] ${tarjeta.clase}`}
            >
              <p className="font-display text-2xl text-verde">{tarjeta.titulo}</p>
              <p className="mt-1 text-texto-suave">{tarjeta.texto}</p>
            </div>
          ))}
          <p className="text-center text-sm font-medium text-texto-suave">
            Hecho en Barcelona · barrio a barrio
          </p>
        </div>
      </div>
      {/* La calle del barrio: capas con parallax al hacer scroll.
          Altura reservada, sin CLS; decorativa. */}
      <div className="relative h-44 overflow-hidden sm:h-56 md:h-72" aria-hidden>
        <CalleBarrio className="absolute inset-x-0 bottom-0 h-full w-full" />
      </div>
    </section>
  );
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Envoltorios de animación al hacer scroll para la home del revamp.
// Reglas del plan: solo transform/opacity, scrubbed, y con
// prefers-reduced-motion todo queda en su estado final visible.

function sinMovimiento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Objeto recortado que entra flotando con leve rotación y parallax. */
export function Flotante({
  children,
  className,
  giro = 5,
  distancia = 46,
  desde = "izquierda"
}: {
  children: ReactNode;
  className?: string;
  giro?: number;
  distancia?: number;
  desde?: "izquierda" | "derecha";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (sinMovimiento()) return;
      const movil = window.matchMedia("(max-width: 767px)").matches;
      const d = movil ? distancia * 0.45 : distancia;
      gsap.fromTo(
        ref.current,
        { y: d, x: desde === "izquierda" ? -d * 0.5 : d * 0.5, rotation: desde === "izquierda" ? -giro : giro, opacity: 0.35 },
        {
          y: -d * 0.55,
          x: 0,
          rotation: desde === "izquierda" ? giro * 0.6 : -giro * 0.6,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 95%", end: "bottom 25%", scrub: 0.6 }
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} aria-hidden>
      {children}
    </div>
  );
}

/** La furgoneta cruza la sección en horizontal siguiendo el scroll. */
export function CruceFurgoneta({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (sinMovimiento()) return;
      const seccion = ref.current?.closest("section") ?? ref.current;
      gsap.fromTo(
        ref.current,
        { x: () => -window.innerWidth * 0.35 },
        {
          x: () => window.innerWidth * 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: seccion,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 0.8,
            invalidateOnRefresh: true
          }
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} aria-hidden>
      {children}
    </div>
  );
}

/** Cartel colgante que se balancea como un péndulo con el scroll. */
export function Balanceo({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (sinMovimiento()) return;
      gsap.fromTo(
        ref.current,
        { rotation: -7 },
        {
          rotation: 7,
          transformOrigin: "50% 0%",
          ease: "sine.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 95%", end: "bottom 10%", scrub: 0.7 }
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} aria-hidden>
      {children}
    </div>
  );
}

/**
 * Escaparates de servicios en horizontal fijado, solo en escritorio:
 * la sección se queda quieta y la fila de tarjetas pasa de lado con el
 * scroll. En móvil y con reduced-motion es una lista vertical normal.
 */
export function EscaparatesHorizontal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (sinMovimiento()) return;
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      const pista = ref.current?.querySelector<HTMLElement>("[data-pista]");
      if (!pista || !ref.current) return;
      const distancia = () => Math.max(0, pista.scrollWidth - (ref.current?.clientWidth ?? 0));
      gsap.to(pista, {
        x: () => -distancia(),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 22%",
          end: () => `+=${distancia()}`,
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Pie al atardecer: el sol baja tras los tejados y las farolas se
 * encienden scrubbed al llegar al final. Reduced-motion: estado final,
 * sol puesto y farolas encendidas.
 */
export function EscenaAtardecer({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sol = ref.current?.querySelector('[data-atardecer="sol"]');
      const luces = ref.current?.querySelector('[data-atardecer="luces"]');
      if (!sol) return;
      if (sinMovimiento()) {
        gsap.set(sol, { y: 74 });
        if (luces) gsap.set(luces, { opacity: 1 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 98%", end: "top 35%", scrub: 0.7 }
      });
      tl.fromTo(sol, { y: 0 }, { y: 74, ease: "none" }, 0);
      if (luces) tl.fromTo(luces, { opacity: 0.15 }, { opacity: 1, ease: "none" }, 0.35);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} aria-hidden>
      {children}
    </div>
  );
}

/**
 * Escena de la tienda del proceso: la persiana sube scrubbed mientras se
 * leen las fases y el toldo se despliega. Sin JS la persiana se ve bajada
 * (decorativa); con reduced-motion queda subida, estado final.
 */
export function EscenaTienda({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const persiana = ref.current?.querySelector('[data-tienda="persiana"]');
      const toldo = ref.current?.querySelector('[data-tienda="toldo"]');
      if (!persiana) return;
      if (sinMovimiento()) {
        gsap.set(persiana, { yPercent: -94 });
        return;
      }
      const seccion = ref.current?.closest("section") ?? ref.current;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: seccion, start: "top 65%", end: "bottom 55%", scrub: 0.7 }
      });
      tl.fromTo(persiana, { yPercent: 0 }, { yPercent: -94, ease: "none" }, 0);
      if (toldo) {
        tl.fromTo(
          toldo,
          { scaleY: 0.55, transformOrigin: "50% 0%" },
          { scaleY: 1, ease: "none" },
          0
        );
      }
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} aria-hidden>
      {children}
    </div>
  );
}

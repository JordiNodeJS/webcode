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

/**
 * Objeto recortado que entra flotando con leve rotación y parallax.
 * `ritmo` marca la velocidad respecto al scroll: menor que 1 se mueve
 * despacio y con más suavizado, mayor que 1 recorre más y responde
 * antes, para que objetos vecinos no floten al mismo ritmo.
 */
export function Flotante({
  children,
  className,
  giro = 5,
  distancia = 46,
  desde = "izquierda",
  ritmo = 1
}: {
  children: ReactNode;
  className?: string;
  giro?: number;
  distancia?: number;
  desde?: "izquierda" | "derecha";
  ritmo?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (sinMovimiento()) return;
      const movil = window.matchMedia("(max-width: 767px)").matches;
      const d = (movil ? distancia * 0.45 : distancia) * ritmo;
      gsap.fromTo(
        ref.current,
        { y: d, x: desde === "izquierda" ? -d * 0.5 : d * 0.5, rotation: desde === "izquierda" ? -giro : giro, opacity: 0.35 },
        {
          y: -d * 0.55,
          x: 0,
          rotation: desde === "izquierda" ? giro * 0.6 : -giro * 0.6,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 95%", end: "bottom 25%", scrub: 0.6 / ritmo }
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

/**
 * Tarjeta que aparece cayendo y rebotando hasta su posición final,
 * una sola vez al entrar en pantalla y escalonada con `retraso`.
 * Solo transform/opacity; reduced-motion la deja en su sitio.
 */
export function CaidaRebote({
  children,
  className,
  retraso = 0
}: {
  children: ReactNode;
  className?: string;
  retraso?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (sinMovimiento()) return;
      const movil = window.matchMedia("(max-width: 767px)").matches;
      gsap.fromTo(
        ref.current,
        { y: movil ? -70 : -130, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          delay: retraso,
          ease: "bounce.out",
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true }
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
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
 * Servicios y precios como rueda de noria virtual: en escritorio las
 * tarjetas giran en un carrusel 3D sobre el eje vertical, scrubbed con
 * el scroll y la escena fijada. La tarjeta principal queda adelantada
 * hacia el espectador (translateZ máximo, escala 1,12 y opacidad
 * plena) y un brillo ligero la recorre de esquina a esquina al llegar
 * al foco, una vez por llegada; las demás giran por los lados, se
 * alejan y desaparecen por detrás (backface oculta). Solo la frontal
 * recibe clics y foco.
 * En móvil, entrada suave con leve giro 3D sin fijar. Con
 * reduced-motion o sin JS, rejilla estática con todo visible.
 */
export function NoriaServicios({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (sinMovimiento() || !ref.current) return;
      const raiz = ref.current;
      const pista = raiz.querySelector<HTMLElement>("[data-pista]");
      const tarjetas = Array.from(raiz.querySelectorAll<HTMLElement>("[data-tarjeta]"));
      if (!pista || tarjetas.length === 0) return;

      const mm = gsap.matchMedia();

      // Escritorio: noria 3D fijada, una tarjeta al frente por tramo.
      // Radio amplio y tarjeta estrecha para que las vecinas (a 45°)
      // no se superpongan en ningún punto del giro: con radio 540 y
      // tarjeta de 19rem queda aire visible entre la frontal y las
      // laterales, y la escena (unos 870px) cabe en 1024px sin
      // scroll horizontal.
      mm.add("(min-width: 1024px)", () => {
        const radio = 540;
        const paso = 360 / tarjetas.length;
        const giroTotal = paso * (tarjetas.length - 1);

        gsap.set(raiz, { position: "relative", height: "34rem", overflow: "hidden", perspective: 1600 });
        gsap.set(pista, {
          position: "absolute",
          inset: 0,
          display: "block",
          transformStyle: "preserve-3d",
          transform: `translateZ(${-radio}px)`
        });
        tarjetas.forEach((t) => {
          gsap.set(t, {
            position: "absolute",
            left: "50%",
            top: "50%",
            width: "19rem",
            height: "25rem",
            backfaceVisibility: "hidden",
            willChange: "transform, opacity"
          });
        });

        // Brillo de esquina a esquina al llegar al foco: una sola pasada
        // por llegada (se rearma cuando la tarjeta deja el frente), solo
        // transform/opacity y sin bloquear clics.
        const enFoco = tarjetas.map(() => false);
        const brillar = (t: HTMLElement) => {
          const brillo = t.querySelector<HTMLElement>("[data-brillo]");
          if (!brillo) return;
          const rect = raiz.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.8 || rect.bottom < window.innerHeight * 0.2) return;
          gsap.killTweensOf(brillo);
          gsap
            .timeline()
            .fromTo(
              brillo,
              { xPercent: -240, skewX: -18, opacity: 0 },
              { xPercent: 340, skewX: -18, duration: 1.1, ease: "power2.out" },
              0
            )
            .to(brillo, { opacity: 0.55, duration: 0.25, ease: "none" }, 0)
            .to(brillo, { opacity: 0, duration: 0.35, ease: "none" }, 0.75);
        };

        const contador = raiz.querySelector<HTMLElement>("[data-contador]");
        const pintar = (progreso: number) => {
          const giro = -giroTotal * progreso;
          const actual = Math.round(progreso * (tarjetas.length - 1));
          raiz.dataset.actual = String(actual);
          if (contador) contador.textContent = `${actual + 1} de ${tarjetas.length}`;
          tarjetas.forEach((t, i) => {
            // Espaciado dinámico: la modulación acerca cada tarjeta al
            // frente (la que se aproxima se junta a la que continúa y el
            // hueco se cierra en el relevo, ~36px, frente a ~57px con
            // una tarjeta centrada; al alejarse se abre a la inversa).
            // Comprobado geométricamente: sin solapes en todo el giro.
            const bruto = giro + i * paso;
            const angulo = bruto - 5.5 * Math.sin((2 * bruto * Math.PI) / 180);
            const cos = Math.cos((angulo * Math.PI) / 180);
            const frente = Math.max(0, cos);
            // La frontal crece a 1,12; el cubo concentra el crecimiento
            // cerca del foco y deja las laterales en ~0,91, sin solapes.
            const escala = 0.8 + 0.32 * Math.pow(frente, 3);
            t.style.transform =
              `translate(-50%, -50%) rotateY(${angulo}deg) translateZ(${radio}px) scale(${escala})`;
            t.style.opacity = String(cos <= 0 ? 0 : 0.35 + 0.65 * Math.pow(frente, 1.6));
            t.style.zIndex = String(Math.round(cos * 100));
            const activa = cos > 0.85;
            t.style.pointerEvents = activa ? "auto" : "none";
            t.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
              el.tabIndex = activa ? 0 : -1;
            });
            if (cos > 0.92 && !enFoco[i]) {
              enFoco[i] = true;
              brillar(t);
            } else if (cos < 0.7) {
              enFoco[i] = false;
            }
          });
        };
        pintar(0);

        // Controles de la noria: flechas, contador y enlace a los 8
        // servicios siempre visibles en escritorio, para no obligar a
        // girar hasta encontrar el que se busca.
        const controles = raiz.querySelector<HTMLElement>("[data-controles]");
        if (controles) controles.style.display = "flex";

        const estado = { progreso: 0 };
        const tween = gsap.to(estado, {
          progreso: 1,
          ease: "none",
          onUpdate: () => pintar(estado.progreso),
          scrollTrigger: {
            trigger: raiz,
            start: "top 20%",
            end: `+=${tarjetas.length * 320}`,
            scrub: 0.7,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });

        const irA = (indice: number) => {
          const st = tween.scrollTrigger;
          if (!st) return;
          const destino = Math.min(tarjetas.length - 1, Math.max(0, indice));
          const y = st.start + (st.end - st.start) * (destino / (tarjetas.length - 1));
          window.scrollTo({ top: y, behavior: "smooth" });
        };
        const anterior = raiz.querySelector<HTMLButtonElement>("[data-anterior]");
        const siguiente = raiz.querySelector<HTMLButtonElement>("[data-siguiente]");
        const alAnterior = () => irA(Number(raiz.dataset.actual ?? 0) - 1);
        const alSiguiente = () => irA(Number(raiz.dataset.actual ?? 0) + 1);
        anterior?.addEventListener("click", alAnterior);
        siguiente?.addEventListener("click", alSiguiente);
        return () => {
          anterior?.removeEventListener("click", alAnterior);
          siguiente?.removeEventListener("click", alSiguiente);
        };
      });

      // Móvil y tableta: sin fijar; cada tarjeta entra con leve giro 3D.
      mm.add("(max-width: 1023px)", () => {
        gsap.set(pista, { perspective: 1000 });
        tarjetas.forEach((t) => {
          gsap.fromTo(
            t,
            { rotationY: -10, y: 36, opacity: 0.35, transformOrigin: "50% 50%" },
            {
              rotationY: 0,
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: t, start: "top 96%", end: "top 55%", scrub: 0.6 }
            }
          );
          // Brillo sutil, una sola vez al entrar la tarjeta en pantalla.
          const brillo = t.querySelector<HTMLElement>("[data-brillo]");
          if (brillo) {
            gsap
              .timeline({ scrollTrigger: { trigger: t, start: "top 62%", once: true } })
              .fromTo(
                brillo,
                { xPercent: -240, skewX: -18, opacity: 0 },
                { xPercent: 340, skewX: -18, duration: 1, ease: "power2.out" },
                0
              )
              .to(brillo, { opacity: 0.45, duration: 0.25, ease: "none" }, 0)
              .to(brillo, { opacity: 0, duration: 0.3, ease: "none" }, 0.7);
          }
        });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
      <div
        data-controles
        className="pointer-events-none absolute inset-x-0 bottom-2 z-20 hidden items-center justify-between gap-4 px-2"
      >
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            data-anterior
            aria-label="Servicio anterior"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-borde bg-papel text-xl font-semibold text-verde shadow-[0_6px_16px_rgb(30_70_52/0.12)] transition hover:bg-crema-2"
          >
            <span aria-hidden>←</span>
          </button>
          <button
            type="button"
            data-siguiente
            aria-label="Servicio siguiente"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-borde bg-papel text-xl font-semibold text-verde shadow-[0_6px_16px_rgb(30_70_52/0.12)] transition hover:bg-crema-2"
          >
            <span aria-hidden>→</span>
          </button>
          <span data-contador aria-live="polite" className="ml-1 text-sm font-semibold text-texto-suave">
            1 de 8
          </span>
        </div>
        <a
          href="/soluciones"
          className="pointer-events-auto inline-flex min-h-11 items-center rounded-full border border-borde bg-papel px-5 font-semibold text-terracota-oscuro shadow-[0_6px_16px_rgb(30_70_52/0.12)] transition hover:bg-crema-2"
        >
          Ver los 8 servicios
        </a>
      </div>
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

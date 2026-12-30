"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Escena cotidiana de un barrio de Barcelona que se cuenta sola en
 * bucle tranquilo: amanece, sube la persiana de la tienda, se enciende
 * el cartel «ABIERTO», pasa una Vespa, riegan las macetas del balcón,
 * un gato pequeño se cuela por detrás de los edificios y la
 * furgoneta pasa por la calle. Solo transform/opacity;
 * se pausa fuera de pantalla y con reduced-motion queda el estado
 * final (tienda abierta, sin movimiento).
 */
export function EscenaBarrio({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const raiz = ref.current;
      if (!raiz) return;
      const q = (s: string) => raiz.querySelector(`[data-escena="${s}"]`);
      const sol = q("sol");
      const persiana = q("persiana");
      const abierto = q("abierto");
      const vespa = q("vespa");
      const gato = q("gato");
      const puertaDer = q("puerta-der");
      const puertaIzq = q("puerta-izq");
      const luzDer = q("luz-der");
      const luzIzq = q("luz-izq");
      const furgoneta = q("furgoneta");
      const gotas = q("gotas");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(sol, { y: -46 });
        gsap.set(persiana, { yPercent: -92 });
        gsap.set(abierto, { opacity: 1 });
        gsap.set(vespa, { x: 180 });
        gsap.set(gato, { x: -260 });
        gsap.set([puertaDer, puertaIzq], { scaleX: 1, skewY: 0 });
        gsap.set([luzDer, luzIzq], { opacity: 0 });
        gsap.set(furgoneta, { x: 820 });
        gsap.set(gotas, { opacity: 0 });
        return;
      }

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.2,
        defaults: { ease: "sine.inOut" },
        scrollTrigger: {
          trigger: raiz,
          start: "top 95%",
          end: "bottom 5%",
          toggleActions: "play pause resume pause"
        }
      });
      tl.fromTo(sol, { y: 26 }, { y: -46, duration: 3.2 }, 0)
        .fromTo(persiana, { yPercent: 0 }, { yPercent: -92, duration: 2.2 }, 1.1)
        .fromTo(abierto, { opacity: 0, scale: 0.8, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.7 }, 3)
        .fromTo(vespa, { x: -190 }, { x: 1330, duration: 5.8, ease: "none" }, 3.4)
        .fromTo(gotas, { opacity: 0, y: -8 }, { opacity: 1, y: 16, duration: 1.1, repeat: 3, yoyo: true }, 5)
        // El gato sale de la casa de la derecha y entra en la de la
        // izquierda: las puertas se abren solas, con luz cálida
        // interior, y se cierran tras él. Cruza por detrás de los
        // edificios (recorte por huecos y portales) a 90 u/s.
        .fromTo(puertaDer, { scaleX: 1, skewY: 0, transformOrigin: "0% 50%" }, { scaleX: 0.14, skewY: -5, duration: 0.8 }, 3.6)
        .fromTo(luzDer, { opacity: 0 }, { opacity: 0.95, duration: 0.8 }, 3.6)
        .fromTo(gato, { x: -65 }, { x: -975, duration: 10.1, ease: "none" }, 4.2)
        .to(puertaDer, { scaleX: 1, skewY: 0, duration: 0.8 }, 5.2)
        .to(luzDer, { opacity: 0, duration: 0.8 }, 5.2)
        .fromTo(puertaIzq, { scaleX: 1, skewY: 0, transformOrigin: "100% 50%" }, { scaleX: 0.14, skewY: 5, duration: 0.8 }, 13.4)
        .fromTo(luzIzq, { opacity: 0 }, { opacity: 0.95, duration: 0.8 }, 13.4)
        .to(puertaIzq, { scaleX: 1, skewY: 0, duration: 0.8 }, 14.7)
        .to(luzIzq, { opacity: 0, duration: 0.8 }, 14.7)
        .fromTo(furgoneta, { x: -340 }, { x: 1540, duration: 9, ease: "none" }, 7.4)
        .to([abierto], { opacity: 0, duration: 0.8 }, 15.6)
        .to(persiana, { yPercent: 0, duration: 1.6 }, 16)
        .to(sol, { y: 26, duration: 2 }, 16);

      // Piezas articuladas: ruedas y motor de la Vespa, patas y cola del gato,
      // pájaros y hojas. Cada una con su ritmo; pausa fuera de pantalla.
      const articulada = (selector: string, vars: gsap.TweenVars) => {
        raiz.querySelectorAll(selector).forEach((pieza, i) => {
          gsap.to(pieza, {
            ...vars,
            delay: i * 0.18,
            scrollTrigger: {
              trigger: raiz,
              start: "top 100%",
              end: "bottom 0%",
              toggleActions: "play pause resume pause"
            }
          });
        });
      };
      // Ruedas de la Vespa: avanza 1520 unidades en 5,8 s (262/s)
      // y la rueda, a escala 0,78, mide 2π·15·0,78 ≈ 74, así que
      // da una vuelta cada 0,28 s, a la velocidad real de avance.
      raiz.querySelectorAll("[data-rueda-vespa]").forEach((rueda) => {
        gsap.to(rueda, {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 0.28,
          ease: "none",
          repeat: -1,
          scrollTrigger: {
            trigger: raiz,
            start: "top 100%",
            end: "bottom 0%",
            toggleActions: "play pause resume pause"
          }
        });
      });
      // Vibración leve del motor y balanceo mínimo de la Vespa.
      articulada("[data-cuerpo-vespa]", {
        y: -0.9,
        rotation: 0.35,
        svgOrigin: "76 313",
        duration: 0.12,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
      // Gato pequeño tras los edificios: patas en diagonal
      // (delantera cercana con trasera lejana y viceversa). A
      // escala 0,72 avanza 910 unidades en 10,1 s (90/s, más
      // lento por la perspectiva); cada pata barre
      // 2·16·0,72·sin36° ≈ 13,5 en 0,15 s, la misma velocidad,
      // así que no patina.
      raiz.querySelectorAll("[data-pata-gato]").forEach((pata) => {
        const fase = Number(pata.getAttribute("data-fase") ?? 0);
        gsap.fromTo(
          pata,
          { rotation: -36 },
          {
            rotation: 36,
            transformOrigin: "50% 0%",
            duration: 0.15,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: fase * 0.15,
            scrollTrigger: {
              trigger: raiz,
              start: "top 100%",
              end: "bottom 0%",
              toggleActions: "play pause resume pause"
            }
          }
        );
      });
      articulada("[data-cuerpo-gato]", {
        y: -1.2,
        duration: 0.15,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
      articulada("[data-cola-gato]", {
        rotation: 12,
        transformOrigin: "0% 100%",
        duration: 0.68,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        startAt: { rotation: -8 }
      });
      // Ruedas de la furgoneta: avanza 1880 en 9 s (209/s), rueda
      // de radio 26·0,70 ≈ 18 (circunferencia ≈ 114): una vuelta
      // cada 0,55 s.
      raiz.querySelectorAll("[data-rueda-camion]").forEach((rueda) => {
        gsap.to(rueda, {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 0.55,
          ease: "none",
          repeat: -1,
          scrollTrigger: {
            trigger: raiz,
            start: "top 100%",
            end: "bottom 0%",
            toggleActions: "play pause resume pause"
          }
        });
      });
      articulada("[data-carroceria]", {
        y: 1.1,
        duration: 0.27,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
      articulada("[data-pajaro]", { x: 1280, duration: 26, ease: "none", repeat: -1 });
      articulada("[data-hoja]", {
        y: 190,
        x: 60,
        rotation: 240,
        duration: 7,
        ease: "sine.inOut",
        repeat: -1,
        repeatDelay: 2.5
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} aria-hidden>
      <svg viewBox="0 0 1200 340" className="block aspect-[60/17] h-auto w-full" focusable="false" preserveAspectRatio="xMidYMid slice">
        <rect width="1200" height="340" fill="#FAF3E7" />
        <g data-escena="sol">
          <circle cx="150" cy="128" r="46" fill="#E3A72F" opacity="0.35" />
          <circle cx="150" cy="128" r="32" fill="#E3A72F" />
        </g>
        {/* Montaña al fondo */}
        <path d="M0 300 V196 C160 168 300 138 470 134 C640 130 760 162 920 168 C1040 172 1120 186 1200 194 V300 Z" fill="#7FA08C" />
        {/* Edificios del barrio con balcones y macetas */}
        <g>
          <rect x="40" y="120" width="210" height="180" fill="#F3E7D3" stroke="#1E4634" strokeWidth="4" />
          <path d="M28 122 L145 76 L262 122 Z" fill="#C8552E" />
          <rect x="470" y="96" width="260" height="204" fill="#FFFDF8" stroke="#1E4634" strokeWidth="4" />
          <path d="M456 98 L600 48 L744 98 Z" fill="#1E4634" />
          <rect x="950" y="128" width="210" height="172" fill="#F3E7D3" stroke="#1E4634" strokeWidth="4" />
          <path d="M938 130 L1055 86 L1172 130 Z" fill="#C8552E" />
          {/* Ventanas y balcones */}
          <g fill="#2A5A43">
            <rect x="76" y="150" width="34" height="48" rx="4" />
            <rect x="180" y="150" width="34" height="48" rx="4" />
            <rect x="76" y="224" width="34" height="48" rx="4" />
            <rect x="180" y="224" width="34" height="48" rx="4" />
            <rect x="986" y="158" width="34" height="48" rx="4" />
            <rect x="1090" y="158" width="34" height="48" rx="4" />
            <rect x="986" y="230" width="34" height="48" rx="4" />
            <rect x="1090" y="230" width="34" height="48" rx="4" />
          </g>
          <g stroke="#1E4634" strokeWidth="4">
            <path d="M64 204 h58 M168 204 h58 M974 212 h58 M1078 212 h58" />
            <path d="M72 204 v-16 M88 204 v-16 M104 204 v-16 M176 204 v-16 M192 204 v-16 M208 204 v-16 M982 212 v-16 M998 212 v-16 M1014 212 v-16 M1086 212 v-16 M1102 212 v-16 M1118 212 v-16" strokeWidth="3" />
          </g>
          {/* Contraventanas y tejas */}
          <g fill="#2A5A43">
            <rect x="62" y="150" width="12" height="48" rx="3" />
            <rect x="112" y="150" width="12" height="48" rx="3" />
            <rect x="166" y="150" width="12" height="48" rx="3" />
            <rect x="216" y="150" width="12" height="48" rx="3" />
            <rect x="972" y="158" width="12" height="48" rx="3" />
            <rect x="1022" y="158" width="12" height="48" rx="3" />
            <rect x="1076" y="158" width="12" height="48" rx="3" />
            <rect x="1126" y="158" width="12" height="48" rx="3" />
          </g>
          <path d="M60 108 L145 76 L230 108 M492 84 L600 48 L708 84 M970 116 L1055 86 L1140 116" fill="none" stroke="#7A3418" strokeWidth="4" opacity="0.45" />
          {/* Pájaros y hojas al viento */}
          <g data-pajaro transform="translate(-80 0)" stroke="#1E4634" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M0 62 q12 -12 24 0 q12 -12 24 0" />
            <path d="M56 44 q9 -9 18 0 q9 -9 18 0" />
          </g>
          <g fill="#C8552E">
            <path data-hoja d="M300 60 q14 4 12 18 q-14 -2 -12 -18" />
            <path data-hoja d="M820 44 q14 4 12 18 q-14 -2 -12 -18" fill="#E3A72F" />
            <path data-hoja d="M560 70 q14 4 12 18 q-14 -2 -12 -18" fill="#2A5A43" />
          </g>
          {/* Cornisas, marcos con cruceta y alféizares */}
          <g>
            <rect x="34" y="116" width="222" height="9" rx="4" fill="#DCC9A8" />
            <rect x="944" y="124" width="222" height="9" rx="4" fill="#DCC9A8" />
            <rect x="464" y="92" width="272" height="9" rx="4" fill="#DCC9A8" />
            <g stroke="#FAF3E7" strokeWidth="3" opacity="0.75">
              <path d="M93 150 v48 M76 174 h34 M197 150 v48 M180 174 h34 M93 224 v48 M76 248 h34 M197 224 v48 M180 248 h34" />
              <path d="M1003 158 v48 M986 182 h34 M1107 158 v48 M1090 182 h34 M1003 230 v48 M986 254 h34 M1107 230 v48 M1090 254 h34" />
            </g>
            <g fill="#DCC9A8">
              <rect x="70" y="200" width="46" height="7" rx="3" />
              <rect x="174" y="200" width="46" height="7" rx="3" />
              <rect x="980" y="208" width="46" height="7" rx="3" />
              <rect x="1084" y="208" width="46" height="7" rx="3" />
            </g>
            {/* Portales con arco a pie de calle */}
            <path d="M118 300 v-52 a27 27 0 0 1 54 0 v52 Z" fill="#1E4634" />
            <path d="M1028 300 v-52 a27 27 0 0 1 54 0 v52 Z" fill="#1E4634" />
            {/* Zócalo de la fachada central */}
            <rect x="470" y="288" width="260" height="12" fill="#F3E8D2" />
            <path d="M470 288 h260" stroke="#DCC9A8" strokeWidth="3" />
          </g>
          {/* Macetas del balcón central y regadera */}
          <rect x="520" y="150" width="160" height="12" rx="5" fill="#1E4634" />
          <g>
            <path d="M536 150 h34 l-5 24 h-24 Z" fill="#C8552E" />
            <path d="M586 150 h34 l-5 24 h-24 Z" fill="#C8552E" />
            <path d="M636 150 h34 l-5 24 h-24 Z" fill="#C8552E" />
            <circle cx="553" cy="138" r="13" fill="#2A5A43" />
            <circle cx="603" cy="134" r="15" fill="#2A5A43" />
            <circle cx="653" cy="138" r="13" fill="#2A5A43" />
            <circle cx="545" cy="132" r="6" fill="#C8552E" />
            <circle cx="603" cy="126" r="7" fill="#E3A72F" />
            <circle cx="662" cy="132" r="6" fill="#C8552E" />
          </g>
          <g data-escena="gotas" opacity="0" fill="#7FA08C">
            <circle cx="553" cy="112" r="4" />
            <circle cx="578" cy="104" r="4" />
            <circle cx="603" cy="112" r="4" />
            <circle cx="628" cy="104" r="4" />
            <circle cx="653" cy="112" r="4" />
          </g>
          {/* Tienda con toldo y persiana que sube */}
          <rect x="505" y="196" width="190" height="104" fill="#E3A72F" opacity="0.3" />
          <clipPath id="paso-gato">
            <rect x="250" y="170" width="220" height="136" />
            <rect x="730" y="170" width="220" height="136" />
            <rect x="114" y="242" width="62" height="64" />
            <rect x="1024" y="242" width="62" height="64" />
          </clipPath>
          <clipPath id="escaparate-barrio">
            <rect x="505" y="196" width="190" height="104" />
          </clipPath>
          <g clipPath="url(#escaparate-barrio)">
          {/* Interior encendido al nivel de la tienda de «Cómo trabajo»:
              arco de luz, banderines, estanterías con botes y cajas,
              lámpara colgante, mostrador con registradora y planta */}
          <rect x="505" y="196" width="190" height="104" fill="#F3E8D2" />
          <path d="M522 300 V238 a78 48 0 0 1 156 0 V300 Z" fill="#FFFDF8" opacity="0.55" />
          <rect x="505" y="284" width="190" height="16" fill="#E88A63" opacity="0.4" />
          <path d="M514 206 Q600 228 686 206" fill="none" stroke="#143327" strokeWidth="2" opacity="0.45" />
          {[
            { x: 528, y: 211, fill: "#C8552E" },
            { x: 556, y: 216, fill: "#E3A72F" },
            { x: 584, y: 218, fill: "#2E6B4F" },
            { x: 612, y: 216, fill: "#E88A63" },
            { x: 640, y: 211, fill: "#2E6B4F" }
          ].map((b) => (
            <path key={b.x} d={`M${b.x} ${b.y} h16 l-8 13 Z`} fill={b.fill} />
          ))}
          {/* Estanterías laterales con cajas y botes etiquetados */}
          {[240, 262].map((y) => (
            <g key={y}>
              <rect x="514" y={y} width="58" height="5" rx="2.5" fill="#1E4634" />
              <rect x="628" y={y} width="58" height="5" rx="2.5" fill="#1E4634" />
            </g>
          ))}
          {[
            { x: 518, y: 222, w: 14, h: 18, fill: "#C8552E" },
            { x: 536, y: 226, w: 11, h: 14, fill: "#E3A72F" },
            { x: 551, y: 220, w: 16, h: 20, fill: "#2E6B4F" },
            { x: 518, y: 246, w: 12, h: 16, fill: "#E3A72F" },
            { x: 534, y: 242, w: 16, h: 20, fill: "#E88A63" },
            { x: 554, y: 248, w: 11, h: 14, fill: "#1E4634" },
            { x: 632, y: 224, w: 13, h: 16, fill: "#2E6B4F" },
            { x: 649, y: 220, w: 16, h: 20, fill: "#E3A72F" },
            { x: 669, y: 226, w: 12, h: 14, fill: "#C8552E" },
            { x: 632, y: 244, w: 16, h: 18, fill: "#E88A63" },
            { x: 652, y: 248, w: 11, h: 14, fill: "#1E4634" },
            { x: 667, y: 242, w: 15, h: 20, fill: "#2E6B4F" }
          ].map((caja) => (
            <g key={`${caja.x}-${caja.y}`}>
              <rect x={caja.x} y={caja.y} width={caja.w} height={caja.h} rx="2.5" fill={caja.fill} />
              <path
                d={`M${caja.x + 2.5} ${caja.y + caja.h / 2} H${caja.x + caja.w - 2.5}`}
                stroke="#FFFDF8"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.55"
              />
            </g>
          ))}
          {/* Lámpara colgante encendida */}
          <circle cx="600" cy="240" r="34" fill="#E3A72F" opacity="0.22" />
          <circle cx="600" cy="240" r="20" fill="#E3A72F" opacity="0.28" />
          <path d="M600 196 V216" stroke="#143327" strokeWidth="3" strokeLinecap="round" />
          <path d="M585 232 L592 216 H608 L615 232 Z" fill="#E3A72F" />
          <rect x="582" y="230" width="36" height="6" rx="3" fill="#A8431F" />
          <circle cx="600" cy="241" r="6" fill="#FFFDF8" />
          {/* Mostrador con cajas, registradora y planta */}
          <rect x="516" y="278" width="168" height="22" fill="#1E4634" />
          <rect x="510" y="270" width="180" height="10" rx="5" fill="#C8552E" />
          {[552, 600, 648].map((x) => (
            <path key={x} d={`M${x} 286 V296`} stroke="#143327" strokeWidth="3" strokeLinecap="round" />
          ))}
          <rect x="524" y="254" width="22" height="16" rx="3" fill="#E3A72F" />
          <rect x="529" y="242" width="15" height="12" rx="2" fill="#E88A63" />
          <rect x="588" y="256" width="27" height="14" rx="3" fill="#FFFDF8" stroke="#DCC9A8" strokeWidth="2" />
          <rect x="594" y="244" width="16" height="12" rx="2" fill="#2E6B4F" />
          <ellipse cx="652" cy="254" rx="5" ry="11" fill="#2E6B4F" transform="rotate(-24 652 254)" />
          <ellipse cx="662" cy="250" rx="5" ry="12" fill="#1E4634" />
          <ellipse cx="672" cy="254" rx="5" ry="11" fill="#2E6B4F" transform="rotate(24 672 254)" />
          <path d="M650 262 H674 L670 270 H654 Z" fill="#C8552E" />
          {/* Brillo del cristal */}
          <polygon points="528,300 572,196 594,196 552,300" fill="#FFFDF8" opacity="0.13" />
          <polygon points="636,300 668,226 680,226 652,300" fill="#FFFDF8" opacity="0.1" />
          <g data-escena="persiana">
              <rect x="505" y="196" width="190" height="104" fill="#2A5A43" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <g key={i}>
                  <rect x="505" y={202 + i * 12} width="190" height="2.5" fill="#FFFDF8" opacity="0.16" />
                  <rect x="505" y={210 + i * 12} width="190" height="3.5" fill="#143327" opacity="0.5" />
                </g>
              ))}
              <path d="M568 196 V288 M632 196 V288" stroke="#143327" strokeWidth="2" opacity="0.22" />
              <path d="M582 232 L590 250 M618 232 L610 250" stroke="#143327" strokeWidth="2" strokeLinecap="round" />
              <rect x="576" y="248" width="48" height="36" rx="7" fill="#FFFDF8" stroke="#DCC9A8" strokeWidth="2.5" />
              <circle cx="600" cy="266" r="9" fill="#E3A72F" />
              <path d="M600 252 v4 M600 276 v4 M586 266 h4 M610 266 h4 M590 256 l3 3 M610 256 l-3 3" stroke="#C8552E" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="505" y="286" width="190" height="14" fill="#1E4634" />
              <rect x="505" y="286" width="190" height="3" fill="#E3A72F" opacity="0.85" />
              <rect x="582" y="290" width="36" height="7" rx="3.5" fill="#143327" />
            </g>
          </g>
          <rect x="500" y="192" width="7" height="108" rx="3.5" fill="#143327" />
          <rect x="693" y="192" width="7" height="108" rx="3.5" fill="#143327" />
          <rect x="494" y="298" width="212" height="9" rx="4.5" fill="#1E4634" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M${497 + i * 34.5} 196 h34.5 l-6 24 h-22.5 Z`}
              fill={i % 2 === 0 ? "#C8552E" : "#FAF3E7"}
              stroke="#1E4634"
              strokeWidth="2"
            />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M${503 + i * 34.5} 220 a11.25 8 0 0 0 22.5 0`}
              fill={i % 2 === 0 ? "#C8552E" : "#FAF3E7"}
              stroke="#1E4634"
              strokeWidth="2"
            />
          ))}
          <rect x="491" y="186" width="218" height="12" rx="6" fill="#1E4634" />
          <rect x="491" y="186" width="218" height="4" rx="2" fill="#2E6B4F" />
          {/* Rótulo con toldito dibujado, sin palabras */}
          <rect x="522" y="160" width="156" height="24" rx="8" fill="#FFFDF8" stroke="#DCC9A8" strokeWidth="2.5" />
          <circle cx="540" cy="172" r="4" fill="#E3A72F" />
          <circle cx="660" cy="172" r="4" fill="#E3A72F" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M${576 + i * 8} 166 h8 l-1.5 7 h-5 Z`}
              fill={i % 2 === 0 ? "#C8552E" : "#FAF3E7"}
              stroke="#A8431F"
              strokeWidth="1"
            />
          ))}
          <rect x="588" y="176" width="24" height="4" rx="2" fill="#2E6B4F" />
          <g data-escena="abierto" opacity="0">
            <rect x="552" y="252" width="96" height="34" rx="9" fill="#1E4634" />
            <text x="600" y="275" textAnchor="middle" fontSize="19" fontWeight="700" fill="#FAF3E7" fontFamily="inherit">
              ABIERTO
            </text>
          </g>
        </g>
        {/* Luz cálida interior de los portales, tras el gato */}
        <path data-escena="luz-izq" d="M127 300 v-46 a18 18 0 0 1 36 0 v46 Z" fill="#E3A72F" opacity="0" />
        <path data-escena="luz-der" d="M1037 300 v-46 a18 18 0 0 1 36 0 v46 Z" fill="#E3A72F" opacity="0" />
        {/* Gato pequeño que sale de la casa de la derecha, se cuela
            por detrás de los edificios y entra en la de la izquierda:
            el recorte solo lo deja ver en los huecos entre fachadas
            y en los portales, nunca sobre una fachada. El recorte va
            en un grupo estático envolvente: si va en el grupo que
            GSAP desplaza, el recorte viaja con el gato, su posición
            relativa nunca cambia y el gato queda invisible siempre */}
        <g clipPath="url(#paso-gato)">
        <g data-escena="gato" transform="translate(-65 0)">
          <g transform="translate(1120 296) scale(0.72)">
            <ellipse cx="0" cy="1" rx="34" ry="4" fill="#122E21" opacity="0.16" />
            {/* Patas lejanas, en tono más claro */}
            <path data-pata-gato data-fase="1" d="M-19 -15 V1" stroke="#2A5A43" strokeWidth="5.5" strokeLinecap="round" />
            <path data-pata-gato data-fase="0" d="M17 -15 V1" stroke="#2A5A43" strokeWidth="5.5" strokeLinecap="round" />
            <g data-cuerpo-gato>
              <path data-cola-gato d="M27 -30 q24 -4 20 -30" fill="none" stroke="#122E21" strokeWidth="6" strokeLinecap="round" />
              <ellipse cx="0" cy="-26" rx="31" ry="14" fill="#122E21" />
              <path d="M-14 -38 q6 8 2 16 M2 -40 q6 9 2 18" fill="none" stroke="#2A5A43" strokeWidth="4" strokeLinecap="round" />
              <circle cx="-34" cy="-36" r="13" fill="#122E21" />
              <path d="M-43 -45 l-3 -12 l11 7 M-27 -47 l4 -11 l8 10" fill="#122E21" />
              <circle cx="-39" cy="-37" r="2.2" fill="#E3A72F" />
              <path d="M-47 -31 h-8 M-46 -27 l-7 3" stroke="#FAF3E7" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
            </g>
            {/* Patas cercanas */}
            <path data-pata-gato data-fase="0" d="M-25 -15 V1" stroke="#122E21" strokeWidth="6" strokeLinecap="round" />
            <path data-pata-gato data-fase="1" d="M23 -15 V1" stroke="#122E21" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
        </g>
        {/* Puertas de los portales, sobre el gato: se abren solas
            al salir y al entrar, con marco, cuarterones y pomo */}
        <g data-escena="puerta-izq">
          <path d="M127 300 v-46 a18 18 0 0 1 36 0 v46 Z" fill="#2E6B4F" stroke="#143327" strokeWidth="2.5" />
          <rect x="134" y="262" width="22" height="14" rx="3" fill="none" stroke="#143327" strokeWidth="2" opacity="0.55" />
          <rect x="134" y="281" width="22" height="14" rx="3" fill="none" stroke="#143327" strokeWidth="2" opacity="0.55" />
          <circle cx="157" cy="279" r="3.5" fill="#E3A72F" />
        </g>
        <g data-escena="puerta-der">
          <path d="M1037 300 v-46 a18 18 0 0 1 36 0 v46 Z" fill="#2E6B4F" stroke="#143327" strokeWidth="2.5" />
          <rect x="1044" y="262" width="22" height="14" rx="3" fill="none" stroke="#143327" strokeWidth="2" opacity="0.55" />
          <rect x="1044" y="281" width="22" height="14" rx="3" fill="none" stroke="#143327" strokeWidth="2" opacity="0.55" />
          <circle cx="1043" cy="279" r="3.5" fill="#E3A72F" />
        </g>
        {/* Farola y macetas a pie de fachada */}
        <g>
          <path d="M452 300 V222 M452 222 q0 -14 16 -14" fill="none" stroke="#143327" strokeWidth="5" strokeLinecap="round" />
          <circle cx="472" cy="214" r="17" fill="#E3A72F" opacity="0.3" />
          <path d="M462 208 h20 l-4 14 h-12 Z" fill="#1E4634" />
          <circle cx="472" cy="216" r="5" fill="#E3A72F" />
          <ellipse cx="478" cy="282" rx="6" ry="13" fill="#2E6B4F" transform="rotate(-18 478 282)" />
          <ellipse cx="490" cy="278" rx="6" ry="14" fill="#1E4634" />
          <path d="M472 292 h36 l-5 10 h-26 Z" fill="#C8552E" />
          <ellipse cx="716" cy="282" rx="6" ry="13" fill="#2E6B4F" transform="rotate(18 716 282)" />
          <ellipse cx="704" cy="278" rx="6" ry="14" fill="#1E4634" />
          <path d="M686 292 h36 l-5 10 h-26 Z" fill="#C8552E" />
        </g>
        {/* Calle */}
        <rect y="296" width="1200" height="10" fill="#DCC9A8" />
        <path d="M0 296 h1200" stroke="#B99B6B" strokeWidth="2" />
        {[60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140].map((x) => (
          <path key={x} d={`M${x} 296 v10`} stroke="#B99B6B" strokeWidth="2" opacity="0.7" />
        ))}
        <rect y="306" width="1200" height="34" fill="#1E4634" />
        <path d="M0 320 h1200" stroke="#FAF3E7" strokeWidth="4" strokeDasharray="36 28" opacity="0.7" />
        {/* Furgoneta de mudanzas con el mismo diseño detallado que la
            de «Mi caso real» (ObjetosBarrio), ruedas en la calle.
            Escala 0,70: 207 de largo × 125 de alto en la escena,
            claramente mayor que la Vespa (97 × 101) */}
        <g data-escena="furgoneta" transform="translate(-340 0)">
          <g transform="translate(-102 190.8) scale(0.7)">
            <ellipse cx="165" cy="202" rx="142" ry="11" fill="#1E4634" opacity="0.14" />
            <g data-carroceria>
              {/* Cajas de cartón sobre el techo y baca */}
              <rect x="52" y="18" width="64" height="38" rx="4" fill="#F3E8D2" />
              <rect x="80" y="18" width="8" height="38" fill="#DCC9A8" />
              <path d="M52 32 H116" stroke="#DCC9A8" strokeWidth="4" />
              <rect x="124" y="28" width="54" height="30" rx="4" fill="#E3A72F" />
              <rect x="147" y="28" width="8" height="30" fill="#E88A63" />
              <path d="M124 40 H178" stroke="#E88A63" strokeWidth="4" />
              <path d="M42 62 H196 M58 56 V62 M110 56 V62 M162 56 V62" stroke="#143327" strokeWidth="6" strokeLinecap="round" />
              {/* Caja de carga lisa, sin logo */}
              <rect x="28" y="64" width="176" height="104" rx="16" fill="#FFFDF8" />
              <rect x="46" y="80" width="140" height="56" rx="12" fill="#FAF3E7" stroke="#DCC9A8" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
              <path d="M42 74 V158" stroke="#DCC9A8" strokeWidth="4" strokeLinecap="round" />
              <circle cx="50" cy="116" r="4" fill="#143327" opacity="0.6" />
              <rect x="28" y="142" width="176" height="15" fill="#C8552E" />
              {/* Cabina terracota con ventanilla, puerta y retrovisor */}
              <path d="M198 168 V94 Q198 80 212 78 L238 76 Q254 76 264 90 L284 116 Q304 122 308 138 V156 Q308 168 296 168 Z" fill="#C8552E" />
              <polygon points="198,142 308,142 308,157 198,157" fill="#1E4634" />
              <path d="M212 88 H236 Q247 88 254 99 L265 115 H212 Z" fill="#F3E8D2" />
              <path d="M239 88 V115" stroke="#A8431F" strokeWidth="4" />
              <path d="M208 122 H270 V164" fill="none" stroke="#A8431F" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
              <rect x="248" y="128" width="18" height="6" rx="3" fill="#143327" />
              <path d="M264 106 L279 100" stroke="#143327" strokeWidth="6" strokeLinecap="round" />
              <ellipse cx="283" cy="98" rx="7" ry="10" fill="#1E4634" />
              <circle cx="299" cy="134" r="8" fill="#E3A72F" />
              <rect x="290" y="156" width="24" height="14" rx="7" fill="#143327" />
              <rect x="18" y="156" width="26" height="14" rx="7" fill="#143327" />
              <circle cx="84" cy="168" r="32" fill="#143327" opacity="0.14" />
              <circle cx="262" cy="168" r="32" fill="#143327" opacity="0.14" />
            </g>
            <g data-rueda-camion>
              <circle cx="84" cy="170" r="26" fill="#143327" />
              <circle cx="84" cy="170" r="12" fill="#F3E8D2" />
              <path d="M84 158 v24 M72 170 h24 M76 162 l16 16 M92 162 l-16 16" stroke="#1E4634" strokeWidth="4" />
              <circle cx="84" cy="170" r="5" fill="#E3A72F" />
            </g>
            <g data-rueda-camion>
              <circle cx="262" cy="170" r="26" fill="#143327" />
              <circle cx="262" cy="170" r="12" fill="#F3E8D2" />
              <path d="M262 158 v24 M250 170 h24 M254 162 l16 16 M270 162 l-16 16" stroke="#1E4634" strokeWidth="4" />
              <circle cx="262" cy="170" r="5" fill="#E3A72F" />
            </g>
          </g>
        </g>
        {/* Vespa clásica con conductor que cruza la calle: escudo
            frontal curvo, faro redondo, asiento corrido, caja de
            naranjas en la parrilla y ruedas en el asfalto. Escala
            0,78 anclada al suelo (y=328): 97 de largo × 101 de
            alto, algo menos de la mitad del largo del camión */}
        <g data-escena="vespa" transform="translate(-190 0)">
         <g transform="translate(16.7 72.2) scale(0.78)">
          <ellipse cx="76" cy="330" rx="62" ry="4.5" fill="#122E21" opacity="0.22" />
          <g data-cuerpo-vespa>
            {/* Pierna lejana del conductor, tras la carrocería */}
            <path d="M74 262 L92 276 L94 300" fill="none" stroke="#2A5A43" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Carrocería trasera curva y tapa lateral crema */}
            <path d="M20 310 C12 284 26 262 54 260 L74 260 C88 260 92 274 90 292 L88 310 Z" fill="#C8552E" />
            <path d="M30 302 C26 284 36 270 54 269 L68 269 C78 269 81 279 80 292 L79 302 Z" fill="#FAF3E7" opacity="0.9" />
            <path d="M38 288 q16 -8 34 -2" fill="none" stroke="#A8431F" strokeWidth="3.5" strokeLinecap="round" />
            {/* Guardabarros trasero y escape */}
            <path d="M23 313 A17 17 0 0 1 57 313" fill="none" stroke="#A8431F" strokeWidth="7" strokeLinecap="round" />
            <path d="M30 318 H66" stroke="#143327" strokeWidth="6" strokeLinecap="round" />
            <rect x="22" y="313" width="16" height="9" rx="4.5" fill="#2A5A43" />
            {/* Suelo plano y escudo frontal curvo */}
            <path d="M82 300 H108 L112 310 H84 Z" fill="#143327" />
            <path d="M100 310 C98 282 102 254 114 236 L130 242 C120 262 118 288 124 310 Z" fill="#C8552E" />
            <path d="M108 302 C107 280 110 258 118 244" fill="none" stroke="#FAF3E7" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
            {/* Guardabarros delantero con cresta */}
            <path d="M95 313 A17 17 0 0 1 129 313" fill="none" stroke="#C8552E" strokeWidth="8" strokeLinecap="round" />
            <path d="M112 288 q3 -7 8 -8" fill="none" stroke="#A8431F" strokeWidth="4" strokeLinecap="round" />
            {/* Asiento corrido y parrilla con caja de naranjas */}
            <rect x="44" y="250" width="48" height="11" rx="5.5" fill="#1E4634" />
            <path d="M52 261 v7 M84 261 v7" stroke="#143327" strokeWidth="4" strokeLinecap="round" />
            <path d="M16 252 H44 M20 252 v8 M40 252 v8" stroke="#143327" strokeWidth="4" strokeLinecap="round" />
            <path d="M12 228 H44 L41 252 H15 Z" fill="#B99B6B" />
            <path d="M13 236 H43 M14 244 H42" stroke="#8A6D3B" strokeWidth="3" />
            <circle cx="20" cy="226" r="7" fill="#E3A72F" />
            <circle cx="33" cy="223" r="7.5" fill="#E88A63" />
            <circle cx="27" cy="215" r="7" fill="#E3A72F" />
            <path d="M27 208 q4 -6 10 -6" fill="none" stroke="#2E6B4F" strokeWidth="3.5" strokeLinecap="round" />
            {/* Manillar, espejo y faro redondo */}
            <path d="M122 242 L112 226 M112 226 q-9 -4 -15 1" fill="none" stroke="#143327" strokeWidth="5" strokeLinecap="round" />
            <path d="M114 224 L106 206" stroke="#143327" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="104" cy="202" rx="6" ry="8" fill="#1E4634" transform="rotate(-14 104 202)" />
            <ellipse cx="104" cy="202" rx="3.5" ry="5.5" fill="#F3E8D2" transform="rotate(-14 104 202)" />
            <circle cx="128" cy="236" r="8" fill="#143327" />
            <circle cx="129" cy="236" r="5.5" fill="#E3A72F" />
            <circle cx="127" cy="234" r="2" fill="#FFFDF8" />
            {/* Conductor con casco, manos en el manillar y pies en el suelo */}
            <path d="M76 224 L70 254" stroke="#1E4634" strokeWidth="13" strokeLinecap="round" />
            <path d="M74 232 L98 228" stroke="#1E4634" strokeWidth="8" strokeLinecap="round" />
            <circle cx="100" cy="228" r="4.5" fill="#F3E8D2" />
            <path d="M72 254 L94 270 L97 300" fill="none" stroke="#143327" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 303 h16" stroke="#122E21" strokeWidth="6" strokeLinecap="round" />
            <circle cx="78" cy="210" r="11" fill="#F3E8D2" />
            <path d="M66 210 a12 12 0 0 1 24 0 l0 3 h-24 Z" fill="#E3A72F" />
            <path d="M66 213 h24" stroke="#A8431F" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="84" cy="211" r="1.8" fill="#122E21" />
          </g>
          <g data-rueda-vespa>
            <circle cx="40" cy="313" r="15" fill="#122E21" />
            <circle cx="40" cy="313" r="7.5" fill="#F3E8D2" />
            <path d="M40 306 v14 M33 313 h14 M35 308 l10 10 M45 308 l-10 10" stroke="#1E4634" strokeWidth="3" />
            <circle cx="40" cy="313" r="3" fill="#E3A72F" />
          </g>
          <g data-rueda-vespa>
            <circle cx="112" cy="313" r="15" fill="#122E21" />
            <circle cx="112" cy="313" r="7.5" fill="#F3E8D2" />
            <path d="M112 306 v14 M105 313 h14 M107 308 l10 10 M117 308 l-10 10" stroke="#1E4634" strokeWidth="3" />
            <circle cx="112" cy="313" r="3" fill="#E3A72F" />
          </g>
         </g>
        </g>
      </svg>
    </div>
  );
}

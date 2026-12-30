"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Escena cotidiana de un barrio de Barcelona que se cuenta sola en
 * bucle tranquilo: amanece, sube la persiana de la tienda, se enciende
 * el cartel «ABIERTO», pasa una bici, riegan las macetas del balcón,
 * cruza un gato y la furgoneta pasa al fondo. Solo transform/opacity;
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
      const bici = q("bici");
      const gato = q("gato");
      const furgoneta = q("furgoneta");
      const gotas = q("gotas");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(sol, { y: -46 });
        gsap.set(persiana, { yPercent: -92 });
        gsap.set(abierto, { opacity: 1 });
        gsap.set(bici, { x: 430 });
        gsap.set(gato, { x: -430 });
        gsap.set(furgoneta, { x: 520 });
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
        .fromTo(bici, { x: -170 }, { x: 1330, duration: 6.5, ease: "none" }, 3.4)
        .fromTo(gotas, { opacity: 0, y: -8 }, { opacity: 1, y: 16, duration: 1.1, repeat: 3, yoyo: true }, 5)
        .fromTo(gato, { x: 120 }, { x: -1250, duration: 7.5, ease: "none" }, 6.2)
        .fromTo(furgoneta, { x: -320 }, { x: 1520, duration: 9, ease: "none" }, 7.4)
        .to([abierto], { opacity: 0, duration: 0.8 }, 15.6)
        .to(persiana, { yPercent: 0, duration: 1.6 }, 16)
        .to(sol, { y: 26, duration: 2 }, 16);

      // Piezas articuladas: pedaleo, ruedas, patas y cola del gato,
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
      raiz.querySelectorAll("[data-rueda]").forEach((rueda, i) => {
        gsap.to(rueda, {
          rotation: 360,
          svgOrigin: i === 0 ? "30 308" : "92 308",
          duration: 1.1,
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
      articulada("[data-pedal]", { rotation: 360, svgOrigin: "61 308", duration: 1.1, ease: "none", repeat: -1 });
      articulada("[data-pierna]", {
        rotation: 26,
        svgOrigin: "62 276",
        duration: 0.55,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        startAt: { rotation: -26 }
      });
      articulada("[data-cuerpo-bici]", {
        y: -3,
        rotation: 1.6,
        svgOrigin: "62 276",
        duration: 0.55,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
      articulada("[data-pata-gato]", {
        rotation: 20,
        duration: 0.42,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        startAt: { rotation: -20 }
      });
      articulada("[data-cola-gato]", {
        rotation: 14,
        svgOrigin: "1144 306",
        duration: 0.9,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        startAt: { rotation: -10 }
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
        {/* Furgoneta al fondo, tras los edificios */}
        <g data-escena="furgoneta" transform="translate(-320 0)">
          <rect x="0" y="216" width="150" height="52" rx="10" fill="#1E4634" />
          <path d="M150 230 h34 l22 22 v16 h-56 Z" fill="#2A5A43" />
          <rect x="156" y="236" width="26" height="18" rx="3" fill="#FAF3E7" />
          <circle cx="42" cy="272" r="14" fill="#122E21" />
          <circle cx="168" cy="272" r="14" fill="#122E21" />
          <circle cx="42" cy="272" r="6" fill="#FAF3E7" />
          <circle cx="168" cy="272" r="6" fill="#FAF3E7" />
        </g>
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
          <clipPath id="escaparate-barrio">
            <rect x="505" y="196" width="190" height="104" />
          </clipPath>
          <g clipPath="url(#escaparate-barrio)">
            <rect x="525" y="238" width="150" height="8" fill="#1E4634" opacity="0.5" />
            <rect x="535" y="212" width="26" height="26" rx="4" fill="#C8552E" />
            <rect x="572" y="206" width="26" height="32" rx="4" fill="#2A5A43" />
            <rect x="609" y="214" width="26" height="24" rx="4" fill="#E3A72F" />
            <g data-escena="persiana">
              <rect x="505" y="196" width="190" height="104" fill="#2A5A43" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <rect key={i} x="505" y={206 + i * 12} width="190" height="4" fill="#1E4634" />
              ))}
            </g>
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M${497 + i * 34.5} 196 h34.5 l-6 24 h-22.5 Z`}
              fill={i % 2 === 0 ? "#C8552E" : "#FAF3E7"}
              stroke="#1E4634"
              strokeWidth="2"
            />
          ))}
          <g data-escena="abierto" opacity="0">
            <rect x="552" y="252" width="96" height="34" rx="9" fill="#1E4634" />
            <text x="600" y="275" textAnchor="middle" fontSize="19" fontWeight="700" fill="#FAF3E7" fontFamily="inherit">
              ABIERTO
            </text>
          </g>
        </g>
        {/* Calle */}
        <rect y="300" width="1200" height="40" fill="#1E4634" />
        <path d="M0 320 h1200" stroke="#FAF3E7" strokeWidth="4" strokeDasharray="36 28" opacity="0.7" />
        {/* Bici que cruza */}
        <g data-escena="bici" transform="translate(-170 0)">
          <g data-rueda>
            <circle cx="30" cy="308" r="17" fill="none" stroke="#122E21" strokeWidth="5" />
            <path d="M30 291 v34 M13 308 h34 M18 296 l24 24 M42 296 l-24 24" stroke="#122E21" strokeWidth="2.5" />
          </g>
          <g data-rueda>
            <circle cx="92" cy="308" r="17" fill="none" stroke="#122E21" strokeWidth="5" />
            <path d="M92 291 v34 M75 308 h34 M80 296 l24 24 M104 296 l-24 24" stroke="#122E21" strokeWidth="2.5" />
          </g>
          <path d="M30 308 L58 276 H84 L92 308 L61 308 L44 282 M84 276 l8 -12 M38 270 h18" fill="none" stroke="#C8552E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <g data-pedal>
            <path d="M61 308 L48 296 M61 308 L74 320" stroke="#122E21" strokeWidth="4" strokeLinecap="round" />
            <path d="M40 296 h16 M66 320 h16" stroke="#122E21" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g data-cuerpo-bici>
            <circle cx="62" cy="240" r="11" fill="#1E4634" />
            <path d="M51 234 a11 11 0 0 1 22 0 Z" fill="#E3A72F" />
            <path d="M62 251 L56 276 M62 258 L84 268" fill="none" stroke="#1E4634" strokeWidth="7" strokeLinecap="round" />
          </g>
          <path data-pierna d="M56 276 L44 294 L48 296" fill="none" stroke="#1E4634" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path data-pierna d="M56 276 L70 292 L74 318" fill="none" stroke="#2A5A43" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Gato que cruza en sentido contrario */}
        <g data-escena="gato" transform="translate(120 0)">
          <ellipse cx="1120" cy="312" rx="26" ry="13" fill="#122E21" />
          <circle cx="1096" cy="302" r="12" fill="#122E21" />
          <path d="M1088 294 l-3 -12 l11 7 M1102 292 l4 -11 l8 10" fill="#122E21" />
          <path data-cola-gato d="M1144 306 q26 -6 22 -30" fill="none" stroke="#122E21" strokeWidth="6" strokeLinecap="round" />
          <path data-pata-gato d="M1104 320 v12" stroke="#122E21" strokeWidth="6" strokeLinecap="round" style={{ transformOrigin: "1104px 320px" }} />
          <path data-pata-gato d="M1118 322 v10" stroke="#122E21" strokeWidth="6" strokeLinecap="round" style={{ transformOrigin: "1118px 322px" }} />
          <path data-pata-gato d="M1132 322 v10" stroke="#122E21" strokeWidth="6" strokeLinecap="round" style={{ transformOrigin: "1132px 322px" }} />
          <path data-pata-gato d="M1142 320 v12" stroke="#122E21" strokeWidth="6" strokeLinecap="round" style={{ transformOrigin: "1142px 320px" }} />
        </g>
      </svg>
    </div>
  );
}

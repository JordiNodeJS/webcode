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
 * un gato pequeño sale de una casa, pasea por delante de las
 * fachadas, entra en otra y la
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
      const gatoGiro = q("gato-giro");
      const recorteGato = q("recorte-gato");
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
        gsap.set(gato, { x: -360 });
        gsap.set(recorteGato, { attr: { x: 0, width: 1200 } });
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
        // interior, y se cierran tras él. Cruza por delante de
        // las fachadas, visible entero, a 90 u/s. El recorte de
        // umbral oculta la parte del gato que ya está dentro de
        // casa (a la derecha de x=1021 al salir, a la izquierda
        // de x=317 al entrar, las jambas de cada portal), y el
        // recorrido llega hasta dentro del todo en ambas casas,
        // para que ni la cabeza ni la cola asomen por los bordes
        // de la puerta al cerrarse; durante
        // el paseo el recorte se abre del todo. Los cambios de
        // recorte se hacen cuando el gato está lejos del umbral,
        // así que no se nota ningún corte.
        .fromTo(puertaDer, { scaleX: 1, skewY: 0, transformOrigin: "0% 50%" }, { scaleX: 0.14, skewY: -5, duration: 0.8 }, 3.6)
        .fromTo(luzDer, { opacity: 0 }, { opacity: 0.35, duration: 0.8 }, 3.6)
        .set(recorteGato, { attr: { x: 0, width: 1021 } }, 0)
        .fromTo(gato, { x: -59 }, { x: -839, duration: 8.67, ease: "none" }, 4.2)
        .set(recorteGato, { attr: { x: 0, width: 1200 } }, 5.3)
        .set(recorteGato, { attr: { x: 317, width: 883 } }, 11.9)
        .to(puertaDer, { scaleX: 1, skewY: 0, duration: 0.8 }, 5.75)
        .to(luzDer, { opacity: 0, duration: 0.8 }, 5.75)
        .fromTo(puertaIzq, { scaleX: 1, skewY: 0, transformOrigin: "100% 50%" }, { scaleX: 0.14, skewY: 5, duration: 0.8 }, 10.3)
        .fromTo(luzIzq, { opacity: 0 }, { opacity: 0.35, duration: 0.8 }, 10.3)
        .to(puertaIzq, { scaleX: 1, skewY: 0, duration: 0.8 }, 12.5)
        .to(luzIzq, { opacity: 0, duration: 0.8 }, 12.5)
        // En cuanto la cola cruza el umbral, el gato se apaga:
        // nada de verlo un ratito detrás de la puerta mientras
        // esta termina de cerrarse, ni su sombra
        .to(gato, { opacity: 0, duration: 0.25 }, 12.3)
        .fromTo(furgoneta, { x: -340 }, { x: 1540, duration: 9, ease: "none" }, 7.4)
        // Vuelta: sale de la casa de la izquierda girado, camina
        // en sentido contrario con el mismo ciclo y entra en la
        // de la derecha, su origen. Las puertas se abren solas
        // en cada salida y llegada
        .set(gatoGiro, { scaleX: -1, svgOrigin: "1120 376" }, 14.2)
        .set(recorteGato, { attr: { x: 317, width: 883 } }, 14.2)
        .fromTo(puertaIzq, { scaleX: 1, skewY: 0, transformOrigin: "100% 50%" }, { scaleX: 0.14, skewY: 5, duration: 0.8 }, 14.2)
        .fromTo(luzIzq, { opacity: 0 }, { opacity: 0.35, duration: 0.8 }, 14.2)
        .set(gato, { opacity: 1 }, 14.55)
        .fromTo(gato, { x: -843 }, { x: -59, duration: 8.71, ease: "none" }, 14.6)
        .set(recorteGato, { attr: { x: 0, width: 1200 } }, 15.7)
        .set(recorteGato, { attr: { x: 0, width: 1021 } }, 22.3)
        .to(puertaIzq, { scaleX: 1, skewY: 0, duration: 0.8 }, 16.1)
        .to(luzIzq, { opacity: 0, duration: 0.8 }, 16.1)
        .fromTo(puertaDer, { scaleX: 1, skewY: 0, transformOrigin: "0% 50%" }, { scaleX: 0.14, skewY: -5, duration: 0.8 }, 21.6)
        .fromTo(luzDer, { opacity: 0 }, { opacity: 0.35, duration: 0.8 }, 21.6)
        .to(gato, { opacity: 0, duration: 0.25 }, 22.75)
        .to(puertaDer, { scaleX: 1, skewY: 0, duration: 0.8 }, 23.35)
        .to(luzDer, { opacity: 0, duration: 0.8 }, 23.35)
        .set(gatoGiro, { scaleX: 1, svgOrigin: "1120 376" }, 24.4)
        .set(gato, { opacity: 1 }, 24.4)
        .to([abierto], { opacity: 0, duration: 0.8 }, 25.2)
        .to(persiana, { yPercent: 0, duration: 1.6 }, 25.6)
        .to(sol, { y: 26, duration: 2 }, 25.6);

      // Piezas articuladas: motor de la Vespa, patas y cola del gato,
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
      // Vibración leve del motor y balanceo mínimo de la Vespa.
      // La imagen es estática (ruedas sin giro): la vibración, el
      // balanceo y las estelas traseras compensan el avance para
      // que no parezca deslizarse sobre el asfalto.
      articulada("[data-cuerpo-vespa]", {
        y: -0.9,
        rotation: 0.35,
        svgOrigin: "68 410",
        duration: 0.12,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
      // Gato pequeño por delante de las fachadas: patas en diagonal
      // (delantera cercana con trasera lejana y viceversa). A
      // escala 0,72 avanza 780 unidades en 8,67 s (90/s, más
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
      <svg viewBox="0 0 1200 430" className="block aspect-[120/43] h-auto w-full" focusable="false" preserveAspectRatio="xMidYMid slice">
        <rect width="1200" height="430" fill="#FAF3E7" />
        <g data-escena="sol">
          <circle cx="110" cy="110" r="42" fill="#E3A72F" opacity="0.35" />
          <circle cx="110" cy="110" r="29" fill="#E3A72F" />
        </g>
        {/* Calle Eixample elegida por el usuario, generada por
            separado edificio a edificio y compuesta en capas:
            casa izquierda con su puerta, tienda central con
            escaparate y toldo, y casa derecha con su puerta.
            Cada pieza es un WebP optimizado incrustado en un SVG
            con nombre nuevo (la caché inmutable de un año impide
            reutilizar nombres). Tras las puertas de las casas el
            interior va pintado cálido en la propia pieza, para
            que al abrirse se vea la luz de dentro */}
        <image href="/images/casa-izq-eixample-faq-v2.svg" x="168" y="8" width="244" height="378" />
        <image href="/images/tienda-eixample-faq.svg" x="412" y="8" width="380" height="378" />
        <image href="/images/casa-der-eixample-faq-v2.svg" x="792" y="8" width="241" height="378" />
        {/* Pájaros y hojas al viento, sobre las fachadas */}
        <g data-pajaro transform="translate(-80 0)" stroke="#1E4634" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M0 62 q12 -12 24 0 q12 -12 24 0" />
          <path d="M56 44 q9 -9 18 0 q9 -9 18 0" />
        </g>
        <g fill="#C8552E">
          <path data-hoja d="M300 60 q14 4 12 18 q-14 -2 -12 -18" />
          <path data-hoja d="M820 44 q14 4 12 18 q-14 -2 -12 -18" fill="#E3A72F" />
          <path data-hoja d="M560 70 q14 4 12 18 q-14 -2 -12 -18" fill="#2A5A43" />
        </g>
        {/* Gotas de riego sobre las macetas del balcón central */}
        <g data-escena="gotas" opacity="0" fill="#7FA08C">
          <circle cx="500" cy="92" r="4" />
          <circle cx="540" cy="84" r="4" />
          <circle cx="580" cy="92" r="4" />
          <circle cx="620" cy="84" r="4" />
          <circle cx="655" cy="92" r="4" />
        </g>
        {/* Persiana de la tienda que sube sobre el escaparate de
            la pieza central, con su cartelito del sol */}
        <clipPath id="escaparate-barrio">
          <rect x="452" y="214" width="222" height="143" />
        </clipPath>
        <g clipPath="url(#escaparate-barrio)">
          <g data-escena="persiana">
            <rect x="452" y="214" width="222" height="143" fill="#2A5A43" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <g key={i}>
                <rect x="452" y={220 + i * 13} width="222" height="2.5" fill="#FFFDF8" opacity="0.16" />
                <rect x="452" y={228 + i * 13} width="222" height="3.5" fill="#143327" opacity="0.5" />
              </g>
            ))}
            <path d="M526 214 V343 M600 214 V343" stroke="#143327" strokeWidth="2" opacity="0.22" />
            <path d="M545 252 L553 270 M581 252 L573 270" stroke="#143327" strokeWidth="2" strokeLinecap="round" />
            <rect x="539" y="268" width="48" height="36" rx="7" fill="#FFFDF8" stroke="#DCC9A8" strokeWidth="2.5" />
            <circle cx="563" cy="286" r="9" fill="#E3A72F" />
            <path d="M563 272 v4 M563 296 v4 M549 286 h4 M577 286 h4 M553 276 l3 3 M573 276 l-3 3" stroke="#C8552E" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="452" y="341" width="222" height="16" fill="#1E4634" />
            <rect x="452" y="341" width="222" height="3" fill="#E3A72F" opacity="0.85" />
            <rect x="545" y="346" width="36" height="7" rx="3.5" fill="#143327" />
          </g>
        </g>
        {/* Toldo de la tienda, extraído de la misma imagen, sobre
            la persiana para que esta se recoja tras él */}
        <image href="/images/toldo-eixample-faq.svg" x="412" y="168" width="288" height="55" />
        <g data-escena="abierto" opacity="0">
          <rect x="515" y="292" width="96" height="34" rx="9" fill="#1E4634" />
          <text x="563" y="315" textAnchor="middle" fontSize="19" fontWeight="700" fill="#FAF3E7" fontFamily="inherit">
            ABIERTO
          </text>
        </g>
        {/* Recorte de umbral del gato: su rectángulo se mueve por
            fases (salida, paseo, entrada) para ocultar la parte
            del gato que ya está dentro de casa y que nada asome
            por los bordes de la puerta. Va en un grupo estático
            envolvente, no en el grupo que GSAP desplaza */}
        <clipPath id="umbral-gato">
          <rect data-escena="recorte-gato" x="0" y="0" width="1021" height="430" />
        </clipPath>
        {/* Luz cálida interior de los portales, tras el gato */}
        <path data-escena="luz-izq" d="M317 370 V238 a27.5 27.5 0 0 1 55 0 V370 Z" fill="#E3A72F" opacity="0" />
        <rect data-escena="luz-der" x="974" y="238" width="43" height="132" fill="#E3A72F" opacity="0" />
        {/* Gato pequeño que sale de la casa de la derecha, camina
            por delante de las fachadas, visible entero durante
            todo el paseo, y entra en la de la izquierda. Va tras
            las puertas (que se dibujan después): oculto dentro de
            casa con la puerta cerrada, sale cuando esta se abre
            con su luz interior y queda tapado al entrar y
            cerrarse, sin atravesar paredes. Los olivos en maceta
            de la propia imagen le dan profundidad. El
            recorte de umbral (grupo estático envolvente) oculta
            la parte que ya cruzó la puerta */}
        <g clipPath="url(#umbral-gato)">
        <g data-escena="gato" transform="translate(-59 0)">
          <g data-escena="gato-giro">
          <g transform="translate(1120 376) scale(0.72)">
            <ellipse cx="0" cy="1" rx="34" ry="4" fill="#122E21" opacity="0.16" />
            {/* Gato 4 elegido por el usuario (gris atigrado con
                pañuelo terracota), redibujado en SVG con patas
                articuladas: una sola imagen perdería el movimiento
                de patas y las poses generadas no serían coherentes
                entre sí a este tamaño. Misma geometría y ciclo
                diagonal que antes, así que no patina */}
            {/* Patas lejanas, en tono más claro, con pata blanca */}
            <g data-pata-gato data-fase="1">
              <path d="M-19 -15 V0" stroke="#A7AFB6" strokeWidth="5.5" strokeLinecap="round" />
              <ellipse cx="-20" cy="0.5" rx="3.6" ry="2.2" fill="#F3E8D2" />
            </g>
            <g data-pata-gato data-fase="0">
              <path d="M17 -15 V0" stroke="#A7AFB6" strokeWidth="5.5" strokeLinecap="round" />
              <ellipse cx="16" cy="0.5" rx="3.6" ry="2.2" fill="#F3E8D2" />
            </g>
            <g data-cuerpo-gato>
              {/* Cola gruesa levantada en curva, a rayas anchas,
                  como la de la foto */}
              <g data-cola-gato>
                <path d="M30 -32 q30 -8 28 -40 q-1 -16 -15 -19" fill="none" stroke="#8A939B" strokeWidth="10" strokeLinecap="round" />
                <path d="M30 -32 q30 -8 28 -40 q-1 -16 -15 -19" fill="none" stroke="#4A5560" strokeWidth="10" strokeLinecap="round" strokeDasharray="7 9" />
              </g>
              {/* Cuerpo largo gris atigrado, pecho y barriga claros,
                  rayas curvas anchas como las de la foto */}
              <ellipse cx="2" cy="-27" rx="36" ry="15" fill="#8A939B" />
              <path d="M-30 -20 q10 10 26 10 q22 0 38 -6 q-8 9 -30 9 q-24 0 -34 -13" fill="#E4E8EA" />
              <path d="M-14 -41 q7 11 2 22 M-2 -42 q7 12 2 24 M10 -42 q7 12 2 23 M22 -40 q6 10 1 20 M32 -36 q5 8 0 16" fill="none" stroke="#4A5560" strokeWidth="5" strokeLinecap="round" />
              {/* Cabeza de perfil: oreja lejana, oreja cercana con
                  interior rosado, ojo ámbar, hocico claro y bigotes */}
              <path d="M-46 -46 l-3 -15 l12 9 Z" fill="#6E7880" />
              <ellipse cx="-35" cy="-37" rx="14" ry="13" fill="#8A939B" />
              <path d="M-29 -49 l6 -14 l8 12 Z" fill="#8A939B" />
              <path d="M-28 -48 l4 -9 l5 8 Z" fill="#D9A08A" />
              <path d="M-42 -50 q3 5 2 9 M-35 -51 q3 5 2 9 M-28 -38 q8 -2 13 1" fill="none" stroke="#4A5560" strokeWidth="2.6" strokeLinecap="round" />
              {/* Hocico claro puntiagudo, como el de la foto */}
              <path d="M-48 -36 q-7 3 -6 8 q1 6 9 7 q8 1 12 -5 q-6 -8 -15 -10" fill="#EDF0F1" />
              <path d="M-54 -33 l4 1.8 l-3.4 2.8 Z" fill="#B96A4A" />
              <path d="M-50 -26 q4 3 9 2" fill="none" stroke="#4A5560" strokeWidth="1.8" strokeLinecap="round" />
              {/* Ojo ámbar grande con brillo */}
              <ellipse cx="-40" cy="-40" rx="3.8" ry="4.8" fill="#E3A72F" />
              <ellipse cx="-40.8" cy="-40" rx="1.4" ry="3.4" fill="#122E21" />
              <circle cx="-38.8" cy="-42.5" r="1.1" fill="#FFFDF8" />
              <path d="M-48 -31 h-9 M-47 -27 l-8 3.4" stroke="#FAF3E7" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
              {/* Bufanda terracota con vuelta al cuello y punta
                  colgando sobre el pecho, como la de la foto */}
              <path d="M-30 -48 q-7 14 0 26 q10 6 20 0 q-8 -12 -6 -28 Z" fill="#C8552E" />
              <path d="M-31 -38 q10 7 20 1" fill="none" stroke="#A8431F" strokeWidth="3" strokeLinecap="round" />
              <path d="M-16 -28 l14 17 l9 -5 l-12 -17 Z" fill="#C8552E" />
              <path d="M-11 -22 l8 10" stroke="#A8431F" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            {/* Patas cercanas, con raya y pata blanca */}
            <g data-pata-gato data-fase="0">
              <path d="M-25 -15 V0" stroke="#7C868F" strokeWidth="6" strokeLinecap="round" />
              <path d="M-27.5 -8 h5" stroke="#4A5560" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="-26" cy="0.5" rx="3.8" ry="2.3" fill="#FAF3E7" />
            </g>
            <g data-pata-gato data-fase="1">
              <path d="M23 -15 V0" stroke="#7C868F" strokeWidth="6" strokeLinecap="round" />
              <path d="M20.5 -8 h5" stroke="#4A5560" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="22" cy="0.5" rx="3.8" ry="2.3" fill="#FAF3E7" />
            </g>
          </g>
          </g>
        </g>
        </g>
        {/* Puertas de las casas, sobre el gato: hojas extraídas
            de la misma imagen Eixample, se abren solas al salir
            y al entrar sin que el gato toque el pomo */}
        <g data-escena="puerta-izq">
          <image href="/images/puerta-izq-eixample-faq.svg" x="317" y="210" width="55" height="160" />
        </g>
        <g data-escena="puerta-der">
          <image href="/images/puerta-der-eixample-faq.svg" x="970" y="234" width="51" height="136" />
        </g>
        {/* Calle: la acera la trae la propia imagen; debajo, el
            asfalto por donde pasan camión y Vespa */}
        <rect y="386" width="1200" height="44" fill="#1E4634" />
        <path d="M0 386 h1200" stroke="#B99B6B" strokeWidth="3" />
        <path d="M0 408 h1200" stroke="#FAF3E7" strokeWidth="4" strokeDasharray="36 28" opacity="0.7" />
        {/* Furgoneta de mudanzas con el mismo diseño detallado que la
            de «Mi caso real» (ObjetosBarrio), ruedas en la calle.
            Escala 0,70: 207 de largo × 125 de alto en la escena,
            claramente mayor que la Vespa con conductor (104 × 98) */}
        <g data-escena="furgoneta" transform="translate(-340 0)">
          <g transform="translate(-102 280.8) scale(0.7)">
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
        {/* Conductor 1 elegido por el usuario (chaqueta verde
            botella, bufanda mostaza y casco crema) sobre la Vespa
            terracota, imagen recortada a transparencia en
            /images/vespa-conductor-faq.svg (nombre nuevo a propósito:
            el anterior, vespa-faq.svg, quedó cacheado sin conductor
            en los navegadores por el immutable de un año). 104 de
            largo × 98 de alto en la
            escena, ruedas apoyadas en el asfalto (y=418): la mitad
            del largo del camión (207 × 125) y claramente más baja
            aun con el conductor. Estelas traseras y vibración del
            motor para compensar que las ruedas de la imagen no
            giran */}
        <g data-escena="vespa" transform="translate(-190 0)">
          <ellipse cx="69" cy="419" rx="48" ry="4" fill="#122E21" opacity="0.22" />
          <g data-cuerpo-vespa>
            <path d="M-16 372 h26 M-22 387 h30 M-14 402 h24" stroke="#FAF3E7" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
            <image href="/images/vespa-conductor-faq.svg" x="17" y="320.9" width="104" height="97.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

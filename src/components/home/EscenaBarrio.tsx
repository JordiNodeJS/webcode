"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Escena cotidiana de un barrio de Barcelona que se cuenta sola en
 * bucle tranquilo: amanece, sube la persiana de la tienda (con la
 * cortina corrida se entiende que está abierta, sin letrero), pasa
 * una Vespa, riegan las macetas del balcón,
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
      const vespa = q("vespa");
      const gato = q("gato");
      const gatoGiro = q("gato-giro");
      const recorteGato = q("recorte-gato");
      const puertaDer = q("puerta-der");
      const puertaIzq = q("puerta-izq");
      const marcoIda = [q("marco-trasero-ida"), q("marco-delantero-ida")];
      const marcoVuelta = [q("marco-trasero-vuelta"), q("marco-delantero-vuelta")];
      const luzDer = q("luz-der");
      const luzIzq = q("luz-izq");
      const furgoneta = q("furgoneta");
      const gotas = q("gotas");
      const pajaro = raiz.querySelector("[data-pajaro]");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(sol, { y: -46 });
        gsap.set(persiana, { yPercent: -92 });
        gsap.set(vespa, { x: 180 });
        gsap.set(gato, { x: -260, opacity: 1 });
        gsap.set(recorteGato, { attr: { x: 0, width: 1200 } });
        gsap.set([puertaDer, puertaIzq], { scaleX: 1, skewY: 0 });
        gsap.set([luzDer, luzIzq], { opacity: 0 });
        gsap.set(furgoneta, { x: 820 });
        gsap.set(gotas, { opacity: 0 });
        gsap.set(pajaro, { x: 340 });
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
        .fromTo(vespa, { x: -190 }, { x: 1330, duration: 5.8, ease: "none" }, 3.4)
        .fromTo(gotas, { opacity: 0, y: -8 }, { opacity: 1, y: 16, duration: 1.1, repeat: 3, yoyo: true }, 5)
        // El gato sale de la casa de la derecha y entra en la de la
        // izquierda, y luego sale de esa y vuelve a su origen: las
        // puertas se abren solas, con luz cálida interior, y se
        // cierran tras él. Cruza por delante de las fachadas,
        // visible entero, a 90 u/s en ambos sentidos. El recorte
        // de umbral oculta la parte del gato que ya está dentro de
        // casa (a la derecha de x=1082, a la izquierda de x=118,
        // los bordes exteriores de cada marco) y el recorrido llega hasta
        // dentro del todo en ambas casas; en cuanto la cola cruza
        // el umbral el gato se apaga, para que ni se le vea un
        // ratito detrás de la puerta ni asome nada por los bordes
        // al cerrarse. Durante el paseo el recorte se abre del
        // todo y sus cambios se hacen lejos del umbral. Cada
        // puerta se abre del todo antes de que el gato llegue al
        // portal y se cierra cuando la cola ya cruzó, para que
        // nunca camine contra la hoja ni quede partido por ella:
        // la hoja va tras el gato y el marco va partido en sus
        // dos lados, uno tras el gato y otro sobre él según el
        // sentido del cruce: el primer lado que se encuentra
        // queda por detrás del gato y el segundo lo tapa, así
        // pasa entre los dos lados del marco con la profundidad
        // correcta en los cuatro cruces. Al girar dentro de
        // casa se intercambian los lados.
        .fromTo(puertaDer, { scaleX: 1, skewY: 0, transformOrigin: "0% 50%" }, { scaleX: 0.14, skewY: -5, duration: 0.8 }, 3.3)
        .fromTo(luzDer, { opacity: 0 }, { opacity: 0.95, duration: 0.8 }, 3.3)
        .set(recorteGato, { attr: { x: 0, width: 1082 } }, 0)
        .set(marcoIda, { attr: { opacity: 1 } }, 0)
        .set(marcoVuelta, { attr: { opacity: 0 } }, 0)
        .set(gatoGiro, { scaleX: 1, svgOrigin: "1120 296" }, 0)
        // Oculto dentro de casa hasta que la puerta se abre del
        // todo y empieza a salir: sin esto, al recargar se le
        // veía andando en la esquina izquierda, porque el
        // fromTo de la vuelta (x: -1049) se renderizaba al crear
        // la línea de tiempo por el immediateRender de GSAP
        .set(gato, { opacity: 0 }, 0)
        .set(gato, { opacity: 1 }, 4.2)
        .fromTo(gato, { x: -45 }, { x: -1045, duration: 11.11, ease: "none" }, 4.2)
        .set(recorteGato, { attr: { x: 0, width: 1200 } }, 5.1)
        .to(puertaDer, { scaleX: 1, skewY: 0, duration: 0.8 }, 5.2)
        .to(luzDer, { opacity: 0, duration: 0.8 }, 5.2)
        .set(recorteGato, { attr: { x: 118, width: 1082 } }, 13.2)
        .fromTo(puertaIzq, { scaleX: 1, skewY: 0, transformOrigin: "100% 50%" }, { scaleX: 0.14, skewY: 5, duration: 0.8 }, 13.0)
        .fromTo(luzIzq, { opacity: 0 }, { opacity: 0.95, duration: 0.8 }, 13.0)
        .to(puertaIzq, { scaleX: 1, skewY: 0, duration: 0.8 }, 15.15)
        .to(luzIzq, { opacity: 0, duration: 0.8 }, 15.15)
        .to(gato, { opacity: 0, duration: 0.2 }, 15.2)
        .fromTo(furgoneta, { x: -340 }, { x: 1540, duration: 9, ease: "none" }, 7.4)
        // Vuelta: sale de la casa de la izquierda girado, camina
        // en sentido contrario con el mismo ciclo y entra en la
        // de la derecha, su origen. Las puertas se abren solas
        // en cada salida y llegada
        .set(gatoGiro, { scaleX: -1, svgOrigin: "1120 296" }, 16.4)
        .set(recorteGato, { attr: { x: 118, width: 1082 } }, 16.4)
        // Dentro de casa y girado: se intercambian los lados
        // del marco para la vuelta sin que se note, porque las
        // dos mitades tienen la misma forma y color
        // El intercambio va con attr y antes de que la puerta
        // se abra y el gato se haga visible: con opacity de
        // estilo sobre el atributo opacity="0" de los grupos
        // de la vuelta, el lado derecho del marco izquierdo
        // no tapaba al gato al salir y se le veía pasar por
        // debajo de ese lado
        .set(marcoIda, { attr: { opacity: 0 } }, 16.2)
        .set(marcoVuelta, { attr: { opacity: 1 } }, 16.2)
        .fromTo(puertaIzq, { scaleX: 1, skewY: 0, transformOrigin: "100% 50%" }, { scaleX: 0.14, skewY: 5, duration: 0.8 }, 16.2)
        .fromTo(luzIzq, { opacity: 0 }, { opacity: 0.95, duration: 0.8 }, 16.2)
        .set(gato, { opacity: 1 }, 16.4)
        // immediateRender: false para que este fromTo no se
        // aplique al crear la línea de tiempo y deje al gato
        // en la esquina izquierda nada más cargar la página
        .fromTo(gato, { x: -1049 }, { x: 0, duration: 11.66, ease: "none", immediateRender: false }, 16.5)
        .set(recorteGato, { attr: { x: 0, width: 1200 } }, 18.0)
        .to(puertaIzq, { scaleX: 1, skewY: 0, duration: 0.8 }, 18.0)
        .to(luzIzq, { opacity: 0, duration: 0.8 }, 18.0)
        .set(recorteGato, { attr: { x: 0, width: 1082 } }, 25.8)
        .fromTo(puertaDer, { scaleX: 1, skewY: 0, transformOrigin: "0% 50%" }, { scaleX: 0.14, skewY: -5, duration: 0.8 }, 26.4)
        .fromTo(luzDer, { opacity: 0 }, { opacity: 0.95, duration: 0.8 }, 26.4)
        .to(gato, { opacity: 0, duration: 0.2 }, 28.05)
        .to(puertaDer, { scaleX: 1, skewY: 0, duration: 0.8 }, 28.0)
        .to(luzDer, { opacity: 0, duration: 0.8 }, 28.0)
        .set(gatoGiro, { scaleX: 1, svgOrigin: "1120 296" }, 29.4)
        .set(gato, { opacity: 0 }, 29.4)
        .set(marcoIda, { attr: { opacity: 1 } }, 29.4)
        .set(marcoVuelta, { attr: { opacity: 0 } }, 29.4)
        .to(persiana, { yPercent: 0, duration: 1.6 }, 29.6)
        .to(sol, { y: 26, duration: 2 }, 29.6);

      // Piezas articuladas: motor de la Vespa, vaivén del gato,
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
        svgOrigin: "68 320",
        duration: 0.12,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
      // Prueba 1 pedida por el usuario: gato por fotogramas
      // generados desde la imagen de referencia (zancada,
      // recogido, paso y recogido), alternados a 0,15 s para
      // acompasar el avance de 90 u/s sin deslizarse
      const fotogramas = raiz.querySelectorAll("[data-fotograma-gato]");
      if (fotogramas.length) {
        const ciclo = gsap.timeline({
          repeat: -1,
          scrollTrigger: {
            trigger: raiz,
            start: "top 100%",
            end: "bottom 0%",
            toggleActions: "play pause resume pause"
          }
        });
        [0, 1, 2, 1].forEach((indice) => {
          ciclo.set(fotogramas, { opacity: 0 });
          ciclo.set(fotogramas[indice], { opacity: 1 });
          ciclo.to({}, { duration: 0.15 });
        });
      }
      articulada("[data-cuerpo-gato]", {
        y: -1.2,
        duration: 0.15,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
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
      // Aleteo: cada ala oscila desde el cuerpo, en fase contraria
      // a su pareja y con un pelín de desfase entre pájaros
      raiz.querySelectorAll("[data-ala]").forEach((ala, i) => {
        const sentido = Number(ala.getAttribute("data-sentido") ?? 1);
        gsap.fromTo(
          ala,
          { rotation: -sentido * 14, svgOrigin: ala.getAttribute("data-origen") ?? "0 0" },
          {
            rotation: sentido * 18,
            duration: 0.34,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: Math.floor(i / 2) * 0.17,
            scrollTrigger: {
              trigger: raiz,
              start: "top 100%",
              end: "bottom 0%",
              toggleActions: "play pause resume pause"
            }
          }
        );
      });
      // Hojas cayendo en bucle continuo sin cortes: cada hoja
      // nace invisible sobre la escena, aparece fundiéndose,
      // cae balanceándose y girando, y se apaga al llegar al
      // suelo; el final y el principio son el mismo estado
      // (invisible), así el reinicio nunca se nota. Las fases
      // van desfasadas con retraso negativo, de modo que
      // siempre hay hojas cayendo y nunca empiezan todas a la
      // vez. El balanceo y el giro completan ciclos enteros
      // dentro de cada caída para enlazar sin salto
      raiz.querySelectorAll("[data-hoja]").forEach((hoja) => {
        const x = Number(hoja.getAttribute("data-x") ?? 300);
        const escala = Number(hoja.getAttribute("data-escala") ?? 1);
        const duracion = Number(hoja.getAttribute("data-duracion") ?? 11);
        const fase = Number(hoja.getAttribute("data-fase") ?? 0);
        const balanceos = 3;
        gsap.set(hoja, { x, y: -34, scale: escala, opacity: 0, rotation: -24 });
        const caida = gsap.timeline({
          repeat: -1,
          delay: -fase * duracion,
          scrollTrigger: {
            trigger: raiz,
            start: "top 100%",
            end: "bottom 0%",
            toggleActions: "play pause resume pause"
          }
        });
        caida
          .to(hoja, { y: 282, duration: duracion, ease: "none" }, 0)
          .to(hoja, { opacity: Number(hoja.getAttribute("data-opacidad") ?? 1), duration: duracion * 0.12, ease: "sine.out" }, 0)
          .to(hoja, { opacity: 0, duration: duracion * 0.14, ease: "sine.in" }, duracion * 0.86)
          .to(
            hoja,
            {
              x: x + 26,
              duration: duracion / (balanceos * 2),
              ease: "sine.inOut",
              repeat: balanceos * 2 - 1,
              yoyo: true
            },
            0
          )
          .to(
            hoja,
            {
              rotation: 38,
              duration: duracion / (balanceos * 2),
              ease: "sine.inOut",
              repeat: balanceos * 2 - 1,
              yoyo: true
            },
            0
          );
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`relative ${className ?? ""}`} aria-hidden>
      {/* Escena separada en capas SVG superpuestas en el mismo
          orden de pintado de siempre: las estáticas (cielo,
          edificios, interior, toldo, farola y calle) no se
          repintan por fotograma y cada capa animada (sol,
          pájaros, gotas, persiana, gato y puertas,
          vehículos y hojas en primer plano) repinta solo lo suyo. La primera capa
          reserva la altura; el resto va absoluto encima */}
      <svg viewBox="0 0 1200 340" className="block aspect-[60/17] h-auto w-full" focusable="false" preserveAspectRatio="xMidYMid slice">
        <rect width="1200" height="340" fill="#FAF3E7" />
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full [transform:translateZ(0)]" focusable="false" preserveAspectRatio="xMidYMid slice">
        <g data-escena="sol">
          <circle cx="150" cy="128" r="46" fill="#E3A72F" opacity="0.35" />
          <circle cx="150" cy="128" r="32" fill="#E3A72F" />
        </g>
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full" focusable="false" preserveAspectRatio="xMidYMid slice">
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
          {/* Detalle de las dos casitas de los extremos, pieza a
              pieza en el estilo de la escena: filas de teja y
              cumbrera en el tejado, chimenea con humo, antena,
              juntas de piedra, esquinas de sillería, zócalo y
              bajante en la fachada. Va tras las ventanas para no
              taparlas y sin tocar portales ni gato */}
          {[
            { x: 40, top: 120, apex: 76, chim: 182, chimH: 42, antena: false, bajante: 236 },
            { x: 950, top: 128, apex: 86, chim: 978, chimH: 54, antena: true, bajante: 956 }
          ].map((casa) => {
            const cx = casa.x + 105;
            const alero = casa.top + 2;
            return (
              <g key={casa.x}>
                {/* Filas de teja siguiendo las dos aguas */}
                {[0.3, 0.55, 0.8].map((t) => {
                  const y = casa.apex + t * (alero - casa.apex);
                  const mitad = t * 117;
                  return (
                    <g key={t} stroke="#7A3418" opacity="0.4">
                      <path d={`M${cx - mitad} ${y} H${cx + mitad}`} strokeWidth="3" fill="none" />
                      {[-0.66, -0.33, 0, 0.33, 0.66].map((f) => (
                        <path
                          key={f}
                          d={`M${cx + f * mitad} ${y} l${f < 0 ? -4 : 4} ${0.22 * (alero - casa.apex)}`}
                          strokeWidth="2.5"
                          fill="none"
                        />
                      ))}
                    </g>
                  );
                })}
                {/* Cumbrera con remate */}
                <path
                  d={`M${cx - 16} ${casa.apex + 6} L${cx} ${casa.apex - 2} L${cx + 16} ${casa.apex + 6}`}
                  fill="none"
                  stroke="#7A3418"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx={cx} cy={casa.apex - 5} r="4" fill="#7A3418" />
                {/* Chimenea de ladrillo con sombrerete y humo suave */}
                <g>
                  <circle cx={casa.chim + 16} cy={casa.apex - 34} r="6" fill="#FFFDF8" opacity="0.55" />
                  <circle cx={casa.chim + 24} cy={casa.apex - 46} r="8" fill="#FFFDF8" opacity="0.4" />
                  <rect x={casa.chim} y={casa.apex - 18} width="20" height={casa.chimH} fill="#B84A28" stroke="#7A3418" strokeWidth="2.5" />
                  <path d={`M${casa.chim} ${casa.apex - 4} h20 M${casa.chim} ${casa.apex + 8} h20`} stroke="#7A3418" strokeWidth="2" opacity="0.6" />
                  <rect x={casa.chim - 4} y={casa.apex - 24} width="28" height="8" rx="2" fill="#7A3418" />
                  <rect x={casa.chim + 6} y={casa.apex - 34} width="8" height="12" fill="#7A3418" />
                </g>
                {casa.antena && (
                  <g stroke="#143327" strokeWidth="2.5" strokeLinecap="round">
                    <path d={`M${cx + 58} ${casa.apex + 22} V${casa.apex - 22}`} />
                    <path d={`M${cx + 44} ${casa.apex - 14} h28 M${cx + 48} ${casa.apex - 4} h20`} />
                  </g>
                )}
                {/* Sombra del alero sobre la fachada */}
                <rect x={casa.x + 2} y={casa.top + 10} width="206" height="7" fill="#1E4634" opacity="0.12" />
                {/* Juntas de piedra de la fachada */}
                <g stroke="#DCC9A8" strokeWidth="2" opacity="0.75">
                  {[58, 104, 150].map((dy) => (
                    <path key={dy} d={`M${casa.x + 6} ${casa.top + dy} H${casa.x + 204}`} />
                  ))}
                  {[81, 127].map((dy) =>
                    [52, 105, 158].map((dx) => (
                      <path key={`${dy}-${dx}`} d={`M${casa.x + dx} ${casa.top + dy - 12} v24`} />
                    ))
                  )}
                </g>
                {/* Esquinas de sillería */}
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <g key={i} fill="#E7D6B8">
                    <rect x={casa.x} y={casa.top + 16 + i * 28} width="13" height="15" />
                    <rect x={casa.x + 197} y={casa.top + 16 + i * 28} width="13" height="15" />
                  </g>
                ))}
                {/* Zócalo y bajante */}
                <rect x={casa.x + 2} y="288" width="206" height="12" fill="#E7D6B8" />
                <path d={`M${casa.x + 2} 288 H${casa.x + 208}`} stroke="#DCC9A8" strokeWidth="3" />
                <rect x={casa.bajante} y={casa.top + 12} width="5" height={284 - casa.top} fill="#2A5A43" opacity="0.55" />
                <path
                  d={`M${casa.bajante + 2.5} ${casa.top + 12} q0 -8 ${casa.bajante < cx ? -10 : 10} -8`}
                  fill="none"
                  stroke="#2A5A43"
                  strokeWidth="5"
                  opacity="0.55"
                />
              </g>
            );
          })}
          {/* Detalle del edificio central, el del colmado, con el
              mismo nivel que las casitas: filas de teja y cumbrera
              en el tejado verde, chimenea, juntas de piedra,
              esquinas de sillería, óculos con cruceta y bajante */}
          <g>
            {[0.3, 0.55, 0.8].map((t) => {
              const y = 48 + t * 50;
              const mitad = t * 144;
              return (
                <g key={t} stroke="#143327" opacity="0.45">
                  <path d={`M${600 - mitad} ${y} H${600 + mitad}`} strokeWidth="3" fill="none" />
                  {[-0.66, -0.33, 0, 0.33, 0.66].map((f) => (
                    <path key={f} d={`M${600 + f * mitad} ${y} l${f < 0 ? -5 : 5} 11`} strokeWidth="2.5" fill="none" />
                  ))}
                </g>
              );
            })}
            <path d="M582 54 L600 46 L618 54" fill="none" stroke="#143327" strokeWidth="5" strokeLinecap="round" />
            <circle cx="600" cy="43" r="4" fill="#143327" />
            <g>
              <circle cx="688" cy="38" r="6" fill="#FFFDF8" opacity="0.5" />
              <circle cx="696" cy="27" r="8" fill="#FFFDF8" opacity="0.35" />
              <rect x="664" y="52" width="20" height="34" fill="#B84A28" stroke="#7A3418" strokeWidth="2.5" />
              <path d="M664 64 h20 M664 76 h20" stroke="#7A3418" strokeWidth="2" opacity="0.6" />
              <rect x="660" y="46" width="28" height="8" rx="2" fill="#7A3418" />
              <rect x="670" y="36" width="8" height="12" fill="#7A3418" />
            </g>
            <rect x="472" y="106" width="256" height="7" fill="#1E4634" opacity="0.1" />
            <g stroke="#E7D6B8" strokeWidth="2" opacity="0.8">
              {[140, 186].map((dy) => (
                <path key={dy} d={`M476 ${dy} H724`} />
              ))}
              {[540, 600, 660].map((dx) => (
                <path key={dx} d={`M${dx} 118 v20 M${dx} 150 v28`} />
              ))}
            </g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i} fill="#F3E8D2">
                <rect x="470" y={112 + i * 30} width="13" height="16" />
                <rect x="717" y={112 + i * 30} width="13" height="16" />
              </g>
            ))}
            {[500, 700].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="130" r="15" fill="#2A5A43" stroke="#DCC9A8" strokeWidth="4" />
                <path d={`M${cx - 13} 130 h26 M${cx} 117 v26`} stroke="#FAF3E7" strokeWidth="3" opacity="0.75" />
                <path d={`M${cx - 8} 140 L${cx + 4} 120`} stroke="#FFFDF8" strokeWidth="3.5" strokeLinecap="round" opacity="0.25" />
              </g>
            ))}
            <rect x="713" y="108" width="5" height="176" fill="#2A5A43" opacity="0.5" />
            <path d="M715.5 108 q0 -8 10 -8" fill="none" stroke="#2A5A43" strokeWidth="5" opacity="0.5" />
          </g>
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
        </g>
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full [transform:translateZ(0)]" focusable="false" preserveAspectRatio="xMidYMid slice">
          {/* Pájaros al viento: quedan tras las fachadas */}
          {/* Pájaros con las alas separadas: cada ala gira desde el
              cuerpo en sentido contrario a su pareja, aleteo suave */}
          <g data-pajaro transform="translate(-80 0)" stroke="#1E4634" strokeWidth="4" fill="none" strokeLinecap="round">
            <path data-ala data-origen="24 62" data-sentido="1" d="M0 62 q12 -12 24 0" />
            <path data-ala data-origen="24 62" data-sentido="-1" d="M24 62 q12 -12 24 0" />
            <path data-ala data-origen="74 44" data-sentido="1" d="M56 44 q9 -9 18 0" />
            <path data-ala data-origen="74 44" data-sentido="-1" d="M74 44 q9 -9 18 0" />
          </g>
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full" focusable="false" preserveAspectRatio="xMidYMid slice">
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
          {/* Acentos de las casitas sobre la fachada: visillos y
              jardineras en las ventanas, placa sobre el portal y
              brillo en los cristales de abajo */}
          {[
            { ventanas: [76, 180], y: 150, cx: 145, abajo: [76, 180], yAbajo: 224 },
            { ventanas: [986, 1090], y: 158, cx: 1055, abajo: [986, 1090], yAbajo: 230 }
          ].map((casa) => (
            <g key={casa.cx}>
              {casa.ventanas.map((vx) => (
                <g key={vx}>
                  <path d={`M${vx} ${casa.y} h34 v14 q-17 8 -34 0 Z`} fill="#FAF3E7" opacity="0.4" />
                  <rect x={vx - 6} y={casa.y + 42} width="46" height="10" rx="3" fill="#C8552E" />
                  <circle cx={vx + 2} cy={casa.y + 40} r="7" fill="#2E6B4F" />
                  <circle cx={vx + 17} cy={casa.y + 37} r="8" fill="#2A5A43" />
                  <circle cx={vx + 32} cy={casa.y + 40} r="7" fill="#2E6B4F" />
                  <circle cx={vx + 8} cy={casa.y + 36} r="3" fill="#E3A72F" />
                  <circle cx={vx + 24} cy={casa.y + 34} r="3" fill="#C8552E" />
                </g>
              ))}
              {casa.abajo.map((vx) => (
                <g key={vx}>
                  <path
                    d={`M${vx + 6} ${casa.yAbajo + 40} L${vx + 20} ${casa.yAbajo + 8}`}
                    stroke="#FFFDF8"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.22"
                  />
                  <rect x={vx - 4} y={casa.yAbajo + 48} width="42" height="6" rx="3" fill="#DCC9A8" />
                </g>
              ))}
              {/* Placa de la casa sobre el portal, sin número inventado */}
              <rect x={casa.cx - 11} y={casa.y + 44} width="22" height="15" rx="4" fill="#FFFDF8" stroke="#DCC9A8" strokeWidth="2.5" />
              <path
                d={`M${casa.cx - 6} ${casa.y + 52} h12`}
                stroke="#2E6B4F"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          ))}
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
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full [transform:translateZ(0)]" focusable="false" preserveAspectRatio="xMidYMid slice">
          <g data-escena="gotas" opacity="0" fill="#7FA08C">
            <circle cx="553" cy="112" r="4" />
            <circle cx="578" cy="104" r="4" />
            <circle cx="603" cy="112" r="4" />
            <circle cx="628" cy="104" r="4" />
            <circle cx="653" cy="112" r="4" />
          </g>
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full" focusable="false" preserveAspectRatio="xMidYMid slice">
          {/* Tienda con toldo y persiana que sube */}
          <rect x="505" y="196" width="190" height="104" fill="#E3A72F" opacity="0.3" />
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
          {/* Detalle de colmado: ristras colgando a los lados,
              balanza y cesta de pan sobre el mostrador, sacos y
              cajas de fruta a pie de escaparate */}
          <g>
            {[516, 684].map((x) => (
              <g key={x}>
                <path d={`M${x} 204 v34`} stroke="#143327" strokeWidth="2" opacity="0.5" />
                {[212, 222, 232].map((y, i) => (
                  <circle key={y} cx={x + (i % 2 === 0 ? -3 : 3)} cy={y} r="4.5" fill={x < 600 ? "#C8552E" : "#E3A72F"} />
                ))}
              </g>
            ))}
            <g stroke="#143327" strokeWidth="2.5" strokeLinecap="round">
              <path d="M632 270 V250 M618 254 H646" />
              <path d="M618 254 l-5 8 M618 254 l5 8 M646 254 l-5 8 M646 254 l5 8" strokeWidth="1.8" opacity="0.7" />
            </g>
            <path d="M608 262 a10 5 0 0 0 20 0 Z" fill="#A8431F" />
            <path d="M636 262 a10 5 0 0 0 20 0 Z" fill="#A8431F" />
            <circle cx="632" cy="248" r="3.5" fill="#E3A72F" />
            <path d="M554 270 h34 l-5 -12 h-24 Z" fill="#B99B6B" />
            <ellipse cx="564" cy="256" rx="9" ry="5" fill="#E3A72F" transform="rotate(-18 564 256)" />
            <ellipse cx="578" cy="255" rx="9" ry="5" fill="#D98E2B" transform="rotate(14 578 255)" />
            <path d="M520 300 q-4 -18 8 -22 q12 4 10 22 Z" fill="#DCC9A8" />
            <path d="M524 284 q6 4 12 0" fill="none" stroke="#B99B6B" strokeWidth="2.5" />
            <path d="M664 300 q-2 -18 10 -22 q12 4 8 22 Z" fill="#E7D6B8" />
            <path d="M668 284 q6 4 12 0" fill="none" stroke="#B99B6B" strokeWidth="2.5" />
          </g>
          {/* Brillo del cristal */}
          <polygon points="528,300 572,196 594,196 552,300" fill="#FFFDF8" opacity="0.13" />
          <polygon points="636,300 668,226 680,226 652,300" fill="#FFFDF8" opacity="0.1" />
          </g>
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full [transform:translateZ(0)]" focusable="false" preserveAspectRatio="xMidYMid slice">
          <clipPath id="escaparate-persiana">
            <rect x="505" y="196" width="190" height="104" />
          </clipPath>
          <g clipPath="url(#escaparate-persiana)">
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
              {/* Remaches y rejilla de ventilación de la persiana */}
              {[516, 548, 652, 684].map((x) => (
                <circle key={x} cx={x} cy="293" r="2.2" fill="#E3A72F" opacity="0.8" />
              ))}
              {[0, 1, 2].map((i) => (
                <rect key={i} x={520 + i * 14} y="206" width="9" height="3" rx="1.5" fill="#143327" opacity="0.55" />
              ))}
              {[0, 1, 2].map((i) => (
                <rect key={i} x={648 + i * 14} y="206" width="9" height="3" rx="1.5" fill="#143327" opacity="0.55" />
              ))}
            </g>
          </g>
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full" focusable="false" preserveAspectRatio="xMidYMid slice">
          {/* Pilastras del escaparate con capitel y basa, guías de
              la persiana y peldaño de piedra a la entrada */}
          {[494, 694].map((x) => (
            <g key={x}>
              <rect x={x} y="192" width="12" height="108" fill="#1E4634" />
              <rect x={x - 2} y="190" width="16" height="9" rx="3" fill="#143327" />
              <rect x={x - 2} y="291" width="16" height="9" rx="3" fill="#143327" />
              <path d={`M${x + 6} 204 V286`} stroke="#2E6B4F" strokeWidth="3" strokeLinecap="round" />
              <circle cx={x + 6} cy="210" r="2.2" fill="#E3A72F" />
              <circle cx={x + 6} cy="280" r="2.2" fill="#E3A72F" />
            </g>
          ))}
          <rect x="488" y="298" width="224" height="8" rx="4" fill="#DCC9A8" />
          <path d="M488 302 h224" stroke="#B99B6B" strokeWidth="2" opacity="0.7" />
          {/* Sombra del toldo sobre el escaparate y brazos de apoyo */}
          <rect x="505" y="224" width="190" height="10" fill="#143327" opacity="0.14" />
          <path d="M500 238 L524 214 M700 238 L676 214" stroke="#143327" strokeWidth="4" strokeLinecap="round" />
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
          {/* Cadenas del rótulo y dos farolillos que lo iluminan */}
          <path d="M536 160 L528 148 M664 160 L672 148" stroke="#143327" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          {[540, 660].map((x) => (
            <g key={x}>
              <circle cx={x} cy="152" r="11" fill="#E3A72F" opacity="0.25" />
              <path d={`M${x - 6} 146 h12 l-3 9 h-6 Z`} fill="#1E4634" />
              <circle cx={x} cy="153" r="3" fill="#E3A72F" />
            </g>
          ))}
          {/* Flecos del festón del toldo */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M${508 + i * 34.5} 227 v5 M${514 + i * 34.5} 228 v5 M${520 + i * 34.5} 227 v5`}
              stroke={i % 2 === 0 ? "#A8431F" : "#DCC9A8"}
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full [transform:translateZ(0)]" focusable="false" preserveAspectRatio="xMidYMid slice">
        {/* Recorte de umbral del gato: su rectángulo se mueve por
            fases (salida, paseo, entrada) para ocultar la parte
            del gato que ya está dentro de casa y que nada asome
            por los bordes de la puerta. Va en un grupo estático
            envolvente, no en el grupo que GSAP desplaza */}
        <clipPath id="umbral-gato">
          <rect data-escena="recorte-gato" x="0" y="0" width="1082" height="340" />
        </clipPath>
        {/* Luz cálida interior de los portales, tras el gato */}
        <path data-escena="luz-izq" d="M127 300 v-46 a18 18 0 0 1 36 0 v46 Z" fill="#E3A72F" opacity="0" />
        <path data-escena="luz-der" d="M1037 300 v-46 a18 18 0 0 1 36 0 v46 Z" fill="#E3A72F" opacity="0" />
        {/* Gato pequeño que sale de la casa de la derecha, camina
            por delante de las fachadas, visible entero durante
            todo el paseo, y entra en la de la izquierda. Va sobre
            las hojas (dibujadas antes) y entre los dos lados del
            marco del arco: oculto dentro de casa con la puerta
            cerrada, sale por el hueco cuando esta se abre con su
            luz interior y desaparece al cruzar el umbral, sin
            atravesar paredes ni quedar partido por la hoja ni por
            el marco. La farola y las macetas, dibujadas después,
            le dan profundidad. El recorte de umbral (grupo
            estático envolvente) oculta la parte que ya cruzó la
            puerta */}
        {/* Puertas de los portales, tras el gato: se abren solas
            al salir y al entrar, con cuarterones y pomo. La hoja
            abierta queda como franja junto a la bisagra; al ir
            tras el gato nunca lo parte en dos al cruzar, y cerrada
            tapa la luz interior con el gato ya oculto en casa */}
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
        {/* Lado trasero de cada marco, tras el gato: en la ida
            (hacia la izquierda) es el lado derecho de cada
            portal, el primero que se encuentra el gato al salir
            de la derecha y al entrar en la izquierda, y el gato
            pasa por encima de él; en la vuelta es el izquierdo.
            Las dos mitades tienen la misma forma y color, así
            que intercambiarlas dentro de casa no se nota */}
        <g data-escena="marco-trasero-ida" fill="#1E4634">
          <path d="M145 221 a27 27 0 0 1 27 27 v52 h-9 v-46 a18 18 0 0 0 -18 -18 Z" />
          <path d="M1055 221 a27 27 0 0 1 27 27 v52 h-9 v-46 a18 18 0 0 0 -18 -18 Z" />
        </g>
        <g data-escena="marco-trasero-vuelta" fill="#1E4634" opacity="0">
          <path d="M118 300 v-52 a27 27 0 0 1 27 -27 v15 a18 18 0 0 0 -18 18 v46 Z" />
          <path d="M1028 300 v-52 a27 27 0 0 1 27 -27 v15 a18 18 0 0 0 -18 18 v46 Z" />
        </g>
        <g clipPath="url(#umbral-gato)">
        {/* Opacidad 0 de partida: dentro de casa con la puerta
            cerrada hasta que la animación lo saca; así al
            cargar no se ve fuera de sitio ni un instante */}
        <g data-escena="gato" transform="translate(-45 0)" opacity="0">
          <g data-escena="gato-giro">
          <g transform="translate(1120 296)">
            <ellipse cx="0" cy="1" rx="21" ry="3" fill="#122E21" opacity="0.16" />
            {/* Gato negro con collar mostaza por fotogramas
                generados desde la imagen elegida, tal como se ve
                en la foto, recortados a transparente y alineados
                en el mismo lienzo. Mide 60 × 51,9 en la escena
                (antes 97,7 × 84,5, más alto que la puerta): más
                pequeñito, con el collar aún distinguible y la
                base en el mismo punto del suelo */}
            <g data-cuerpo-gato>
              <image data-fotograma-gato href="/images/gato-negro-foto1-faq-v4.svg" x="-29.2" y="-49" width="60" height="51.9" />
              <image data-fotograma-gato href="/images/gato-negro-foto2-faq-v4.svg" x="-29.2" y="-49" width="60" height="51.9" opacity="0" />
              <image data-fotograma-gato href="/images/gato-negro-foto3-faq-v4.svg" x="-29.2" y="-49" width="60" height="51.9" opacity="0" />
            </g>
          </g>
          </g>
        </g>
        </g>
        {/* Lado delantero de cada marco, sobre el gato: en la
            ida es el lado izquierdo de cada portal, el segundo
            que se encuentra, y lo tapa al cruzar; en la vuelta
            es el derecho. Así el gato pasa entre los dos lados
            del marco, nunca por detrás de todo ni por encima de
            todo, y no se ve el corte del recorte fuera del
            hueco */}
        <g data-escena="marco-delantero-ida" fill="#1E4634">
          <path d="M118 300 v-52 a27 27 0 0 1 27 -27 v15 a18 18 0 0 0 -18 18 v46 Z" />
          <path d="M1028 300 v-52 a27 27 0 0 1 27 -27 v15 a18 18 0 0 0 -18 18 v46 Z" />
        </g>
        <g data-escena="marco-delantero-vuelta" fill="#1E4634" opacity="0">
          <path d="M145 221 a27 27 0 0 1 27 27 v52 h-9 v-46 a18 18 0 0 0 -18 -18 Z" />
          <path d="M1055 221 a27 27 0 0 1 27 27 v52 h-9 v-46 a18 18 0 0 0 -18 -18 Z" />
        </g>
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full" focusable="false" preserveAspectRatio="xMidYMid slice">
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
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full [transform:translateZ(0)]" focusable="false" preserveAspectRatio="xMidYMid slice">
        {/* Furgoneta de mudanzas con el mismo diseño detallado que la
            de «Mi caso real» (ObjetosBarrio), ruedas en la calle.
            Escala 0,70: 207 de largo × 125 de alto en la escena,
            claramente mayor que la Vespa con conductor (104 × 98) */}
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
        {/* Conductor 1 elegido por el usuario (chaqueta verde
            botella, bufanda mostaza y casco crema) sobre la Vespa
            terracota, imagen recortada a transparencia en
            /images/vespa-conductor-faq.svg (nombre nuevo a propósito:
            el anterior, vespa-faq.svg, quedó cacheado sin conductor
            en los navegadores por el immutable de un año). 104 de
            largo × 98 de alto en la
            escena, ruedas apoyadas en el asfalto (y=328): la mitad
            del largo del camión (207 × 125) y claramente más baja
            aun con el conductor. Estelas traseras y vibración del
            motor para compensar que las ruedas de la imagen no
            giran */}
        <g data-escena="vespa" transform="translate(-190 0)">
          <ellipse cx="69" cy="329" rx="48" ry="4" fill="#122E21" opacity="0.22" />
          <g data-cuerpo-vespa>
            <path d="M-16 282 h26 M-22 297 h30 M-14 312 h24" stroke="#FAF3E7" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
            <image href="/images/vespa-conductor-faq.svg" x="17" y="230.9" width="104" height="97.5" />
          </g>
        </g>
      </svg>
      <svg viewBox="0 0 1200 340" className="absolute inset-0 block h-full w-full [transform:translateZ(0)]" focusable="false" preserveAspectRatio="xMidYMid slice">
          {/* Hojas en primer plano, sobre casas, ventanas, tienda,
              gato y vehículos: caen delante de toda la escena */}
          {/* Hojas de otoño con forma, nervio y tallo, en los
              colores de la paleta; unas más cerca (grandes y
              opacas) y otras lejos (pequeñas y suaves). La
              posición del marcado es la quieta de
              reduced-motion; la caída continua la pone GSAP */}
          {[
            { x: 286, y: 64, escala: 1.15, fill: "#C8552E", opacidad: 1, duracion: 10.5, fase: 0.12 },
            { x: 438, y: 42, escala: 0.72, fill: "#E3A72F", opacidad: 0.6, duracion: 13, fase: 0.55 },
            { x: 566, y: 78, escala: 0.95, fill: "#A8431F", opacidad: 0.9, duracion: 11.5, fase: 0.82 },
            { x: 742, y: 50, escala: 0.66, fill: "#D98E2B", opacidad: 0.55, duracion: 14, fase: 0.3 },
            { x: 862, y: 70, escala: 1.25, fill: "#E3A72F", opacidad: 1, duracion: 9.5, fase: 0.68 },
            { x: 1018, y: 46, escala: 0.85, fill: "#2E6B4F", opacidad: 0.8, duracion: 12, fase: 0.44 }
          ].map((hoja) => (
            <g
              key={hoja.x}
              data-hoja
              data-x={hoja.x}
              data-escala={hoja.escala}
              data-opacidad={hoja.opacidad}
              data-duracion={hoja.duracion}
              data-fase={hoja.fase}
              transform={`translate(${hoja.x} ${hoja.y}) scale(${hoja.escala})`}
              opacity={hoja.opacidad}
            >
              <path d="M0 0 Q3 -13 16 -17 Q24 -18 26 -16 Q25 -4 14 3 Q5 7 0 0 Z" fill={hoja.fill} />
              <path d="M1 -1 Q12 -8 24 -15" fill="none" stroke="#7A3418" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
              <path d="M7 -5 l2 -5 M13 -8 l3 -5 M8 -3 l6 1 M15 -7 l6 0" stroke="#7A3418" strokeWidth="1.3" strokeLinecap="round" opacity="0.4" />
              <path d="M0 0 q-4 3 -7 3" fill="none" stroke="#7A3418" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
      </svg>
    </div>
  );
}

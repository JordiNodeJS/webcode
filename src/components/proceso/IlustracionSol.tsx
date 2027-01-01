"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Portada de /proceso por capas: cielo crema, sol SVG animado que sale
 * y se pone tras los edificios, y la ilustración recortada a
 * transparente siguiendo el perfil de la silueta (edificios, árbol y
 * confeti) como capa frontal. Solo transform/opacity; se pausa fuera
 * de pantalla y con la pestaña oculta, y con reduced-motion el sol
 * queda quieto asomando tras el tejado.
 */
export function IlustracionSol() {
  const figuraRef = useRef<HTMLElement>(null);
  const [enPausa, setEnPausa] = useState(false);

  useEffect(() => {
    const figura = figuraRef.current;
    if (!figura) return;
    let visible = true;
    const actualizar = () =>
      setEnPausa(!visible || document.visibilityState === "hidden");
    const observador = new IntersectionObserver(
      ([entrada]) => {
        visible = entrada.isIntersecting;
        actualizar();
      },
      { threshold: 0.05 }
    );
    observador.observe(figura);
    document.addEventListener("visibilitychange", actualizar);
    return () => {
      observador.disconnect();
      document.removeEventListener("visibilitychange", actualizar);
    };
  }, []);

  return (
    <figure
      ref={figuraRef}
      className={`relative mx-auto aspect-[11/10] w-full max-w-[560px] overflow-hidden rounded-[2rem] border border-borde bg-[#FCF0D8] shadow-[0_18px_40px_rgb(30_70_52/0.16)] md:mx-0 md:justify-self-end ${
        enPausa ? "ilustracion-sol-pausada" : ""
      }`}
    >
      {/* Cielo: degradado cálido del mismo crema de la ilustración. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,#FDF6E3_0%,#FCF0D8_45%,#F9E8C8_100%)]"
      />
      {/* Sol de papel recortado: disco mostaza con la costura curva del
          original y halo suave. Recorre un arco tras el tejado. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="sol-recorrido absolute left-[71%] top-[-5.5%] w-[26%]"
      >
        <circle cx="100" cy="100" r="96" fill="#F3C969" opacity="0.45" className="sol-halo" />
        <circle cx="100" cy="100" r="80" fill="#E9A93B" />
        <path
          d="M52 34 A80 80 0 0 1 168 128"
          fill="none"
          stroke="#D98F26"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      <Image
        src="/images/ilustracion-tienda-esquina-capas.svg"
        alt="Ilustración de una tienda de esquina con toldo a rayas, balcones con plantas y un gato en la puerta"
        width={1100}
        height={1000}
        sizes="(max-width: 768px) calc(100vw - 40px), 560px"
        priority
        unoptimized
        className="absolute inset-0 h-full w-full"
      />
    </figure>
  );
}

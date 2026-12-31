"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Aparición suave al hacer scroll, una sola vez. Sin JS o con
// prefers-reduced-motion el contenido se ve igual desde el principio.
export function Reveal({
  children,
  className,
  as: _as
}: {
  children: ReactNode;
  className?: string;
  as?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(ref.current, {
        opacity: 0,
        y: 14,
        duration: 0.55,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true }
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

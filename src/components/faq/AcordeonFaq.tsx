"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

/**
 * Acordeón de preguntas frecuentes: una abierta cada vez, apertura
 * suave con grid-template-rows y opacidad, icono que gira y
 * aria-expanded. Con reduced-motion no hay transición.
 */
export function AcordeonFaq({ faqs }: { faqs: Array<{ pregunta: string; respuesta: string }> }) {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <div className="divide-y divide-borde rounded-[1.75rem] border border-borde bg-papel px-6">
      {faqs.map((f, i) => {
        const estaAbierta = abierta === i;
        return (
          <div key={f.pregunta}>
            <h2>
              <button
                type="button"
                aria-expanded={estaAbierta}
                aria-controls={`faq-panel-${i}`}
                id={`faq-boton-${i}`}
                onClick={() => setAbierta(estaAbierta ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-xl text-verde transition-colors hover:text-terracota-oscuro"
              >
                {f.pregunta}
                <span
                  aria-hidden
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crema-2 text-terracota-oscuro transition-transform duration-300 motion-reduce:transition-none ${
                    estaAbierta ? "rotate-180" : ""
                  }`}
                >
                  <ChevronDown className="h-5 w-5" />
                </span>
              </button>
            </h2>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-boton-${i}`}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                estaAbierta ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 leading-relaxed text-texto-suave">{f.respuesta}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

type Pregunta = { pregunta: string; respuesta: string };
type Grupo = { titulo: string; faqs: Pregunta[] };

/**
 * Acordeón de preguntas frecuentes agrupadas por tema: una abierta
 * cada vez en toda la página, apertura suave con grid-template-rows
 * y opacidad, icono que gira y aria-expanded. Con reduced-motion no
 * hay transición. El título de grupo es h2 y cada pregunta, h3.
 */
export function AcordeonFaq({ grupos }: { grupos: Grupo[] }) {
  const [abierta, setAbierta] = useState<string | null>(grupos[0]?.faqs[0]?.pregunta ?? null);

  return (
    <div className="space-y-10">
      {grupos.map((grupo, g) => (
        <section key={grupo.titulo} aria-label={grupo.titulo}>
          <h2 className="font-display text-2xl font-medium text-verde md:text-3xl">
            {grupo.titulo}
          </h2>
          <div className="mt-4 divide-y divide-borde rounded-[1.75rem] border border-borde bg-papel px-6">
            {grupo.faqs.map((f, i) => {
              const estaAbierta = abierta === f.pregunta;
              return (
                <div key={f.pregunta}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={estaAbierta}
                      aria-controls={`faq-panel-${g}-${i}`}
                      id={`faq-boton-${g}-${i}`}
                      onClick={() => setAbierta(estaAbierta ? null : f.pregunta)}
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
                  </h3>
                  <div
                    id={`faq-panel-${g}-${i}`}
                    role="region"
                    aria-labelledby={`faq-boton-${g}-${i}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      estaAbierta
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 leading-relaxed text-texto-suave">
                        {f.respuesta}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

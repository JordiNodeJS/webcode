"use client";

import { useRef } from "react";
import { useAnimationContext } from "@/contexts/AnimationContext";
import { fasesProceso } from "@/lib/proceso";
import { cn } from "@/lib/utils";

export function WorkflowSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { disableAnimationsForSection: _disableAnimationsForSection } =
    useAnimationContext();

  const workflowIcons = ["🔍", "🎯", "🎨", "⚡", "✅", "🚀"];
  const workflowSteps = fasesProceso.map((fase, index) => ({
    number: fase.numero,
    title: fase.titulo,
    description: fase.descripcion,
    icon: workflowIcons[index],
    details: fase.detalles
  }));

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background/95 to-primary/5"
      data-animation-section="workflow"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Mi proceso, en 6 fases
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            ¿Cómo trabajo tu{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              página web?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Trabajo cada proyecto en las mismas 6 fases, desde la primera
            conversación hasta que la web está publicada y sabes gestionarla.
            Hablas conmigo en todo momento, sin intermediarios.
          </p>
        </div>

        {/* Workflow Steps */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent opacity-30 hidden lg:block"></div>

          <div className="space-y-16">
            {workflowSteps.map((step, index) => (
              <div
                key={step.number}
                className={cn(
                  "relative flex flex-col lg:flex-row items-start gap-8",
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                )}
              >
                {/* Step Number & Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-3d-md">
                    {step.number}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-lg shadow-3d-sm">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-3d-sm hover:shadow-3d-md transition-all duration-300">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step.details.map((detail, detailIndex) => (
                      <div
                        key={detailIndex}
                        className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                        <span className="text-sm text-foreground/90">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-12 border border-primary/20 shadow-3d-lg">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              ¿Listo para empezar tu proyecto?
            </h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Cada negocio es distinto. Te hago la web a medida:
              <strong className="text-foreground"> webs únicas</strong> con
              diseños originales y
              <strong className="text-foreground">
                {" "}
                100% orientados a los resultados
              </strong>{" "}
              que buscas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-3d-md hover:shadow-3d-lg transition-all duration-300 hover:scale-105"
              >
                <span>¿Hablamos?</span>
                <span className="text-lg">💬</span>
              </a>
              <a
                href="/soluciones"
                className="inline-flex items-center gap-2 px-8 py-4 bg-background/80 backdrop-blur-sm border border-border text-foreground font-semibold rounded-xl shadow-3d-sm hover:shadow-3d-md transition-all duration-300 hover:scale-105"
              >
                <span>Ver Servicios</span>
                <span className="text-lg">🚀</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useId, useEffect, useState } from "react";
import { WSFadeIn } from "@/components/animations/ws-fade-in";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";

interface Fase {
  numero: number;
  titulo: string;
  duracion: string;
  actividades: string[];
  entregables: string[];
  participacion: string;
}

interface PhaseDetailsProps {
  fases: Fase[];
}

// Explicaciones claras y sin tecnicismos para cada actividad.
// Las claves son las 30 actividades exactas de proceso/page.tsx:
// si allí cambia un texto, hay que cambiarlo también aquí.
const activityExplanations: Record<string, string> = {
  // Fase 1: Discovery & Briefing
  "Entrevistas y cuestionarios con stakeholders":
    "Hablamos de tu negocio y de qué quieres conseguir con la web. Si hay más gente implicada, también les pregunto a ellos.",
  "Análisis de competencia y mercado":
    "Miro qué están haciendo negocios parecidos al tuyo, para que tu web no sea una copia más y aproveche lo que ellos dejan sin cubrir.",
  "Definición de objetivos y KPIs SMART":
    "Dejamos claro qué tiene que conseguir la web y cómo lo vamos a medir: consultas, reservas, ventas o lo que toque en tu caso.",
  "Arquitectura de información y sitemap":
    "Decido qué secciones tendrá la web y cómo se enlazan entre sí, para que quien entre encuentre lo que busca sin dar vueltas.",
  "Recopilación de contenidos y assets":
    "Reunimos textos, fotos, logo y todo el material que ya tengas. Si falta algo, lo vemos en esta fase y no a última hora.",

  // Fase 2: Estrategia & Arquitectura
  "Arquitectura de información detallada":
    "Bajo la estructura a detalle: qué va en cada página y en qué orden, antes de diseñar nada.",
  "Especificación de funcionalidades":
    "Dejo por escrito qué hará la web exactamente, para que no haya sorpresas de alcance a mitad de proyecto.",
  "Definición de stack tecnológico (Next.js 15 + React 19)":
    "Elijo la tecnología según lo que necesita tu proyecto, no por moda. Te explico el porqué en lenguaje normal.",
  "Identificación de integraciones necesarias":
    "Veo qué hay que conectar con la web: pagos, reservas, correo, analítica o las herramientas que ya uses.",
  "Planificación de fases y entregables":
    "Te dejo un calendario con qué entrego en cada fase y cuándo necesito tu revisión.",

  // Fase 3: Diseño UX/UI
  "Design system personalizado":
    "Defino colores, tipografías y botones con tu identidad, para que toda la web se vea como una sola cosa.",
  "Wireframes de baja y alta fidelidad":
    "Primero bocetos de estructura y después el diseño con detalle. Así validamos el orden de las cosas antes de pulir lo visual.",
  "Mockups high-fidelity":
    "Te enseño la web tal como se verá, con textos e imágenes reales, antes de programarla.",
  "Prototipo interactivo":
    "Un prototipo que puedes pulsar y recorrer, para que compruebes cómo se navega sin esperar al desarrollo.",
  "Testing de usabilidad + Microsoft Clarity":
    "Compruebo que se entiende cómo usarla. Clarity me ayuda a ver dónde se atasca la gente una vez publicada.",

  // Fase 4: Desarrollo & Integración
  "Desarrollo front-end y back-end (Next.js 15 + React 19)":
    "Programo la parte que se ve y la que no se ve, con código ordenado para poder mantenerla y hacerla crecer después.",
  "Integración de APIs y servicios externos":
    "Conecto la web con los servicios que necesites: pagos, correo, mapas, reservas o lo que hayamos definido.",
  "Implementación de funcionalidades core":
    "Construyo primero lo esencial de tu web y lo dejo funcionando antes de añadir extras.",
  "Testing automatizado y manual":
    "Pruebo formularios, botones y flujos principales, en parte con pruebas automáticas y en parte a mano, como lo haría un cliente.",
  "Optimización de performance (Core Web Vitals)":
    "Cuido que la web cargue rápido en el móvil, que es donde te va a visitar la mayoría de la gente.",

  // Fase 5: Testing & Optimización
  "Testing funcional completo":
    "Repaso la web entera buscando fallos antes de publicarla: enlaces, formularios, pagos y mensajes de error.",
  "Pruebas de rendimiento (Core Web Vitals)":
    "Mido la velocidad real de carga y corrijo lo que la frene, sobre todo imágenes y scripts pesados.",
  "Testing cross-browser y dispositivos":
    "La pruebo en Chrome, Safari y Firefox, y en móvil, tablet y ordenador, para que se vea bien en todos.",
  "Validación de accesibilidad (WCAG 2.1 AA)":
    "Compruebo contraste, tamaños de texto y navegación con teclado, para que pueda usarla todo el mundo.",
  "Revisión y feedback del cliente":
    "La revisas con calma y me dices qué ajustar. Esta es la última ronda antes de publicar.",

  // Fase 6: Launch & Soporte
  "Deploy en producción (blue-green deployment)":
    "Publico la web nueva sin dejar la antigua caída mientras tanto. Si algo sale mal, se puede volver atrás.",
  "Configuración de analytics completa":
    "Dejo la analítica instalada y comprobada, para que sepas cuánta gente entra y qué hace en la web.",
  "Interpretación de analytics y herramientas":
    "Te explico qué mirar en los números y qué no, para que no dependas de mí para entenderlos.",
  "Training del cliente (presencial BCN o remoto)":
    "Te enseño a actualizar textos, fotos y precios tú mismo, en persona si estás en Barcelona o por videollamada.",
  "Soporte y mantenimiento continuo":
    "Después del lanzamiento sigo cerca: actualizaciones, copias de seguridad y los ajustes que vayan saliendo."
};

export default function PhaseDetails({ fases }: PhaseDetailsProps) {
  // Usar useId() de React 19 para IDs estables entre SSR y cliente
  const baseId = useId();
  // Patrón mounted para evitar hydration mismatch con Radix UI Accordion
  // que genera IDs internos diferentes entre SSR y cliente
  const [mounted, setMounted] = useState(false);

  // Usamos setTimeout para evitar setState síncrono en effect
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Fondo con gradiente estático (optimizado) */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-background to-muted/50" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-2xl" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-accent/10 rounded-full blur-2xl" />
      </div>

      {/* Grid pattern sutil */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(var(--primary-rgb),0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(var(--primary-rgb),0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      <div className="container mx-auto px-4 relative z-10">
        <WSFadeIn delay={0.2}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-webcode mb-4">
              Detalles de Cada Fase
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Qué hago, qué recibes y cuánto tiempo necesitas
              dedicar
            </p>
          </div>
        </WSFadeIn>

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {fases.map((fase, index) => (
            <WSFadeIn key={fase.numero} delay={0.1 * (index + 1)}>
              <div className="group relative">
                {/* Efecto de brillo de fondo en hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-20 blur-xl transition-all duration-700 rounded-2xl" />

                {/* Card principal con glassmorphism */}
                <div className="relative bg-card/90 backdrop-blur-xl border-2 border-primary/20 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/40">
                  {/* Label de duración alineado con el número */}
                  <div className="absolute top-8 right-4 flex items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 shadow-lg">
                      <svg
                        className="w-4 h-4 text-primary flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <title>Clock</title>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-sm font-semibold text-primary whitespace-nowrap">
                        {fase.duracion}
                      </span>
                    </div>
                  </div>

                  {/* Header con número y título mejorado */}
                  <div className="flex items-center gap-4 mb-6 pr-32">
                    {/* Badge numérico con efecto neon */}
                    <div className="relative flex-shrink-0">
                      <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl w-16 h-16 flex items-center justify-center font-bold text-2xl shadow-lg group-hover:shadow-primary/50 group-hover:scale-110 transition-all duration-300">
                        {fase.numero}
                      </div>
                      <div className="absolute inset-0 rounded-2xl bg-primary/30 blur-md group-hover:blur-lg transition-all duration-300" />
                    </div>

                    {/* Título con mejor espaciado */}
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 leading-tight">
                        {fase.titulo}
                      </h3>
                    </div>
                  </div>

                  {/* Actividades con Accordion - Solo renderizar cuando montado */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <title>Clipboard</title>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                          />
                        </svg>
                      </div>
                      <h4 className="text-sm font-bold text-foreground uppercase tracking-wide">
                        Actividades
                      </h4>
                    </div>

                    {/* Placeholder durante SSR para evitar hydration mismatch */}
                    {!mounted ? (
                      <div className="w-full space-y-2">
                        {fase.actividades.map((actividad, idx) => (
                          <div
                            key={`${baseId}-placeholder-${fase.numero}-${idx}`}
                            className="border-2 border-primary/20 rounded-lg px-4 py-3 bg-card/50"
                          >
                            <div className="flex items-center gap-4 text-left text-sm font-semibold text-foreground">
                              <span className="text-primary font-bold flex-shrink-0 ml-1">
                                ▸
                              </span>
                              <span>{actividad}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <Accordion
                        type="single"
                        collapsible
                        className="w-full space-y-2"
                      >
                        {fase.actividades.map((actividad, idx) => (
                          <AccordionItem
                            key={`${baseId}-${fase.numero}-actividad-${idx}`}
                            value={`${baseId}-item-${fase.numero}-${idx}`}
                            className="border-2 !border-b-2 border-primary/20 rounded-lg px-4 hover:border-primary/40 transition-all duration-300 bg-card/50 backdrop-blur-sm"
                          >
                            <AccordionTrigger className="text-sm font-semibold text-foreground hover:text-primary hover:no-underline py-3 px-2">
                              <div className="flex items-center gap-4 text-left">
                                <span className="text-primary font-bold flex-shrink-0 ml-1">
                                  ▸
                                </span>
                                <span>{actividad}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4 pt-2">
                              <div className="pl-7 pr-4 py-3 bg-primary/5 rounded-lg border-l-4 border-primary/50">
                                {activityExplanations[actividad] ||
                                  "Explicación detallada de esta actividad."}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    )}
                  </div>

                  {/* Entregables */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-secondary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <title>Check circle</title>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <h4 className="text-sm font-bold text-foreground uppercase tracking-wide">
                        Entregables
                      </h4>
                    </div>
                    <ul className="grid grid-cols-1 gap-2">
                      {fase.entregables.map((entregable, idx) => (
                        <li
                          key={`${baseId}-${fase.numero}-entregable-${idx}`}
                          className="flex items-center gap-3 text-sm text-muted-foreground bg-gradient-to-r from-secondary/5 to-transparent p-3 rounded-lg hover:from-secondary/10 transition-all duration-300"
                        >
                          <span className="text-secondary font-bold text-lg flex-shrink-0 flex items-center justify-center w-5 h-5">
                            ✓
                          </span>
                          <span className="hover:text-foreground transition-colors duration-300 leading-relaxed">
                            {entregable}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Participación del cliente */}
                  <div className="pt-4 border-t-2 border-dashed border-primary/20">
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <title>User</title>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">
                          Tu participación
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {fase.participacion}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </WSFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

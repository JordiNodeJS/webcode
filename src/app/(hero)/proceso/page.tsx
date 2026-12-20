import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Suspense } from "react";
import { NetworkBackground } from "@/components/proceso/NetworkBackground";
import { Building2, Check, CheckCircle, ClipboardList, Handshake, MapPin, Palette, Rocket, Zap } from "@/lib/icons";

const WSFadeIn = dynamic(() =>
  import("@/components/animations/ws-fade-in").then((m) => m.WSFadeIn)
);

import { generateSEOMetadata } from "@/lib/seo-metadata";
import { soporteIncluido } from "@/lib/garantia";

// Lazy load componentes pesados
const PhaseTimeline = dynamic(
  () => import("@/components/proceso/PhaseTimeline"),
  {
    loading: () => <div className="h-96 animate-pulse bg-muted/50 rounded-lg" />
  }
);

const PhaseDetails = dynamic(
  () => import("@/components/proceso/PhaseDetails"),
  {
    loading: () => <div className="h-96 animate-pulse bg-muted/50 rounded-lg" />
  }
);

const QualityGuarantees = dynamic(
  () => import("@/components/proceso/QualityGuarantees"),
  {
    loading: () => <div className="h-96 animate-pulse bg-muted/50 rounded-lg" />
  }
);

const CommunicationChannels = dynamic(
  () => import("@/components/proceso/CommunicationChannels"),
  {
    loading: () => <div className="h-64 animate-pulse bg-muted/50 rounded-lg" />
  }
);

export const metadata: Metadata = generateSEOMetadata({
  title: "Proceso de Desarrollo Web | WEBCODE Barcelona",
  description:
    "Mi proceso de desarrollo web en 6 fases: Discovery & Briefing, Estrategia & Arquitectura, Diseño UX/UI, Desarrollo & Integración, Testing & Optimización y Launch & Soporte.",
  keywords: [
    "proceso desarrollo web",
    "metodología agile",
    "desarrollo web barcelona",
    "proceso web",
    "agencia web proceso",
    "desarrollo transparente"
  ],
  canonical: "https://webcode.es/proceso"
});

// Datos de las 6 fases. Títulos: ver src/lib/proceso.ts
const fases = [
  {
    numero: 1,
    titulo: "Discovery & Briefing",
    descripcion:
      "Análisis profundo de tu proyecto, objetivos y definición estratégica completa",
    actividades: [
      "Entrevistas y cuestionarios con stakeholders",
      "Análisis de competencia y mercado",
      "Definición de objetivos y KPIs SMART",
      "Arquitectura de información y sitemap",
      "Recopilación de contenidos y assets"
    ],
    entregables: [
      "Documento de briefing completo",
      "Estrategia digital detallada",
      "Análisis de competencia",
      "Cronograma detallado del proyecto"
    ],
    participacion: "8-10 horas (discovery, content review)",
    icono: "ClipboardList"
  },
  {
    numero: 2,
    titulo: "Estrategia & Arquitectura",
    descripcion:
      "Definición de arquitectura técnica, stack tecnológico y especificaciones funcionales",
    actividades: [
      "Arquitectura de información detallada",
      "Especificación de funcionalidades",
      "Definición de stack tecnológico (Next.js 16 + React 19)",
      "Identificación de integraciones necesarias",
      "Planificación de fases y entregables"
    ],
    entregables: [
      "Documento de especificaciones técnicas",
      "Arquitectura de información",
      "Mapa de sitio (sitemap)",
      "Brief técnico completo"
    ],
    participacion: "4-6 horas (revisiones técnicas)",
    icono: "Building2"
  },
  {
    numero: 3,
    titulo: "Diseño UX/UI",
    descripcion:
      "Creación de interfaces visuales, sistema de diseño y experiencia de usuario optimizada",
    actividades: [
      "Design system personalizado",
      "Wireframes de baja y alta fidelidad",
      "Mockups high-fidelity",
      "Prototipo interactivo",
      "Testing de usabilidad + Microsoft Clarity"
    ],
    entregables: [
      "Diseños finales listos para desarrollo",
      "Guía de estilo completa",
      "Wireframes validados",
      "Prototipo navegable"
    ],
    participacion: "2-3 horas/semana (design feedback)",
    icono: "Palette"
  },
  {
    numero: 4,
    titulo: "Desarrollo & Integración",
    descripcion:
      "Implementación técnica con código limpio, escalable y tecnología moderna",
    actividades: [
      "Desarrollo front-end y back-end (Next.js 16 + React 19)",
      "Integración de APIs y servicios externos",
      "Implementación de funcionalidades core",
      "Testing automatizado y manual",
      "Optimización de performance (Core Web Vitals)"
    ],
    entregables: [
      "Sitio web completamente funcional",
      "Panel de administración",
      "Suite de testing automatizado",
      "Documentación técnica completa"
    ],
    participacion: "1-2 horas/semana (testing, reviews)",
    icono: "Zap"
  },
  {
    numero: 5,
    titulo: "Testing & Optimización",
    descripcion:
      "Pruebas exhaustivas, optimización de rendimiento y validación final",
    actividades: [
      "Testing funcional completo",
      "Pruebas de rendimiento (Core Web Vitals)",
      "Testing cross-browser y dispositivos",
      "Validación de accesibilidad (WCAG 2.1 AA)",
      "Revisión y feedback del cliente"
    ],
    entregables: [
      "Reporte de testing completo",
      "Correcciones implementadas",
      "Validación de accesibilidad",
      "Aprobación final del cliente"
    ],
    participacion: "3-4 horas (testing, validación)",
    icono: "CheckCircle"
  },
  {
    numero: 6,
    titulo: "Launch & Soporte",
    descripcion:
      "Despliegue en producción, formación del equipo y soporte post-lanzamiento",
    actividades: [
      "Deploy en producción (blue-green deployment)",
      "Configuración de analytics completa",
      "Interpretación de analytics y herramientas",
      "Training del cliente (presencial BCN o remoto)",
      "Soporte y mantenimiento continuo"
    ],
    entregables: [
      "Sitio web live y optimizado",
      "Documentación de gestión",
      "Credenciales de herramientas",
      soporteIncluido
    ],
    participacion: "4-6 horas (training, launch)",
    icono: "Rocket"
  }
];

const garantias = [
  {
    icono: "CheckCircle",
    titulo: "Updates semanales",
    descripcion: "Demos funcionales cada semana"
  },
  {
    icono: "RefreshCw",
    titulo: "2 rounds revisiones",
    descripcion: "Por cada fase del proyecto"
  },
  {
    icono: "FolderOpen",
    titulo: "Código fuente",
    descripcion: "Acceso completo al código"
  },
  {
    icono: "BookOpen",
    titulo: "Documentación",
    descripcion: "Técnica y de usuario detallada"
  },
  {
    icono: "ShieldCheck",
    titulo: "30 días de soporte incluido",
    descripcion: "Tras el lanzamiento"
  },
  {
    icono: "Lock",
    titulo: "Backup completo",
    descripcion: "Versionado del proyecto"
  }
] as const;

const canales = [
  {
    icono: "Mail",
    titulo: "Email prioritario",
    descripcion: "Canal principal del proyecto"
  },
  {
    icono: "MessageCircle",
    titulo: "WhatsApp Business",
    descripcion: "Para consultas rápidas"
  },
  {
    icono: "Video",
    titulo: "Videollamadas",
    descripcion: "Reuniones semanales de seguimiento"
  },
  {
    icono: "Link2",
    titulo: "Slack/Teams",
    descripcion: "Para proyectos enterprise"
  }
] as const;

export default function ProcesoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section Mejorado */}
      <section className="relative h-screen overflow-hidden">
        {/* Background gradients */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle 384px at 75% 10%, rgba(220, 124, 179, 0.15), transparent)"
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle 384px at 25% 100%, rgba(130, 200, 210, 0.35), transparent)"
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, transparent 0%, transparent 15%, rgba(220, 124, 179, 0.20) 50%, rgba(130, 200, 210, 0.25) 100%)"
          }}
        />
        {/* Grid pattern - kept separate as it uses complex SVG pattern */}
        <div className="absolute inset-0 bg-webcode-grid opacity-30" />

        {/* Particles Network Effect */}
        <NetworkBackground />

        <div className="container mx-auto px-4 relative z-10 h-full flex items-center justify-center">
          <WSFadeIn delay={0.1}>
            <div className="text-center max-w-5xl mx-auto space-y-8">
              {/* Badge superior */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
                <Rocket className="h-6 w-6  " />
                <span className="text-sm font-semibold text-primary">
                  Metodología Profesional
                </span>
              </div>

              {/* Título principal */}
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gradient-webcode leading-tight">
                Mi proceso de desarrollo
              </h1>

              {/* Subtítulo */}
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                El mismo proceso de 6 fases en cada proyecto, para que sepas en
                qué punto estamos en todo momento
              </p>

              {/* Trust Indicators Mejorados */}
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 pt-8">
                {[
                  { icon: Check, text: "Transparencia total" },
                  { icon: Check, text: "Updates semanales" },
                  { icon: Check, text: "Compromisos por escrito" }
                ].map((item) => (
                  <div
                    key={item.text}
                    className="group flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105"
                  >
                    <span className="text-primary font-bold text-xl group-hover:scale-125 transition-transform duration-300">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm md:text-base font-medium text-foreground">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA rápido */}
              <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold shadow-lg hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
                >
                  <span>Cuéntame tu proyecto</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <title>Arrow right</title>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
                <Link
                  href="/briefing"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-card/80 backdrop-blur-sm border-2 border-primary/30 text-foreground font-semibold shadow-lg hover:shadow-xl hover:border-primary/60 transition-all duration-300 hover:scale-105"
                >
                  <ClipboardList className="inline h-5 w-5" />
                  <span>¿Qué es el Briefing?</span>
                </Link>
              </div>
            </div>
          </WSFadeIn>
        </div>
      </section>

      {/* Timeline de Fases - Componente optimizado con lazy loading */}
      <Suspense
        fallback={<div className="h-96 animate-pulse bg-muted/50 rounded-lg" />}
      >
        <PhaseTimeline fases={fases} />
      </Suspense>

      {/* Detalles de Cada Fase - Componente optimizado */}
      <Suspense
        fallback={<div className="h-96 animate-pulse bg-muted/50 rounded-lg" />}
      >
        <PhaseDetails fases={fases} />
      </Suspense>

      {/* Compromisos - Componente optimizado */}
      <Suspense
        fallback={<div className="h-96 animate-pulse bg-muted/50 rounded-lg" />}
      >
        <QualityGuarantees garantias={garantias} />
      </Suspense>

      {/* Canales de Comunicación - Componente optimizado */}
      <Suspense
        fallback={<div className="h-64 animate-pulse bg-muted/50 rounded-lg" />}
      >
        <CommunicationChannels canales={canales} />
      </Suspense>

      {/* CTA Final Mejorado */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Fondo estático (optimizado) */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-secondary/10 to-primary/15" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-2xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-2xl" />
        </div>

        {/* Pattern decorativo */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(var(--primary-rgb),0.1)_2px,transparent_2px)] bg-[size:3rem_3rem]" />

        <div className="container mx-auto px-4 relative z-10">
          <WSFadeIn delay={0.2}>
            <div className="text-center max-w-4xl mx-auto space-y-8">
              {/* Icono decorativo estático (optimizado) */}
              <Rocket className="h-12 w-12  " />

              {/* Título */}
              <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-gradient-webcode leading-tight">
                ¿Listo para empezar tu proyecto?
              </h2>

              {/* Subtítulo */}
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Cuéntame qué necesitas y te digo cómo lo haría, sin compromiso
              </p>

              {/* Botones CTA con diseño mejorado */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
                <Link
                  href="/contacto"
                  className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold text-lg shadow-xl hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-110 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">CONSULTA GRATUITA</span>
                  <svg
                    className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <title>Arrow right</title>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>

                <Link
                  href="/faqs"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-card/80 backdrop-blur-sm border-2 border-primary/30 text-foreground font-semibold text-lg shadow-lg hover:shadow-xl hover:border-primary/60 transition-all duration-300 hover:scale-105"
                >
                  <span>Ver FAQ</span>
                  <svg
                    className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <title>Question mark</title>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </Link>
              </div>

              {/* Badges de confianza */}
              <div className="pt-8">
                <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                  {[
                    { icon: Zap, text: "Trato directo conmigo" },
                    { icon: Handshake, text: "Sin compromiso" },
                    { icon: MapPin, text: "Barcelona local" }
                  ].map((item) => (
                    <div
                      key={item.text}
                      className="group flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105"
                    >
                      <span className="text-xl group-hover:scale-125 transition-transform duration-300">
                        <item.icon className="h-5 w-5" />
                      </span>
                      <span className="text-sm md:text-base font-medium text-foreground">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </WSFadeIn>
        </div>
      </section>
    </div>
  );
}

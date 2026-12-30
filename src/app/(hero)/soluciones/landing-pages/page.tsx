import type { Metadata } from "next";
import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { PrecioServicio } from "@/components/soluciones/PrecioServicio";
import { precios } from "@/lib/precios";
import { fasesProceso } from "@/lib/proceso";
import { soporteIncluido } from "@/lib/garantia";
import { Button } from "@/components/ui/button";
import { Check, Euro, Mail, PartyPopper, Rocket, Search, ShieldCheck, Smartphone, Target } from "@/lib/icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://webcode.es/soluciones/landing-pages"
  },
  title: "Landing Pages para que te Contacten | WEBCODE",
  description:
    "Hago landing pages enfocadas a que te contacten: diseño claro, formulario con aviso a tu correo y confirmación automática, velocidad cuidada y SEO técnico básico.",
  openGraph: {
    title: "Landing Pages para que te Contacten | WEBCODE",
    description:
      "Una página pensada para que quien llegue te escriba o te pida presupuesto.",
    images: [
      {
        url: "https://webcode.es/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Landing Pages para que te Contacten | WEBCODE",
        type: "image/png"
      }
    ]
  }
};

export default function LandingPagesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.03),rgb(var(--accent-rgb)_/_0.03),rgb(var(--secondary-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.10),rgb(var(--accent-rgb)_/_0.10),rgb(var(--secondary-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-primary/20 to-accent/20 dark:from-primary/30 dark:to-accent/30 text-primary dark:text-primary font-bold text-sm tracking-wider rounded-full border border-primary/30">
              Landing Pages
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Landing Pages para que{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                te Contacten
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Una página diseñada para un solo objetivo: que quien llegue te
              escriba, te llame o te pida presupuesto. Sin distracciones.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Crear Mi Landing</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 transition-all duration-300"
              >
                <Link href="/portfolio">Ver Ejemplos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Lo que lleva una{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Landing Bien Hecha
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Target,
              title: "Diseño enfocado a contacto",
              description:
                "Cada elemento guía a quien llega hacia lo que quieres: que te escriba o te pida presupuesto.",
              features: [
                "Llamadas a la acción claras",
                "Mensaje claro desde el primer vistazo",
                "Jerarquía visual ordenada",
                "Diseño sin distracciones"
              ]
            },
            {
              icon: Rocket,
              title: "Velocidad cuidada",
              description:
                "Trabajo la velocidad desde el diseño: imágenes, código y estructura ligeros.",
              features: [
                "Optimización de imágenes",
                "Código ligero",
                "Hosting incluido el primer año",
                "Core Web Vitals trabajados"
              ]
            },
            {
              icon: Smartphone,
              title: "Pensada para el móvil",
              description:
                "Mucha gente llegará desde el móvil. Tu landing se ve y se usa bien en cualquier pantalla.",
              features: [
                "Diseño responsive",
                "Botones fáciles de tocar",
                "Formulario cómodo en el móvil",
                "Probada en dispositivos reales"
              ]
            },
            {
              icon: Mail,
              title: "Formulario con aviso a tu correo",
              description:
                "Quien te escribe desde la landing te llega al correo, y esa persona recibe la confirmación de que su mensaje ha llegado.",
              features: [
                "Aviso automático a tu correo",
                "Respuesta automática de confirmación",
                "Solo los campos que necesitas",
                "Sin que tengas que revisar nada más"
              ]
            },
            {
              icon: Search,
              title: "SEO técnico básico",
              description:
                "Dejo la página preparada para que Google la entienda y la pueda indexar.",
              features: [
                "Títulos y estructura claros",
                "Descripción para buscadores",
                "Datos estructurados",
                "Indexación revisada"
              ]
            },
            {
              icon: ShieldCheck,
              title: "Hosting y puesta en marcha",
              description:
                "Te la dejo publicada y funcionando, con trato directo conmigo de principio a fin.",
              features: [
                "Hosting incluido el primer año",
                "Certificado SSL incluido",
                soporteIncluido,
                "Trato directo conmigo"
              ]
            }
          ].map((feature) => (
            <SolucionCard key={feature.title}>
              <feature.icon className="mb-4 h-12 w-12 text-primary" />
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground mb-4">
                {feature.description}
              </p>
              <ul className="space-y-2 text-sm">
                {feature.features.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-gradient-to-br from-accent/5 to-primary/5 dark:from-accent/10 dark:to-primary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Para qué{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Sirve
            </span>
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            Una landing para cada cosa que quieras conseguir.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                type: "Que te pidan presupuesto",
                icon: Mail,
                description:
                  "Presentas tu servicio y dejas el formulario a mano para que te escriban.",
                examples: [
                  "Servicios de barrio",
                  "Talleres y cursos",
                  "Consultas y asesorías",
                  "Presupuestos a medida"
                ]
              },
              {
                type: "Presentar un producto o servicio",
                icon: Euro,
                description:
                  "Una página para una sola cosa, explicada sin rodeos.",
                examples: [
                  "Un producto concreto",
                  "Un servicio nuevo",
                  "Una oferta de temporada",
                  "La obra de un artesano"
                ]
              },
              {
                type: "Anunciar una novedad",
                icon: PartyPopper,
                description:
                  "Cuentas lo que viene y recoges los mensajes de quien quiera saber más.",
                examples: [
                  "Apertura de un negocio",
                  "Nuevo servicio",
                  "Un evento o taller",
                  "Una campaña concreta"
                ]
              }
            ].map((useCase) => (
              <SolucionCard key={useCase.type}>
                <useCase.icon className="mb-4 h-12 w-12 text-primary" />
                <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {useCase.type}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {useCase.description}
                </p>
                <ul className="space-y-2 text-sm">
                  {useCase.examples.map((example) => (
                    <li key={example} className="flex items-start gap-2">
                      <span className="text-primary font-bold">→</span>
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          De la idea a publicarla, en 6 fases
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          En una landing sigo las mismas 6 fases, con el foco puesto en el
          mensaje y en el formulario de contacto.{" "}
          <Link href="/proceso" className="text-primary underline">
            Ver el proceso completo
          </Link>
          .
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fasesProceso.map((fase) => (
            <SolucionCard key={fase.numero}>
              <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {fase.numero}
              </div>
              <h3 className="text-xl font-bold mb-3">{fase.titulo}</h3>
              <p className="text-muted-foreground text-sm">
                {fase.descripcion}
              </p>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-gradient-to-br from-secondary/5 to-primary/5 dark:from-secondary/10 dark:to-primary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Todo lo que{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Incluye
            </span>
          </h2>

          <div className="max-w-4xl mx-auto">
            <SolucionCard>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 text-primary">
                    <Check className="mr-2 inline h-5 w-5" />Diseño & Desarrollo
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      "Diseño personalizado (no plantillas)",
                      "Responsive en todos los dispositivos",
                      "Animaciones y microinteracciones",
                      "SEO técnico básico"
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-accent">
                    <Check className="mr-2 inline h-5 w-5" />Formulario y correo
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      "Formulario de contacto",
                      "Aviso automático a tu correo",
                      "Confirmación automática a quien escribe",
                      "Campos a tu medida"
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-secondary">
                    <Check className="mr-2 inline h-5 w-5" />Optimización
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      "Core Web Vitals trabajados",
                      "Compresión de imágenes",
                      "Lazy loading",
                      "Velocidad cuidada desde el diseño"
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-primary">
                    <Check className="mr-2 inline h-5 w-5" />Soporte y hosting
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {[
                      soporteIncluido,
                      "Hosting incluido el primer año",
                      "Pequeños ajustes tras el lanzamiento",
                      "Trato directo conmigo"
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SolucionCard>
          </div>
        </div>
      </section>

      {/* Precio base único (punto 12) */}
      <PrecioServicio
        titulo="Precio"
        precio={precios.landing.etiqueta}
        resumen="Pago único, sin mensualidades. Una página pensada para que quien llegue te escriba o te compre, con el hosting del primer año incluido."
        incluye={[
          "Diseño personalizado de una página",
          "Formulario con aviso a tu correo",
          "Confirmación automática a quien escribe",
          "SEO técnico básico",
          "Hosting el primer año incluido"
        ]}
        sube={[
          "Más páginas",
          "Secciones o funcionalidades extra",
          "Formulario con más campos o pasos"
        ]}
      />

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-webcode py-20 md:py-28">
        {/* Decoración de fondo con patrón */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.04),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.12),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.08),transparent_50%)]" />

        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="neon-cyan-title mb-6 text-3xl font-display font-bold md:text-5xl lg:text-6xl">
            ¿Quieres una landing para tu negocio?
          </h2>
          <p className="mb-8 text-lg font-sans md:text-xl lg:text-2xl text-slate-600 dark:text-white/95">
            Cuéntame qué quieres conseguir y te digo si una landing es lo
            que necesitas, sin compromiso.
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className={`
              font-bold text-base md:text-lg px-6 py-4 md:px-8 md:py-5
              hover:opacity-90 hover:-translate-y-0.5
              transition-all duration-200
              ease-[cubic-bezier(0.25,0.46,0.45,0.94)]
              border-0
            `}
            style={{
              backgroundColor: `rgb(var(--secondary-rgb))`,
              color: "rgb(8 11 12)",
              boxShadow: "var(--shadow-3d-sm)"
            }}
          >
            <Link href="/contacto">Pedir información</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

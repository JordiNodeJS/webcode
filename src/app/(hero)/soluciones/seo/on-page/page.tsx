import type { Metadata } from "next";
import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { PrecioServicio } from "@/components/soluciones/PrecioServicio";
import { precios } from "@/lib/precios";
import { Button } from "@/components/ui/button";
import { Check, Euro, FileText, Link2, Search, Smartphone, Tag, Target, Zap } from "@/lib/icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://webcode.es/soluciones/seo/on-page"
  },
  title: "SEO On-Page & Optimización Técnica | WEBCODE",
  description:
    "SEO on-page técnico: títulos, estructura, velocidad y Core Web Vitals para que Google entienda tu web.",
  openGraph: {
    title: "SEO On-Page & Optimización Técnica | WEBCODE",
    description:
      "Optimización técnica completa de tu web para motores de búsqueda y usuarios.",
    images: [
      {
        url: "https://webcode.es/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SEO On-Page & Optimización Técnica | WEBCODE",
        type: "image/png"
      }
    ]
  }
};

export default function SeoOnPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--accent-rgb)_/_0.03),rgb(var(--primary-rgb)_/_0.03),rgb(var(--secondary-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--accent-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--accent-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--accent-rgb)_/_0.10),rgb(var(--primary-rgb)_/_0.10),rgb(var(--secondary-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-accent/20 to-primary/20 dark:from-accent/30 dark:to-primary/30 text-accent dark:text-accent font-bold text-sm tracking-wider rounded-full border border-accent/30">
              SEO On-Page
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Optimiza tu Web{" "}
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Desde Dentro
              </span>{" "}
              para Google
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Optimización técnica de títulos, estructura y velocidad para que
              Google entienda tu web.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Cuéntame tu proyecto</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-accent/10 hover:to-primary/10 transition-all duration-300"
              >
                <Link href="/faqs#casos-exito">Ver Resultados</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is On-Page SEO */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
          ¿Qué es el{" "}
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            SEO On-Page?
          </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-3xl mx-auto">
          El SEO On-Page es la optimización de todos los elementos dentro de tu
          web que Google puede &ldquo;ver&rdquo; y analizar para determinar la
          relevancia de cada página.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <SolucionCard>
            <h3 className="text-xl font-bold mb-4">
              Elementos que optimizo
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-accent mt-1" />
                <div>
                  <span className="font-semibold">Títulos y encabezados:</span>{" "}
                  Que cada página diga qué ofreces y dónde
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Tag className="h-5 w-5 text-accent mt-1" />
                <div>
                  <span className="font-semibold">Meta tags:</span> Títulos,
                  descripciones claros
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Link2 className="h-5 w-5 text-accent mt-1" />
                <div>
                  <span className="font-semibold">Estructura interna:</span>{" "}
                  Enlaces internos, navegación y arquitectura de información
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="h-5 w-5 text-accent mt-1" />
                <div>
                  <span className="font-semibold">Velocidad:</span> Core Web
                  Vitals y optimización de rendimiento
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Smartphone className="h-5 w-5 text-accent mt-1" />
                <div>
                  <span className="font-semibold">Experiencia móvil:</span>{" "}
                  Diseño responsive y usabilidad
                </div>
              </li>
            </ul>
          </SolucionCard>

          <SolucionCard>
            <h3 className="text-xl font-bold mb-4">Por Qué es Fundamental</h3>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg">
                <h4 className="font-bold text-accent mb-2"><Target className="mr-2 inline h-5 w-5" />Control Total</h4>
                <p className="text-sm text-muted-foreground">
                  Tienes control completo sobre todos los elementos de tu web, a
                  diferencia de depender de enlaces de terceros.
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg">
                <h4 className="font-bold text-primary mb-2">
                  <Zap className="mr-2 inline h-5 w-5" />Resultados con su tiempo
                </h4>
                <p className="text-sm text-muted-foreground">
                  Los primeros resultados se ven en 2-4 semanas, pero los
                  resultados significativos requieren 3-6 meses de trabajo
                  constante.
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-secondary/10 to-accent/10 rounded-lg">
                <h4 className="font-bold text-secondary mb-2">
                  <Euro className="mr-2 inline h-5 w-5" />Clara para tus clientes
                </h4>
                <p className="text-sm text-muted-foreground">
                  Una web clara y rápida se entiende mejor y da más confianza.
                </p>
              </div>
            </div>
          </SolucionCard>
        </div>
      </section>

      {/* On-Page SEO Elements */}
      <section className="bg-gradient-to-br from-secondary/5 to-primary/5 dark:from-secondary/10 dark:to-primary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            Elementos de{" "}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              SEO On-Page
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FileText,
                title: "Títulos y encabezados",
                description:
                  "Que cada página diga qué ofreces, sin títulos duplicados.",
                elements: [
                  "Encabezados H1, H2, H3 con orden",
                  "Título único por página",
                  "Servicio y zona cuando aplica",
                  "Enlaces internos claros",
                  "Sin títulos duplicados"
                ],
                impact: "Cada página, clara para Google"
              },
              {
                icon: Tag,
                title: "Meta Tags & Schema",
                description:
                  "Optimización de metadatos para motores de búsqueda.",
                elements: [
                  "Títulos únicos y claros",
                  "Meta descripciones optimizadas",
                  "Schema markup estructurado",
                  "Open Graph para redes sociales",
                  "Canonical URLs correctas"
                ],
                impact: "Títulos que se entienden"
              },
              {
                icon: Link2,
                title: "Estructura de Enlaces",
                description: "Arquitectura de enlaces internos y navegación.",
                elements: [
                  "Enlaces internos estratégicos",
                  "Anchor text optimizado",
                  "Navegación clara y lógica",
                  "Breadcrumbs implementados",
                  "Sitemap XML actualizado"
                ],
                impact: "Distribución de autoridad interna"
              },
              {
                icon: Zap,
                title: "Core Web Vitals",
                description:
                  "Optimización de velocidad y experiencia de usuario.",
                elements: [
                  "LCP: carga del contenido principal",
                  "INP: respuesta a la interacción",
                  "CLS: estabilidad visual",
                  "Optimización de imágenes",
                  "Minificación de código"
                ],
                impact: "Velocidad que se nota"
              },
              {
                icon: Smartphone,
                title: "Mobile-First Design",
                description: "Optimización completa para dispositivos móviles.",
                elements: [
                  "Diseño responsive perfecto",
                  "Touch targets de 44px mínimo",
                  "Texto legible sin zoom",
                  "Velocidad móvil optimizada",
                  "Texto y botones legibles"
                ],
                impact: "Que se vea bien en el móvil"
              },
              {
                icon: Search,
                title: "SEO Técnico",
                description: "Aspectos técnicos fundamentales para SEO.",
                elements: [
                  "HTTPS y certificados SSL",
                  "Robots.txt optimizado",
                  "URLs limpias y descriptivas",
                  "404 errors corregidos",
                  "Páginas duplicadas revisadas"
                ],
                impact: "Base sólida para rankings"
              }
            ].map((element) => (
              <SolucionCard key={element.title}>
                <element.icon className="mb-4 h-12 w-12 text-primary" />
                <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  {element.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {element.description}
                </p>
                <div className="mb-4">
                  <h4 className="font-bold text-sm mb-2">
                    Elementos incluidos:
                  </h4>
                  <ul className="space-y-1 text-xs">
                    {element.elements.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-accent font-bold">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-sm font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                  Impacto: {element.impact}
                </div>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Technology */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Cómo{" "}
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            lo reviso
          </span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              tool: "Auditoría técnica de tu web",
              purpose: "Reviso tu web página a página",
              features: [
                "Títulos y descripciones",
                "Encabezados con orden",
                "Enlaces internos y rotos",
                "Datos estructurados"
              ]
            },
            {
              tool: "Velocidad y Core Web Vitals",
              purpose: "Que cargue bien también en el móvil",
              features: [
                "Carga del contenido principal",
                "Respuesta a la interacción",
                "Estabilidad visual",
                "Imágenes y fuentes"
              ]
            },
            {
              tool: "Sitemap e indexación",
              purpose: "Que Google indexe lo que debe indexar",
              features: [
                "Sitemap actualizado",
                "Páginas que deben indexarse",
                "Errores de rastreo",
                "Páginas duplicadas"
              ]
            },
            {
              tool: "Estructura y enlaces",
              purpose: "Que se llegue a todo en pocos clics",
              features: [
                "Menús claros",
                "Páginas huérfanas",
                "Redirecciones limpias",
                "Textos de enlace claros"
              ]
            }
          ].map((tool) => (
            <SolucionCard key={tool.tool}>
              <h3 className="text-lg font-bold mb-2">{tool.tool}</h3>
              <p className="text-sm text-muted-foreground mb-3">
                {tool.purpose}
              </p>
              <ul className="space-y-1 text-xs">
                {tool.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="h-5 w-5 shrink-0 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Mi proceso de{" "}
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Optimización
          </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          Este es el recorrido de la optimización sobre una web que ya existe.{" "}
          <Link href="/proceso" className="text-primary underline">
            Ver mi proceso completo, en 6 fases
          </Link>
          .
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              num: "01",
              title: "Auditoría Técnica",
              desc: "Reviso tu web: velocidad, estructura, títulos y datos.",
            },
            {
              num: "02",
              title: "Plan de Optimización",
              desc: "Te digo qué corregir primero y qué puede esperar.",
            },
            {
              num: "03",
              title: "Implementación",
              desc: "Aplico las correcciones de títulos, estructura y velocidad en tu web.",
            },
            {
              num: "04",
              title: "Comprobación",
              desc: "Reviso el sitemap y la indexación tras publicar los cambios.",
            }
          ].map((step) => (
            <SolucionCard key={step.num}>
              <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground mb-3 text-sm">{step.desc}</p>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Precio base único (punto 12) */}
      <PrecioServicio
        titulo="Precio"
        precio={`${precios.seo.etiqueta} pago único`}
        resumen="Este trabajo no tiene tarifa aparte: forma parte de la auditoría y puesta a punto SEO, en un pago único."
        incluye={[
          "Auditoría técnica de tu web",
          "Títulos, descripciones y encabezados con orden",
          "Velocidad y Core Web Vitals",
          "Estructura de enlaces internos"
        ]}
        sube={[
          "Webs con muchas páginas o catálogo grande",
          `Seguimiento mensual opcional, ${precios.seoSeguimiento.etiqueta}`
        ]}
      />

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-webcode py-20 md:py-28">
        {/* Decoración de fondo con patrón */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.04),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.12),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.08),transparent_50%)]" />

        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="neon-cyan-title mb-6 text-3xl font-display font-bold md:text-5xl lg:text-6xl">
            ¿Listo para Optimizar tu Web?
          </h2>
          <p className="mb-8 text-lg font-sans md:text-xl lg:text-2xl text-slate-600 dark:text-white/95">
            Cuéntame cómo está tu web y te preparo una propuesta de
            optimización on-page a medida.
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
            <Link href="/contacto">Solicitar Auditoría On-Page</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

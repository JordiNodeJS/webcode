import type { Metadata } from "next";
import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { Button } from "@/components/ui/button";
import { MultipleOffersSchema } from "@/components/seo/MultipleOffersSchema";

export const metadata: Metadata = {
  title: "SEO técnico | WEBCODE",
  description:
    "SEO técnico para tu web: velocidad, estructura, enlaces internos y datos claros para que Google la entienda y la posicione.",
  openGraph: {
    title: "SEO técnico | WEBCODE",
    description:
      "SEO técnico: velocidad, estructura y que Google entienda tu web."
  }
};

export default function SeoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--accent-rgb)_/_0.03),rgb(var(--primary-rgb)_/_0.03),rgb(var(--secondary-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--accent-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--accent-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--accent-rgb)_/_0.10),rgb(var(--primary-rgb)_/_0.10),rgb(var(--secondary-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-accent/20 to-primary/20 dark:from-accent/30 dark:to-primary/30 text-accent dark:text-accent font-bold uppercase text-sm tracking-wider rounded-full border border-accent/30">
              SEO
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Aparece en Google y{" "}
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Consigue Más Clientes
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Hago SEO técnico: dejo tu web rápida, bien estructurada y
              clara para Google. No vendo anuncios ni publico contenidos por ti.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Auditoría SEO Gratis</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-accent/10 hover:to-primary/10 transition-all duration-300"
              >
                <Link href="/faqs#casos-exito">Ver Casos de Éxito</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
          ¿Te Suenan Estos{" "}
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Problemas?
          </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          Sé lo frustrante que es invertir en una web y que nadie la
          encuentre.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              problem: "❌ No apareces en Google",
              solution: "✅ Te dejo la web lista para que Google la entienda y la posicione"
            },
            {
              problem: "❌ Tus competidores te superan",
              solution: "✅ Reviso qué falla en tu web y lo corrijo"
            },
            {
              problem: "❌ Tu web tarda en cargar",
              solution: "✅ Trabajo la velocidad y los Core Web Vitals"
            },
            {
              problem: "❌ No sabes qué está funcionando",
              solution: "✅ Te dejo Search Console configurado y te explico qué mirar"
            }
          ].map((item) => (
            <SolucionCard key={item.problem} hover={false}>
              <div className="text-lg font-bold mb-2 text-muted-foreground">
                {item.problem}
              </div>
              <div className="text-lg font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {item.solution}
              </div>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-gradient-to-br from-secondary/5 to-primary/5 dark:from-secondary/10 dark:to-primary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            El SEO que hago
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "SEO On-Page",
                description:
                  "Optimización técnica completa de tu web para motores de búsqueda.",
                features: [
                  "Optimización de contenidos",
                  "Meta tags y estructura",
                  "Velocidad de carga",
                  "Core Web Vitals"
                ],
                link: "/soluciones/seo/on-page",
                tag: "optimización técnica"
              },
              {
                icon: "🔗",
                title: "Enlaces y estructura",
                description:
                  "Enlaces internos, redirecciones y arquitectura para que Google recorra tu web sin perderse. No compro enlaces.",
                features: [
                  "Enlaces internos",
                  "Páginas huérfanas",
                  "Redirecciones y enlaces rotos",
                  "Sitemap e indexación"
                ],
                link: "/soluciones/seo/off-page",
                tag: "seo técnico"
              },
              {
                icon: "📍",
                title: "SEO Local",
                description:
                  "Posicionamiento en Google Maps y búsquedas locales.",
                features: [
                  "Datos de Google Business correctos",
                  "Datos estructurados locales",
                  "Títulos con tu zona",
                  "Horarios y contacto coherentes"
                ],
                link: "/soluciones/seo/local"
              },
              {
                icon: "✍️",
                title: "Velocidad y Core Web Vitals",
                description:
                  "Que tu web cargue rápido también en el móvil de tus clientes.",
                features: [
                  "Imágenes y fuentes",
                  "JavaScript que sobra",
                  "Core Web Vitals",
                  "Caché y entrega"
                ]
              },
              {
                icon: "📊",
                title: "Search Console e indexación",
                description:
                  "Configuro la medición y reviso que Google indexe lo que debe indexar.",
                features: [
                  "Search Console",
                  "Sitemap",
                  "Errores de rastreo",
                  "Páginas indexadas"
                ]
              },
              {
                icon: "🔍",
                title: "Títulos y datos estructurados",
                description:
                  "Títulos, descripciones y datos que Google entiende sin adivinar.",
                features: [
                  "Títulos y meta descripciones",
                  "Encabezados con orden",
                  "Datos estructurados",
                  "Open Graph"
                ]
              }
            ].map((service) => {
              // Solo las tarjetas con página real se envuelven en <Link>;
              // las demás quedan como texto, sin enlace a "#".
              const cardContent = (
                <>
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                    {service.tag && (
                      <span className="px-3 py-1 text-xs font-bold bg-gradient-to-r from-secondary/20 to-accent/20 text-secondary dark:text-accent rounded-full border border-secondary/30 dark:border-accent/30">
                        {service.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2 text-sm">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="text-accent font-bold">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </>
              );
              return (
                <SolucionCard key={service.title}>
                  {service.link ? (
                    <Link href={service.link}>{cardContent}</Link>
                  ) : (
                    cardContent
                  )}
                </SolucionCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            Cómo trabajo el SEO
          </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          Este es el recorrido del trabajo SEO sobre una web que ya existe. Si hay que hacer la web de nuevo, sigo mi proceso habitual.{" "}
          <Link href="/proceso" className="text-primary underline">
            Ver mi proceso completo, en 6 fases
          </Link>
          .
        </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: "01",
                title: "Auditoría Inicial",
                desc: "Reviso tu web: velocidad, estructura, indexación y datos."
              },
              {
                num: "02",
                title: "Estrategia",
                desc: "Te digo qué corregir primero y qué puede esperar."
              },
              {
                num: "03",
                title: "Implementación",
                desc: "Aplico las correcciones técnicas en tu web."
              },
              {
                num: "04",
                title: "Revisión",
                desc: "Comprobamos en Search Console que Google recoge los cambios."
              }
            ].map((step) => (
              <SolucionCard key={step.num}>
                <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Planes de SEO
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "SEO Básico",
              price: "€600/mes",
              features: [
                "Optimización On-Page técnica",
                "Velocidad y Core Web Vitals",
                "Datos de Google Business",
                "Search Console configurado",
                "Soporte email"
              ]
            },
            {
              title: "SEO Profesional",
              price: "€1.200/mes",
              features: [
                "Todo lo de Básico",
                "Enlaces internos y estructura",
                "Datos estructurados",
                "Revisión de indexación",
                "Soporte prioritario",
                "Call mensual"
              ]
            },
            {
              title: "SEO Enterprise",
              price: "Personalizado",
              features: [
                "Todo lo de Profesional",
                "Varias ubicaciones o catálogo grande",
                "Revisión técnica completa",
                "Seguimiento de indexación"
              ]
            }
          ].map((plan) => (
            <SolucionCard key={plan.title}>
              <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
              <div className="text-3xl font-bold mb-6 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {plan.price}
              </div>
              <ul className="space-y-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-accent font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </SolucionCard>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-12 max-w-2xl mx-auto">
          Contratos flexibles. Sin permanencia. Cancela cuando quieras.
        </p>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-webcode py-20 md:py-28">
        {/* Decoración de fondo con patrón */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.04),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.12),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.08),transparent_50%)]" />

        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="neon-cyan-title mb-6 text-3xl font-display font-bold md:text-5xl lg:text-6xl">
            ¿Listo para Aparecer en Google?
          </h2>
          <p className="mb-8 text-lg font-sans md:text-xl lg:text-2xl text-slate-600 dark:text-white/95">
            Solicita tu auditoría SEO gratuita y descubre cómo mejorar tu
            posicionamiento.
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
            <Link href="/contacto">Solicitar Auditoría Gratis</Link>
          </Button>
        </div>
      </section>

      {/* Structured Data for SEO Services */}
      <MultipleOffersSchema
        serviceName="Servicios de SEO"
        serviceDescription="SEO técnico: velocidad, estructura, enlaces internos y datos claros para que Google entienda tu web y la posicione."
        offers={[
          {
            name: "SEO Básico",
            description:
              "Optimización On-Page técnica, velocidad, datos de Google Business, Search Console configurado, soporte email",
            price: "600",
            category: "SEO Básico"
          },
          {
            name: "SEO Profesional",
            description:
              "Todo lo de Básico, enlaces internos y estructura, datos estructurados, revisión de indexación, soporte prioritario, call mensual",
            price: "1200",
            category: "SEO Profesional"
          },
          {
            name: "SEO Enterprise",
            description:
              "Todo lo de Profesional, varias ubicaciones o catálogo grande, revisión técnica completa, seguimiento de indexación",
            price: "0", // Personalizado
            category: "SEO Enterprise"
          }
        ]}
      />
    </div>
  );
}

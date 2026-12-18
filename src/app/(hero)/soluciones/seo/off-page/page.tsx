import type { Metadata } from "next";
import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Enlaces internos y estructura | WEBCODE",
  description:
    "SEO técnico de enlaces: enlaces internos, redirecciones, páginas huérfanas y sitemap para que Google recorra tu web sin perderse. No compro enlaces.",
  openGraph: {
    title: "Enlaces internos y estructura | WEBCODE",
    description:
      "Enlaces internos, redirecciones y estructura clara para que Google entienda tu web."
  }
};

export default function SeoOffPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--accent-rgb)_/_0.03),rgb(var(--primary-rgb)_/_0.03),rgb(var(--secondary-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--accent-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--accent-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--accent-rgb)_/_0.10),rgb(var(--primary-rgb)_/_0.10),rgb(var(--secondary-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-accent/20 to-primary/20 dark:from-accent/30 dark:to-primary/30 text-accent dark:text-accent font-bold uppercase text-sm tracking-wider rounded-full border border-accent/30">
              SEO técnico
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Enlaces internos y{" "}
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                estructura clara
              </span>{" "}
              para que Google no se pierda
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Trabajo los enlaces de tu propia web: que cada página importante
              se encuentre, que no haya enlaces rotos ni callejones sin salida.
              No compro enlaces ni hago guest posting.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Revisar mi web</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-accent/10 hover:to-primary/10 transition-all duration-300"
              >
                <Link href="/soluciones/seo">Ver el SEO que hago</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why internal linking matters */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
          ¿Por qué importan los{" "}
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            enlaces de tu web
          </span>
          ?
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-3xl mx-auto">
          Google descubre tus páginas siguiendo enlaces. Si una página no está
          enlazada desde ningún sitio, o los enlaces apuntan a direcciones que
          ya no existen, esa página se queda fuera aunque sea importante.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: "🧭",
              title: "Páginas que se encuentran",
              description:
                "Cada servicio y cada producto enlazados desde donde tiene sentido llegar a ellos.",
              impact: "Nada importante escondido"
            },
            {
              icon: "🚫",
              title: "Sin páginas huérfanas",
              description:
                "Detecto las páginas que existen pero no reciben ningún enlace interno.",
              impact: "Todo tu catálogo visible"
            },
            {
              icon: "🔀",
              title: "Redirecciones limpias",
              description:
                "Si una dirección cambió, la antigua lleva a la nueva sin cadenas ni errores.",
              impact: "Sin callejones sin salida"
            },
            {
              icon: "🗺️",
              title: "Sitemap coherente",
              description:
                "El sitemap lista las páginas que quieres en Google, y solo esas.",
              impact: "Indexación ordenada"
            },
            {
              icon: "🏷️",
              title: "Textos de enlace claros",
              description:
                "El texto de cada enlace dice a dónde lleva, para tus clientes y para Google.",
              impact: "Se entiende sin adivinar"
            },
            {
              icon: "🔁",
              title: "Migraciones sin perder páginas",
              description:
                "Al rehacer una web, las direcciones antiguas se redirigen a las nuevas.",
              impact: "No pierdes lo posicionado"
            }
          ].map((benefit) => (
            <SolucionCard key={benefit.title}>
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground mb-4 text-sm">
                {benefit.description}
              </p>
              <div className="text-sm font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {benefit.impact}
              </div>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* What I check */}
      <section className="bg-gradient-to-br from-secondary/5 to-primary/5 dark:from-secondary/10 dark:to-primary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            Lo que{" "}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              reviso y corrijo
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                strategy: "Arquitectura de la web",
                description:
                  "Cómo se ordenan servicios, productos y páginas para que se llegue a todo en pocos clics.",
                process: [
                  "Mapa de páginas actual",
                  "Profundidad de cada página",
                  "Menús y migas de pan",
                  "Enlaces entre servicios y productos"
                ],
                results: "Estructura que se entiende"
              },
              {
                strategy: "Enlaces rotos y redirecciones",
                description:
                  "Enlaces que dan error y redirecciones en cadena que hacen perder tiempo a Google y a tus clientes.",
                process: [
                  "Rastreo completo de la web",
                  "Errores 404 internos",
                  "Cadenas de redirecciones",
                  "Corrección en el origen"
                ],
                results: "Cero enlaces internos rotos"
              },
              {
                strategy: "Indexación y sitemap",
                description:
                  "Que Google indexe las páginas que venden y deje fuera las que no deben salir.",
                process: [
                  "Revisión en Search Console",
                  "Sitemap actualizado",
                  "Etiquetas canonical",
                  "Páginas duplicadas"
                ],
                results: "Lo importante, indexado"
              },
              {
                strategy: "Enlaces que ya tienes",
                description:
                  "Si otras webs enlazan a direcciones tuyas antiguas, que esos enlaces sigan llegando a buen puerto.",
                process: [
                  "Direcciones antiguas con enlaces",
                  "Redirección a la página equivalente",
                  "Comprobación tras el cambio",
                  "Sin comprar enlaces nuevos"
                ],
                results: "No pierdes los que ya tienes"
              }
            ].map((strategy) => (
              <SolucionCard key={strategy.strategy}>
                <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  {strategy.strategy}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {strategy.description}
                </p>
                <div className="mb-4">
                  <h4 className="font-bold text-sm mb-2">Proceso:</h4>
                  <ul className="space-y-1 text-xs">
                    {strategy.process.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <span className="text-accent font-bold">→</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-sm font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                  Resultado: {strategy.results}
                </div>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Mi proceso de{" "}
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            revisión de enlaces
          </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          Este es el recorrido del trabajo de enlaces sobre una web que ya existe.{" "}
          <Link href="/proceso" className="text-primary underline">
            Ver mi proceso completo, en 6 fases
          </Link>
          .
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              num: "01",
              title: "Rastreo de la web",
              desc: "Recorro tu web como lo hace Google y anoto enlaces rotos, huérfanas y redirecciones.",
              duration: "Primera revisión"
            },
            {
              num: "02",
              title: "Mapa de correcciones",
              desc: "Te digo qué corregir primero: lo que afecta a tus páginas que venden.",
              duration: "Antes de tocar nada"
            },
            {
              num: "03",
              title: "Corrección",
              desc: "Arreglo enlaces, redirecciones, sitemap y canonical en tu web.",
              duration: "En tu código"
            },
            {
              num: "04",
              title: "Comprobación",
              desc: "Vuelvo a rastrear y revisamos en Search Console que Google recoge los cambios.",
              duration: "Tras publicar"
            }
          ].map((step) => (
            <SolucionCard key={step.num}>
              <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground mb-3 text-sm">{step.desc}</p>
              <div className="text-xs font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                {step.duration}
              </div>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gradient-to-br from-secondary/5 to-accent/5 dark:from-secondary/10 dark:to-accent/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            Planes de{" "}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              revisión técnica
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Revisión básica",
                price: "€800/mes",
                description: "Para webs pequeñas de negocio",
                features: [
                  "Rastreo completo de enlaces",
                  "Enlaces rotos corregidos",
                  "Sitemap revisado",
                  "Informe de correcciones",
                  "Soporte email"
                ],
                popular: false
              },
              {
                title: "Revisión profesional",
                price: "€1.500/mes",
                description: "Para catálogos y webs con muchas páginas",
                features: [
                  "Todo lo de básica",
                  "Arquitectura de enlaces internos",
                  "Redirecciones y canonical",
                  "Páginas huérfanas resueltas",
                  "Revisión de indexación",
                  "Soporte prioritario",
                  "Call mensual"
                ],
                popular: true
              },
              {
                title: "Revisión completa",
                price: "€2.800/mes",
                description: "Para webs grandes o migraciones",
                features: [
                  "Todo lo de profesional",
                  "Mapa de redirecciones de migración",
                  "Varias ubicaciones o idiomas",
                  "Seguimiento en Search Console",
                  "Revisión tras cada publicación",
                  "Consultoría técnica"
                ],
                popular: false
              }
            ].map((plan) => (
              <SolucionCard
                key={plan.title}
                className={plan.popular ? "ring-2 ring-accent" : ""}
              >
                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-accent to-primary text-white px-4 py-1 rounded-full text-sm font-bold">
                      Más Popular
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2 mt-4">{plan.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.description}
                </p>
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

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              También hago revisiones puntuales de enlaces e indexación, sin
              permanencia.
            </p>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-accent/10 hover:to-primary/10 transition-all duration-300"
            >
              <Link href="/contacto">Consultar una revisión puntual</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-webcode py-20 md:py-28">
        {/* Decoración de fondo con patrón */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.04),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.12),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.08),transparent_50%)]" />

        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="neon-cyan-title mb-6 text-3xl font-display font-bold md:text-5xl lg:text-6xl">
            ¿Google se pierde en tu web?
          </h2>
          <p className="mb-8 text-lg font-sans md:text-xl lg:text-2xl text-slate-600 dark:text-white/95">
            Cuéntame qué vendes y reviso si tus páginas importantes se
            encuentran y se indexan como deben.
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
            <Link href="/contacto">Solicitar revisión de enlaces</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Consultoría Tecnológica | WEBCODE",
  description:
    "Consultoría técnica en primera persona: arquitectura de tu web o tienda, procesos de pedidos y decisiones tecnológicas sin intermediarios.",
  openGraph: {
    title: "Consultoría Tecnológica | WEBCODE",
    description:
      "Consultoría técnica directa con quien desarrolla: arquitectura, procesos y decisiones sin humo."
  }
};

export default function ConsultingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.03),rgb(var(--accent-rgb)_/_0.03),rgb(var(--secondary-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.10),rgb(var(--accent-rgb)_/_0.10),rgb(var(--secondary-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-primary/20 to-accent/20 dark:from-primary/30 dark:to-accent/30 text-primary dark:text-primary font-bold uppercase text-sm tracking-wider rounded-full border border-primary/30">
              Consultoría Tech
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Pongo tu{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                tecnología
              </span>{" "}
              a trabajar para tu negocio
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Soy el único desarrollador detrás de webcode. Te ayudo a decidir
              qué construir, con qué y en qué orden, hablando directamente conmigo.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Consulta Inicial Gratis</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 transition-all duration-300"
              >
                <Link href="/blog">Ver Casos de Éxito</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Áreas de{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Consultoría
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: "🏗️",
              title: "Arquitectura de Software",
              description:
                "Diseño la arquitectura técnica de tu web, tu tienda o tu aplicación de pedidos.",
              features: [
                "Revisión de lo que ya tienes",
                "Diseño pensado para crecer",
                "Catálogo, pedidos y envíos",
                "Alojamiento y despliegue",
                "APIs e integraciones",
                "Documentación técnica"
              ]
            },
            {
              icon: "🚀",
              title: "Digitalizar tu negocio",
              description: "Paso tu forma de trabajar a la web sin complicarte la vida.",
              features: [
                "Diagnóstico de tu situación",
                "Plan por pasos, sin parar tu negocio",
                "Selección de tecnologías",
                "Formación para que lo uses tú",
                "Qué medir y qué no",
                "Sin herramientas que no necesites"
              ]
            },
            {
              icon: "⚡",
              title: "Optimización de Procesos",
              description:
                "Automatizo lo repetitivo: pedidos, avisos y envíos.",
              features: [
                "Análisis de tu proceso actual",
                "Dónde se pierde tiempo",
                "Automatización de avisos y pedidos",
                "Integración de herramientas",
                "Despliegues sin sustos",
                "Monitorización y alertas"
              ]
            },
            {
              icon: "👨‍💼",
              title: "Acompañamiento técnico",
              description: "Un técnico de cabecera, sin equipo ni intermediarios: hablas conmigo.",
              features: [
                "Decisiones tecnológicas",
                "Revisión de presupuestos de terceros",
                "Plan de producto por pasos",
                "Revisión de código",
                "Qué construir y qué no",
                "Costes claros antes de empezar"
              ]
            }
          ].map((service) => (
            <SolucionCard key={service.title}>
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4">
                {service.description}
              </p>
              <ul className="space-y-2 text-sm">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Why Hire Us */}
      <section className="bg-gradient-to-br from-accent/5 to-primary/5 dark:from-accent/10 dark:to-primary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Por qué trabajar conmigo
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
            Trato directo con quien diseña, programa y mantiene tu web.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "💡",
                title: "Experiencia Real",
                description:
                  "Más de 5 años construyendo webs y tiendas para negocios reales."
              },
              {
                icon: "🎯",
                title: "Foco en resultados",
                description:
                  "No solo te recomiendo: lo construyo y lo dejo funcionando."
              },
              {
                icon: "🤝",
                title: "Sin humo",
                description:
                  "Nada de presentaciones vacías: trabajo sobre tu web y tu negocio."
              },
              {
                icon: "⚙️",
                title: "Tecnología actual",
                description:
                  "Trabajo con tecnología actual y mantenible, sin atarte a mí."
              },
              {
                icon: "📈",
                title: "Pensado para crecer",
                description:
                  "Diseño soluciones que crecen contigo, sin rehacerlo todo."
              },
              {
                icon: "💰",
                title: "Cuentas claras",
                description:
                  "Te digo qué cuesta cada paso y qué obtienes a cambio, antes de empezar."
              }
            ].map((reason) => (
              <SolucionCard key={reason.title} hover={false}>
                <div className="text-4xl mb-3 text-center">{reason.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-center">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm text-center">
                  {reason.description}
                </p>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Cómo trabajo la consultoría
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          Este es el recorrido de una consultoría. Si el proyecto acaba en una web nueva, sigo mi proceso habitual.{" "}
          <Link href="/proceso" className="text-primary underline">
            Ver mi proceso completo, en 6 fases
          </Link>
          .
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              num: "01",
              title: "Discovery",
              desc: "Entiendo tu negocio, lo que ya tienes y qué quieres conseguir."
            },
            {
              num: "02",
              title: "Diagnóstico",
              desc: "Revisión completa: mejoras rápidas y problemas de fondo."
            },
            {
              num: "03",
              title: "Roadmap",
              desc: "Plan de acción priorizado, con plazos y costes."
            },
            {
              num: "04",
              title: "Ejecución",
              desc: "Lo implemento yo, hablando directamente contigo. Sin intermediarios."
            }
          ].map((step) => (
            <SolucionCard key={step.num}>
              <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.desc}</p>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-gradient-to-br from-secondary/5 to-accent/5 dark:from-secondary/10 dark:to-accent/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            Casos de Uso Típicos
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                scenario: "Comercio de barrio",
                challenge: "Quieres vender online y no sabes por dónde empezar",
                solution:
                  "Te ayudo a decidir qué necesitas de verdad: catálogo, pagos y envíos, sin pagar de más."
              },
              {
                scenario: "Cooperativa o productor local",
                challenge: "Vendes desde tu comarca y los pedidos te desbordan",
                solution:
                  "Diseño la tienda y el proceso de pedidos y envíos a tu medida, sin parar tu negocio."
              },
              {
                scenario: "Artista o artesano",
                challenge: "Tu obra merece una web a su altura, no una plantilla",
                solution:
                  "Una web rápida y cuidada para mostrar tu trabajo y venderlo si quieres."
              },
              {
                scenario: "Web que se ha quedado vieja",
                challenge: "Tu web actual es lenta, difícil de actualizar o no vende",
                solution:
                  "Reviso qué se puede aprovechar y qué conviene rehacer, con costes claros."
              }
            ].map((useCase) => (
              <SolucionCard key={useCase.scenario}>
                <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {useCase.scenario}
                </h3>
                <div className="mb-3">
                  <span className="font-semibold text-sm text-muted-foreground">
                    Reto:
                  </span>{" "}
                  <span className="text-sm">{useCase.challenge}</span>
                </div>
                <div>
                  <span className="font-semibold text-sm text-primary">
                    Solución:
                  </span>{" "}
                  <span className="text-sm">{useCase.solution}</span>
                </div>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Modalidades de Trabajo
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              title: "Proyecto Puntual",
              description: "Auditoría o consultoría específica",
              price: "€3.000 - €10.000",
              features: [
                "Alcance definido",
                "Entregable final (informe + roadmap)",
                "1-2 semanas de trabajo",
                "Ideal para diagnóstico"
              ]
            },
            {
              title: "Retainer Mensual",
              description: "Acompañamiento técnico continuado",
              price: "€2.500 - €6.000/mes",
              features: [
                "Disponibilidad continuada",
                "Estrategia + ejecución",
                "Calls semanales",
                "Soporte técnico permanente"
              ]
            },
          ].map((option) => (
            <SolucionCard key={option.title}>
              <h3 className="text-2xl font-bold mb-2">{option.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {option.description}
              </p>
              <div className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {option.price}
              </div>
              <ul className="space-y-2 text-sm">
                {option.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-webcode py-20 md:py-28">
        {/* Decoración de fondo con patrón */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.04),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.12),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.08),transparent_50%)]" />

        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-white mb-6 text-3xl font-display font-bold md:text-5xl lg:text-6xl dark:neon-cyan-title">
            ¿Hablamos de tu proyecto técnico?
          </h2>
          <p className="mb-8 text-lg font-sans md:text-xl lg:text-2xl text-slate-600 dark:text-white/95">
            Primera llamada sin compromiso. Me cuentas qué necesitas y te digo si puedo ayudarte.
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
            <Link href="/contacto">Pedir una llamada</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { PrecioServicio } from "@/components/soluciones/PrecioServicio";
import { precios } from "@/lib/precios";
import { Button } from "@/components/ui/button";
import { BarChart3, Check, ClipboardList, Map, MapPin, Search, Smartphone, Star, Store, Target, CheckCircle} from "@/lib/icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://webcode.es/soluciones/seo/local"
  },
  title: "SEO local técnico | WEBCODE",
  description:
    "SEO local técnico: datos locales correctos y coherentes en tu web con tu ficha, para que te encuentren cerca de ti.",
  openGraph: {
    title: "SEO local técnico | WEBCODE",
    description:
      "Datos locales correctos y coherentes en tu web con tu ficha.",
    images: [
      {
        url: "https://webcode.es/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SEO local técnico | WEBCODE",
        type: "image/png"
      }
    ]
  }
};

export default function SeoLocalPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--secondary-rgb)_/_0.03),rgb(var(--primary-rgb)_/_0.03),rgb(var(--accent-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--secondary-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--secondary-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--secondary-rgb)_/_0.10),rgb(var(--primary-rgb)_/_0.10),rgb(var(--accent-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-secondary/20 to-primary/20 dark:from-secondary/30 dark:to-primary/30 text-secondary dark:text-secondary font-bold text-sm tracking-wider rounded-full border border-secondary/30">
              SEO Local
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Datos locales correctos y{" "}
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                coherentes con tu ficha
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Dejo tus datos locales correctos y coherentes en tu web con tu
              ficha, para que te encuentren cuando buscan tu servicio cerca de
              casa.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-secondary to-primary hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Revisar mis datos locales</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-secondary/10 hover:to-primary/10 transition-all duration-300"
              >
                <Link href="/faqs#seo-local">Ver Preguntas Frecuentes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why SEO Local Matters */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
          ¿Por Qué es Importante el{" "}
          <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            SEO Local?
          </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-3xl mx-auto">
          Cuando alguien busca tu servicio cerca de casa, tu web y tu ficha
          tienen que decir lo mismo: dónde estás, cuándo abres y cómo
          contactarte.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Smartphone,
              title: "Búsquedas desde el móvil",
              description:
                "Quien busca cerca de casa suele hacerlo desde el móvil: tu teléfono y tu dirección tienen que verse y pulsarse sin esfuerzo"
            },
            {
              icon: MapPin,
              title: "Tu ficha y tu web",
              description:
                "Si tu ficha dice una cosa y tu web otra, Google y tus clientes se quedan con la duda"
            },
            {
              icon: Target,
              title: "Clientes de tu zona",
              description:
                "Datos claros de zona, horarios y contacto ayudan a que te elijan a ti y no al de al lado"
            }
          ].map((item) => (
            <SolucionCard key={item.title}>
              <item.icon className="mb-4 h-12 w-12 text-primary" />
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Problemas que resuelvo
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
            ¿Tu negocio local no aparece cuando debería? Reviso qué falla.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                problem: "Tus datos locales no cuadran",
                solution: "Datos correctos y coherentes en tu web con tu ficha"
              },
              {
                problem: "Tus competidores aparecen primero",
                solution:
                  "Reviso tu web y tus datos locales y corrijo lo que falla"
              },
              {
                problem: "Tu ficha dice una cosa y tu web otra",
                solution:
                  "Nombre, dirección y teléfono coherentes en todas partes"
              },
              {
                problem: "Información inconsistente online",
                solution: "Datos coherentes en tu web con tu ficha"
              },
              {
                problem: "No sabes qué buscan tus clientes",
                solution: "Títulos con tu servicio y tu zona"
              },
              {
                problem: "Horarios o teléfono distintos según dónde se mire",
                solution: "Unifico tus datos en tu web con tu ficha"
              }
            ].map((item) => (
              <SolucionCard key={item.problem} hover={false}>
                <div className="text-lg font-bold mb-2 text-muted-foreground">
                  {item.problem}
                </div>
                <div className="text-lg font-bold flex items-start gap-2">
                  <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">{item.solution}</span>
                </div>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          El SEO local que hago
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: Store,
              title: "Coherencia con tu ficha",
              description:
                "Reviso que los datos de tu web coincidan con los de tu ficha.",
              features: [
                "Nombre, dirección y teléfono coherentes",
                "Horarios y contacto correctos en tu web",
                "Zona de servicio clara",
                "Datos sin contradicciones",
                "Contacto visible y pulsable"
              ]
            },
            {
              icon: Star,
              title: "Datos locales en tu web",
              description:
                "Que tu web diga lo mismo que tu ficha, en un formato que Google entiende.",
              features: [
                "Datos estructurados locales",
                "Dirección y horarios visibles",
                "Mapa y cómo llegar",
                "Teléfono pulsable en móvil",
                "Coherencia con tu ficha"
              ]
            },
            {
              icon: Search,
              title: "Títulos con tu zona",
              description:
                "Títulos y encabezados que dicen qué ofreces y dónde.",
              features: [
                "Tu servicio y tu zona en los títulos",
                "Servicio y zona claros",
                "Páginas por servicio",
                "Encabezados con orden",
                "Sitemap e indexación"
              ]
            },
            {
              icon: ClipboardList,
              title: "Optimización NAP",
              description:
                "Nombre, dirección y teléfono sin contradicciones en toda tu web.",
              features: [
                "Revisión de tus datos publicados",
                "Corrección de datos contradictorios",
                "Schema markup local",
                "Horarios coherentes",
                "Coherencia web y ficha"
              ]
            },
            {
              icon: Map,
              title: "SEO de Direcciones",
              description:
                "Optimización para búsquedas específicas de ubicación.",
              features: [
                "Páginas por ubicación si las necesitas",
                "Títulos con cada zona",
                "Enlaces internos entre zonas",
                "Datos estructurados por ubicación",
                "Sin páginas duplicadas"
              ]
            },
            {
              icon: BarChart3,
              title: "Sitemap e indexación",
              description:
                "Dejo el sitemap en orden y reviso que tus páginas se indexen.",
              features: [
                "Sitemap actualizado",
                "Páginas que deben indexarse",
                "Errores de indexación",
                "Datos estructurados locales",
                "Comprobación tras publicar"
              ]
            }
          ].map((service) => (
            <SolucionCard key={service.title}>
              <service.icon className="mb-4 h-12 w-12 text-primary" />
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4">
                {service.description}
              </p>
              <ul className="space-y-2 text-sm">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Case Study */}
      <section className="bg-gradient-to-br from-secondary/5 to-primary/5 dark:from-secondary/10 dark:to-primary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            Un caso real
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Case Study Details */}
            <SolucionCard className="bg-gradient-to-br from-secondary/10 to-primary/10 border-2 border-secondary/30">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-xl flex items-center justify-center text-2xl font-bold text-white">
                  MA
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1">MudanzasAndy.es</h3>
                  <p className="text-sm text-muted-foreground">
                    Empresa de mudanzas en Barcelona
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Negocio de mudanzas en Barcelona</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Web rápida hecha con Astro y TypeScript</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Datos de contacto claros y coherentes</span>
                  </li>
                </ul>
              </div>

              <Button asChild variant="outline" className="w-full">
                <a
                  href="https://mudanzasandy.es"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver Proyecto →
                </a>
              </Button>
            </SolucionCard>

            {/* SEO Local Process */}
            <SolucionCard>
              <h3 className="text-2xl font-bold mb-6">
                Mi proceso de SEO local
              </h3>
              <div className="space-y-6">
                {[
                  {
                    step: "01",
                    title: "Auditoría Local",
                    desc: "Reviso los datos locales de tu web y su coherencia con tu ficha."
                  },
                  {
                    step: "02",
                    title: "Coherencia con tu ficha",
                    desc: "Nombre, dirección, teléfono y horarios sin contradicciones."
                  },
                  {
                    step: "03",
                    title: "Datos en tu web",
                    desc: "Datos estructurados locales y contacto coherente con tu ficha."
                  },
                  {
                    step: "04",
                    title: "Títulos y zonas",
                    desc: "Títulos con tu servicio y tu zona, sin páginas duplicadas."
                  },
                  {
                    step: "05",
                    title: "Enlaces internos",
                    desc: "Que tus servicios se enlacen entre sí y se encuentren."
                  },
                  {
                    step: "06",
                    title: "Comprobación",
                    desc: "Compruebo el sitemap y la indexación tras publicar los cambios."
                  }
                ].map((step) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="text-2xl font-bold text-secondary/60 dark:text-secondary/40">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SolucionCard>
          </div>
        </div>
      </section>

      {/* Local SEO Checklist */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
          Checklist SEO Local
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          ¿Tu negocio cumple con todos los requisitos para aparecer en búsquedas
          locales?
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <SolucionCard>
            <h3 className="text-2xl font-bold mb-6 text-secondary">
              Datos coherentes con tu ficha
            </h3>
            <ul className="space-y-3">
              {[
                "Nombre correcto",
                "Dirección correcta",
                "Teléfono coherente",
                "Horarios correctos en tu web",
                "Zona de servicio clara",
                "Contacto visible y pulsable",
                "Mapa y cómo llegar",
                "Coherencia con tu ficha"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SolucionCard>

          <SolucionCard>
            <h3 className="text-2xl font-bold mb-6 text-primary">
              SEO Técnico Local
            </h3>
            <ul className="space-y-3">
              {[
                "Schema markup local",
                "Páginas de ubicación",
                "Optimización móvil",
                "Velocidad de carga",
                "Enlaces internos entre servicios",
                "Datos coherentes con tu ficha",
                "Títulos con tu zona",
                "Sitemap e indexación"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SolucionCard>
        </div>
      </section>

      {/* Precio base único (punto 12) */}
      <PrecioServicio
        titulo="Precio"
        precio={`${precios.seo.etiqueta} pago único`}
        resumen="El SEO local no tiene tarifa aparte: forma parte de la auditoría y puesta a punto SEO, en un pago único."
        incluye={[
          "Títulos con tu servicio y tu zona",
          "Datos locales coherentes en tu web",
          "Nombre, dirección y teléfono sin contradicciones",
          "Sitemap e indexación revisados"
        ]}
        sube={[
          "Varias ubicaciones",
          "Páginas por zona o servicio",
          `Seguimiento mensual opcional, ${precios.seoSeguimiento.etiqueta}`
        ]}
      />

      {/* FAQ Section */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Preguntas Frecuentes sobre SEO Local
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              question: "¿Cuánto tiempo tarda en verse resultados?",
              answer:
                "Los primeros resultados se ven en 2-4 semanas, pero los resultados significativos requieren 3-6 meses de trabajo constante."
            },
            {
              question: "¿Es necesario tener una tienda física?",
              answer:
                "No necesariamente. Los negocios de servicios pueden beneficiarse del SEO Local si atienden clientes en una zona específica."
            },
            {
              question: "¿Qué cuenta más: tu ficha o tu web?",
              answer:
                "Los dos cuentan: tu ficha con los datos correctos y tu web rápida y clara para Google."
            },
            {
              question: "¿Cómo se miden los resultados del SEO Local?",
              answer:
                "Reviso el sitemap y que tus páginas estén indexadas. Sin cifras inventadas."
            },
            {
              question: "¿Puedo hacer SEO Local para múltiples ubicaciones?",
              answer:
                "Sí. Si atiendes en varias zonas, lo ordenamos sin crear páginas duplicadas."
            },
            {
              question: "¿Publicas reseñas por mí?",
              answer:
                "No. Mi SEO es técnico: dejo tus datos y tu web correctos. Responder reseñas lo haces tú, que eres quien conoce a tus clientes."
            }
          ].map((faq) => (
            <SolucionCard key={faq.question} hover={false}>
              <h3 className="text-lg font-bold mb-3 text-secondary">
                {faq.question}
              </h3>
              <p className="text-muted-foreground">{faq.answer}</p>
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
          <h2 className="neon-cyan-title mb-6 text-3xl font-display font-bold md:text-5xl lg:text-6xl">
            ¿Tus datos locales cuadran?
          </h2>
          <p className="mb-8 text-lg font-sans md:text-xl lg:text-2xl text-slate-600 dark:text-white/95">
            Reviso que tu web y tu ficha digan lo mismo: nombre, dirección,
            teléfono y horarios.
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
            <Link href="/contacto">Solicitar Auditoría SEO Local</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

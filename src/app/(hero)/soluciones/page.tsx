import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, Euro, Handshake, Mail, MessageCircle, Target, Zap } from "@/lib/icons";
import {
  EyeFollowButton,
  SolucionCard,
  ImageCarousel
} from "@/components/soluciones";
import { AnimatedRocketIcon } from "@/components/soluciones/AnimatedRocketIcon";
import { Button } from "@/components/ui/button";
import { SplineBackgroundThemed } from "@/components/custom/SplineBackgroundThemed";
import { fasesProceso } from "@/lib/proceso";
import { notaPrecios, precios } from "@/lib/precios";
import { soporteIncluido } from "@/lib/garantia";
import { SPLINE_SCENES } from "@/lib/spline-paths";

export const metadata: Metadata = {
  title: "Soluciones Digitales | WEBCODE",
  description:
    "Desarrollo web, mantenimiento, tiendas online, landing pages, rediseño, reservas, SEO técnico y consultoría. Hago webs para tu negocio, desde tu barrio hasta donde vendas.",
  openGraph: {
    title: "Soluciones Digitales | WEBCODE",
    description:
      "Desarrollo web, mantenimiento, e-commerce, landing pages, rediseño, reservas, SEO técnico y consultoría para tu negocio."
  }
};

export default function ServicesIndexPage() {
  const solutions = [
    {
      slug: "web-development",
      precio: precios.desarrollo.etiqueta,
      icon: "Rocket",
      title: "Desarrollo Web",
      subtitle: "Sitios web profesionales",
      description:
        "Desarrollo web moderno con Next.js 16 y React 19. Páginas web corporativas, landing pages de alta conversión y aplicaciones web escalables.",
      highlights: [
        "Páginas web corporativas",
        "Landing pages de alta conversión",
        "Portfolios profesionales",
        "Aplicaciones web a medida"
      ],
      subservices: [
        "Páginas web corporativas",
        "Landing pages de conversión",
        "Portfolios profesionales",
        "Aplicaciones web escalables",
        "Webs institucionales",
        "Microsites y campañas"
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
      color: "primary"
    },
    {
      slug: "mantenimiento",
      precio: precios.mantenimiento.etiqueta,
      icon: "Wrench",
      title: "Mantenimiento",
      subtitle: "Tu web siempre funcionando",
      description:
        "Me encargo de que tu web siga rápida, segura y actualizada: copias de seguridad, actualizaciones y pequeños cambios sin que tengas que pelearte con la técnica.",
      highlights: [
        "Actualizaciones y seguridad",
        "Copias de seguridad",
        "Velocidad y rendimiento",
        "Pequeños cambios de contenido"
      ],
      subservices: [
        "Actualizaciones de seguridad",
        "Copias de seguridad",
        "Monitoreo automático de caídas",
        "Optimización de velocidad",
        "Cambios de contenido",
        "Soporte técnico directo conmigo"
      ],
      technologies: ["Next.js", "React", "Astro", "TypeScript"],
      color: "accent"
    },
    {
      slug: "e-commerce",
      precio: precios.ecommerce.etiqueta,
      icon: "ShoppingCart",
      title: "E-commerce",
      subtitle: "Tiendas online que venden",
      description:
        "Tiendas online a medida para vender tus productos: catálogo, pagos, pedidos y envíos, con el nivel de complejidad que necesite tu negocio.",
      highlights: [
        "Catálogo de productos",
        "Pagos integrados",
        "Gestión de pedidos",
        "Envíos y logística"
      ],
      subservices: [
        "Tienda a medida con Next.js",
        "Catálogo y fichas de producto",
        "Integración de pagos",
        "Gestión de inventario",
        "Pedidos y envíos",
        "Panel de administración"
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      color: "secondary"
    },
    {
      slug: "landing-pages",
      precio: precios.landing.etiqueta,
      icon: "Target",
      title: "Landing Pages",
      subtitle: "Una página, un objetivo",
      description:
        "Una página directa para presentar un producto, un servicio o una campaña y que quien llegue te escriba o te compre, sin rodeos.",
      highlights: [
        "Diseño enfocado en conversión",
        "Carga rápida en el móvil",
        "Formulario de contacto",
        "Medición de resultados"
      ],
      subservices: [
        "Página de campaña o producto",
        "Formulario de contacto",
        "Diseño mobile-first",
        "Velocidad de carga",
        "Analítica integrada",
        "SEO técnico básico"
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      color: "secondary"
    },
    {
      slug: "rediseno",
      precio: precios.rediseno.etiqueta,
      icon: "Sparkles",
      title: "Rediseño Web",
      subtitle: "Tu web vieja, como nueva",
      description:
        "Si tu web se ha quedado vieja, lenta o no se ve bien en el móvil, la rehago con tecnología actual cuidando que Google no pierda lo que ya te conoce.",
      highlights: [
        "Diseño actual y responsive",
        "Migración sin perder SEO",
        "Más velocidad",
        "Contenido reorganizado"
      ],
      subservices: [
        "Auditoría de tu web actual",
        "Nuevo diseño responsive",
        "Migración de contenidos",
        "Redirecciones y SEO técnico",
        "Optimización de rendimiento",
        "Formación para gestionarla"
      ],
      technologies: ["Next.js", "React", "Astro", "TypeScript"],
      color: "primary"
    },
    {
      slug: "reservas",
      precio: precios.reservas.etiqueta,
      icon: "Calendar",
      title: "Reservas y Citas",
      subtitle: "Tu agenda en la web",
      description:
        "Para peluquerías, consultas y negocios con cita: tus clientes reservan desde la web en los huecos que tú abras y tú recibes la agenda ordenada, con recordatorios automáticos.",
      highlights: [
        "Calendario online",
        "Recordatorios automáticos",
        "Gestión de servicios y horarios",
        "Pagos y depósitos si los necesitas"
      ],
      subservices: [
        "Reserva online de citas",
        "Recordatorios automáticos",
        "Servicios, horarios y profesionales",
        "Pagos y depósitos",
        "Panel de gestión",
        "Integración con tu web"
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      color: "accent"
    },
    {
      slug: "seo",
      precio: `${precios.seo.etiqueta} pago único`,
      icon: "Search",
      title: "SEO",
      subtitle: "Más visibilidad, más clientes",
      description:
        "SEO técnico: velocidad, estructura y datos claros para que Google entienda tu web y la posicione. Sin anuncios ni publicación de contenidos.",
      highlights: [
        "SEO técnico de tu web",
        "Velocidad y Core Web Vitals",
        "SEO local y Google Business",
        "Indexación en Search Console"
      ],
      subservices: [
        "SEO On-Page técnico",
        "Enlaces internos y estructura",
        "SEO Local (Google Business)",
        "Velocidad de carga",
        "Datos estructurados",
        "Search Console e indexación"
      ],
      technologies: [
        "Search Console",
        "Core Web Vitals",
        "Datos estructurados",
        "Sitemap"
      ],
      color: "accent"
    },
    {
      slug: "consulting",
      precio: precios.consultoria.etiqueta,
      icon: "Lightbulb",
      title: "Consultoría",
      subtitle: "Antes de construir, lo pensamos",
      description:
        "Si no sabes qué necesita tu negocio o tu web se ha quedado vieja, lo revisamos juntos y te digo qué haría yo, sin venderte humo.",
      highlights: [
        "Revisión de tu web actual",
        "Qué construir y qué no",
        "Digitalizar tu forma de trabajar",
        "Acompañamiento técnico"
      ],
      subservices: [
        "Revisión de tu web actual",
        "Arquitectura de software",
        "Digitalizar tu negocio",
        "Optimización de procesos",
        "Acompañamiento técnico",
        "Migración de sistemas"
      ],
      technologies: ["Next.js", "React", "Node.js", "Cloud Services"],
      color: "primary"
    }
  ] as const;

  return (
    <div className="min-h-screen">
      {/* Hero Section con Spline Background */}
      <section className="relative overflow-hidden min-h-screen flex items-center pt-24 pb-20 md:pb-32">
        {/* Capa 1: Escena 3D (z-0, fondo interactivo) - Solo en Hero Section */}
        <SplineBackgroundThemed
          darkScene={SPLINE_SCENES.MAIN}
          lightScene={SPLINE_SCENES.LIGHT_MODE}
          preset="BACKGROUND_RESPONSIVE"
          container="ABSOLUTE_FULLSCREEN"
          className="absolute inset-0 z-0"
          ariaLabel="Escena 3D interactiva de fondo mostrando soluciones digitales"
        />

        {/* Capa 2: Contenido (z-10, elementos interactivos individuales) */}
        <div className="container mx-auto max-w-6xl px-4 relative z-10 pointer-events-none">
          <div className="max-w-4xl pointer-events-auto">
            {/* Badge - Adaptativo a tema */}
            <div className="inline-block mb-6 px-6 py-2 bg-linear-to-r from-primary/50 to-secondary/50 text-white font-bold text-sm tracking-wider rounded-full border-2 border-primary/60 shadow-lg dark:from-primary/30 dark:to-secondary/30 dark:border-primary/40 dark:shadow-primary/20">
              Soluciones Digitales
            </div>

            {/* Título - Sin caja en light mode, igual que dark mode */}
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground dark:text-white drop-shadow-lg">
              Impulso tu negocio con{" "}
              <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                Tecnología
              </span>
            </h1>

            {/* Subtítulo - Sin caja en light mode, igual que dark mode */}
            <p className="text-xl md:text-2xl text-foreground/90 dark:text-white/90 mb-8 max-w-3xl drop-shadow-md">
              Hago webs para tu negocio, desde tu barrio hasta donde vendas.
              Esto es todo lo que puedo hacer por ti, sin intermediarios.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="relative z-10 container mx-auto max-w-6xl px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {solutions.map((solution) => (
            <SolucionCard key={solution.slug} className="h-full">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <AnimatedRocketIcon icon={solution.icon} slug={solution.slug} />
                <div className="flex-1">
                  <h2 className="text-3xl font-black mb-1">{solution.title}</h2>
                  <p
                    className={`text-sm font-bold tracking-wider text-${solution.color}`}
                  >
                    {solution.subtitle}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-4 text-lg">
                {solution.description}
              </p>

              <p className="text-2xl font-bold mb-6">{solution.precio}</p>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-muted-foreground tracking-wider mb-3">
                  Tecnologías
                </h4>
                <div className="flex flex-wrap gap-2">
                  {solution.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-muted/50 text-muted-foreground rounded-full border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Subservices */}
              <div className="mb-8">
                <h4 className="text-sm font-bold text-muted-foreground tracking-wider mb-3">
                  Servicios Incluidos
                </h4>
                <ul className="space-y-2">
                  {solution.subservices.slice(0, 4).map((service) => (
                    <li key={service} className="flex items-start gap-2">
                      <Check
                        className={`text-${solution.color} mt-0.5 h-4 w-4 shrink-0`}
                      />
                      <span className="text-sm font-medium text-foreground">
                        {service}
                      </span>
                    </li>
                  ))}
                  {solution.subservices.length > 4 && (
                    <li className="text-xs text-muted-foreground ml-4">
                      +{solution.subservices.length - 4} servicios más
                    </li>
                  )}
                </ul>
              </div>

              {/* CTA */}
              <Button
                asChild
                className={`w-full font-semibold text-lg bg-linear-to-r ${
                  solution.color === "secondary"
                    ? "from-secondary/70 via-secondary/60 to-secondary/50"
                    : solution.color === "accent"
                      ? "from-accent/70 via-accent/60 to-accent/50"
                      : "from-primary/70 via-primary/60 to-primary/50"
                } text-white hover:shadow-lg hover:shadow-${solution.color}/25 transition-all duration-300`}
              >
                <Link href={`/soluciones/${solution.slug}`}>
                  Ver {solution.title} →
                </Link>
              </Button>
            </SolucionCard>
          ))}
        </div>
        <p className="text-center text-muted-foreground mt-12">{notaPrecios}</p>
      </section>

      {/* Credentials & Case Study */}
      <section className="relative z-10 bg-linear-to-br from-primary/20 to-secondary/20 dark:from-primary/10 dark:to-secondary/10 py-20 border-y border-border/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Un caso real y{" "}
              <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                demos que puedes probar
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              MudanzasAndy es un cliente real; el resto son demos para que veas
              lo que puedo hacer para tu negocio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* MudanzasAndy Case Study - Consolidated */}
            <SolucionCard className="bg-linear-to-br from-primary/20 to-secondary/20 dark:from-primary/10 dark:to-secondary/10 border-2 border-primary/30">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-linear-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-2xl font-bold text-white shadow-md">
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
                {/* Image Preview */}
                <div className="relative w-full h-[250px] rounded-lg overflow-hidden">
                  <Image
                    src="/images/mudanzasandy-preview.webp"
                    alt="MudanzasAndy.es - Captura de pantalla del proyecto"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      VISTA PREVIA
                    </p>
                    <h4 className="text-sm font-bold text-foreground">
                      Diseño Profesional & Optimizado
                    </h4>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                    Stack Tecnológico
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["Astro", "TypeScript"].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>SEO Local optimizado</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>Formulario de contacto inteligente</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>Diseño responsive perfecto</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>Core Web Vitals & Accesibilidad WCAG</span>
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

            {/* Interior Design Project - Consolidated */}
            <SolucionCard className="bg-linear-to-br from-secondary/20 to-accent/20 dark:from-secondary/10 dark:to-accent/10 border-2 border-secondary/30">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-linear-to-br from-secondary to-accent rounded-xl flex items-center justify-center text-2xl font-bold text-white shadow-md">
                  ID
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1">
                    WebCode — Interior Design Landing
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Plantilla landing corporativa para estudio de interiorismo
                  </p>
                  <span className="mt-2 inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                    Demo, no es un cliente
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {/* Image Preview */}
                <div className="relative w-full h-[250px] rounded-lg overflow-hidden">
                  <Image
                    src="/images/interior-design.jpg"
                    alt="WebCode Interior Design Landing - Captura de pantalla del proyecto"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      VISTA PREVIA
                    </p>
                    <h4 className="text-sm font-bold text-foreground">
                      Diseño Moderno & Responsive
                    </h4>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  Plantilla de landing corporativa para un estudio de
                  interiorismo construida con Next.js y TypeScript. Muestra
                  portafolio, blog y contacto; diseño responsive y componentes
                  reutilizables para escalabilidad.
                </p>

                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                    Stack Tecnológico
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["Next.js 16", "TypeScript", "Bootstrap", "SCSS"].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-secondary/10 text-secondary rounded-full border border-secondary/30"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Portafolio de proyectos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Blog integrado</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Formulario de contacto</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Diseño Responsive & Componentes Reutilizables</span>
                  </li>
                </ul>
              </div>

              <Button asChild variant="outline" className="w-full">
                <a
                  href="https://interior-design.webcode.es/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver Demo →
                </a>
              </Button>
            </SolucionCard>

            {/* Luxury Hotel Project - Consolidated */}
            <SolucionCard className="bg-linear-to-br from-accent/20 to-primary/20 dark:from-accent/10 dark:to-primary/10 border-2 border-accent/30">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-linear-to-br from-accent to-primary rounded-xl flex items-center justify-center text-2xl font-bold text-white shadow-md">
                  LH
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1">
                    Luxury Hotel — Landing Hotel de Lujo
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Landing corporativa para hotel de lujo
                  </p>
                  <span className="mt-2 inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                    Demo, no es un cliente
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {/* Image Carousel */}
                <ImageCarousel
                  images={[
                    "/images/01-lux.webp",
                    "/images/02-lux.webp",
                    "/images/03-lux.webp",
                    "/images/04-lux.webp"
                  ]}
                  alt="Luxury Hotel - Landing Hotel de Lujo"
                />

                <p className="text-sm text-muted-foreground">
                  Landing corporativa para un hotel de lujo: diseño responsive,
                  formulario de reservas con validación, carruseles interactivos
                  y efectos glassmorphism listos para producción.
                </p>

                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                    Stack Tecnológico
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Next.js 16",
                      "React 19",
                      "TypeScript",
                      "Tailwind CSS",
                      "Embla Carousel",
                      "Lucide",
                      "pnpm"
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-full border border-accent/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-accent" />
                    <span>Diseño responsive</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-accent" />
                    <span>Formulario de reservas con validación</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-accent" />
                    <span>Carruseles interactivos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-accent" />
                    <span>Efectos glassmorphism</span>
                  </li>
                </ul>
              </div>

              <Button asChild variant="outline" className="w-full">
                <a
                  href="https://template-luxury-hotel.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver Demo →
                </a>
              </Button>
            </SolucionCard>

            {/* Decord Gallery Project - Consolidated */}
            <SolucionCard className="bg-linear-to-br from-primary/20 via-secondary/20 to-accent/20 dark:from-primary/10 dark:via-secondary/10 dark:to-accent/10 border-2 border-primary/30">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-linear-to-br from-primary via-secondary to-accent rounded-xl flex items-center justify-center text-2xl font-bold text-white shadow-md">
                  DG
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1">
                    Decord Gallery — Art Gallery Template
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Plantilla para galería de arte moderna
                  </p>
                  <span className="mt-2 inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                    Demo, no es un cliente
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {/* Image Carousel */}
                <ImageCarousel
                  images={[
                    "/images/decord/decord-home.webp",
                    "/images/decord/decord-gallery.webp",
                    "/images/decord/decord-events.webp",
                    "/images/decord/decord-about.webp"
                  ]}
                  alt="Decord Gallery - Art Gallery Template"
                />

                <p className="text-sm text-muted-foreground">
                  Plantilla completa para galería de arte moderna con múltiples
                  layouts de galería, gestión de eventos, blog integrado y
                  secciones de testimonios. Diseño responsive y optimizado para
                  mostrar obras de arte.
                </p>

                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                    Stack Tecnológico
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["HTML5", "CSS3", "JavaScript", "Bootstrap", "jQuery"].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/30"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>Múltiples layouts de galería</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>Gestión de eventos y exposiciones</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>Blog integrado</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>Diseño responsive y optimizado</span>
                  </li>
                </ul>
              </div>

              <Button asChild variant="outline" className="w-full">
                <a
                  href="https://decord.webcode.es/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver Demo →
                </a>
              </Button>
            </SolucionCard>

            {/* RSS Reader Antigravity - Modern RSS Reader */}
            <SolucionCard className="bg-linear-to-br from-secondary/20 via-primary/20 to-accent/20 dark:from-secondary/10 dark:via-primary/10 dark:to-accent/10 border-2 border-secondary/30">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-linear-to-br from-secondary via-primary to-accent rounded-xl flex items-center justify-center text-2xl font-bold text-white shadow-md">
                  RS
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1">
                    RSS Reader Antigravity — Modern RSS Reader
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Lector RSS moderno, offline y con scraping inteligente
                  </p>
                  <span className="mt-2 inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                    Demo, no es un cliente
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {/* Image Carousel */}
                <ImageCarousel
                  images={[
                    "/images/rss-reader/home-populated-light.webp",
                    "/images/rss-reader/article-view-light.webp",
                    "/images/rss-reader/article-view-dark.webp"
                  ]}
                  alt="RSS Reader Antigravity - Modern RSS Reader"
                />

                <p className="text-sm text-muted-foreground">
                  Lector RSS moderno con capacidades offline completas y
                  experiencia premium. Incluye scraping inteligente con Mozilla
                  Readability, +45 temas personalizables, optimización
                  automática de imágenes y soporte completo para modo oscuro.
                </p>

                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                    Stack Tecnológico
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Next.js 16",
                      "React 19",
                      "Tailwind CSS",
                      "TypeScript",
                      "IndexedDB",
                      "Sharp"
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-secondary/10 text-secondary rounded-full border border-secondary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Arquitectura Offline-First con IndexedDB</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Scraping híbrido con Mozilla Readability</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>+45 temas personalizables</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>Optimización automática de imágenes (WebP)</span>
                  </li>
                </ul>
              </div>

              <Button asChild variant="outline" className="w-full">
                <a
                  href="https://rss.webcode.es/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver Demo →
                </a>
              </Button>
            </SolucionCard>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative z-10 bg-linear-to-br from-accent/20 to-primary/20 dark:from-accent/10 dark:to-primary/10 py-20 border-y border-border/30">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            ¿Por Qué{" "}
            <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
              WEBCODE?
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "Tecnología Moderna",
                description:
                  "Next.js 16 + React 19, la base con la que programo tu web."
              },
              {
                icon: Target,
                title: "Resultados Medibles",
                description:
                  "Velocidad y estructura cuidadas, SEO técnico desde el primer día."
              },
              {
                icon: Euro,
                title: "Precio Transparente",
                description: "Sin sorpresas. Presupuestos claros y detallados."
              },
              {
                icon: Handshake,
                title: "Soporte incluido",
                description: soporteIncluido + "."
              }
            ].map((benefit) => (
              <SolucionCard key={benefit.title} className="text-center">
                <benefit.icon className="mb-3 h-12 w-12 text-primary" />
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview: las mismas 6 fases que en /proceso */}
      <section className="relative z-10 container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
          Cómo{" "}
          <span className="bg-linear-to-r from-secondary to-accent bg-clip-text text-transparent">
            trabajo
          </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          El mismo proceso de 6 fases en cada proyecto, de la primera
          conversación a la web publicada.{" "}
          <Link href="/proceso" className="text-primary underline">
            Ver el proceso completo
          </Link>
          .
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fasesProceso.map((fase) => (
            <SolucionCard key={fase.numero}>
              <div className="text-4xl font-bold text-secondary/30 dark:text-secondary/40 mb-3">
                {fase.numero}
              </div>
              <h3 className="text-xl font-bold mb-2">{fase.titulo}</h3>
              <p className="text-sm text-muted-foreground">
                {fase.descripcion}
              </p>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 container mx-auto max-w-6xl px-4 py-20">
        <div className="group relative">
          {/* Efecto de brillo de fondo en hover */}
          <div className="absolute -inset-1 bg-linear-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-20 blur-xl transition-all duration-700 rounded-2xl" />

          {/* Card principal con glassmorphism */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-primary/20 bg-card/90 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:border-primary/40 transition-all duration-500">
            {/* Animated gradient overlay - Must stay separate for animate-gradient-x (requires background-size: 200% 200%) */}
            <div className="absolute inset-0 bg-linear-to-r from-primary/15 via-secondary/15 to-accent/15 dark:from-primary/15 dark:via-secondary/15 dark:to-accent/15 animate-gradient-x opacity-50 rounded-2xl" />

            <div className="relative z-10 p-8 md:p-12 lg:p-16 text-center">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 mb-6 bg-primary/20 dark:bg-primary/30 text-primary dark:text-primary-foreground rounded-full text-sm font-semibold shadow-3d-sm ring-1 ring-primary/30">
                <MessageCircle className="mr-2 inline h-5 w-5" />Hablemos
              </div>

              {/* Title with gradient */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="text-gradient-webcode">
                  ¿Hablamos de tu Proyecto?
                </span>
              </h2>

              {/* Description */}
              <p className="text-lg md:text-xl text-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                Cuéntame qué necesitas y te envío un presupuesto
                personalizado. Sin compromiso.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  asChild
                  size="lg"
                  className="group relative bg-linear-to-r from-primary/70 via-secondary/60 to-primary/50 text-white font-semibold text-lg hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-1"
                >
                  <Link href="/contacto">
                    <Mail className="mr-2 inline h-5 w-5" />Solicitar Presupuesto
                    <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Button>

                <EyeFollowButton />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { Calendar, Lightbulb, MessageCircle, Rocket, Search, ShoppingCart, Sparkles, Target, Wrench } from "@/lib/icons";
import { useRef } from "react";
import { useAnimationContext } from "@/contexts/AnimationContext";
import { cn } from "@/lib/utils";
import { notaPrecios, precios } from "@/lib/precios";

// Única sección de servicios de la home: los 8 servicios, una tarjeta por
// destino y en el mismo orden de prioridad que el índice de soluciones y
// el pie (desarrollo, mantenimiento, e-commerce, landing, rediseño,
// reservas, SEO, consultoría). Institucionales no sale hasta que exista
// su página.
export function EnhancedServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { disableAnimationsForSection: _disableAnimationsForSection } =
    useAnimationContext();

  const services = [
    {
      id: 1,
      icon: Rocket,
      title: "Desarrollo Web",
      subtitle: "Sitios web profesionales",
      description:
        "Te hago la web de tu negocio a medida: para tu comercio de barrio, para vender tus productos o para mostrar tu obra si eres artista o artesano.",
      features: [
        "Páginas web corporativas",
        "Landing pages de alta conversión",
        "Portfolios profesionales",
        "Aplicaciones web a medida"
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
      precio: precios.desarrollo.etiqueta,
      color: "primary",
      href: "/soluciones/web-development"
    },
    {
      id: 2,
      icon: Wrench,
      title: "Mantenimiento",
      subtitle: "Tu web siempre funcionando",
      description:
        "Me encargo de que tu web siga rápida, segura y actualizada: copias de seguridad, actualizaciones y pequeños cambios sin que tengas que pelearte con la técnica.",
      features: [
        "Actualizaciones y seguridad",
        "Copias de seguridad",
        "Velocidad y rendimiento",
        "Pequeños cambios de contenido"
      ],
      technologies: ["Next.js", "React", "Astro", "TypeScript"],
      precio: precios.mantenimiento.etiqueta,
      color: "accent",
      href: "/soluciones/mantenimiento"
    },
    {
      id: 3,
      icon: ShoppingCart,
      title: "E-commerce",
      subtitle: "Tiendas online que venden",
      description:
        "Te monto tu tienda online a medida para vender tus productos: catálogo, pagos, pedidos y envíos, desde tu barrio hasta donde vendas.",
      features: [
        "Catálogo de productos",
        "Pagos integrados",
        "Gestión de pedidos",
        "Envíos y logística"
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      precio: precios.ecommerce.etiqueta,
      color: "secondary",
      href: "/soluciones/e-commerce"
    },
    {
      id: 4,
      icon: Target,
      title: "Landing Pages",
      subtitle: "Una página, un objetivo",
      description:
        "Una página directa para presentar un producto, un servicio o una campaña y que quien llegue te escriba o te compre, sin rodeos.",
      features: [
        "Diseño enfocado en conversión",
        "Carga rápida en el móvil",
        "Formulario de contacto",
        "Medición de resultados"
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      precio: precios.landing.etiqueta,
      color: "secondary",
      href: "/soluciones/landing-pages"
    },
    {
      id: 5,
      icon: Sparkles,
      title: "Rediseño Web",
      subtitle: "Tu web vieja, como nueva",
      description:
        "Si tu web se ha quedado vieja, lenta o no se ve bien en el móvil, la rehago con tecnología actual cuidando que Google no pierda lo que ya te conoce.",
      features: [
        "Diseño actual y responsive",
        "Migración sin perder SEO",
        "Más velocidad",
        "Contenido reorganizado"
      ],
      technologies: ["Next.js", "React", "Astro", "TypeScript"],
      precio: precios.rediseno.etiqueta,
      color: "primary",
      href: "/soluciones/rediseno"
    },
    {
      id: 6,
      icon: Calendar,
      title: "Reservas y Citas",
      subtitle: "Tu agenda en la web",
      description:
        "Para peluquerías, consultas y negocios con cita: tus clientes reservan desde la web en los huecos que tú abras y tú recibes la agenda ordenada, con recordatorios automáticos.",
      features: [
        "Calendario online",
        "Recordatorios automáticos",
        "Gestión de servicios y horarios",
        "Pagos y depósitos si los necesitas"
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      precio: precios.reservas.etiqueta,
      color: "accent",
      href: "/soluciones/reservas"
    },
    {
      id: 7,
      icon: Search,
      title: "SEO",
      subtitle: "Más visibilidad, más clientes",
      description:
        "SEO técnico: velocidad, estructura y datos claros para que Google entienda tu web y la posicione. Sin anuncios ni publicación de contenidos.",
      features: [
        "SEO técnico de tu web",
        "Velocidad y Core Web Vitals",
        "SEO local y Google Business",
        "Indexación en Search Console"
      ],
      technologies: [
        "Search Console",
        "Core Web Vitals",
        "Datos estructurados",
        "Sitemap"
      ],
      precio: `${precios.seo.etiqueta} pago único`,
      color: "accent",
      href: "/soluciones/seo"
    },
    {
      id: 8,
      icon: Lightbulb,
      title: "Consultoría",
      subtitle: "Antes de construir, lo pensamos",
      description:
        "Si no sabes qué necesita tu negocio o tu web se ha quedado vieja, lo revisamos juntos y te digo qué haría yo, sin venderte humo.",
      features: [
        "Revisión de tu web actual",
        "Qué construir y qué no",
        "Digitalizar tu forma de trabajar",
        "Acompañamiento técnico"
      ],
      technologies: ["Next.js", "React", "Node.js", "Cloud Services"],
      precio: precios.consultoria.etiqueta,
      color: "primary",
      href: "/soluciones/consulting"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return {
          bg: "bg-gradient-to-br from-primary/10 to-primary/5",
          border: "border-primary/20",
          icon: "bg-gradient-to-br from-primary to-primary/80",
          accent: "text-primary"
        };
      case "secondary":
        return {
          bg: "bg-gradient-to-br from-secondary/10 to-secondary/5",
          border: "border-secondary/20",
          icon: "bg-gradient-to-br from-secondary to-secondary/80",
          accent: "text-secondary"
        };
      case "accent":
        return {
          bg: "bg-gradient-to-br from-accent/10 to-accent/5",
          border: "border-accent/20",
          icon: "bg-gradient-to-br from-accent to-accent/80",
          accent: "text-accent"
        };
      default:
        return {
          bg: "bg-gradient-to-br from-primary/10 to-primary/5",
          border: "border-primary/20",
          icon: "bg-gradient-to-br from-primary to-primary/80",
          accent: "text-primary"
        };
    }
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8"
      data-animation-section="enhanced-services"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Servicios de Diseño Web
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Mis{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              servicios
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Llevo más de 5 años haciendo páginas web a medida. Hablas
            directamente conmigo, sin intermediarios: te hago una web pensada
            para tu negocio, desde la primera idea hasta que está publicada.
          </p>
          <p className="text-sm text-muted-foreground mt-4">{notaPrecios}</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => {
            const colors = getColorClasses(service.color);
            return (
              <div
                key={service.id}
                className={cn(
                  "group relative bg-card/50 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:shadow-3d-lg hover:-translate-y-2",
                  colors.bg,
                  colors.border
                )}
              >
                {/* Icon */}
                <div
                  className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 shadow-3d-md",
                    colors.icon
                  )}
                >
                  <service.icon className="h-8 w-8" />
                </div>

                {/* Content */}
                <div className="mb-6">
                  <div
                    className={cn(
                      "text-sm font-semibold tracking-wide mb-2",
                      colors.accent
                    )}
                  >
                    {service.subtitle}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <p className="text-xl font-bold text-foreground mt-4">
                    {service.precio}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full flex-shrink-0",
                          colors.accent
                        )}
                      ></div>
                      <span className="text-sm text-foreground/90">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-background/50 text-xs font-medium rounded-full border border-border/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={service.href}
                  className={cn(
                    "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-3d-sm hover:shadow-3d-md",
                    colors.icon,
                    "text-white"
                  )}
                >
                  <span>Ver Detalles</span>
                  <span className="text-lg">→</span>
                </a>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-12 border border-primary/20 shadow-3d-lg">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              ¿Necesitas alguno de estos servicios?
            </h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Sea cual sea tu proyecto, te lo hago a medida y hablas
              directamente conmigo, sin intermediarios.
            </p>
            <a
              href="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-3d-md hover:shadow-3d-lg transition-all duration-300 hover:scale-105"
            >
              <span>¿Hablamos?</span>
              <MessageCircle className="h-5 w-5  " />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

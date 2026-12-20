"use client";

import { BarChart3, Rocket } from "@/lib/icons";
import { useRef } from "react";
import Image from "next/image";
import { useAnimationContext } from "@/contexts/AnimationContext";
import { cn } from "@/lib/utils";

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { disableAnimationsForSection: _disableAnimationsForSection } =
    useAnimationContext();

  // Mudanzas Andy es el único caso real. El resto son ejemplos de los
  // tipos de negocio a los que me dirijo, no trabajos de clientes.
  const portfolioItems = [
    {
      id: 0,
      title: "Mudanzas Andy",
      category: "Empresa de mudanzas",
      badge: "Caso real",
      description:
        "Web real de una empresa de mudanzas de Barcelona. Puedes visitarla en mudanzasandy.es.",
      image: "/images/mudanzasandy-preview.webp",
      technologies: ["Astro", "TypeScript"],
      href: "https://mudanzasandy.es",
      color: "primary"
    },
    {
      id: 1,
      title: "Floristería",
      category: "Ejemplo · Comercio de barrio",
      badge: "Ejemplo, no es un cliente",
      description:
        "Ejemplo de lo que podría tener una floristería de barrio: catálogo de productos, pedidos y contacto directo.",
      image:
        "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=600&fit=crop",
      technologies: [],
      href: null,
      color: "primary"
    },
    {
      id: 2,
      title: "Clínica dental",
      category: "Ejemplo · Servicios",
      badge: "Ejemplo, no es un cliente",
      description:
        "Ejemplo de lo que podría tener una clínica dental: presentación de tratamientos, petición de cita y contacto.",
      image:
        "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=600&fit=crop",
      technologies: [],
      href: null,
      color: "secondary"
    },
    {
      id: 3,
      title: "Restaurante",
      category: "Ejemplo · Hostelería",
      badge: "Ejemplo, no es un cliente",
      description:
        "Ejemplo de lo que podría tener un restaurante: carta, reservas y horarios, pensado para el móvil.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      technologies: [],
      href: null,
      color: "accent"
    },
    {
      id: 4,
      title: "Gimnasio",
      category: "Ejemplo · Deporte",
      badge: "Ejemplo, no es un cliente",
      description:
        "Ejemplo de lo que podría tener un gimnasio: clases, horarios y alta de socios, sin complicaciones.",
      image:
        "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
      technologies: [],
      href: null,
      color: "primary"
    },
    {
      id: 5,
      title: "Consultora legal",
      category: "Ejemplo · Despacho profesional",
      badge: "Ejemplo, no es un cliente",
      description:
        "Ejemplo de lo que podría tener un despacho: servicios, equipo y formulario de contacto claro.",
      image:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop",
      technologies: [],
      href: null,
      color: "secondary"
    },
    {
      id: 6,
      title: "Tienda de ropa",
      category: "Ejemplo · Comercio",
      badge: "Ejemplo, no es un cliente",
      description:
        "Ejemplo de lo que podría tener una tienda de ropa: catálogo, tallas y compra online o por encargo.",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
      technologies: [],
      href: null,
      color: "accent"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return {
          bg: "bg-gradient-to-br from-primary/10 to-primary/5",
          border: "border-primary/20",
          accent: "text-primary",
          badge: "bg-primary/10 text-primary border-primary/20"
        };
      case "secondary":
        return {
          bg: "bg-gradient-to-br from-secondary/10 to-secondary/5",
          border: "border-secondary/20",
          accent: "text-secondary",
          badge: "bg-secondary/10 text-secondary border-secondary/20"
        };
      case "accent":
        return {
          bg: "bg-gradient-to-br from-accent/10 to-accent/5",
          border: "border-accent/20",
          accent: "text-accent",
          badge: "bg-accent/10 text-accent border-accent/20"
        };
      default:
        return {
          bg: "bg-gradient-to-br from-primary/10 to-primary/5",
          border: "border-primary/20",
          accent: "text-primary",
          badge: "bg-primary/10 text-primary border-primary/20"
        };
    }
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background/95 to-secondary/5"
      data-animation-section="portfolio"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Ejemplos de lo que puedo hacer
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Para tu{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              negocio
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Estos son ejemplos de lo que puedo hacer para tu negocio, no
            trabajos de clientes. El único caso real es Mudanzas Andy; el
            resto muestra a qué tipos de negocio me dirijo.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {portfolioItems.map((item) => {
            const colors = getColorClasses(item.color);
            return (
              <div
                key={item.id}
                className={cn(
                  "group relative bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-3d-lg hover:-translate-y-2",
                  colors.bg,
                  colors.border
                )}
              >
                {/* Image */}
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={item.id <= 1}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <div
                      className={cn(
                        "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border",
                        colors.badge
                      )}
                    >
                      {item.category}
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30">
                      {item.badge}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Technologies: solo en el caso real, con su stack verificado */}
                  {item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-background/50 text-xs font-medium rounded border border-border/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
                    >
                      Ver la web →
                    </a>
                  )}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-12 border border-primary/20 shadow-3d-lg">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              ¿Quieres la web de tu negocio?
            </h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Si tienes un comercio, un oficio o un proyecto, hablemos de qué
              web necesitas.
              <strong className="text-foreground">
                {" "}
                Diseño web a medida
              </strong>{" "}
              que realmente funciona para tu negocio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-3d-md hover:shadow-3d-lg transition-all duration-300 hover:scale-105"
              >
                <span>Empezar Proyecto</span>
                <Rocket className="h-5 w-5  " />
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-4 bg-background/80 backdrop-blur-sm border border-border text-foreground font-semibold rounded-xl shadow-3d-sm hover:shadow-3d-md transition-all duration-300 hover:scale-105"
              >
                <span>Ver el caso real</span>
                <BarChart3 className="h-5 w-5  " />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

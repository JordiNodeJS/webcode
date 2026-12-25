import type { Metadata } from "next";
import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { PrecioServicio } from "@/components/soluciones/PrecioServicio";
import { precios } from "@/lib/precios";
import { fasesProceso } from "@/lib/proceso";
import { Button } from "@/components/ui/button";
import { Briefcase, Building2, Check, Palette, Rocket, ShoppingCart, Wrench } from "@/lib/icons";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiAstro,
  SiVercel,
  SiNetlify
} from "react-icons/si";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://webcode.es/soluciones/web-development"
  },
  title: "Desarrollo Web Profesional | WEBCODE",
  description:
    "Hago webs a medida para tu negocio: webs corporativas, landing pages, tiendas online y aplicaciones de pedidos y gestión, con Next.js, React y TypeScript.",
  openGraph: {
    title: "Desarrollo Web Profesional | WEBCODE",
    description:
      "Hago webs a medida para tu negocio, desde tu barrio hasta donde vendas.",
    images: [
      {
        url: "https://webcode.es/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Desarrollo Web Profesional | WEBCODE",
        type: "image/png"
      }
    ]
  }
};

export default function WebDevelopmentPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.03),rgb(var(--secondary-rgb)_/_0.03),rgb(var(--accent-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.10),rgb(var(--secondary-rgb)_/_0.10),rgb(var(--accent-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 dark:from-primary/30 dark:to-secondary/30 text-primary dark:text-primary font-bold text-sm tracking-wider rounded-full border border-primary/30">
              Desarrollo Web
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Sitios Web que{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Convierten Visitantes
              </span>{" "}
              en Clientes
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Desarrollo web a medida con Next.js, React y Tailwind CSS.
              Diseños modernos y rápidos, con SEO técnico básico.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Solicitar Presupuesto</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-primary/10 hover:to-secondary/10 transition-all duration-300"
              >
                <Link href="/portfolio">Ver Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          ¿Qué Tipo de Web{" "}
          <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            Necesitas?
          </span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SolucionCard>
            <Rocket className="h-12 w-12  mb-4" />
            <h3 className="text-2xl font-bold mb-3">Landing Pages</h3>
            <p className="text-muted-foreground mb-4">
              Una página enfocada a que te contacten o te pidan presupuesto.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Diseño enfocado a contacto</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Formulario con aviso a tu correo</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Confirmación automática a quien escribe</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Velocidad cuidada y SEO técnico básico</span>
              </li>
            </ul>
          </SolucionCard>
          <SolucionCard>
            <Building2 className="h-12 w-12  mb-4" />
            <h3 className="text-2xl font-bold mb-3">Webs Corporativas</h3>
            <p className="text-muted-foreground mb-4">
              La web de tu negocio: quién eres, qué haces y cómo contactarte.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Diseño a medida de tu marca</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Secciones de tu negocio</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Formulario de contacto</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>SEO técnico básico</span>
              </li>
            </ul>
          </SolucionCard>
          <SolucionCard>
            <Palette className="h-12 w-12  mb-4" />
            <h3 className="text-2xl font-bold mb-3">Portfolios</h3>
            <p className="text-muted-foreground mb-4">
              Tu trabajo o tu obra bien presentado, para artistas y artesanos.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Galerías de tu obra o tu trabajo</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Fichas de cada pieza o proyecto</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Animaciones cuidadas</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Se ve bien en el móvil</span>
              </li>
            </ul>
          </SolucionCard>
          <SolucionCard>
            <ShoppingCart className="h-12 w-12  mb-4" />
            <h3 className="text-2xl font-bold mb-3">Tiendas Online</h3>
            <p className="text-muted-foreground mb-4">
              Vende tus productos con una tienda hecha para tu forma de vender.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Catálogo de productos y fichas</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Gestión de pedidos en tu panel</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Preparación de envíos según tu forma de trabajar</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Diseño a medida, sin plantillas genéricas</span>
              </li>
            </ul>
          </SolucionCard>
          <SolucionCard>
            <Briefcase className="h-12 w-12  mb-4" />
            <h3 className="text-2xl font-bold mb-3">Aplicación a Medida</h3>
            <p className="text-muted-foreground mb-4">
              Una aplicación para tu día a día: pedidos, catálogo, envíos y logística según cómo trabajas.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Pedidos y catálogo a tu manera</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Envíos y logística de tu negocio</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Panel para gestionar tu día a día</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Hecha según cómo trabajas tú</span>
              </li>
            </ul>
          </SolucionCard>
          <SolucionCard>
            <Wrench className="h-12 w-12  mb-4" />
            <h3 className="text-2xl font-bold mb-3">A Medida</h3>
            <p className="text-muted-foreground mb-4">
              Si lo tuyo no encaja en lo anterior, lo hablamos y lo hago a tu medida.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Hecha para tu caso concreto</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Sin plantillas genéricas</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Trato directo conmigo</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Crece si tu negocio crece</span>
              </li>
            </ul>
          </SolucionCard>
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-gradient-to-br from-accent/5 to-primary/5 dark:from-accent/10 dark:to-primary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Tecnologías que{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Uso
            </span>
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            Trabajo con estas tecnologías en las webs que hago, y las
            despliego en Vercel o Netlify.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: SiNextdotjs, name: "Next.js 16" },
              { icon: SiReact, name: "React 19" },
              { icon: SiTypescript, name: "TypeScript" },
              { icon: SiTailwindcss, name: "Tailwind CSS" },
              { icon: SiNodedotjs, name: "Node.js" },
              { icon: SiAstro, name: "Astro" },
              { icon: SiVercel, name: "Vercel" },
              { icon: SiNetlify, name: "Netlify" }
            ].map((tech) => {
              const IconComponent = tech.icon;
              return (
                <div key={tech.name} className="relative group">
                  {/* Medalla con el estilo actual de SolucionCard */}
                  <div className="relative overflow-hidden border border-border/30 dark:border-border/20 bg-gradient-to-br from-white/95 via-white/90 to-slate-50/95 dark:from-slate-800/95 dark:via-slate-700/90 dark:to-slate-800/85 rounded-full p-6 shadow-3d-lg hover:shadow-3d-xl transition-all duration-500 hover:-translate-y-2">
                    {/* Glow effect on hover - conservando el efecto actual */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/6 via-secondary/6 to-primary/6 dark:from-primary/8 dark:via-primary/12 dark:to-primary/8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-full" />

                    {/* Brillo metálico superior */}
                    <div className="absolute inset-2 bg-gradient-to-br from-white/20 via-white/10 to-transparent rounded-full opacity-50"></div>

                    {/* Reflejo metálico lateral */}
                    <div className="absolute top-3 left-3 w-6 h-6 bg-gradient-to-br from-white/30 to-transparent rounded-full opacity-60"></div>

                    {/* Contenido centrado */}
                    <div className="relative z-10 flex flex-col items-center justify-center">
                      <div className="mb-3 p-3 bg-background/80 rounded-full shadow-inner border border-border/20">
                        <IconComponent className="h-8 w-8 text-foreground" />
                      </div>
                      <p className="text-center font-semibold text-sm text-foreground bg-background/60 px-3 py-1 rounded-full border border-border/20 shadow-sm">
                        {tech.name}
                      </p>
                    </div>
                  </div>

                  {/* Sombra de la medalla */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-black/20 rounded-full blur-sm"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Mi proceso, en 6 fases
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          En una web a medida sigo estas 6 fases. El detalle de cada una está en
          la página de proceso.{" "}
          <Link href="/proceso" className="text-primary underline">
            Ver el proceso completo
          </Link>
          .
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fasesProceso.map((fase) => (
            <SolucionCard key={fase.numero}>
              <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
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

      {/* Precio base único (punto 12) */}
      <PrecioServicio
        titulo="Precio"
        precio={precios.desarrollo.etiqueta}
        resumen={`Una web corporativa a medida para tu negocio, con el hosting del primer año incluido. Si solo necesitas una página, mira landing pages: ${precios.landing.etiqueta}.`}
        incluye={[
          "Diseño a medida, que se ve bien en el móvil",
          "Secciones de tu negocio y formulario de contacto",
          "SEO técnico básico",
          "Te explico cómo gestionarla",
          "Hosting el primer año incluido"
        ]}
        sube={[
          "Aplicación web o panel de gestión a medida",
          "Tienda online integrada",
          "Catálogo o gestión de pedidos a medida"
        ]}
      />

      {/* CTA */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.03),rgb(var(--secondary-rgb)_/_0.03),rgb(var(--accent-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.10),rgb(var(--secondary-rgb)_/_0.10),rgb(var(--accent-rgb)_/_0.10))] py-20 md:py-28">
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-6 text-3xl font-display font-bold md:text-5xl lg:text-6xl text-foreground">
            ¿Listo para Crear tu Web?
          </h2>
          <p className="mb-8 text-lg font-sans md:text-xl lg:text-2xl text-muted-foreground">
            Cuéntame tu proyecto y te envío un presupuesto personalizado.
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
            <Link href="/contacto">Solicitar Presupuesto Gratis</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

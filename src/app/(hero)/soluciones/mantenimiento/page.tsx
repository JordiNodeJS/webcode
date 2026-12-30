"use client";

import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { PrecioServicio } from "@/components/soluciones/PrecioServicio";
import { precios } from "@/lib/precios";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";
import {
  SiNextdotjs,
  SiReact,
  SiAstro,
  SiTypescript,
  SiTailwindcss
} from "react-icons/si";
import {
  Settings,
  TrendingUp,
  Shield,
  Database,
  Monitor,
  Zap,
  Target,
  Euro
} from "@/lib/icons";

export default function MantenimientoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.03),rgb(var(--secondary-rgb)_/_0.03),rgb(var(--accent-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--primary-rgb)_/_0.05),rgb(var(--secondary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--primary-rgb)_/_0.10),rgb(var(--secondary-rgb)_/_0.10),rgb(var(--accent-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-accent/20 to-primary/20 dark:from-accent/30 dark:to-primary/30 text-accent dark:text-accent font-bold text-sm tracking-wider rounded-full border border-accent/30">
              Mantenimiento Web
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Tu web,{" "}
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                cuidada y actualizada
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Actualizaciones, pequeños cambios y soporte por correo. Tras el
              primer año, el hosting va dentro del mantenimiento.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Solicitar Mantenimiento</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-accent/10 hover:to-primary/10 transition-all duration-300"
              >
                <Link href="/servicios">Ver Todos los Servicios</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Precio base único (punto 12) */}
      <PrecioServicio
        titulo="Precio"
        precio={precios.mantenimiento.etiqueta}
        resumen="Me encargo de que tu web siga rápida, segura y actualizada, sin que tengas que pelearte con la técnica. Si la web la hice yo, el hosting del primer año ya va incluido en el proyecto; después va dentro de este mantenimiento."
        incluye={[
          "Actualizaciones de seguridad",
          "Pequeños cambios de textos e imágenes",
          "Soporte directo conmigo por correo",
          "Hosting tras el primer año"
        ]}
        sube={[
          "Tienda o catálogo que cambia a menudo",
          "Cambios de contenido frecuentes",
          "Varias webs a la vez"
        ]}
      />

      {/* Technologies Section */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Tecnologías que{" "}
          <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            mantengo
          </span>
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-4 max-w-3xl mx-auto">
          <div className="flex flex-col items-center justify-center w-32 h-32 p-4 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:shadow-lg transition-all duration-300">
            <SiNextdotjs className="text-3xl text-primary mb-2" />
            <span className="font-semibold text-sm">Next.js</span>
          </div>
          <div className="flex flex-col items-center justify-center w-32 h-32 p-4 rounded-2xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20 hover:shadow-lg transition-all duration-300">
            <SiReact className="text-3xl text-secondary mb-2" />
            <span className="font-semibold text-sm">React</span>
          </div>
          <div className="flex flex-col items-center justify-center w-32 h-32 p-4 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:shadow-lg transition-all duration-300">
            <SiAstro className="text-3xl text-primary mb-2" />
            <span className="font-semibold text-sm">Astro</span>
          </div>
          <div className="flex flex-col items-center justify-center w-32 h-32 p-4 rounded-2xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20 hover:shadow-lg transition-all duration-300">
            <SiTypescript className="text-3xl text-secondary mb-2" />
            <span className="font-semibold text-sm">TypeScript</span>
          </div>
          <div className="flex flex-col items-center justify-center w-32 h-32 p-4 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20 hover:shadow-lg transition-all duration-300">
            <SiTailwindcss className="text-3xl text-accent mb-2" />
            <span className="font-semibold text-sm">Tailwind CSS</span>
          </div>
        </div>
      </section>

      {/* What We Maintain Section */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          ¿Qué incluye el{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            mantenimiento?
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                <Icon
                  icon={Shield}
                  size="lg"
                  className="text-white"
                  aria-label="Seguridad Web"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Seguridad Web</h3>
                <p className="text-muted-foreground">
                  Actualizaciones de seguridad y certificados SSL al día.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-xl flex items-center justify-center">
                <Icon
                  icon={Database}
                  size="lg"
                  className="text-white"
                  aria-label="Pequeños cambios"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Pequeños cambios</h3>
                <p className="text-muted-foreground">
                  Textos, imágenes y ajustes pequeños, sin que tengas que
                  tocar código.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-xl flex items-center justify-center">
                <Icon
                  icon={Zap}
                  size="lg"
                  className="text-white"
                  aria-label="Optimización"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Optimización</h3>
                <p className="text-muted-foreground">
                  Si algo carga mal, lo miro: imágenes, código que sobra y
                  velocidad de carga.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                <Icon
                  icon={Monitor}
                  size="lg"
                  className="text-white"
                  aria-label="Hosting tras el primer año"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Hosting tras el primer año
                </h3>
                <p className="text-muted-foreground">
                  El primer año de hosting va incluido en el proyecto; después
                  va dentro del mantenimiento.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-xl flex items-center justify-center">
                <Icon
                  icon={Settings}
                  size="lg"
                  className="text-white"
                  aria-label="Soporte Técnico"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Soporte por correo</h3>
                <p className="text-muted-foreground">
                  Me escribes por correo y lo miro: dudas de uso e
                  incidencias de la web.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-xl flex items-center justify-center">
                <Icon
                  icon={TrendingUp}
                  size="lg"
                  className="text-white"
                  aria-label="Actualizaciones"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Actualizaciones</h3>
                <p className="text-muted-foreground">
                  Mantengo al día el sistema y las dependencias de tu web.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          ¿Por Qué Elegir{" "}
          <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            WEBCODE?
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <SolucionCard>
            <div className="mb-4 flex justify-center">
              <Icon
                icon={Target}
                size="3xl"
                variant="primary"
                aria-label="Experiencia"
              />
            </div>
            <h3 className="text-2xl font-bold mb-3">Experiencia</h3>
            <p className="text-muted-foreground">
              Más de 5 años de experiencia manteniendo páginas web. Te atiendo
              yo, sin intermediarios.
            </p>
          </SolucionCard>

          <SolucionCard>
            <Zap className="h-12 w-12  mb-4" />
            <h3 className="text-2xl font-bold mb-3">Trato directo</h3>
            <p className="text-muted-foreground">
              Hablas directamente conmigo, la persona que mantiene tu web.
              Sin intermediarios.
            </p>
          </SolucionCard>

          <SolucionCard>
            <Euro className="h-12 w-12  mb-4" />
            <h3 className="text-2xl font-bold mb-3">Precios Justos</h3>
            <p className="text-muted-foreground">
              Un precio base claro, sin costes ocultos. Solo pagas por lo que
              realmente necesitas.
            </p>
          </SolucionCard>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-12 border border-primary/20 shadow-2xl">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              ¿Listo para Mantener tu Web{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Siempre Actualizada?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              No esperes a que algo se rompa. Yo me encargo del mantenimiento
              y tu web se queda segura, rápida y funcionando.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Solicitar Presupuesto</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-accent/10 hover:to-primary/10 transition-all duration-300"
              >
                <Link href="/portfolio">Ver Casos de Éxito</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

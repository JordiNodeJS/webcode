import type { Metadata } from "next";
import Link from "next/link";
import { SolucionCard } from "@/components/soluciones";
import { PrecioServicio } from "@/components/soluciones/PrecioServicio";
import { precios } from "@/lib/precios";
import { fasesProceso } from "@/lib/proceso";
import { soporteIncluido } from "@/lib/garantia";
import { Button } from "@/components/ui/button";
import { Check, Lock, Package, Palette, ShoppingCart, Store, Truck } from "@/lib/icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://webcode.es/soluciones/e-commerce"
  },
  title: "E-commerce & Tiendas Online | WEBCODE",
  description:
    "Hago tiendas online a medida para vender tus productos: catálogo, gestión de pedidos y preparación de envíos, con la complejidad que necesite tu negocio.",
  openGraph: {
    title: "E-commerce & Tiendas Online | WEBCODE",
    description: "Tiendas online a medida: catálogo, pedidos y envíos.",
    images: [
      {
        url: "https://webcode.es/opengraph-image",
        width: 1200,
        height: 630,
        alt: "E-commerce & Tiendas Online | WEBCODE",
        type: "image/png"
      }
    ]
  }
};

export default function EcommercePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[image:linear-gradient(to_right,rgb(var(--secondary-rgb)_/_0.03),rgb(var(--primary-rgb)_/_0.03),rgb(var(--accent-rgb)_/_0.03)),linear-gradient(to_bottom_right,rgb(var(--secondary-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05))] dark:bg-[image:linear-gradient(to_right,rgb(var(--secondary-rgb)_/_0.05),rgb(var(--primary-rgb)_/_0.05),rgb(var(--accent-rgb)_/_0.05)),linear-gradient(to_bottom_right,rgb(var(--secondary-rgb)_/_0.10),rgb(var(--primary-rgb)_/_0.10),rgb(var(--accent-rgb)_/_0.10))] pt-24 pb-20 md:pb-32">
        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-secondary/20 to-primary/20 dark:from-secondary/30 dark:to-primary/30 text-secondary dark:text-secondary font-bold text-sm tracking-wider rounded-full border border-secondary/30">
              E-commerce
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground">
              Tiendas online que venden{" "}
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                también fuera de tu horario
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Hago tiendas online a medida. Desde un catálogo sencillo hasta
              pedidos, envíos y logística para vender desde tu ciudad o tu
              comarca.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="font-bold text-lg px-8 py-6 bg-gradient-to-r from-secondary to-primary hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/contacto">Empezar mi Tienda</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-bold text-lg px-8 py-6 hover:bg-gradient-to-r hover:from-secondary/10 hover:to-primary/10 transition-all duration-300"
              >
                <Link href="/portfolio">Ver ejemplos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Todo lo que{" "}
          <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            Necesitas
          </span>{" "}
          para Vender Online
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Package,
              title: "Catálogo de productos",
              description:
                "Tus productos bien presentados, con la información que tu cliente necesita para decidirse.",
              features: [
                "Fichas con fotos y descripción",
                "Variantes, como talla o color",
                "Precios claros en cada producto",
                "Categorías para encontrarlo todo"
              ]
            },
            {
              icon: ShoppingCart,
              title: "Gestión de pedidos",
              description:
                "Los pedidos te llegan ordenados a tu panel, sin hojas de cálculo sueltas ni mensajes perdidos.",
              features: [
                "Pedidos ordenados en tu panel",
                "Estado de cada pedido",
                "Datos de tu cliente para prepararlo",
                "Qué ha pedido, de un vistazo"
              ]
            },
            {
              icon: Truck,
              title: "Envíos y logística",
              description:
                "Preparo tu tienda según cómo envías tú: recogida en tienda, reparto local o mensajería.",
              features: [
                "Recogida en tienda, si la ofreces",
                "Gastos de envío según tu criterio",
                "Zonas de reparto que tú defines",
                "Pedidos listos para preparar y enviar"
              ]
            },
            {
              icon: Palette,
              title: "Diseño a medida",
              description:
                "Diseño hecho para tu marca y tus productos. Sin plantillas genéricas.",
              features: [
                "Diseño único para tu negocio",
                "Pensado primero para el móvil",
                "Fichas claras y fáciles de leer",
                "Pedido sencillo, sin pasos de más"
              ]
            },
            {
              icon: Store,
              title: "Pensada para tu negocio",
              description:
                "Para el comercio de barrio, el artesano que vende su obra o quien vende desde su ciudad o su comarca.",
              features: [
                "Comercio de barrio",
                "Artistas y artesanos",
                "Cooperativas y productores",
                "Trato directo conmigo"
              ]
            },
            {
              icon: Lock,
              title: "Hosting y puesta en marcha",
              description:
                "Te dejo la tienda funcionando y te enseño a gestionarla, para que no dependas de nadie en el día a día.",
              features: [
                "Hosting incluido el primer año",
                "Certificado SSL incluido",
                "Te explico cómo gestionar catálogo y pedidos",
                soporteIncluido
              ]
            }
          ].map((feature) => (
            <SolucionCard key={feature.title}>
              <feature.icon className="mb-4 h-12 w-12 text-primary" />
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground mb-4">
                {feature.description}
              </p>
              <ul className="space-y-2 text-sm">
                {feature.features.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="h-5 w-5 shrink-0 text-secondary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SolucionCard>
          ))}
        </div>
      </section>

      {/* Platforms */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
            Cómo hago tu{" "}
            <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              tienda
            </span>
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            Desarrollo a medida, sin plantillas de terceros. El nivel de
            complejidad lo marca lo que vendes y cómo lo envías.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Catálogo sencillo",
                description:
                  "Tus productos bien presentados, con el pedido desde la propia web.",
                best: "Comercio de barrio y artesanos"
              },
              {
                name: "Tienda a medida (Next.js)",
                description:
                  "Catálogo y gestión de pedidos hechos para tu forma de vender.",
                best: "Quien vende desde su ciudad o comarca"
              },
              {
                name: "Pedidos y logística",
                description:
                  "Aplicación a medida para pedidos, catálogo y envíos cuando el volumen lo pide.",
                best: "Cooperativas y catálogos grandes"
              }
            ].map((platform) => (
              <SolucionCard key={platform.name}>
                <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                  {platform.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {platform.description}
                </p>
                <div className="text-sm">
                  <span className="font-semibold text-secondary">
                    Ideal para:
                  </span>{" "}
                  {platform.best}
                </div>
              </SolucionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          De la idea a las ventas, en 6 fases
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          En una tienda sigo las mismas 6 fases; lo que cambia es el peso de
          catálogo, pedidos y envíos en desarrollo e integración.{" "}
          <Link href="/proceso" className="text-primary underline">
            Ver el proceso completo
          </Link>
          .
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fasesProceso.map((fase) => (
            <SolucionCard key={fase.numero}>
              <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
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
        precio={precios.ecommerce.etiqueta}
        resumen="Una tienda a medida para vender tus productos, con el hosting del primer año incluido. El precio final depende de tu catálogo y de cómo gestionas los pedidos."
        incluye={[
          "Catálogo de productos y fichas",
          "Gestión de pedidos en tu panel",
          "Preparación de envíos según tu forma de trabajar",
          "Diseño a medida para tu negocio",
          "Te explico cómo gestionar la tienda",
          "Hosting el primer año incluido"
        ]}
        sube={[
          "Catálogo grande o muchas variantes",
          "Panel de pedidos a medida",
          "Envíos y logística con más complejidad"
        ]}
      />

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-webcode py-20 md:py-28">
        {/* Decoración de fondo con patrón */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.04),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.12),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(188,227,229,0.08),transparent_50%)]" />

        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="neon-cyan-title mb-6 text-3xl font-display font-bold md:text-5xl lg:text-6xl">
            ¿Listo para Empezar a Vender Online?
          </h2>
          <p className="mb-8 text-lg font-sans md:text-xl lg:text-2xl text-slate-600 dark:text-white/95">
            Te monto tu tienda para que puedas vender tus productos online,
            desde tu barrio hasta donde vendas.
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

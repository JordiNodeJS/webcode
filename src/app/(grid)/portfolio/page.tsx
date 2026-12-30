import { MudanzasCard } from "@/components/faq/MudanzasCard";

export const metadata = {
  title: "Portfolio - WEBCODE | Desarrollo Web Profesional",
  description:
    "El caso público de WEBCODE: la web de Mudanzas Andy, empresa de mudanzas en Barcelona, desarrollada con Astro y TypeScript. Un ejemplo real de lo que puedo hacer para tu negocio.",
  keywords: [
    "portfolio desarrollo web",
    "proyectos web Barcelona",
    "desarrollo web profesional",
    "Mudanzas Andy",
    "Astro portfolio",
    "TypeScript desarrollo"
  ],
  openGraph: {
    title: "Portfolio - WEBCODE | Desarrollo Web Profesional",
    description:
      "El caso público de WEBCODE: la web de Mudanzas Andy, empresa de mudanzas en Barcelona.",
    url: "https://webcode.es/portfolio",
    siteName: "WEBCODE",
    images: [
      {
        url: "https://webcode.es/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Portfolio WEBCODE - Desarrollo Web Profesional",
        type: "image/png"
      }
    ],
    locale: "es_ES",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio - WEBCODE | Desarrollo Web Profesional",
    description:
      "El caso público de WEBCODE: la web de Mudanzas Andy, empresa de mudanzas en Barcelona.",
    images: ["https://webcode.es/opengraph-image"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  alternates: {
    canonical: "https://webcode.es/portfolio"
  }
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 dark:from-primary/10 dark:via-secondary/10 dark:to-accent/10 pt-24 pb-12 border-b border-border/30">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-webcode">Portfolio</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            De momento hay un caso público que puedes visitar: la web de
            Mudanzas Andy, una empresa de mudanzas de Barcelona. Es el único
            trabajo de un cliente real que enseño; en la página de soluciones
            verás además demos que puedes probar.
          </p>
        </div>
      </div>

      {/* Caso real: Mudanzas Andy */}
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <MudanzasCard />
      </div>
    </div>
  );
}

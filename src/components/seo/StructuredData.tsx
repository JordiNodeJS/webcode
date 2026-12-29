interface StructuredDataProps {
  type?: "Organization" | "LocalBusiness" | "WebSite" | "Service" | "Article" | "Product" | "Offer";
  data?: Record<string, unknown>;
}

// Datos estructurados honestos: sin teléfono, dirección, horarios,
// devoluciones ni buscador que no existan.
export function StructuredData({ type = "Organization", data = {} }: StructuredDataProps) {
  const negocio = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://webcode.es/#business",
    name: "webcode",
    slogan: "Hago webs para tu negocio. Desde tu barrio hasta donde vendas.",
    url: "https://webcode.es",
    logo: "https://webcode.es/icon.svg",
    description:
      "Diseño web en Barcelona para pequeños negocios: una sola persona, trato directo y precios a la vista.",
    areaServed: [
      { "@type": "City", name: "Barcelona" },
      { "@type": "AdministrativeArea", name: "Comarcas de Barcelona" }
    ],
    knowsLanguage: ["es", "ca"]
  };

  let structuredData: Record<string, unknown>;
  switch (type) {
    case "WebSite":
      structuredData = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "webcode",
        url: "https://webcode.es",
        inLanguage: "es-ES",
        publisher: { "@id": "https://webcode.es/#business" },
        ...data
      };
      break;
    case "Service":
      structuredData = {
        "@context": "https://schema.org",
        "@type": "Service",
        provider: { "@id": "https://webcode.es/#business" },
        areaServed: "Barcelona y comarcas",
        ...data
      };
      break;
    default:
      structuredData = { ...negocio, ...data };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

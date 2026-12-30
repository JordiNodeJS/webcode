import type { Metadata } from "next";
import Link from "next/link";
import { FAQItem } from "@/components/faq/FAQItem";
import { MudanzasCard } from "@/components/faq/MudanzasCard";
import { FAQStructuredData } from "@/components/seo/FAQStructuredData";
import { ArrowRight } from "@/lib/icons";
import { generateSEOMetadata } from "@/lib/seo-metadata";
import { notaPrecios, precios } from "@/lib/precios";
import { soporteIncluido } from "@/lib/garantia";

// Contenido de preguntas frecuentes optimizado para SEO
const faqs = [
  {
    question: "¿Qué servicios de desarrollo web ofreces en Barcelona?",
    answer: (
      <>
        <p>
          Ofrezco un servicio integral de desarrollo web adaptado a pequeños
          comercios de barrio, negocios que venden sus productos y artistas y
          artesanos: desde landing pages hasta tiendas online y aplicaciones
          web.
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Diseño y desarrollo de páginas web a medida</li>
          <li>Tiendas online (e-commerce) y pasarelas de pago</li>
          <li>Optimización técnica y SEO</li>
          <li>Mantenimiento, actualizaciones y soporte</li>
          <li>Consultoría técnica</li>
        </ul>
      </>
    )
  },
  {
    question:
      "¿Cuánto tiempo se tarda en desarrollar una página web profesional?",
    answer: (
      <>
        <p>
          Depende del alcance: no es lo mismo una landing que una tienda o una
          web con reservas y pagos. No te doy una cifra sin ver tu caso; el
          plazo lo concretamos en la propuesta, antes de empezar, y durante el
          proyecto ves avances y revisiones regulares para que sepas en qué
          punto está.
        </p>
      </>
    )
  },
  {
    question: "¿Cuál es el precio de un sitio web profesional?",
    answer: (
      <>
        <p>
          Los precios varían según funcionalidades, diseño y requisitos
          técnicos. A modo orientativo:
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            Landing page: <strong>{precios.landing.etiqueta}</strong>
          </li>
          <li>
            Web corporativa: <strong>{precios.desarrollo.etiqueta}</strong>
          </li>
          <li>
            E-commerce: <strong>{precios.ecommerce.etiqueta}</strong>
          </li>
          <li>
            Rediseño de tu web actual:{" "}
            <strong>{precios.rediseno.etiqueta}</strong>
          </li>
          <li>
            Mantenimiento: <strong>{precios.mantenimiento.etiqueta}</strong>
          </li>
          <li>
            Reservas y citas: <strong>{precios.reservas.etiqueta}</strong>
          </li>
          <li>
            SEO técnico (auditoría y puesta a punto, pago único):{" "}
            <strong>{precios.seo.etiqueta}</strong>, con seguimiento mensual
            opcional {precios.seoSeguimiento.etiqueta}
          </li>
          <li>
            Consultoría: primera llamada gratuita y proyecto{" "}
            <strong>{precios.consultoria.etiqueta}</strong>
          </li>
        </ul>

        <p className="mt-3">
          Los proyectos web incluyen diseño que se ve bien en el móvil, SEO
          técnico básico, hosting el primer año y te enseño a gestionar
          tu web. {notaPrecios}
        </p>
      </>
    )
  },
  {
    question: "¿Qué tecnologías utilizas para desarrollar páginas web?",
    answer: (
      <>
        <p>Trabajo con un stack moderno y probado:</p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Next.js 16</strong> (App Router) y <strong>React 19</strong>
          </li>
          <li>
            <strong>Astro</strong> para sitios estáticos ultra-rápidos
          </li>
          <li>
            <strong>TypeScript</strong> para seguridad y mantenibilidad
          </li>
          <li>
            <strong>Tailwind CSS v4</strong> para estilos utility-first
          </li>
          <li>
            <strong>Animaciones cuidadas</strong> para microinteracciones sin
            cargar la web
          </li>
        </ul>

        <p className="mt-3">
          No monto webs en plataformas no-code tipo Wix o Webflow: desarrollo a
          medida, para que la web sea tuya y no dependa de una plantilla ni de
          una cuota de plataforma.
        </p>

        <p className="mt-3">
          Este stack me permite entregar sitios rápidos, accesibles y fáciles
          de mantener, con foco en Core Web Vitals y SEO técnico.
        </p>
      </>
    )
  },
  {
    question: "¿Haces diseño responsive y mobile-first?",
    answer: (
      <>
        <p>
          Sí. Aplico un enfoque <strong>mobile-first</strong>: diseño
          pensando primero en móviles y escalo a tablet y escritorio.
        </p>

        <p className="mt-3">
          Pruebo en múltiples dispositivos y navegadores para asegurar una
          experiencia consistente y accesible en todos los tamaños de pantalla.
        </p>
      </>
    )
  },
  {
    question: "¿Ofreces servicios de SEO en Barcelona?",
    answer: (
      <>
        <p>
          Sí — ofrezco SEO técnico para webs nuevas y existentes: velocidad,
          estructura y que Google entienda tu web.
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Títulos, encabezados y datos estructurados</li>
          <li>Optimización técnica (velocidad, estructura, Core Web Vitals)</li>
          <li>SEO on-page: metadatos, headings y enlaces internos</li>
          <li>SEO local específico para Barcelona y Catalunya</li>
          <li>Auditoría técnica, sitemap e indexación</li>
        </ul>
      </>
    )
  },
  {
    question: "¿Qué incluye el mantenimiento web?",
    answer: (
      <>
        <p>
          El mantenimiento cubre las tareas necesarias para mantener tu web
          al día:
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Actualizaciones de seguridad</li>
          <li>Pequeños cambios de textos e imágenes</li>
          <li>Soporte por correo</li>
          <li>Hosting tras el primer año</li>
        </ul>

        <p className="mt-3">
          El mantenimiento parte de{" "}
          <strong>{precios.mantenimiento.etiqueta}</strong>, sin IVA. El primer
          año de hosting va incluido en los proyectos web; después va dentro del
          mantenimiento.
        </p>
      </>
    )
  },
  {
    question: "¿Trabajas con clientes de toda España o solo en Barcelona?",
    answer: (
      <>
        <p>
          Estoy en Barcelona y trabajo con clientes de toda España.
        </p>

        <p className="mt-3">
          Trabajo en remoto y hablas directamente conmigo durante todo el
          proyecto.
        </p>
      </>
    )
  },
  {
    question: "¿Proporcionas hosting y dominio?",
    answer: (
      <>
        <p>
          Sí — me encargo de lo necesario para que tu web esté en
          producción de forma segura y fiable.
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Registro de dominio:</strong> te asesoro y gestiono el
            registro (.es, .com, .cat, etc.) como parte del proyecto.
          </li>
          <li>
            <strong>Hosting incluido el primer año:</strong> el primer año de
            hosting va incluido en mis proyectos para que no tengas que
            preocuparte por la infraestructura inicial.
          </li>
          <li>
            <strong>Seguridad:</strong> certificados SSL y medidas básicas de
            protección.
          </li>
          <li>
            <strong>Soporte:</strong> {soporteIncluido.toLowerCase()} para
            incidencias de la web.
          </li>
          <li>
            <strong>Tras el primer año:</strong> el hosting va dentro del
            mantenimiento, que parte de{" "}
            <strong>{precios.mantenimiento.etiqueta}</strong> sin IVA e incluye
            soporte por correo, actualizaciones y pequeños cambios.
          </li>
          <li>
            <strong>¿Ya tienes hosting?</strong> Puedo trabajar con tu
            proveedor actual.
          </li>
        </ul>

        <p className="mt-3">
          Si quieres un desglose de precios,{" "}
          <Link href="/contacto">escríbeme</Link> y te preparo una
          recomendación adaptada a tu proyecto.
        </p>
      </>
    )
  },
  {
    question: "¿Cómo es el proceso de trabajo en un proyecto web?",
    answer: (
      <>
        <p>Mi proceso de trabajo tiene 6 fases:</p>
        <ol className="mt-3 ml-5 list-decimal space-y-2">
          <li>
            <strong>Discovery & Briefing:</strong> análisis profundo de tu
            proyecto, objetivos y definición estratégica completa.
          </li>
          <li>
            <strong>Estrategia & Arquitectura:</strong> definición de
            arquitectura técnica, stack tecnológico y especificaciones
            funcionales.
          </li>
          <li>
            <strong>Diseño UX/UI:</strong> creación de interfaces visuales,
            sistema de diseño y experiencia de usuario optimizada.
          </li>
          <li>
            <strong>Desarrollo & Integración:</strong> implementación técnica
            con código limpio, escalable y tecnología moderna.
          </li>
          <li>
            <strong>Testing & Optimización:</strong> pruebas exhaustivas,
            optimización de rendimiento y validación final.
          </li>
          <li>
            <strong>Launch & Soporte:</strong> despliegue en producción, te
            enseño a gestionarla y soporte después del lanzamiento.
          </li>
        </ol>
        <p className="mt-3">
          Durante todo el proceso hablamos cada semana, ves entregas parciales
          para revisarlas y sabes en todo momento tiempos y costes.
        </p>
      </>
    )
  },
  {
    question:
      "¿Puedo actualizar el contenido de mi web yo mismo después del lanzamiento?",
    answer: (
      <>
        <p>
          Sí — y depende de la solución que acordemos en el proyecto. Aquí
          tienes las opciones habituales y cómo afectan al mantenimiento y al
          precio:
        </p>

        <ol className="mt-3 ml-5 list-decimal space-y-2">
          <li>
            <strong>Sitio estático sin CMS:</strong> contenido incluido en el
            código. Es la opción más económica y rápida, pero cualquier cambio
            requiere que un desarrollador haga una nueva entrega (build +
            deploy).
          </li>
          <li>
            <strong>Sitio dinámico con panel de gestión a medida:</strong>
            ideal si necesitas roles de usuario, flujos de trabajo, o un
            ecosistema de plugins. Más flexible pero con mayor coste inicial y
            requisitos de mantenimiento continuo.
          </li>
        </ol>

        <p className="mt-3">
          Te enseño a gestionar tu web tras el lanzamiento. Si prefieres
          delegar los cambios, el mantenimiento parte de{" "}
          <strong>{precios.mantenimiento.etiqueta}</strong> sin IVA.
        </p>

        <p>
          Si quieres que te recomiende la mejor opción para tu proyecto y un
          presupuesto claro, <Link href="/contacto">escríbeme</Link> y te
          preparo una propuesta adaptada.
        </p>
      </>
    )
  },
  {
    question: "¿Qué diferencia a WEBCODE de otras agencias de desarrollo web?",
    answer: (
      <>
        <p>
          Trabajo solo, sin intermediarios, y eso se nota en varias cosas:
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Tecnología actual:</strong> trabajo con Next.js 16 y React
            19, con código ordenado que se puede mantener y hacer crecer.
          </li>
          <li>
            <strong>Animaciones cuidadas:</strong> microinteracciones que
            mejoran la experiencia de usuario sin cargar la web.
          </li>
          <li>
            <strong>Enfoque en rendimiento:</strong> optimizo para Core Web
            Vitals y mejores prácticas de carga (prioridad en velocidad).
          </li>
          <li>
            <strong>SEO técnico incluido:</strong> desde arquitectura hasta
            metadatos y rendimiento, para ayudar a mejorar la visibilidad.
          </li>
          <li>
            <strong>Transparencia y procesos claros:</strong> planificación,
            entregas y costes siempre documentados y acordados.
          </li>
          <li>
            <strong>Soporte tras el lanzamiento:</strong>{" "}
            {soporteIncluido.toLowerCase()} y mantenimiento después si lo
            quieres.
          </li>
          <li>
            <strong>Conocimiento del mercado local:</strong> experiencia en
            Barcelona y España para decisiones de UX, SEO y negocio.
          </li>
          <li>
            <strong>Relación calidad-precio:</strong> soluciones competitivas
            sin sacrificar la calidad técnica ni la accesibilidad.
          </li>
        </ul>
      </>
    )
  },
  {
    question: "¿Qué soporte incluye mi web tras el lanzamiento?",
    answer: `Incluyo ${soporteIncluido.toLowerCase()}: si algo de la web falla o tienes dudas de uso, me escribes y lo miro. Además, el hosting va incluido el primer año. Pasados esos 30 días, el soporte y el hosting van dentro del mantenimiento, que parte de ${precios.mantenimiento.etiqueta} sin IVA.`
  },
  {
    question: "¿Puedo ver ejemplos de tus trabajos anteriores?",
    answer: (
      <>
        <p>
          Sí. Tengo un caso real público que puedes visitar:
          <a
            href="https://mudanzasandy.es"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 text-primary underline"
          >
            mudanzasandy.es
          </a>
          — desarrollado con <strong>Astro</strong> y{" "}
          <strong>TypeScript</strong> para máxima rapidez y optimizaciones de
          rendimiento.
        </p>

        <MudanzasCard />

        <p className="mt-3">
          En la{" "}
          <Link href="/soluciones" className="text-primary underline">
            página de soluciones
          </Link>{" "}
          hay además varias demos que puedes probar para hacerte una idea de lo
          que puedo hacer para tu negocio.
        </p>
      </>
    )
  },
  {
    question: "¿Qué es Next.js 16 y por qué lo utilizas?",
    answer: (
      <>
        <p>
          <strong>Next.js 16</strong> es el framework de React con el que
          programo las webs. Me permite hacer la parte que se ve y la que no se
          ve con el mismo código, sin montar piezas sueltas.
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>App Router:</strong> las páginas y las rutas salen de la
            estructura de carpetas del proyecto
          </li>
          <li>
            <strong>Server Components:</strong> parte del trabajo se hace en el
            servidor, así el navegador recibe menos código
          </li>
          <li>
            <strong>Optimización de imágenes y fuentes:</strong> viene de serie,
            sin añadir complementos
          </li>
          <li>
            <strong>Metadatos por página:</strong> cada página lleva su título y
            su descripción para que Google la entienda
          </li>
        </ul>

        <p className="mt-3">
          En la práctica: una web rápida de cargar, fácil de mantener y que
          puede crecer si tu negocio lo pide, sin rehacerla desde cero.
        </p>
      </>
    )
  },
  {
    question:
      "¿Haces desarrollo con WordPress o solo con tecnologías modernas?",
    answer: (
      <>
        <p>
          Me especializo en <strong>tecnologías modernas</strong> (Next.js,
          React, Astro) porque ofrecen mejor rendimiento, seguridad y
          escalabilidad.
        </p>

        <p className="mt-3">
          <strong>¿Por qué no WordPress?</strong>
        </p>
        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Velocidad: una web a medida, sin complementos que sobren</li>
          <li>Seguridad: menos vulnerabilidades y ataques</li>
          <li>SEO: mejor optimización técnica nativa</li>
          <li>Mantenimiento: menos actualizaciones y problemas</li>
          <li>Escalabilidad: mejor para crecer con tu negocio</li>
        </ul>

        <p className="mt-3">
          No trabajo con WordPress. Si necesitas cambiar textos o imágenes, lo
          resolvemos en el proyecto o con el mantenimiento.
        </p>
      </>
    )
  },
  {
    question: "¿Ofreces alguna garantía en tus proyectos?",
    answer: (
      <>
        <p>
          La regla es una sola y la misma en todos los proyectos:{" "}
          <strong>{soporteIncluido.toLowerCase()}</strong>, y el hosting
          incluido el primer año.
        </p>
        <p className="mt-3">
          No prometo puntuaciones ni porcentajes: trabajo la velocidad, la
          estructura y la accesibilidad de cada web, y te enseño el resultado
          antes de publicarla.
        </p>
      </>
    )
  },
  {
    question: "¿Cómo mides el éxito de un proyecto web?",
    answer: (
      <>
        <p>
          Miro lo que se puede medir sin inventar cifras: que la web cargue
          bien, que Google la entienda y que te lleguen contactos o ventas.
          Como digo en otra respuesta, no prometo puntuaciones ni
          porcentajes.
        </p>
        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Velocidad y Core Web Vitals revisados</li>
          <li>Indexación y visibilidad en Google</li>
          <li>Contactos, reservas o ventas que llegan por la web</li>
        </ul>
      </>
    )
  },
  {
    question: "¿Trabajas con clientes fuera de Barcelona?",
    answer: (
      <>
        <p>
          <strong>
            Sí, trabajo con clientes de toda España.
          </strong>
        </p>

        <p className="mt-3">Mi proceso está pensado para trabajar en remoto:</p>
        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Comunicación:</strong> hablas directamente conmigo
          </li>
          <li>
            <strong>Seguimiento:</strong> ves los avances del proyecto
          </li>
          <li>
            <strong>Entregas:</strong> entregas parciales para revisarlas
          </li>
          <li>
            <strong>Al publicar:</strong> te enseño a gestionar tu web
          </li>
        </ul>

        <p className="mt-3">
          Trabajo en remoto, estés en <strong>Barcelona</strong> o en otra
          parte de España.
        </p>
      </>
    )
  }
];

// Metadata optimizada para SEO
export const metadata: Metadata = generateSEOMetadata({
  title: "Preguntas Frecuentes - Desarrollo Web Barcelona | WEBCODE FAQ",
  description:
    "Resuelve todas tus dudas sobre desarrollo web, diseño responsive, SEO, e-commerce y servicios digitales en Barcelona. Preguntas frecuentes sobre precios, plazos, tecnologías y proceso de trabajo.",
  keywords: [
    "preguntas frecuentes desarrollo web",
    "FAQ desarrollo web Barcelona",
    "precio página web Barcelona",
    "cuánto cuesta una web profesional",
    "servicios web Barcelona",
    "desarrollo web preguntas",
    "desarrollo web FAQ",
    "tiempo desarrollo web",
    "tecnologías desarrollo web",
    "SEO Barcelona preguntas",
    "e-commerce FAQ",
    "mantenimiento web Barcelona",
    "hosting web España",
    "diseño responsive FAQ",
    "Next.js desarrollo Barcelona"
  ],
  canonical: "https://webcode.es/faqs"
});

export default function FAQsPage() {
  return (
    <>
      <FAQStructuredData faqs={faqs} />

      {/* Header Section */}
      <div className="text-center mb-16 space-y-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
          Preguntas Frecuentes
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Encuentra respuestas a las dudas más comunes sobre mis servicios
          de desarrollo web, diseño, SEO y soluciones digitales en Barcelona.
        </p>
      </div>

      {/* FAQ Items */}
      <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-6 md:p-8 shadow-lg">
        <div className="divide-y divide-border/30">
          {faqs.map((faq, index) => (
            <FAQItem
              key={`faq-${index}-${faq.question.slice(0, 20).replace(/\s+/g, "-")}`}
              question={faq.question}
              answer={faq.answer}
              index={index}
              id={
                faq.question ===
                "¿Puedo ver ejemplos de tus trabajos anteriores?"
                  ? "casos-exito"
                  : undefined
              }
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-16 text-center space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          ¿No encuentras lo que buscas?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Escríbeme y resuelvo tus dudas sobre tu proyecto web.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold shadow-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105 group"
          >
            Consulta Gratuita
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/servicios"
            aria-label="Ver todos los servicios - listado completo"
            title="Ver todos los servicios"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-border bg-background/50 backdrop-blur-sm font-semibold hover:bg-accent transition-all duration-200"
          >
            Ver todos los servicios
          </Link>
        </div>
      </div>

      {/* Additional SEO Content */}
      <div className="mt-20 prose prose-lg dark:prose-invert max-w-none">
        <h2 className="text-3xl font-bold text-foreground mb-6">
          Servicios de Desarrollo Web en Barcelona
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          En <strong>WEBCODE</strong>, hago webs profesionales para pequeños
          comercios de barrio, negocios que quieren vender sus productos y
          artistas y artesanos en <strong>Barcelona</strong> y toda España.
          Utilizo las tecnologías más avanzadas, incluyendo{" "}
          <strong>Next.js 16</strong>, <strong>React 19</strong>, y{" "}
          <strong>TypeScript</strong>, para crear sitios web de alto rendimiento
          que destacan en los motores de búsqueda.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Desde <strong>landing pages optimizadas</strong> hasta{" "}
          <strong>tiendas online completas</strong> y{" "}
          <strong>aplicaciones web personalizadas</strong>, cada proyecto se
          desarrolla con un enfoque en el <strong>rendimiento</strong>, la{" "}
          <strong>accesibilidad</strong> y el <strong>SEO</strong>. Integro
          animaciones y microinteracciones diseñadas para mejorar la experiencia
          de usuario, reforzar la personalidad de la marca y favorecer la
          conversión.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          ¿Buscas quien haga tu web en <strong>Barcelona</strong> hablando
          directamente contigo? Escríbeme y te cuento cómo puedo ayudarte.
        </p>
      </div>
    </>
  );
}

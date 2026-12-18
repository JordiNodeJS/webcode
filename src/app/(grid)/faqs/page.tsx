import type { Metadata } from "next";
import Link from "next/link";
import { FAQItem } from "@/components/faq/FAQItem";
import { MudanzasCard } from "@/components/faq/MudanzasCard";
import { FAQStructuredData } from "@/components/seo/FAQStructuredData";
import { ArrowRight } from "@/lib/icons";
import { generateSEOMetadata } from "@/lib/seo-metadata";
import { notaPrecios, precios } from "@/lib/precios";

// Contenido de preguntas frecuentes optimizado para SEO
const faqs = [
  {
    question: "¿Qué servicios de desarrollo web ofrecéis en Barcelona?",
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
          <li>Aplicaciones web progresivas (PWA)</li>
          <li>Optimización técnica y SEO</li>
          <li>Mantenimiento, actualizaciones y soporte</li>
          <li>Migración de sitios y consultoría técnica</li>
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
          El plazo depende del alcance y funcionalidades requeridas.
          Orientación:
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Landing page básica: 1–2 semanas</li>
          <li>Sitio corporativo: 3–4 semanas</li>
          <li>E-commerce o aplicaciones personalizadas: 6–12 semanas</li>
        </ul>

        <p className="mt-3">
          En la consulta inicial entregamos un calendario detallado y revisiones
          regulares para que el proyecto avance con transparencia.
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
          técnico básico, hosting el primer año y formación para que gestiones
          tu web. {notaPrecios}
        </p>
      </>
    )
  },
  {
    question: "¿Qué tecnologías utilizáis para desarrollar páginas web?",
    answer: (
      <>
        <p>Trabajamos con un stack moderno y probado para 2025:</p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Next.js 15</strong> (App Router) y <strong>React 19</strong>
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
            <strong>WAS</strong> (nuestro sistema de animaciones) para
            microinteracciones optimizadas
          </li>
        </ul>

        <p className="mt-3">
          No monto webs en plataformas no-code tipo Wix o Webflow: desarrollo a
          medida, para que la web sea tuya y no dependa de una plantilla ni de
          una cuota de plataforma.
        </p>

        <p className="mt-3">
          Este stack nos permite entregar sitios rápidos, accesibles y fáciles
          de mantener, con foco en Core Web Vitals y SEO técnico.
        </p>
      </>
    )
  },
  {
    question: "¿Hacéis diseño responsive y mobile-first?",
    answer: (
      <>
        <p>
          Sí. Aplicamos un enfoque <strong>mobile-first</strong>: diseñamos
          pensando primero en móviles y escalamos a tablet y escritorio.
        </p>

        <p className="mt-3">
          Probamos en múltiples dispositivos y navegadores para asegurar una
          experiencia consistente y accesible en todos los tamaños de pantalla.
        </p>
      </>
    )
  },
  {
    question: "¿Ofrecéis servicios de SEO en Barcelona?",
    answer: (
      <>
        <p>
          Sí — ofrecemos SEO técnico y estratégico para nuevos y existentes
          sitios.
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Investigación de palabras clave y estrategia de contenidos</li>
          <li>Optimización técnica (velocidad, estructura, Core Web Vitals)</li>
          <li>SEO on-page: metadatos, headings y enlaces internos</li>
          <li>SEO local específico para Barcelona y Catalunya</li>
          <li>Auditorías completas y planes de optimización</li>
        </ul>
      </>
    )
  },
  {
    question: "¿Qué incluye el mantenimiento web?",
    answer: (
      <>
        <p>
          Nuestro mantenimiento cubre las tareas necesarias para mantener tu web
          sana y segura:
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Actualizaciones de seguridad mensuales</li>
          <li>Copias de seguridad automáticas semanales</li>
          <li>Monitoreo 24/7 del tiempo de actividad</li>
          <li>Actualizaciones de contenido (textos, imágenes)</li>
          <li>Soporte prioritario por email y chat</li>
          <li>Optimización de rendimiento e informes mensuales</li>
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
    question: "¿Trabajáis con clientes de toda España o solo en Barcelona?",
    answer: (
      <>
        <p>
          Aunque estamos basados en Barcelona, trabajamos con clientes de toda
          España y también internacionalmente.
        </p>

        <p className="mt-3">
          Usamos herramientas de comunicación online (videollamadas, gestión de
          proyectos y repositorios en la nube) para colaborar de forma
          eficiente. Para clientes locales ofrecemos reuniones presenciales si
          es necesario.
        </p>
      </>
    )
  },
  {
    question: "¿Proporcionáis hosting y dominio?",
    answer: (
      <>
        <p>
          Sí — nos encargamos de todo lo necesario para que tu web esté en
          producción de forma segura y fiable.
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Registro de dominio:</strong> te asesoramos y gestionamos el
            registro (.es, .com, .cat, etc.) como parte del proyecto.
          </li>
          <li>
            <strong>Hosting incluido el primer año:</strong> el primer año de
            hosting va incluido en nuestros proyectos para que no tengas que
            preocuparte por la infraestructura inicial.
          </li>
          <li>
            <strong>Seguridad y backups:</strong> certificados SSL, copias de
            seguridad automáticas y medidas básicas de protección.
          </li>
          <li>
            <strong>Disponibilidad y soporte:</strong> servidores seleccionados
            con uptime garantizado (99.9%) y soporte técnico para incidencias.
          </li>
          <li>
            <strong>Tras el primer año:</strong> el hosting va dentro del
            mantenimiento, que parte de{" "}
            <strong>{precios.mantenimiento.etiqueta}</strong> sin IVA e incluye
            soporte, actualizaciones de seguridad y copias de seguridad.
          </li>
          <li>
            <strong>¿Ya tienes hosting?</strong> Podemos trabajar con tu
            proveedor actual y ayudarte en la migración si procede.
          </li>
        </ul>

        <p className="mt-3">
          Si quieres un desglose de precios o comparar opciones (cloud
          gestionado, VPS o compartido){" "}
          <Link href="/contacto">contáctanos</Link>y te preparamos una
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
            <strong>
              Sitio estático con CMS headless (p. ej. Sanity, Contentful,
              Netlify CMS):
            </strong>
            el contenido se edita desde un panel sin necesidad de tocar código.
            Mantiene buena performance y permite que el equipo no técnico
            gestione textos e imágenes. El coste aumenta respecto al sitio
            estático simple por la integración y licencias (si aplican).
          </li>
          <li>
            <strong>Sitio dinámico con panel de gestión a medida:</strong>
            ideal si necesitas roles de usuario, flujos de trabajo, o un
            ecosistema de plugins. Más flexible pero con mayor coste inicial y
            requisitos de mantenimiento continuo.
          </li>
        </ol>

        <p className="mt-3">
          También ofrecemos formación práctica (normalmente 2–3 horas) y
          documentación en vídeo para que puedas gestionar el contenido por tu
          cuenta. Si prefieres delegarlo, el mantenimiento parte de{" "}
          <strong>{precios.mantenimiento.etiqueta}</strong> sin IVA.
        </p>

        <p>
          Si quieres que te recomendemos la mejor opción para tu proyecto y un
          presupuesto claro (impacto en precio y timeline),{" "}
          <Link href="/contacto">contáctanos</Link>y te preparamos una propuesta
          adaptada.
        </p>
      </>
    )
  },
  {
    question: "¿Qué diferencia a WEBCODE de otras agencias de desarrollo web?",
    answer: (
      <>
        <p>
          Nos diferenciamos por varios aspectos clave que aportan valor real:
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Tecnología de vanguardia:</strong> trabajamos con Next.js 15
            y React 19 para obtener rendimiento y escalabilidad.
          </li>
          <li>
            <strong>Sistema de animación propio (WAS):</strong>{" "}
            microinteracciones y animaciones optimizadas que mejoran la
            experiencia de usuario.
          </li>
          <li>
            <strong>Enfoque en performance:</strong> optimizamos para Core Web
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
            <strong>Soporte postventa y formación:</strong> formación para tu
            equipo y planes de mantenimiento adaptados.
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
    question: "¿Ofrecéis garantía en vuestros desarrollos web?",
    answer:
      "Sí, todos nuestros proyectos incluyen garantía de 3 meses desde el lanzamiento que cubre cualquier error de programación, bug funcional, o problema técnico relacionado con nuestro desarrollo. Durante este período, cualquier corrección está incluida sin coste adicional. Además, el primer año de hosting incluye soporte técnico y actualizaciones de seguridad. Nuestro objetivo es tu satisfacción completa y una relación a largo plazo, por lo que siempre estamos disponibles para resolver cualquier duda o incidencia."
  },
  {
    question: "¿Puedo ver ejemplos de vuestros trabajos anteriores?",
    answer: (
      <>
        <p>
          Sí. Actualmente tenemos un ejemplo público que puedes visitar:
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
    question: "¿Qué es Next.js 15 y por qué lo utilizáis?",
    answer: (
      <>
        <p>
          <strong>Next.js 15</strong> es el framework de React más avanzado para
          2025, que nos permite crear aplicaciones web ultra-rápidas y
          optimizadas.
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>App Router:</strong> nuevo sistema de enrutamiento que
            mejora la performance
          </li>
          <li>
            <strong>Server Components:</strong> renderizado en servidor para
            mayor velocidad
          </li>
          <li>
            <strong>Optimización automática:</strong> imágenes, fuentes y código
            optimizados
          </li>
          <li>
            <strong>SEO nativo:</strong> metadatos y estructura optimizada para
            buscadores
          </li>
          <li>
            <strong>Core Web Vitals:</strong> puntuaciones perfectas en Google
            PageSpeed
          </li>
        </ul>

        <p className="mt-3">
          Esto se traduce en sitios web que cargan hasta 3x más rápido que
          WordPress tradicional, mejor posicionamiento en Google y una
          experiencia de usuario superior.
        </p>
      </>
    )
  },
  {
    question:
      "¿Hacéis desarrollo con WordPress o solo con tecnologías modernas?",
    answer: (
      <>
        <p>
          Nos especializamos en <strong>tecnologías modernas</strong> (Next.js,
          React, Astro) porque ofrecen mejor rendimiento, seguridad y
          escalabilidad.
        </p>

        <p className="mt-3">
          <strong>¿Por qué no WordPress?</strong>
        </p>
        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>Velocidad: Next.js es 3-5x más rápido que WordPress</li>
          <li>Seguridad: menos vulnerabilidades y ataques</li>
          <li>SEO: mejor optimización técnica nativa</li>
          <li>Mantenimiento: menos actualizaciones y problemas</li>
          <li>Escalabilidad: mejor para crecer con tu negocio</li>
        </ul>

        <p className="mt-3">
          Si necesitas un CMS, utilizamos <strong>headless CMS</strong> como
          Sanity o Contentful, que ofrecen la flexibilidad de WordPress pero con
          la velocidad de las tecnologías modernas.
        </p>
      </>
    )
  },
  {
    question: "¿Qué garantías ofrecéis en vuestros proyectos?",
    answer: (
      <>
        <p>
          Ofrecemos <strong>garantías específicas y medibles</strong> que
          demuestran nuestra confianza en la calidad de nuestro trabajo:
        </p>

        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Core Web Vitals en verde:</strong> garantizamos puntuación
            90+ en Google PageSpeed
          </li>
          <li>
            <strong>Accesibilidad WCAG 2.1 AA:</strong> cumplimiento total de
            estándares
          </li>
          <li>
            <strong>Garantía de funcionamiento:</strong> 3 meses de correcciones
            gratuitas
          </li>
          <li>
            <strong>Hosting incluido:</strong> primer año sin coste adicional
          </li>
          <li>
            <strong>Soporte 30 días:</strong> post-lanzamiento incluido
          </li>
          <li>
            <strong>Entrega a tiempo:</strong> o descuento del 10% por cada
            semana de retraso
          </li>
        </ul>

        <p className="mt-3">
          Si no cumplimos estas garantías,{" "}
          <strong>reembolsamos el 50% del proyecto</strong>o trabajamos gratis
          hasta cumplirlas.
        </p>
      </>
    )
  },
  {
    question: "¿Cómo medís el éxito de un proyecto web?",
    answer: (
      <>
        <p>
          Utilizamos <strong>métricas objetivas y medibles</strong> para
          demostrar el éxito de cada proyecto:
        </p>

        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-primary/10 rounded-lg">
            <h4 className="font-semibold text-primary mb-2">Performance</h4>
            <ul className="text-sm space-y-1">
              <li>• Core Web Vitals 90+</li>
              <li>• Tiempo de carga &lt;2s</li>
              <li>• Puntuación SEO 95+</li>
            </ul>
          </div>
          <div className="p-4 bg-secondary/10 rounded-lg">
            <h4 className="font-semibold text-secondary mb-2">Negocio</h4>
            <ul className="text-sm space-y-1">
              <li>• Incremento tráfico orgánico</li>
              <li>• Mejora tasa conversión</li>
              <li>• Reducción tasa rebote</li>
            </ul>
          </div>
        </div>

        <p className="mt-3">
          Proporcionamos <strong>reportes mensuales</strong> con estas métricas
          y recomendaciones de mejora continua.
        </p>
      </>
    )
  },
  {
    question: "¿Trabajáis con empresas fuera de Barcelona?",
    answer: (
      <>
        <p>
          <strong>
            Sí, trabajamos con clientes de toda España y también
            internacionalmente.
          </strong>
        </p>

        <p className="mt-3">Mi proceso está pensado para trabajar en remoto:</p>
        <ul className="mt-3 ml-5 list-disc space-y-2">
          <li>
            <strong>Comunicación:</strong> videollamadas semanales, Slack/Teams
          </li>
          <li>
            <strong>Gestión:</strong> herramientas en la nube para seguimiento
          </li>
          <li>
            <strong>Entregas:</strong> demos en vivo cada semana
          </li>
          <li>
            <strong>Formación:</strong> sesiones online con grabación
          </li>
        </ul>

        <p className="mt-3">
          Para clientes en <strong>Barcelona</strong> ofrecemos reuniones
          presenciales si es necesario. Para el resto de España, el trabajo
          remoto es igual de eficiente y transparente.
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
    "agencia web FAQ",
    "tiempo desarrollo web",
    "tecnologías desarrollo web 2025",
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
          Encuentra respuestas a las dudas más comunes sobre nuestros servicios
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
                "¿Puedo ver ejemplos de vuestros trabajos anteriores?"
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
          Estamos aquí para ayudarte. Contáctanos y resolveremos todas tus dudas
          sobre tu proyecto web.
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
          <strong>accesibilidad</strong> y el <strong>SEO</strong>. Integramos
          animaciones y microinteracciones diseñadas para mejorar la experiencia
          de usuario, reforzar la personalidad de la marca y favorecer la
          conversión.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          ¿Buscas una <strong>agencia de desarrollo web en Barcelona</strong>{" "}
          que combine tecnología de vanguardia con comprensión del mercado
          local? Contáctanos para una <strong>consulta gratuita</strong> y
          descubre cómo podemos ayudarte a alcanzar tus objetivos digitales.
        </p>
      </div>
    </>
  );
}

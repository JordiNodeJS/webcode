import type { Metadata } from "next";
import Link from "next/link";
import { soporteIncluido } from "@/lib/garantia";
import { notaPrecios, precios } from "@/lib/precios";

export const metadata: Metadata = {
  title: "Preguntas frecuentes sobre tu web: precios y propiedad | webcode",
  description:
    "Cuánto cuesta una web para tu negocio, qué necesitas, de quién es la web y qué pasa después de publicarla. Respuestas en llano, sin letra pequeña.",
  alternates: { canonical: "https://webcode.es/faqs" }
};

const faqs = [
  {
    pregunta: "¿Cuánto cuesta una página web para mi negocio?",
    respuesta: `Una web a medida parte de ${precios.desarrollo.etiqueta.replace("desde ", "")} y una página de campaña de ${precios.landing.etiqueta.replace("desde ", "")}. ${notaPrecios}`
  },
  {
    pregunta: "¿Qué necesitas de mí para empezar?",
    respuesta:
      "Que me cuentes tu negocio y me pases los textos y fotos que ya tengas. Si no tienes material, lo vemos juntos y te digo qué hace falta conseguir."
  },
  {
    pregunta: "¿La web y el dominio son míos?",
    respuesta:
      "Sí. El dominio se registra a tu nombre y la web es tuya. Si un día cambias de proveedor, te llevas todo."
  },
  {
    pregunta: "¿Puedo cambiar textos y fotos yo mismo?",
    respuesta:
      "Te enseño a hacer los cambios habituales. Y si prefieres no tocar nada, el mantenimiento cubre los cambios pequeños."
  },
  {
    pregunta: "¿Qué incluye el mantenimiento?",
    respuesta: `Actualizaciones, copias de seguridad y cambios pequeños de textos, fotos y horarios, ${precios.mantenimiento.etiqueta}. También acepto webs que no hice yo, si la tecnología lo permite.`
  },
  {
    pregunta: "¿Trabajas solo en Barcelona?",
    respuesta:
      "Mi público es Barcelona y comarcas, porque me gusta conocer el negocio y a la persona. Si estás más lejos y encajamos, lo hablamos."
  },
  {
    pregunta: "¿Haces tiendas online con envíos?",
    respuesta: `Sí, ${precios.ecommerce.etiqueta}: catálogo, pago con tarjeta, pedidos y gastos de envío por zona o recogida en tienda.`
  },
  {
    pregunta: "¿Puedo recibir reservas desde la web?",
    respuesta: `Sí, ${precios.reservas.etiqueta}: agenda con tus servicios y horarios, avisos, recordatorios y cancelación según tus reglas.`
  },
  {
    pregunta: "¿Me ayudarás a salir en Google?",
    respuesta:
      "Hago SEO técnico y local: velocidad, estructura, ficha de Google y que te encuentren en tu zona. No compro enlaces ni prometo posiciones: los resultados suelen notarse en 3-6 meses."
  },
  {
    pregunta: "¿En catalán también?",
    respuesta:
      "Trabajo en español y catalán. Si tu clientela es de aquí, una versión en catalán puede ayudarte a que te encuentren; lo vemos en tu caso."
  },
  {
    pregunta: "¿Qué pasa después de publicar la web?",
    respuesta: `${soporteIncluido}. Después, si quieres, sigo con el mantenimiento mensual.`
  },
  {
    pregunta: "¿Puedo ver trabajos tuyos?",
    respuesta:
      "Mi caso real es Mudanzas Andy y puedes visitar su web. Los demás trabajos que enseño son ejemplos y van marcados como tal, nunca como clientes."
  },
  {
    pregunta: "¿Y si no sé qué necesito?",
    respuesta:
      "Para eso está la primera llamada gratuita de consultoría: me cuentas tu caso y te digo qué haría yo, sin compromiso."
  }
];

export default function FaqsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: { "@type": "Answer", text: f.respuesta }
    }))
  };

  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-14 md:px-8 md:pt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracota-oscuro">FAQ</p>
        <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-6xl">
          Lo que me preguntan <em className="text-terracota">antes de empezar</em>
        </h1>
        <div className="mt-10 divide-y divide-borde rounded-[1.75rem] border border-borde bg-papel px-6">
          {faqs.map((f) => (
            <details key={f.pregunta} className="group py-5">
              <summary className="cursor-pointer list-none font-display text-xl text-verde marker:hidden">
                {f.pregunta}
              </summary>
              <p className="mt-2 leading-relaxed text-texto-suave">{f.respuesta}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-texto-suave">
          ¿Tu pregunta no está aquí?{" "}
          <Link href="/contacto" className="font-semibold text-terracota-oscuro underline-offset-4 hover:underline">
            Pregúntame directamente
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

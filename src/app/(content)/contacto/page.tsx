import type { Metadata } from "next";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { Check } from "@/lib/icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://webcode.es/contacto"
  },
  title: "Contacto - WEBCODE | ¿Hablamos?",
  description:
    "¿Hablamos? Ponte en contacto con WEBCODE para solicitar presupuesto o consultar sobre mis servicios de diseño web profesional en Barcelona.",
  robots: {
    index: true,
    follow: true
  }
};

export default function ContactoPage() {
  return (
    <>
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Contacto Directo
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
          ¿Hablamos?
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Cada negocio es distinto. Cuéntame qué necesitas y te digo qué
          te haría yo:{" "}
          <strong className="text-foreground">
            una web a medida, un presupuesto cerrado antes de empezar y 30
            días de soporte incluido tras el lanzamiento
          </strong>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Formulario de contacto */}
        <div>
          <ContactForm />
        </div>

        {/* Información de contacto */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-foreground">
              Lo que te entrego
            </h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Páginas web únicas con diseños originales</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Presupuesto cerrado antes de empezar, sin sorpresas</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Sistema de gestión propio de alto rendimiento</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary" />
                <span>Específicamente preparado para optimización SEO</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">
              Proceso de trabajo
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-medium text-foreground">
                    Consulta inicial
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Reviso tu caso y qué necesita tu negocio
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-medium text-foreground">
                    Propuesta personalizada
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Te envío un presupuesto detallado
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Desarrollo</h4>
                  <p className="text-sm text-muted-foreground">
                    Te hago la web y la dejo publicada
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-muted/30 rounded-lg border">
            <h3 className="text-lg font-semibold mb-2 text-foreground">
              Privacidad cuidada
            </h3>
            <p className="text-sm text-muted-foreground">
              Solo uso tu email para responder a tu consulta. No
              comparto tus datos con terceros y puedes ejercer tus derechos
              en cualquier momento.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

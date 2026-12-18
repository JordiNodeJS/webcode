import { SolucionCard } from "@/components/soluciones";
import { notaPrecios } from "@/lib/precios";

interface PrecioServicioProps {
  titulo: string;
  precio: string;
  resumen: string;
  incluye: string[];
  sube: string[];
  nota?: string;
}

// Bloque de precio único por servicio: el «desde», qué incluye la base
// y qué puede hacer subir el precio. Sin planes de niveles.
export function PrecioServicio({
  titulo,
  precio,
  resumen,
  incluye,
  sube,
  nota
}: PrecioServicioProps) {
  return (
    <section className="container mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
        {titulo}
      </h2>

      <div className="max-w-4xl mx-auto">
        <SolucionCard>
          <div className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {precio}
          </div>
          <p className="text-muted-foreground mb-8">{resumen}</p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="text-lg font-bold mb-3">Qué incluye la base</h3>
              <ul className="list-disc ml-5 space-y-2 text-sm">
                {incluye.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3">
                Qué puede hacer subir el precio
              </h3>
              <ul className="list-disc ml-5 space-y-2 text-sm">
                {sube.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {nota && <p className="text-muted-foreground mt-8">{nota}</p>}
        </SolucionCard>

        <p className="text-center text-muted-foreground mt-8">{notaPrecios}</p>
      </div>
    </section>
  );
}

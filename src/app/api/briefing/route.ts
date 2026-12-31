import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { briefingSchema } from "@/lib/briefing";
import { controlarEnvioFormulario, leerJsonFormulario } from "@/lib/rate-limit";

function escapar(texto: string) {
  return texto
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function POST(request: NextRequest) {
  try {
    const rechazo = await controlarEnvioFormulario(request);
    if (rechazo) return rechazo;
    const leido = await leerJsonFormulario(request);
    if ("respuesta" in leido) return leido.respuesta;
    const datos = briefingSchema.parse(leido.body);
    const toEmail = process.env.RESEND_TO_EMAIL;
    const apiKey = process.env.RESEND_API_KEY;
    if (!toEmail || !apiKey) {
      console.error("Falta configuración de envío (RESEND_TO_EMAIL/RESEND_API_KEY)");
      return NextResponse.json({ error: "Configuración de envío incompleta" }, { status: 500 });
    }
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const lineas = [
      `Nombre: ${datos.nombre}`,
      `Negocio: ${datos.negocio}`,
      `Email: ${datos.email}`,
      datos.telefono ? `Teléfono: ${datos.telefono}` : null,
      `Servicio: ${datos.servicio}`,
      `Presupuesto: ${datos.presupuesto}`,
      "",
      `Qué vende y a quién: ${datos.queVendes}`,
      datos.queTienes ? `Qué tiene ya: ${datos.queTienes}` : null
    ].filter(Boolean) as string[];
    const result = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "contacto@webcode.es",
      to: toEmail,
      replyTo: datos.email,
      subject: `Briefing webcode: ${datos.negocio} (${datos.nombre})`,
      text: lineas.join("\n"),
      html: `<p>${lineas.map((l) => escapar(l)).join("<br>")}</p>`
    });
    if (result.error) {
      console.error("Error de Resend:", result.error.message);
      return NextResponse.json({ error: "No se pudo enviar" }, { status: 502 });
    }
    return NextResponse.json({ success: true, message: "Briefing enviado correctamente" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos del formulario inválidos", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Error en briefing:", error);
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}

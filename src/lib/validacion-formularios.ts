// Validación de cliente de los formularios de contacto y briefing, escrita
// a mano para que Zod no viaje al navegador (punto 8 de la revisión de
// rendimiento: 84,7 KB gzip en home, /contacto y /briefing). Replica las
// reglas, el orden de comprobación y los mensajes de los esquemas de
// src/lib/contacto.ts y src/lib/briefing.ts, que siguen siendo la fuente
// de verdad en el servidor. La equivalencia está cubierta por
// src/lib/__tests__/validacion-formularios.test.ts: si un esquema cambia,
// ese test obliga a cambiar también esto.

export type ResultadoValidacion<T> =
  | { success: true; data: T }
  | { success: false; errores: Record<string, string> };

export interface DatosContacto {
  nombre: string;
  negocio: string;
  email: string;
  telefono?: string;
  mensaje: string;
  gdprConsent: boolean;
  website?: string;
}

export interface DatosBriefing {
  nombre: string;
  negocio: string;
  email: string;
  telefono?: string;
  servicio: string;
  queVendes: string;
  queTienes?: string;
  presupuesto: string;
  gdprConsent: boolean;
  website?: string;
}

const SERVICIOS = [
  "web-development",
  "mantenimiento",
  "e-commerce",
  "landing-pages",
  "rediseno",
  "reservas",
  "seo",
  "consulting",
  "no-lo-se"
];

const PRESUPUESTOS = ["menos-1000", "1000-3000", "3000-6000", "mas-6000", "no-lo-se"];

// El mismo regex práctico de email que usa Zod en el servidor.
const EMAIL =
  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;

// Mensaje por defecto de Zod para un max() sin mensaje propio, tal cual se
// mostraba antes en el formulario.
const demasiadoLargo = (max: number) =>
  `Too big: expected string to have <=${max} characters`;

type Entrada = Record<string, unknown>;

function texto(datos: Entrada, clave: string): string | undefined {
  const valor = datos[clave];
  return typeof valor === "string" ? valor : undefined;
}

function errorTipo(datos: Entrada, clave: string): string {
  const valor = datos[clave];
  return `Invalid input: expected string, received ${valor === undefined ? "undefined" : typeof valor}`;
}

// Campos comunes a los dos formularios. Devuelve los valores ya recortados
// (trim) como hacía el esquema, y acumula el primer error de cada campo.
function validarComunes(datos: Entrada, errores: Record<string, string>) {
  const nombre = texto(datos, "nombre")?.trim();
  if (nombre === undefined) errores.nombre = errorTipo(datos, "nombre");
  else if (nombre.length < 1) errores.nombre = "Dime tu nombre";
  else if (nombre.length > 120) errores.nombre = demasiadoLargo(120);

  const negocio = texto(datos, "negocio")?.trim();
  if (negocio === undefined) errores.negocio = errorTipo(datos, "negocio");
  else if (negocio.length < 1) errores.negocio = "Dime qué negocio tienes";
  else if (negocio.length > 160) errores.negocio = demasiadoLargo(160);

  const email = texto(datos, "email")?.trim();
  if (email === undefined) errores.email = errorTipo(datos, "email");
  else if (email.length > 254) errores.email = demasiadoLargo(254);
  else if (!EMAIL.test(email)) errores.email = "Introduce un email válido";

  const telefonoCrudo = texto(datos, "telefono");
  const telefono = telefonoCrudo?.trim();
  if (telefono !== undefined && telefono.length > 30) {
    errores.telefono = demasiadoLargo(30);
  }

  const gdprConsent = datos.gdprConsent === true;
  if (!gdprConsent) errores.gdprConsent = "Necesito tu permiso para responderte";

  // Honeypot: el esquema no recorta antes del max(), así que el límite se
  // aplica al valor tal cual llega.
  const website = texto(datos, "website");
  if (website !== undefined) {
    if (website.length > 200) errores.website = demasiadoLargo(200);
    else if (website.trim() !== "") errores.website = "Este campo debe estar vacío";
  }

  return { nombre, negocio, email, telefono, telefonoCrudo, gdprConsent, website };
}

export function validarContacto(datos: Entrada): ResultadoValidacion<DatosContacto> {
  const errores: Record<string, string> = {};
  const comunes = validarComunes(datos, errores);

  const mensaje = texto(datos, "mensaje")?.trim();
  if (mensaje === undefined) errores.mensaje = errorTipo(datos, "mensaje");
  else if (mensaje.length < 10) {
    errores.mensaje = "Cuéntame un poco más: al menos 10 caracteres";
  } else if (mensaje.length > 1500) errores.mensaje = "Máximo 1.500 caracteres";

  if (Object.keys(errores).length > 0) return { success: false, errores };
  return {
    success: true,
    data: {
      nombre: comunes.nombre as string,
      negocio: comunes.negocio as string,
      email: comunes.email as string,
      ...(comunes.telefonoCrudo !== undefined ? { telefono: comunes.telefono } : {}),
      mensaje: mensaje as string,
      gdprConsent: comunes.gdprConsent,
      ...(comunes.website !== undefined ? { website: comunes.website } : {})
    }
  };
}

export function validarBriefing(datos: Entrada): ResultadoValidacion<DatosBriefing> {
  const errores: Record<string, string> = {};
  const comunes = validarComunes(datos, errores);

  const servicio = texto(datos, "servicio");
  if (servicio === undefined || !SERVICIOS.includes(servicio)) {
    errores.servicio = `Invalid option: expected one of ${SERVICIOS.map((s) => `"${s}"`).join("|")}`;
  }

  const queVendes = texto(datos, "queVendes")?.trim();
  if (queVendes === undefined) errores.queVendes = errorTipo(datos, "queVendes");
  else if (queVendes.length < 10) errores.queVendes = "Cuéntame qué vendes y a quién";
  else if (queVendes.length > 1000) errores.queVendes = demasiadoLargo(1000);

  const queTienesCrudo = texto(datos, "queTienes");
  const queTienes = queTienesCrudo?.trim();
  if (queTienes !== undefined && queTienes.length > 1000) {
    errores.queTienes = demasiadoLargo(1000);
  }

  const presupuesto = texto(datos, "presupuesto");
  if (presupuesto === undefined || !PRESUPUESTOS.includes(presupuesto)) {
    errores.presupuesto = `Invalid option: expected one of ${PRESUPUESTOS.map((p) => `"${p}"`).join("|")}`;
  }

  if (Object.keys(errores).length > 0) return { success: false, errores };
  return {
    success: true,
    data: {
      nombre: comunes.nombre as string,
      negocio: comunes.negocio as string,
      email: comunes.email as string,
      ...(comunes.telefonoCrudo !== undefined ? { telefono: comunes.telefono } : {}),
      servicio: servicio as string,
      queVendes: queVendes as string,
      ...(queTienesCrudo !== undefined ? { queTienes } : {}),
      presupuesto: presupuesto as string,
      gdprConsent: comunes.gdprConsent,
      ...(comunes.website !== undefined ? { website: comunes.website } : {})
    }
  };
}

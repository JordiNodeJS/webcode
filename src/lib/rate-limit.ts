import { Redis } from "@upstash/redis";
import { NextResponse, type NextRequest } from "next/server";

// Límite combinado de los formularios de contacto y briefing: protege la
// cuota de Resend sin captcha. Con Upstash Redis el contador es común a
// todas las instancias; sin variables (o si Redis falla) cae a memoria,
// para que el limitador nunca tumbe el formulario.
export const LIMITE_ENVIOS = 5;
export const VENTANA_SEGUNDOS = 60 * 60;
export const MAX_CUERPO_BYTES = 16 * 1024;

export interface ResultadoLimite {
  permitido: boolean;
  restantes: number;
  reiniciaEn: number;
}

interface EntradaMemoria {
  cuenta: number;
  reiniciaEn: number;
}

// Contador en memoria con ventana fija, inyectable en tests.
export function crearContadorMemoria() {
  const entradas = new Map<string, EntradaMemoria>();
  return {
    contar(ip: string, ahora: number): ResultadoLimite {
      // Limpieza oportunista para que el mapa no crezca sin fin.
      if (entradas.size > 1000) {
        for (const [clave, entrada] of entradas) {
          if (entrada.reiniciaEn <= ahora) entradas.delete(clave);
        }
      }
      const entrada = entradas.get(ip);
      if (!entrada || entrada.reiniciaEn <= ahora) {
        const reiniciaEn = ahora + VENTANA_SEGUNDOS * 1000;
        entradas.set(ip, { cuenta: 1, reiniciaEn });
        return { permitido: true, restantes: LIMITE_ENVIOS - 1, reiniciaEn };
      }
      entrada.cuenta += 1;
      return {
        permitido: entrada.cuenta <= LIMITE_ENVIOS,
        restantes: Math.max(0, LIMITE_ENVIOS - entrada.cuenta),
        reiniciaEn: entrada.reiniciaEn
      };
    }
  };
}

const contadorMemoria = crearContadorMemoria();

let redis: Redis | null | undefined;
function clienteRedis(): Redis | null {
  if (redis !== undefined) return redis;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  redis = url && token ? new Redis({ url, token }) : null;
  return redis;
}

export function ipDePeticion(request: NextRequest): string {
  // Netlify pone la IP real en x-nf-client-connection-ip; Vercel, en
  // x-forwarded-for (primer valor) y x-real-ip.
  const netlify = request.headers.get("x-nf-client-connection-ip");
  if (netlify) return netlify.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  return "desconocida";
}

export async function comprobarLimiteFormularios(
  ip: string,
  ahora: number = Date.now()
): Promise<ResultadoLimite> {
  const cliente = clienteRedis();
  if (cliente) {
    try {
      const clave = `ratelimit:formularios:${ip}`;
      const cuenta = await cliente.incr(clave);
      if (cuenta === 1) {
        await cliente.expire(clave, VENTANA_SEGUNDOS);
      }
      const ttl = await cliente.ttl(clave);
      return {
        permitido: cuenta <= LIMITE_ENVIOS,
        restantes: Math.max(0, LIMITE_ENVIOS - cuenta),
        reiniciaEn: ahora + (ttl > 0 ? ttl : VENTANA_SEGUNDOS) * 1000
      };
    } catch (error) {
      console.error("Upstash no responde, límite en memoria:", error);
    }
  }
  return contadorMemoria.contar(ip, ahora);
}

// Puerta común de los dos formularios. El intento se cuenta antes de leer
// el cuerpo: así un script no puede probar gratis con JSON inválido,
// cuerpos enormes o el honeypot relleno, y un envío correcto cuenta una
// sola vez. Devuelve la respuesta de rechazo o null si puede seguir.
export async function controlarEnvioFormulario(
  request: NextRequest
): Promise<NextResponse | null> {
  const resultado = await comprobarLimiteFormularios(ipDePeticion(request));
  if (resultado.permitido) return null;
  const esperaSegundos = Math.max(
    1,
    Math.ceil((resultado.reiniciaEn - Date.now()) / 1000)
  );
  return NextResponse.json(
    {
      error:
        "Has enviado varios mensajes seguidos. Espera un rato y vuelve a intentarlo."
    },
    { status: 429, headers: { "Retry-After": String(esperaSegundos) } }
  );
}

// Lee el cuerpo con tope de tamaño y parsea el JSON. Los rechazos usan el
// mismo formato { error } que el resto de la ruta: 413 si es enorme y
// 400 si el JSON está malformado (antes caía en el 500 genérico).
export async function leerJsonFormulario(
  request: NextRequest
): Promise<{ body: unknown } | { respuesta: NextResponse }> {
  const texto = await request.text();
  if (new TextEncoder().encode(texto).length > MAX_CUERPO_BYTES) {
    return {
      respuesta: NextResponse.json(
        { error: "El mensaje es demasiado largo" },
        { status: 413 }
      )
    };
  }
  try {
    return { body: JSON.parse(texto) as unknown };
  } catch {
    return {
      respuesta: NextResponse.json(
        { error: "Datos del formulario inválidos" },
        { status: 400 }
      )
    };
  }
}

/**
 * API Route para revalidación manual del cache del blog.
 *
 * Seguridad: token solo por cabecera Authorization: Bearer, nunca por
 * query string (quedaría en logs e historial). Sin GET.
 *
 * @example
 * ```bash
 * curl -X POST "https://webcode.es/api/revalidate" \
 *   -H "Authorization: Bearer SECRET_TOKEN" \
 *   -H "Content-Type: application/json" \
 *   -d '{"type": "post", "slug": "nextjs-16-features"}'
 * ```
 */

import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const revalidateSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("post"),
    slug: z
      .string()
      .trim()
      .min(1)
      .max(200)
      .regex(/^[a-z0-9-]+$/i, "Slug inválido")
  }),
  z.object({
    type: z.literal("tag"),
    tag: z.string().trim().min(1).max(100)
  }),
  z.object({ type: z.enum(["list", "tags", "slugs", "all"]) })
]);

type RevalidateRequest = z.infer<typeof revalidateSchema>;

function verifyAuth(request: NextRequest): boolean {
  const validToken = process.env.REVALIDATE_SECRET_TOKEN;
  if (!validToken) {
    console.error("REVALIDATE_SECRET_TOKEN no está configurado");
    return false;
  }
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice("Bearer ".length)
    : null;
  if (!token) return false;
  const recibido = Buffer.from(token);
  const esperado = Buffer.from(validToken);
  return (
    recibido.length === esperado.length &&
    timingSafeEqual(recibido, esperado)
  );
}

function revalidateByType(data: RevalidateRequest): string[] {
  switch (data.type) {
    case "post":
      revalidatePath(`/blog/${data.slug}`, "page");
      return [`/blog/${data.slug}`];
    case "tag":
      revalidatePath(`/blog/tag/${data.tag.toLowerCase()}`, "page");
      return [`/blog/tag/${data.tag.toLowerCase()}`];
    case "list":
    case "tags":
      revalidatePath("/blog", "page");
      return ["/blog"];
    case "slugs":
    case "all":
      revalidatePath("/blog", "layout");
      return ["/blog (layout)"];
  }
}

export async function POST(request: NextRequest) {
  if (!verifyAuth(request)) {
    return NextResponse.json(
      { error: "No autorizado", message: "Token de revalidación inválido" },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Datos inválidos", message: "El cuerpo debe ser JSON válido" },
      { status: 400 }
    );
  }

  const parsed = revalidateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Datos inválidos",
        message:
          "Tipo debe ser post (con slug), tag (con tag), list, tags, slugs o all"
      },
      { status: 400 }
    );
  }

  try {
    const paths = revalidateByType(parsed.data);
    return NextResponse.json({
      revalidated: true,
      type: parsed.data.type,
      paths,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error en revalidación:", error);
    return NextResponse.json(
      { error: "Error en revalidación", message: "No se pudo revalidar" },
      { status: 500 }
    );
  }
}

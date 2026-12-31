import { z } from "zod";

// Esquema del formulario de contacto en el servidor, fuente de verdad. El
// cliente valida con la réplica manual de src/lib/validacion-formularios.ts
// para que Zod no viaje al navegador.
export const contactoSchema = z.object({
  nombre: z.string().trim().min(1, "Dime tu nombre").max(120),
  negocio: z.string().trim().min(1, "Dime qué negocio tienes").max(160),
  email: z.string().trim().max(254).email("Introduce un email válido"),
  telefono: z.string().trim().max(30).optional().or(z.literal("")),
  mensaje: z
    .string()
    .trim()
    .min(10, "Cuéntame un poco más: al menos 10 caracteres")
    .max(1500, "Máximo 1.500 caracteres"),
  gdprConsent: z
    .boolean()
    .refine((val) => val === true, "Necesito tu permiso para responderte"),
  website: z
    .string()
    .max(200)
    .optional()
    .refine((val) => !val || val.trim() === "", { message: "Este campo debe estar vacío" })
});

export type ContactoData = z.infer<typeof contactoSchema>;

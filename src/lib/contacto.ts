import { z } from "zod";

// Esquema único del formulario de contacto (cliente y servidor).
export const contactoSchema = z.object({
  nombre: z.string().trim().min(1, "Dime tu nombre"),
  negocio: z.string().trim().min(1, "Dime qué negocio tienes"),
  email: z.string().trim().email("Introduce un email válido"),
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
    .optional()
    .refine((val) => !val || val.trim() === "", { message: "Este campo debe estar vacío" })
});

export type ContactoData = z.infer<typeof contactoSchema>;

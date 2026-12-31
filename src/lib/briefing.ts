import { z } from "zod";

export const briefingSchema = z.object({
  nombre: z.string().trim().min(1, "Dime tu nombre").max(120),
  negocio: z.string().trim().min(1, "Dime qué negocio tienes").max(160),
  email: z.string().trim().max(254).email("Introduce un email válido"),
  telefono: z.string().trim().max(30).optional().or(z.literal("")),
  servicio: z.enum([
    "web-development",
    "mantenimiento",
    "e-commerce",
    "landing-pages",
    "rediseno",
    "reservas",
    "seo",
    "consulting",
    "no-lo-se"
  ]),
  queVendes: z.string().trim().min(10, "Cuéntame qué vendes y a quién").max(1000),
  queTienes: z.string().trim().max(1000).optional().or(z.literal("")),
  presupuesto: z.enum(["menos-1000", "1000-3000", "3000-6000", "mas-6000", "no-lo-se"]),
  gdprConsent: z
    .boolean()
    .refine((val) => val === true, "Necesito tu permiso para responderte"),
  website: z
    .string()
    .max(200)
    .optional()
    .refine((val) => !val || val.trim() === "", { message: "Este campo debe estar vacío" })
});

export type BriefingData = z.infer<typeof briefingSchema>;

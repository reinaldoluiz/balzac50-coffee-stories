import { z } from "zod";
export const contactCategories = [
  "Cafetería / B2B",
  "Comprador",
  "Muestras de lote / Qishr",
  "Prensa",
  "Lista de espera",
] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150),
  category: z.enum(contactCategories),
  message: z.string().trim().min(10).max(3000),
  consent: z.literal(true),
  trap: z.string().max(200),
});

import { z } from "zod";

export const bookingSchema = z.object({
  serviceIds: z.array(z.string()).min(1, "Selecciona al menos un servicio"),
  date: z.string().min(1, "Selecciona una fecha"),
  time: z.string().min(1, "Selecciona una hora"),
  name: z.string().min(2, "Nombre demasiado corto"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const serviceSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  shortDescription: z.string().optional(),
  duration: z.number().int().min(15).max(480),
  price: z.number().min(0),
  categoryId: z.string().min(1),
  featured: z.boolean(),
  active: z.boolean(),
  benefits: z.array(z.string()),
  contraindications: z.array(z.string()),
  images: z.array(z.string()),
});

export type ServiceInput = z.infer<typeof serviceSchema>;

export const appointmentUpdateSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"]),
  notes: z.string().optional(),
});

export const clientSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

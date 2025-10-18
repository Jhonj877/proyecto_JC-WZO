import { z } from 'zod';

export const tareaSchema = z.object({
  titulo: z.string().min(1, "El título es obligatorio"),
  descripcion: z.string().optional(),
  Usuario_id: z.string().optional(), // <-- Ahora es opcional
});

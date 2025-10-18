import { connectToDatabase } from '@/lib/mongoose';
import Tarea from '@/models/Tareas';
import { tareaSchema } from '../schemas/tareaSchema';

export async function obtenerTareas() {
  await connectToDatabase();
  return Tarea.find().populate('Usuario_id');
}

type TareaInput = {
  titulo: string;
  descripcion?: string;
  Usuario_id?: string;
};

export async function crearTarea(data: TareaInput) {
  const parsed = tareaSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error('Datos de tarea inválidos');
  }
  await connectToDatabase();
  const nuevaTarea = new Tarea(parsed.data);
  await nuevaTarea.save();
  return await nuevaTarea.populate('Usuario_id');
}

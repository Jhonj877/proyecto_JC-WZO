//tareas/route.ts
import { connectToDatabase } from '@/lib/mongoose';
import Tarea from '@/models/Tareas';
import { requireAuth } from '@/middleware/auth';
import { NextRequest } from 'next/server';
import * as jwt from 'jsonwebtoken'; // <-- usar import * as jwt en vez de import default

export async function GET(request: NextRequest): Promise<Response> {
  const auth = requireAuth(request);
  if (auth) return auth;

  await connectToDatabase();

  // Obtener usuario actual
  const token = request.cookies.get('token')?.value;
  let usuarioId = null;
  let rol = null;
  if (token) {
    try {
      const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta';
      const decoded = jwt.verify(token, JWT_SECRET) as { id: string; rol: string };
      usuarioId = decoded.id;
      rol = decoded.rol;
    } catch {
      return Response.json({ message: 'Token inválido' }, { status: 401 });
    }
  }

  let tareas;
  if (rol === 'admin') {
    tareas = await Tarea.find().populate('Usuario_id');
  } else {
    tareas = await Tarea.find({ Usuario_id: usuarioId }).populate('Usuario_id');
  }
  return Response.json(tareas, { status: 200 });
}

export async function POST(request: NextRequest): Promise<Response> {
  const auth = requireAuth(request);
  if (auth) return auth;

  await connectToDatabase();

  try {
    const data = await request.json();
    // Validar campos requeridos
    if (!data.titulo || typeof data.titulo !== 'string') {
      console.error('Falta el título o no es string');
      return Response.json({ message: 'El título es obligatorio' }, { status: 400 });
    }
    // Permite crear tarea sin usuario asignado
    const nuevaTarea = new Tarea({
      titulo: data.titulo,
      descripcion: data.descripcion,
      completada: false,
      Usuario_id: data.Usuario_id || null
    });
    await nuevaTarea.save();
    console.log('Tarea creada:', nuevaTarea);
    return Response.json(nuevaTarea, { status: 201 });
  } catch (error) {
    let message = 'Error desconocido';
    if (error instanceof Error) {
      message = error.message;
      console.error('Error al crear tarea:', message);
    }
    return Response.json({ message }, { status: 400 });
  }
}
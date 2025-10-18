//usuarios/[id]route.ts

import { connectToDatabase } from '@/lib/mongoose';
import Usuario, { IUsuario } from '@/models/Usuario';
import { actualizarUsuario } from '@/controllers/usuarioController';

// GET /api/usuarios/[id]
export async function GET(
  request: Request,
  context: { params: { id: string } }
): Promise<Response> {
  await connectToDatabase();

  const { id } = await context.params; // <-- await aquí

  if (!id) {
    return Response.json({ message: 'ID inválido' }, { status: 400 });
  }

  try {
    const usuario = await Usuario.findById(id).exec();

    if (!usuario) {
      return Response.json({ message: 'Usuario no encontrado' }, { status: 404 });
    }

    return Response.json(usuario, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error desconocido';
    return Response.json({ message }, { status: 400 });
  }
}

// PUT /api/usuarios/[id]
export async function PUT(
  request: Request,
  context: { params: { id: string } }
): Promise<Response> {
  await connectToDatabase();

  const { id } = await context.params; // <-- await aquí

  if (!id) {
    return Response.json({ message: 'ID inválido' }, { status: 400 });
  }

  const data: Partial<IUsuario> = await request.json();

  try {
    // Usa el controlador para actualizar (cifra la contraseña si viene)
    const usuarioActualizado = await actualizarUsuario(id, data);
    return Response.json(usuarioActualizado, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error desconocido';
    return Response.json({ message }, { status: 400 });
  }
}

// DELETE /api/usuarios/[id]
export async function DELETE(
  request: Request,
  context: { params: { id: string } }
): Promise<Response> {
  await connectToDatabase();

  const { id } = await context.params; // <-- await aquí

  if (!id) {
    return Response.json({ message: 'ID inválido' }, { status: 400 });
  }

  try {
    const usuarioEliminado = await Usuario.findByIdAndDelete(id).exec();

    if (!usuarioEliminado) {
      return Response.json({ message: 'Usuario no encontrado' }, { status: 404 });
    }

    return Response.json({ message: 'Usuario eliminado correctamente' }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error desconocido';
    return Response.json({ message }, { status: 400 });
  }
}
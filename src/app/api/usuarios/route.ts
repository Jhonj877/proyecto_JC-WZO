import { obtenerUsuarios, crearUsuario } from '@/controllers/usuarioController';

// Obtener todos los usuarios
export async function GET(): Promise<Response> {
  const usuarios = await obtenerUsuarios();
  return Response.json(usuarios, { status: 200 });
}

// Crear un nuevo usuario
export async function POST(request: Request): Promise<Response> {
  try {
    const data = await request.json();
    // Solo asigna 'usuario' si el campo rol es undefined (no si es falsy)
    if (typeof data.rol === 'undefined') {
      data.rol = 'usuario';
    }
    const nuevoUsuario = await crearUsuario(data);
    return Response.json(nuevoUsuario, { status: 201 });
  } catch (error) {
    let message = 'Error desconocido';
    if (error instanceof Error) {
      message = error.message;
    }
    return Response.json({ message }, { status: 400 });
  }
}
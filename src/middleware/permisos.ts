import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'clave_secreta');

export async function requirePermiso(request: NextRequest, permiso: string) {
  const token = request.cookies.get('token')?.value;
  if (!token) {
    return NextResponse.json({ message: 'No autorizado' }, { status: 401 });
  }
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    // Ejemplo: payload.permisos = ['admin', 'crear-tarea']
    if (!payload.permisos || !Array.isArray(payload.permisos) || !payload.permisos.includes(permiso)) {
      return NextResponse.json({ message: 'Sin permisos suficientes' }, { status: 403 });
    }
    return null; // null significa que puede continuar
  } catch {
    return NextResponse.json({ message: 'Token inválido o expirado' }, { status: 401 });
  }
}

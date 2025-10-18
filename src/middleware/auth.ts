import { NextRequest, NextResponse } from 'next/server';
import * as jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta';

export function requireAuth(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  if (!token) {
    return NextResponse.json({ message: 'No autorizado' }, { status: 401 });
  }
  try {
    jwt.verify(token, JWT_SECRET);
    return null; // Autenticado
  } catch {
    return NextResponse.json({ message: 'Token inválido o expirado' }, { status: 401 });
  }
}


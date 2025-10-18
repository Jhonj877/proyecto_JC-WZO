import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'clave_secreta')

// Rutas protegidas
const protectedRoutes = [
  '/api/tareas',
  '/api/tareas/',
  '/api/tareas/:path*',
  '/api/usuarios',
  '/api/usuarios/',
  '/api/usuarios/:path*'
]

export async function middleware(request: NextRequest) {
  // Solo proteger rutas que empiecen por /api/tareas
  if (protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route.replace(':path*', '')))) {
    const token = request.cookies.get('token')?.value
    if (!token) {
      console.error('No token en cookies');
      return NextResponse.json({ message: 'No autorizado' }, { status: 401 })
    }
    try {
      await jwtVerify(token, JWT_SECRET)
      return NextResponse.next()
    } catch (err) {
      console.error('Error JWT:', err)
      // Devuelve el mensaje real del error JWT para depuración
      return NextResponse.json({ message: 'Token inválido o expirado', error: err instanceof Error ? err.message : String(err) }, { status: 401 })
    }
  }
  return NextResponse.next()
}

// Configuración para que Next.js sepa qué rutas usar el middleware
export const config = {
  matcher: ['/api/tareas/:path*', '/api/usuarios/:path*']
}

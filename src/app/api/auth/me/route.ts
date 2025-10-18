import { NextRequest, NextResponse } from 'next/server';
import * as jwt from 'jsonwebtoken'; // <-- usar import * as jwt
import Usuario from '@/models/Usuario';
import { connectToDatabase } from '@/lib/mongoose';

const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta';

export async function GET(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  if (!token) {
    return NextResponse.json({ usuario: null }, { status: 200 });
  }
  try {
    // Define un tipo seguro para el payload del JWT
    interface TokenPayload extends jwt.JwtPayload {
      id?: string;
      rol?: string;
    }
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload; // <-- ya no use `any`
    await connectToDatabase();
    const usuario = await Usuario.findById(decoded.id).lean();
    if (!usuario) {
      return NextResponse.json({ usuario: null }, { status: 200 });
    }
    return NextResponse.json({ usuario }, { status: 200 });
  } catch {
    // no se declara la variable del catch porque antes no se usaba
    return NextResponse.json({ usuario: null }, { status: 200 });
  }
}

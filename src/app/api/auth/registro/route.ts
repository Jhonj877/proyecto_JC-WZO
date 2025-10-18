import { NextResponse, NextRequest } from 'next/server'
import { connectToDatabase } from '@/lib/mongoose'
import Usuario from '@/models/Usuario'
import bcrypt from 'bcryptjs'

export async function POST(req: NextRequest): Promise<Response> {
  try {
    await connectToDatabase()
    const { nombre, email, contrasena } = await req.json()

    if (!nombre || !email || !contrasena) {
      return NextResponse.json({ message: 'Todos los campos son requeridos' }, { status: 400 })
    }

    const usuarioExistente = await Usuario.findOne({ email })

    if (usuarioExistente) {
      return NextResponse.json({ message: 'El usuario ya existe' }, { status: 409 })
    }

    const hashedPassword = bcrypt.hashSync(contrasena, 10)

    const nuevoUsuario = new Usuario({
      nombre,
      email,
      contrasena: hashedPassword,
      rol: 'usuario' // <-- Siempre asigna el rol "usuario" al registrar
    })

    await nuevoUsuario.save()

    return NextResponse.json({ message: 'Usuario registrado exitosamente' }, { status: 201 })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error al registrar usuario'
    return NextResponse.json({ message }, { status: 500 })
  }
}
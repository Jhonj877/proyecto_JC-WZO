import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import * as jwt from "jsonwebtoken" // <-- usar import * as jwt
import { connectToDatabase } from "@/lib/mongoose"
import Usuario from "@/models/Usuario"

const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta'
export async function POST(request: Request): Promise<Response> {
    try {
        await connectToDatabase()
        const { email, contrasena } = await request.json()
    
        if (!email || !contrasena) {
            return NextResponse.json({ message: "Email y contraseña son requeridos" }, { status: 400 })
        }
    
        const usuario = await Usuario.findOne({ email })
    
        if (!usuario) {
            return NextResponse.json({ message: "Usuario no encontrado" }, { status: 404 })
        }
    
        const isPasswordValid = bcrypt.compareSync(contrasena, usuario.contrasena)
    
        if (!isPasswordValid) {
            return NextResponse.json({ message: "Contraseña incorrecta" }, { status: 401 })
        }
    
        // Incluye el rol en el token
        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol },
            JWT_SECRET,
            { expiresIn: '7d' }
        )

        const response = NextResponse.json({ usuario }, { status: 200 })
        response.headers.set(
            "Set-Cookie",
            `token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Strict`
        )
        return response
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error al iniciar sesión"
        return NextResponse.json({ message }, { status: 500 })
    }
}
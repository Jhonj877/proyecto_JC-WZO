import { connectToDatabase } from '@/lib/mongoose';
import Usuario, { IUsuario } from '@/models/Usuario';
import { usuarioSchema } from '@/schemas/usuarioSchema';
import bcrypt from 'bcryptjs';

interface UsuarioInput {
  nombre: string;
  email: string;
  contrasena: string;
  rol?: 'usuario' | 'admin';
}

export async function obtenerUsuarios() {
  await connectToDatabase();
  return Usuario.find();
}

export async function crearUsuario(data: UsuarioInput) {
  const parsed = usuarioSchema.safeParse(data);
  if (!parsed.success) {
    // Devuelve el mensaje de error de Zod
    const errorMsg = parsed.error.errors[0]?.message || 'Datos de usuario inválidos';
    throw new Error(errorMsg);
  }
  await connectToDatabase();
  // Cifrar la contraseña antes de guardar (asegura que nunca sea undefined)
  const passwordToHash = parsed.data.contrasena ?? '';
  const hashedPassword = bcrypt.hashSync(passwordToHash, 10);

  // Usa el valor de parsed.data.rol si viene, si no, no lo pongas (deja que Mongoose use el default)
  const usuarioData: {
    nombre: string;
    email: string;
    contrasena: string;
    rol?: 'usuario' | 'admin';
  } = {
    nombre: parsed.data.nombre,
    email: parsed.data.email,
    contrasena: hashedPassword,
  };
  if (typeof parsed.data.rol !== 'undefined') {
    usuarioData.rol = parsed.data.rol;
  }

  const nuevoUsuario = new Usuario(usuarioData);
  await nuevoUsuario.save();
  return nuevoUsuario;
}

export async function actualizarUsuario(id: string, data: Partial<IUsuario>) {
  await connectToDatabase();
  const updateData: Partial<IUsuario> = { ...data };
  if (data.contrasena && typeof data.contrasena === 'string') {
    updateData.contrasena = bcrypt.hashSync(data.contrasena, 10);
  }
  // Permitir actualizar el campo rol aunque sea 'usuario' o 'admin'
  if (typeof data.rol !== 'undefined') {
    updateData.rol = data.rol;
  }
  const usuarioActualizado = await Usuario.findByIdAndUpdate(id, updateData, { new: true });
  if (!usuarioActualizado) throw new Error('Usuario no encontrado');
  // Si el usuario no tiene rol, asígnale 'usuario' por defecto
  if (!usuarioActualizado.rol) {
    usuarioActualizado.rol = 'usuario';
    await usuarioActualizado.save();
  }
  return usuarioActualizado;
}



import mongoose from 'mongoose';

const UsuarioSchema = new mongoose.Schema({
  nombre: String,
  email: String,
  contrasena: String,
  rol: { type: String, enum: ['usuario', 'admin'], default: 'usuario' } // <-- Nuevo campo
});

export interface IUsuario extends mongoose.Document {
  nombre?: string;
  email?: string;
  contrasena?: string;
  rol?: 'usuario' | 'admin'; // <-- Nuevo campo en la interfaz
}

const Usuario = mongoose.models.Usuario || mongoose.model<IUsuario>('Usuario', UsuarioSchema);

export default Usuario;
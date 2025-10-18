export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  contrasena: string;
  rol?: 'usuario' | 'admin'; // <-- Nuevo campo
  _id?: string; // <-- Agregado para compatibilidad con Mongoose
}
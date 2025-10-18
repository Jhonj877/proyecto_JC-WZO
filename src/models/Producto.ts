import mongoose from "mongoose";

const ProductoSchema = new mongoose.Schema({
  nombre: String,
  precio: Number,
  descripcion: String,
});

export default mongoose.models.Producto || mongoose.model('Producto', ProductoSchema);

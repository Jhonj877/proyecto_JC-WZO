//Model tarea

import mongoose from "mongoose";

const TareaSchema = new mongoose.Schema({
    titulo: String,
    descripcion: String,
    completada: {type: Boolean, default: false},
    Usuario_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario'}
});

export default mongoose.models.Tarea || mongoose.model('Tarea',TareaSchema);
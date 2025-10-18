import { connectToDatabase } from "@/lib/mongoose";
import Tarea from "@/models/Tareas";
import { NextRequest } from "next/server";

// GET - Obtener una tarea por ID
export async function GET(  req: NextRequest,  { params }: { params: { id: string } }): Promise<Response> {
  try {
    await connectToDatabase();
    const tarea = await Tarea.findById(params.id).populate("Usuario_id");
    if (!tarea) {
      return new Response(JSON.stringify({ message: "Tarea no encontrada" }), { status: 404 });
    }
    return new Response(JSON.stringify(tarea), {status: 200,headers: { "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Error al obtener tarea";
      return new Response(JSON.stringify({ message }), { status: 500 });
  }
}

// PUT - Actualizar una tarea por ID
export async function PUT(req: NextRequest,  { params }: { params: { id: string } }): Promise<Response> {
  try {
    await connectToDatabase();
    const datos = await req.json();
    // Permite actualizar el campo 'completada'
    const tareaActualizada = await Tarea.findByIdAndUpdate(
      params.id,
      { $set: datos },
      { new: true }
    );
    if (!tareaActualizada) {
      return new Response(JSON.stringify({ message: "Tarea no encontrada" }), { status: 404 });
    }
    return new Response(JSON.stringify(tareaActualizada), {status: 200,headers: { "Content-Type": "application/json" },});
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error al actualizar tarea";
    return new Response(JSON.stringify({ message }), { status: 500 });
  }
}

// DELETE - Eliminar una tarea por ID
export async function DELETE(req: NextRequest,{ params }: { params: { id: string } }): Promise<Response> {
  try {
    await connectToDatabase();
    const tareaEliminada = await Tarea.findByIdAndDelete(params.id);
    if (!tareaEliminada) {
      return new Response(JSON.stringify({ message: "Tarea no encontrada" }), { status: 404 });
    }
    return new Response(JSON.stringify({ message: "Tarea eliminada" }), {status: 200,headers: { "Content-Type": "application/json" },});
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error al eliminar tarea";
    return new Response(JSON.stringify({ message }), { status: 500 });
  }
}
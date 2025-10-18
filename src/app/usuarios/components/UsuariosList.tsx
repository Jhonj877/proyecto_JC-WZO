'use client';

import { Usuario } from "@/types/usuario";
import { eliminarUsuario } from "@/lib/userService";
import { useEffect, useState } from "react";

interface Tarea {
  _id: string;
  titulo: string;
  descripcion?: string;
  Usuario_id?: string | { _id: string } | null;
  completada?: boolean; // <-- Agrega esta línea
}

interface UsuariosListProps {
  usuarios: Usuario[];
  usuarioActual?: Usuario | null;
}

export default function UsuariosList({ usuarios, usuarioActual }: UsuariosListProps) {
  const [tareas, setTareas] = useState<Tarea[]>([]);

  useEffect(() => {
    fetch('/api/tareas', { credentials: 'include' })
      .then(res => res.json())
      .then(setTareas)
  }, []);

  async function handleEliminar(id: string) {
    const confirmar = window.confirm('¿Seguro que deseas eliminar este usuario?');
    if (confirmar) {
      await eliminarUsuario(id);
      window.location.reload();
    }
  }

  async function handleToggleCompletada(id: string, completada: boolean) {
    await fetch(`/api/tareas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completada: !completada }),
    });
    // Refresca tareas
    fetch('/api/tareas', { credentials: 'include' })
      .then(res => res.json())
      .then(setTareas)
  }

  const tareasArray = Array.isArray(tareas) ? tareas : [];

  return (
    <div className="grid grid-cols-1 gap-6">
      {usuarios.map((usuario) => (
        <div
          key={usuario._id}
          className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-xs text-gray-400">ID:</span>
              <span className="text-xs text-gray-600 ml-1">{usuario._id}</span>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold
              ${usuario.rol === 'admin'
                ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white'
                : 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white'}`}>
              {usuario.rol === 'admin'
                ? 'Administrador'
                : usuario.rol === 'usuario' || !usuario.rol
                  ? 'Usuario'
                  : 'Sin rol'}
            </span>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-800">{usuario.nombre}</span>
              <span className="text-sm text-gray-500">{usuario.email}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {(usuarioActual?.rol === "admin" || usuarioActual?._id === usuario._id) && (
              <>
                <a
                  href={`/usuarios/${usuario._id}`}
                  className="bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 rounded transition"
                >
                  Editar
                </a>
                <button
                  type="button"
                  className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded transition"
                  onClick={() => handleEliminar(usuario._id!)}
                >
                  Eliminar
                </button>
              </>
            )}
          </div>
          <div className="mt-4">
            <span className="font-semibold text-gray-700">Tareas:</span>
            <ul className="list-disc ml-6 text-sm mt-1">
              {tareasArray.filter(
                t =>
                  t.Usuario_id === usuario._id ||
                  (typeof t.Usuario_id === "object" && t.Usuario_id?._id === usuario._id)
              ).length === 0
                ? <li className="text-gray-400">Sin tareas</li>
                : tareasArray
                    .filter(
                      t =>
                        t.Usuario_id === usuario._id ||
                        (typeof t.Usuario_id === "object" && t.Usuario_id?._id === usuario._id)
                    )
                    .map(t => (
                      <li key={t._id} className="mb-1 flex items-center gap-2">
                        <span className={`font-medium ${t.completada ? "line-through text-green-600" : "text-gray-800"}`}>
                          {t.titulo}
                        </span>
                        {t.descripcion && (
                          <span className="text-gray-500 ml-2">- {t.descripcion}</span>
                        )}
                        <input
                          type="checkbox"
                          checked={!!t.completada}
                          onChange={() => handleToggleCompletada(t._id, !!t.completada)}
                          title="Marcar como completada"
                        />
                      </li>
                    ))
              }
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

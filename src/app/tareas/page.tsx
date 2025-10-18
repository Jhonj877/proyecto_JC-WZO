// este es el que esta en app/tareas/page.tsx 

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Usuario } from "@/types/usuario";

interface Tarea {
  _id: string;
  titulo: string;
  descripcion?: string;
  completada: boolean;
  Usuario_id?: Usuario;
}

export default function TareasPage() {
  const [tareas, setTareas] = useState<Tarea[]>([])
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editId, setEditId] = useState<string | null>(null)
  const [editTitulo, setEditTitulo] = useState('')
  const [editDescripcion, setEditDescripcion] = useState('')
  const router = useRouter()

  // Verifica sesión antes de cargar datos
  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (!data.usuario) {
          router.push('/auth/login')
        } else {
          fetchTareas()
          fetchUsuarios()
        }
      })
  }, [router])

  const fetchTareas = () => {
    setLoading(true)
    fetch('/api/tareas', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        setTareas(Array.isArray(data) ? data : [])
        setLoading(false)
      })
  }

  const fetchUsuarios = () => {
    fetch('/api/usuarios', { credentials: 'include' })
      .then(res => res.json())
      .then(setUsuarios)
  }

  // Crear tarea sin usuario asignado
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ titulo, descripcion }),
    })
    if (!res.ok) {
      const data = await res.json()
      setError(data.message || 'Error al crear tarea')
      return
    }
    setTitulo('')
    setDescripcion('')
    fetchTareas()
  }

  // Asignar usuario a tarea
  const handleAsignar = async (tareaId: string, usuarioId: string) => {
    await fetch(`/api/tareas/${tareaId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ Usuario_id: usuarioId }),
    })
    fetchTareas()
  }

  // Eliminar tarea
  const handleEliminar = async (tareaId: string) => {
    await fetch(`/api/tareas/${tareaId}`, {
      method: 'DELETE',
      credentials: 'include',
    })
    fetchTareas()
  }

  // Iniciar edición
  const handleEditar = (t: Tarea) => {
    setEditId(t._id)
    setEditTitulo(t.titulo)
    setEditDescripcion(t.descripcion || '')
  }

  // Guardar edición
  const handleGuardar = async (tareaId: string) => {
    await fetch(`/api/tareas/${tareaId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ titulo: editTitulo, descripcion: editDescripcion }),
    })
    setEditId(null)
    setEditTitulo('')
    setEditDescripcion('')
    fetchTareas()
  }

  // Cancelar edición
  const handleCancelarEdicion = () => {
    setEditId(null)
    setEditTitulo('')
    setEditDescripcion('')
  }

  if (loading) return <p>Cargando...</p>

  return (
    <div className="w-full bg-gray-900 min-h-screen flex justify-center py-8 px-4">
      <div className="w-full max-w-5xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-300">Gestión de Tareas</h2>
        <form onSubmit={handleSubmit} className="mb-8 bg-gray-800 rounded-lg shadow p-6 flex flex-col gap-4 border border-blue-900">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Título"
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              className="border border-gray-700 bg-gray-900 text-white p-2 rounded flex-1"
              required
            />
            <input
              type="text"
              placeholder="Descripción"
              value={descripcion}
              onChange={e => setDescripcion(e.target.value)}
              className="border border-gray-700 bg-gray-900 text-white p-2 rounded flex-1"
            />
          </div>
          <button type="submit" className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 font-semibold">
            Crear Tarea
          </button>
          {error && <div className="text-red-400">{error}</div>}
        </form>

        <h3 className="text-2xl font-semibold mb-4 text-blue-200">Listado de Tareas</h3>
        <div className="grid gap-6 md:grid-cols-2">
          {(Array.isArray(tareas) ? tareas : []).map(t => (
            <div key={t._id} className="w-full bg-gray-800 rounded-lg shadow border border-gray-700 p-4 flex flex-col gap-2 break-words overflow-hidden">
              {editId === t._id ? (
                <div className="flex flex-col gap-2">
                  <input
                    type="text"
                    value={editTitulo}
                    onChange={e => setEditTitulo(e.target.value)}
                    className="border border-gray-700 bg-gray-900 text-white p-1 rounded"
                  />
                  <input
                    type="text"
                    value={editDescripcion}
                    onChange={e => setEditDescripcion(e.target.value)}
                    className="border border-gray-700 bg-gray-900 text-white p-1 rounded"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleGuardar(t._id)}
                      className="bg-green-700 text-white px-2 py-1 rounded"
                    >
                      Guardar
                    </button>
                    <button
                      onClick={handleCancelarEdicion}
                      className="bg-gray-600 text-white px-2 py-1 rounded"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <strong className="text-lg text-blue-200 truncate max-w-[60%]">{t.titulo}</strong>
                    <span className={`px-2 py-1 rounded text-xs ${t.completada ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>
                      {t.completada ? 'Completada' : 'Pendiente'}
                    </span>
                  </div>
                  <div className="text-gray-200 break-words">{t.descripcion}</div>
                  <div className="text-sm text-gray-400 truncate">
                    Asignada a: {t.Usuario_id?.nombre || t.Usuario_id?.email || 'Sin usuario'}
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 mt-2 items-stretch">
                    <select
                      value={t.Usuario_id?._id || ''}
                      onChange={e => handleAsignar(t._id, e.target.value)}
                      className="min-w-0 border border-gray-700 bg-gray-900 text-white p-1 rounded flex-1"
                    >
                      <option value="">Asignar usuario...</option>
                      {usuarios.map(u => (
                        <option key={u._id} value={u._id}>{u.nombre} ({u.email})</option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleEditar(t)}
                      className="flex-shrink-0 bg-yellow-600 text-white px-2 py-1 rounded hover:bg-yellow-700"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleEliminar(t._id)}
                      className="flex-shrink-0 bg-red-700 text-white px-2 py-1 rounded hover:bg-red-800"
                    >
                      Eliminar
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

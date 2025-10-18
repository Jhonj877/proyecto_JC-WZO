'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import useSWR, { mutate } from 'swr'
import { fetcher } from '@/lib/fetcher'
import { actualizarUsuario, eliminarUsuario } from '@/lib/userService'
import { useParams } from 'next/navigation'
import { Usuario } from "@/types/usuario";

export default function EditarUsuarioPage() {
  const router = useRouter()
  const params = useParams()
  const id = params?.id as string

  const { data: usuario } = useSWR(`/api/usuarios/${id}`, fetcher)
  const [usuarioActual, setUsuarioActual] = useState<Usuario | null>(null);

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [rol, setRol] = useState<'usuario' | 'admin'>('usuario')

  useEffect(() => {
    // Obtiene el usuario logueado
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.usuario) setUsuarioActual(data.usuario);
      });
  }, []);

  useEffect(() => {
    if (usuario) {
      setNombre(usuario.nombre)
      setEmail(usuario.email)
      setContrasena('')
      setRol(usuario.rol || 'usuario')
    }
  }, [usuario])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const datos: Partial<Usuario> = { nombre, email }
    // Solo admin puede cambiar el rol
    if (usuarioActual?.rol === "admin") {
      datos.rol = rol
    }
    if (contrasena && contrasena.trim() !== '') {
      datos.contrasena = contrasena
    }
    await actualizarUsuario(id, datos)
    await mutate(`/api/usuarios/${id}`)
    router.push('/usuarios')
  }

  const handleCancelar = () => {
    router.push('/usuarios')
  }

  const handleEliminar = async () => {
    const confirmar = window.confirm('¿Seguro que deseas eliminar este usuario?')
    if (confirmar) {
      await eliminarUsuario(id)
      router.push('/usuarios')
    }
  }

  if (!usuario) return <p>Cargando...</p>

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-4">
      <h2 className="text-2xl font-bold">Editar Usuario</h2>
      <input
        type="text"
        placeholder="Nombre"
        className="border p-2 w-full"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Correo"
        className="border p-2 w-full"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Contraseña (dejar vacío para no cambiar)"
        className="border p-2 w-full"
        value={contrasena}
        onChange={(e) => setContrasena(e.target.value)}
      />
      {/* Solo admin puede cambiar el rol */}
      {usuarioActual?.rol === "admin" && (
        <select
          className="border p-2 w-full"
          value={rol}
          onChange={e => setRol(e.target.value as 'usuario' | 'admin')}
          required
        >
          <option value="usuario">Usuario</option>
          <option value="admin">Administrador</option>
        </select>
      )}
      <div className="mt-4 text-lg">
        <span className="font-semibold">Rol actual:</span>{" "}
        <span className={rol === 'admin' ? "text-blue-700 font-bold" : "text-gray-700 font-bold"}>
          {rol === 'admin' ? 'Administrador' : 'Usuario'}
        </span>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-300">
          Actualizar
        </button>
        <button
          type="button"
          onClick={handleEliminar}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-400"
        >
          Eliminar
        </button>
        <button
          type="button"
          onClick={handleCancelar}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-300"
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}
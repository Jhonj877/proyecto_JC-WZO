"use client";
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { crearUsuario } from '@/lib/userService'

export default function CrearUsuarioPage() {
  const router = useRouter()
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [rol, setRol] = useState<'usuario' | 'admin'>('usuario')
  const [error, setError] = useState('')

  // Bloquea acceso si no hay sesión o si el usuario no es admin
  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (!data.usuario) {
          router.push('/auth/login')
        } else if (data.usuario.rol !== 'admin') {
          router.push('/usuarios')
        }
      })
  }, [router])
  //hasta aca, por si hay un erro con el usuario solo pon esten codigo que va desde "bloquea acceso si no hay sesión" hasta aca para que puedas crear un usuario con el de admin 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const res = await crearUsuario({ nombre, email, contrasena, rol })
    if (res.message) {
      setError(res.message)
      return
    }
    router.push('/usuarios')
  }

  const handleCancelar = () => {
    router.push('/usuarios')
  }

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-4">
      <h2 className="text-2xl font-bold">Crear Usuario</h2>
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
        placeholder="Email"
        className="border p-2 w-full"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Contraseña"
        className="border p-2 w-full"
        value={contrasena}
        onChange={(e) => setContrasena(e.target.value)}
        required
      />
      <select
        className="border p-2 w-full"
        value={rol}
        onChange={e => setRol(e.target.value as 'usuario' | 'admin')}
        required
      >
        <option value="usuario">Usuario</option>
        <option value="admin">Administrador</option>
      </select>
      {error && <div className="text-red-600">{error}</div>}
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-300">
        Guardar
      </button>
      <button
        type="button"
        onClick={handleCancelar}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-300"
      >
        Cancelar
      </button>
    </form>
  )
}
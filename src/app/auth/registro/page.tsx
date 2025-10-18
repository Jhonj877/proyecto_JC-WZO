'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RegistroPage() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/auth/registro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, contrasena }),
    })
    const data = await res.json()
    if (!res.ok) {
      setError(data.message)
    } else {
      // registro exitoso, redirige a login
      router.push('/auth/login')
    }
  }

  const handleLogin = () => {
    router.push('/auth/login')
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-8 space-y-4">
      <h2 className="text-2xl font-bold">Registro</h2>
      <input
        type="text"
        placeholder="Nombre"
        className="border p-2 w-full"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        className="border p-2 w-full"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Contraseña"
        className="border p-2 w-full"
        value={contrasena}
        onChange={e => setContrasena(e.target.value)}
        required
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Registrarse
      </button>
      {error && (
        <div className="mt-4 text-red-600">
          {error}
          {error === 'El usuario ya existe' && (
            <div className="mt-2">
              <span>¿Ya tienes cuenta?</span>
              <button
                type="button"
                onClick={handleLogin}
                className="ml-2 text-blue-600 underline"
              >
                Inicia sesión aquí
              </button>
            </div>
          )}
        </div>
      )}
    </form>
  )
}

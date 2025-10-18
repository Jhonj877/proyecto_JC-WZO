'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // Importante para cookies
      body: JSON.stringify({ email, contrasena }),
    })
    const data = await res.json()
    if (!res.ok) {
      setError(data.message)
    } else {
      window.location.href = '/usuarios' // Usa esto en vez de router.push
    }
  }

  const handleRegistro = () => {
    router.push('/auth/registro')
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-8 space-y-4">
      <h2 className="text-2xl font-bold">Iniciar sesión</h2>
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
        Entrar
      </button>
      {error && (
        <div className="mt-4 text-red-600">
          {error}
          {error === 'Usuario no encontrado' && (
            <div className="mt-2">
              <span>¿No tienes cuenta?</span>
              <button
                type="button"
                onClick={handleRegistro}
                className="ml-2 text-blue-600 underline"
              >
                Regístrate aquí
              </button>
            </div>
          )}
        </div>
      )}
    </form>
  )
}

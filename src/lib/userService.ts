import { Usuario } from "@/types/usuario"

const API_URL = '/api/usuarios'

export const crearUsuario = async (data: Partial<Usuario>) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return res.json()
}

export const actualizarUsuario = async (id: string, data: Partial<Usuario>) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return res.json()
}

export const eliminarUsuario = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
  return res.json()
}
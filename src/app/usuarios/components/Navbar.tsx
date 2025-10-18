'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [usuario, setUsuario] = useState<{ email: string; rol?: 'usuario' | 'admin' } | null>(null);

  useEffect(() => {
    // Intenta obtener el usuario desde el endpoint protegido
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.usuario) setUsuario(data.usuario);
      });
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    window.location.href = '/auth/login';
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
      <div className="font-bold text-xl">Mi App</div>
      <div className="space-x-6 flex items-center">
        <Link href="/usuarios" className="hover:text-blue-300">Usuarios</Link>
        {usuario?.rol === 'admin' && (
          <Link href="/usuarios/nuevo" className="hover:text-blue-300">Crear Usuario</Link>
        )}
        <Link href="/tareas" className="hover:text-blue-300">Tareas</Link>
        {usuario && (
          <div className="flex items-center gap-2 ml-4">
            <span className="bg-blue-600 rounded-full px-3 py-1 text-sm">{usuario.email}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-400"
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

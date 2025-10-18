'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function FormUsuarioNuevo() {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [rol, setRol] = useState<'usuario' | 'admin'>('usuario');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const datosUsuario = { nombre, email, contrasena, rol };
        console.log('Datos a enviar al backend:', datosUsuario);
        const response = await fetch('/api/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datosUsuario),
        });

        if (response.ok) {
            setNombre('');
            setEmail('');
            setContrasena('');
            setRol('usuario');
            router.push('/usuarios');
        } else {
            const errorData = await response.json();
            console.error(errorData);
            throw new Error('Error al crear el usuario');
        }
    }
    return(
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
            <input
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="border border-gray-300 p-2 rounded"
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 p-2 rounded"
            />
            <input
                type="password"
                placeholder="Contraseña"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                className="border border-gray-300 p-2 rounded"
            />
            <select
                value={rol}
                onChange={e => setRol(e.target.value as 'usuario' | 'admin')}
                className="border border-gray-300 p-2 rounded"
            >
                <option value="usuario">Usuario</option>
                <option value="admin">Administrador</option>
            </select>
            <button
                type="submit"
                className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
                Crear Usuario
            </button>
        </form>
    )
}
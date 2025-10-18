"use client";

import { useEffect, useState } from "react";
import UsuariosList from "./components/UsuariosList";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Usuario } from "@/types/usuario";

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [usuarioActual, setUsuarioActual] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Obtiene el usuario logueado
    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.push("/auth/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data && data.usuario) {
          setUsuarioActual(data.usuario);
          // Si es admin, muestra todos los usuarios
          if (data.usuario.rol === "admin") {
            fetch("/api/usuarios", { credentials: "include" })
              .then((res) => res.json())
              .then((usuariosData) => {
                setUsuarios(Array.isArray(usuariosData) ? usuariosData : []);
                setLoading(false);
              });
          } else {
            // Si es usuario normal, solo muestra su propio usuario
            setUsuarios([data.usuario]);
            setLoading(false);
          }
        }
      });
  }, [router]);

  if (loading) {
    return (
      <div className="p-4 max-w-md mx-auto text-center items-center">
        <p>Cargando...</p>
      </div>
    );
  }

  if (!usuarios.length) {
    return (
      <div className="p-4 max-w-md mx-auto">
        <p>No hay usuarios para mostrar o hubo un error.</p>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Listado de Usuarios</h1>
        {/* Solo los admin pueden crear usuarios */}
        {usuarioActual?.rol === "admin" && (
          <Link
            href="/usuarios/nuevo"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Crear Usuario
          </Link>
        )}
      </div>
      <UsuariosList usuarios={usuarios} usuarioActual={usuarioActual} />
    </div>
  );
}
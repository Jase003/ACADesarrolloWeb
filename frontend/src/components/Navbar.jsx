// ============================================================
// components/Navbar.jsx — navegación + menú de usuario.
// ============================================================

import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { tienePermiso } from '../utils/permisos.js';
// Importar el menú de usuario (archivo renombrado).
import MenuHamburguesa from './MenuHamburguesa.jsx';

export default function Navbar() {
  // Leer el usuario del contexto.
  const { usuario } = useAuth();

  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-1 items-center h-16">
      {/* --- ENLACES DE NAVEGACIÓN (tus estilos) --- */}
      <Link to="/acerca" className="my-2 block px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-xl">
        Inicio
      </Link>
      
      <Link to="/cursos" className="my-2 block px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-xl">
        Cursos
      </Link>

      {/* "Nuevo curso" solo si tiene permiso de crear. */}
      {tienePermiso('academia:curso:crear') && (
        <Link to="/cursos/nuevo" className="my-2 block px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-xl">
          Nuevo curso
        </Link>
      )}

      {/* --- LADO DERECHO --- */}
      <div className="ml-auto flex items-center gap-3">
        {usuario ? (
          // Con sesión → menú de usuario.
          <MenuHamburguesa />
        ) : (
          // Sin sesión → enlace de login.
          <Link to="/login" className="hover:underline">Login</Link>
        )}
      </div>
    </nav>
  );
}
// ============================================================
// components/Navbar.jsx — responsive: menú unificado en móvil.
// ============================================================

import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { tienePermiso } from '../utils/permisos.js';
import MenuHamburguesa from './MenuHamburguesa.jsx';

export default function Navbar() {
  const navigate = useNavigate();

  // Contexto: usuario y salir (para el menú móvil).
  const { usuario, salir } = useAuth();

  // ESTADO: menú móvil abierto/cerrado (Boolean).
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="bg-blue-600 text-white relative">
      {/* Barra superior. */}
      <div className="flex items-center gap-1 h-16 px-4">
        {/* Botón ☰ SOLO móvil. */}
        <button
          type="button"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir menú"
          className="md:hidden p-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* ENLACES: solo escritorio. */}
        <div className="hidden md:flex items-center gap-1">
          <Link to="/acerca" className="my-2 block px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-xl">Inicio</Link>
          <Link to="/cursos" className="my-2 block px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-xl">Cursos</Link>
          {tienePermiso('academia:curso:crear') && (
            <Link to="/cursos/nuevo" className="my-2 block px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-xl">Nuevo curso</Link>
          )}
        </div>

        {/* DERECHA: menú de usuario o login (solo escritorio). */}
        <div className="ml-auto hidden md:flex items-center gap-3">
          {usuario ? (
            <MenuHamburguesa />
          ) : (
            <Link to="/" className="hover:underline">Login</Link>
          )}
        </div>
      </div>

      {/* MENÚ MÓVIL UNIFICADO: navegación + usuario. */}
      {menuAbierto && (
        <div className="md:hidden absolute left-0 right-0 top-16 bg-blue-700 border-t border-blue-500 p-2 z-50">
          {/* --- Navegación --- */}
          <Link to="/acerca" onClick={() => setMenuAbierto(false)} className="block px-4 py-2 hover:bg-blue-800 rounded-xl">Inicio</Link>
          <Link to="/cursos" onClick={() => setMenuAbierto(false)} className="block px-4 py-2 hover:bg-blue-800 rounded-xl">Cursos</Link>
          {tienePermiso('academia:curso:crear') && (
            <Link to="/cursos/nuevo" onClick={() => setMenuAbierto(false)} className="block px-4 py-2 hover:bg-blue-800 rounded-xl">Nuevo curso</Link>
          )}

          {/* Separador. */}
          <hr className="border-blue-500 my-1" />

          {/* --- Usuario --- */}
          {usuario ? (
            <button
              onClick={() => { salir(); setMenuAbierto(false); navigate('/acerca'); }}
              className="block w-full text-left px-4 py-2 text-red-300 hover:bg-red-500 hover:text-white rounded-xl"
            >
              Cerrar sesión
            </button>
          ) : (
            <Link to="/login" onClick={() => setMenuAbierto(false)} className="block px-4 py-2 hover:bg-blue-800 rounded-xl">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
}
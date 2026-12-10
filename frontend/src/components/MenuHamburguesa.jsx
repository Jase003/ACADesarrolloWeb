// ============================================================
// components/MenuHamburguesa.jsx — menú de usuario (desplegable).
// ============================================================

import { useState, useEffect, useRef } from "react";
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router';

export default function MenuHamburguesa() {
  const navigate = useNavigate();
  
  // ESTADO: menú abierto/cerrado (Boolean).
  const [isOpen, setIsOpen] = useState(false);

  // REFERENCIA al contenedor (para detectar clics fuera).
  const menuRef = useRef(null);

  // Contexto: usuario y salir.
  const { usuario, salir } = useAuth();

  // EFECTO: cerrar el menú al hacer clic fuera.
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    // Contenedor relativo (SIN header propio, para no anidarlo en el navbar).
    <div className="relative" ref={menuRef}>
      {/* Botón disparador: nombre + ícono de hamburguesa. */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        {/* Nombre del usuario. */}
        <span>{usuario?.nombre || 'Usuario'}</span>

        {/* Ícono hamburguesa (tus 3 líneas). */}
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* DESPLEGABLE: opciones de usuario (tus estilos). */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-blue-700 border border-blue-500 rounded-xl shadow-lg py-2 px-2 z-50">
          {/* Editar perfil (futuro). */}
          <button className="my-2 block w-full text-left px-4 py-2 hover:bg-blue-800 rounded-xl">
            Editar perfil
          </button>

          {/* Cerrar sesión (tu estilo rojo). */}
          <button
            onClick={() => { salir(); navigate('/acerca'); }}
            className="my-2 block w-full text-left px-4 py-2 bg-red-600 font-bold hover:bg-red-500 hover:text-white rounded-xl"
          >
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}
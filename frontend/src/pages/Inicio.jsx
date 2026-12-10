// ============================================================
// pages/Inicio.jsx — landing split: texto (izq) + login (der).
// ============================================================

import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { post } from "../utils/api.js";

export default function Inicio() {
  // Contexto: usuario e iniciarSesion.
  const { usuario, iniciarSesion } = useAuth();

  // Hook para navegar tras iniciar sesión.
  const navigate = useNavigate();

  // ESTADOS del formulario de login (email, password, error).
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  // FUNCIÓN: manejarSubmit → enviar credenciales.
  // FUNCIÓN: manejarSubmit → enviar credenciales con control de errores.
  async function manejarSubmit(evento) {
    evento.preventDefault(); // evita recargar.
    setError(null); // limpia el error anterior.

    try {
      // Intentar la petición de login.
      const respuesta = await post("/login", { email, password });
      const datos = await respuesta.json();

      if (respuesta.ok) {
        // Éxito: guardar sesión y navegar al catálogo.
        iniciarSesion(datos);
        navigate("/cursos");
      } else {
        // Error del backend (401, 400...): mostrar su mensaje.
        setError(datos.error || "Error al iniciar sesión");
      }
    } catch (err) {
      // Error de CONEXIÓN (backend apagado, red, CORS...): mensaje genérico.
      setError(
        "No se pudo conectar con el servidor. Verifica que el backend esté corriendo. [" + respuesta.status + " | " + respuesta.statusText + "]",
      );
    }
  }

  return (
    // "min-h-screen" = toda la pantalla. "flex-col md:flex-row" = apilado en móvil, lado a lado en escritorio.
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* --- MITAD IZQUIERDA: texto (igual que antes) --- */}
      <section className="flex-1 flex flex-col justify-center px-8 py-16 md:px-20 bg-white">
        <p className="text-blue-600 font-semibold uppercase tracking-wide text-sm">
          Aprende a tu ritmo
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mt-3 leading-tight">
          Academia de <span className="text-blue-600">Cursos</span>
        </h1>
        <p className="text-lg text-gray-600 mt-6 max-w-md">
          Cursos de desarrollo web, bases de datos y más. Explora el catálogo y
          empieza a aprender hoy.
        </p>
        <div className="mt-8">
          {/* CTA: cambia el texto según haya sesión o no. */}
          <Link
            to="/cursos"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 inline-block"
          >
            {usuario ? "Ir al catálogo" : "Explorar cursos"}
          </Link>
        </div>
      </section>

      {/* --- MITAD DERECHA: formulario de login --- */}
      <section className="flex-1 bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center px-8 py-16">
        {usuario ? (
          // Si YA hay sesión: tarjeta de bienvenida.
          <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow-xl text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              ¡Hola, {usuario.nombre}! 👋
            </h2>
            <p className="text-gray-600 mb-4">Ya has iniciado sesión.</p>
            <Link to="/cursos" className="text-blue-600 hover:underline">
              Ir a los cursos
            </Link>
          </div>
        ) : (
          // Si NO hay sesión: formulario de login (tarjeta blanca sobre el gradiente).
          <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Iniciar sesión
            </h2>

            <form onSubmit={manejarSubmit} className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border rounded p-2"
                required
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border rounded p-2"
                required
              />
              <button
                type="submit"
                className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
              >
                Entrar
              </button>
            </form>

            {/* Error en rojo, solo si existe. */}
            {error && <p className="text-red-600 mt-3 text-sm">{error}</p>}
          </div>
        )}
      </section>
    </div>
  );
}

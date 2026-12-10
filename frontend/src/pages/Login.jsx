import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { post } from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Contexto: usuario e iniciarSesion.
  const { usuario, iniciarSesion } = useAuth();

  // FUNCIÓN: manejarSubmit → enviar credenciales.
  // FUNCIÓN: manejarSubmit → enviar credenciales con control de errores.
  async function manejarSubmit(evento) {
    evento.preventDefault();
    setError(null);

    try {
      const respuesta = await post("/login", { email, password });
      const datos = await respuesta.json();

      if (respuesta.ok) {
        iniciarSesion(datos);
        navigate("/cursos");
      } else {
        setError(datos.error || "Error al iniciar sesión");
      }
    } catch (err) {
      setError(
        "No se pudo conectar con el servidor. Verifica que el backend esté corriendo.",
      );
    }
  }

  // Si YA hay sesión: tarjeta de bienvenida.
  if (usuario) {
    return (
      <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center flex-col">
        {/* Ícono de bienvenida. */}
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center">
          👋
          <h1 className="text-2xl font-bold text-gray-900">
            ¡Ya has iniciado sesión!
          </h1>
          <p className="text-gray-600 mt-2 mb-5">Hola, {usuario.nombre}</p>
          <Link
            to="/cursos"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Ir a los cursos
          </Link>
        </div>
      </div>
    );
  }

  // Formulario de login (mejorado).
  return (
    <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center">
      {/* Tarjeta principal. */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Encabezado con ícono. */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-3xl mb-3">
            🎓
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Iniciar sesión</h1>
          <p className="text-gray-500 text-sm mt-1">Bienvenido de nuevo 👋</p>
        </div>

        {/* Formulario. */}
        <form onSubmit={manejarSubmit} className="flex flex-col gap-4">
          {/* Campo email con etiqueta. */}
          <div>
            {/* "label" = etiqueta accesible del campo. */}
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              // "focus:ring-2" = anillo azul al hacer clic en el campo (estado de foco).
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Campo contraseña con etiqueta. */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Botón de enviar. */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded-lg p-3 font-semibold hover:bg-blue-700 transition-colors"
          >
            Entrar
          </button>
        </form>

        {/* Mensaje de error (solo si existe), con estilo de alerta. */}
        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Pie de la tarjeta. */}
        <p className="text-center text-sm text-gray-500 mt-6">
          ¿Prefieres explorar sin cuenta?{" "}
          <Link to="/cursos" className="text-blue-600 hover:underline">
            Ver cursos
          </Link>
        </p>
      </div>
    </div>
  );
}

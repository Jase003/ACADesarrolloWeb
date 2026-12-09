// ============================================================
// pages/CursoDetalle.jsx — detalle + temario + formulario de lecciones.
// ============================================================

import { useState, useEffect } from "react";
import { get, post, del } from "../utils/api.js";
import { tienePermiso } from "../utils/permisos.js";
import { useParams, useNavigate, Link } from "react-router";

export default function CursoDetalle() {
  const { id } = useParams();
  
  const navigate = useNavigate();

  // ESTADOS del curso.
  const [curso, setCurso] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // NUEVO: estados del formulario de lección (todos String).
  const [leccionTitulo, setLeccionTitulo] = useState("");
  const [leccionContenido, setLeccionContenido] = useState("");
  const [leccionVideoUrl, setLeccionVideoUrl] = useState("");
  const [leccionOrden, setLeccionOrden] = useState("");

  // FUNCIÓN REUTILIZABLE: carga el curso (la sacamos del useEffect
  // para poder llamarla de nuevo después de crear una lección).
  async function cargarCurso() {
    try {
      const respuesta = await get(`/cursos/${id}`);
      if (!respuesta.ok) {
        // Tu mensaje personalizado con el id.
        setError(
          `No encontramos el curso N° ${id} que intentas editar. [${respuesta.status} | ${respuesta.statusText}]`,
        );
        setCurso(null); // limpiamos el curso anterior.
      } else {
        const datos = await respuesta.json();
        setCurso(datos);
        setError(null);
      }
    } catch (err) {
      setError("Error al cargar el curso");
    }
  }

  // EFECTO: cargar al montar y cada vez que cambie "id".
  useEffect(() => {
    async function inicial() {
      setCargando(true);
      await cargarCurso();
      setCargando(false);
    }
    inicial();
  }, [id]);

  // FUNCIÓN: manejarCrearLeccion → crear una lección y recargar.
  async function manejarCrearLeccion(evento) {
    evento.preventDefault(); // evita recargar la página.

    const respuesta = await post(`/cursos/${id}/lecciones`, {
      titulo: leccionTitulo,
      contenido: leccionContenido,
      video_url: leccionVideoUrl,
      // Convertir "orden" a Number (0 si está vacío).
      orden: leccionOrden === "" ? 0 : Number(leccionOrden),
    });

    if (respuesta.ok) {
      // Limpiar el formulario.
      setLeccionTitulo("");
      setLeccionContenido("");
      setLeccionVideoUrl("");
      setLeccionOrden("");
      // Re-cargar el curso para actualizar el temario.
      cargarCurso();
    }
  }

  // FUNCIÓN: eliminarLeccion(leccionId) → borra una lección.
  // PARÁMETRO "leccionId": Number (el id de la lección a borrar).
  async function eliminarLeccion(leccionId) {
    // "window.confirm" = MÉTODO del navegador que muestra un diálogo de confirmación.
    // Devuelve Boolean: true si el usuario acepta, false si cancela.
    // "!" = negación: si cancela, salimos de la función (no borramos nada).
    if (!window.confirm("¿Seguro que quieres eliminar esta lección?")) return;

    // Enviar DELETE /lecciones/:id.
    const respuesta = await del(`/lecciones/${leccionId}`);

    if (respuesta.ok) {
      // Re-cargar el curso para actualizar el temario.
      cargarCurso();
    }
  }

  // FUNCIÓN: eliminarCurso → borra el curso completo (solo Admin).
  async function eliminarCurso() {
    // Confirmación antes de borrar (acción destructiva).
    // "window.confirm" devuelve Boolean: true (aceptar) / false (cancelar).
    if (!window.confirm("¿Seguro que quieres eliminar este curso y todas sus lecciones?")) return;

    // Enviar DELETE /cursos/:id (sus lecciones se borran por ON DELETE CASCADE).
    const respuesta = await del(`/cursos/${id}`);

    if (respuesta.ok) {
      // Volver al catálogo tras borrar.
      navigate("/cursos");
    }
  }

  // Estado de carga.
  if (cargando)
    return <p className="text-center mt-10">Cargando curso... ⏳</p>;

  // Estado de error (tu tarjeta personalizada).
  if (error)
    return (
      <div className="max-w-lg mx-auto mt-10 p-6 bg-blue-50/70 border-2 border-blue-200 rounded-2xl text-center shadow-sm">
        {/* Ícono circular */}
        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Título principal */}
        <h3 className="text-lg font-semibold text-slate-800 mb-1">
          No encontramos ese curso
        </h3>

        {/* Mensaje dinámico ({error}) */}
        <p className="text-sm text-slate-600 mb-5">
          {error ||
            "Intenta buscar con otro título o cambia la categoría seleccionada."}
        </p>

        {/* Botón para volver al catálogo */}
        <Link
          to="/cursos"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
        >
          Ver todos los cursos
        </Link>
      </div>
    );

  if (!curso) return null;

  return (
    <div>
      {/* Enlace para volver al catálogo. */}
      <Link to="/cursos" className="text-blue-600 hover:underline">
        ← Volver al catálogo
      </Link>

      {/* Información del curso. */}
      <h1 className="text-3xl font-bold mt-2">{curso.titulo}</h1>
      <p className="text-gray-600 text-sm mt-1">
        {curso.categoria} · {curso.nivel}
      </p>
      <p className="text-gray-700 mt-3">{curso.descripcion}</p>

      {/* --- ACCIONES DEL CURSO (según permisos) --- */}
      <div className="mt-4 flex gap-2">
        {/* Editar: requiere academia:curso:editar (Admin e Instructor). */}
        {tienePermiso("academia:curso:editar") && (
          <Link
            to={`/cursos/editar/${curso.id}`}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
          >
            Editar
          </Link>
        )}

        {/* Eliminar curso: requiere academia:curso:eliminar (SOLO Admin). */}
        {tienePermiso("academia:curso:eliminar") && (
          <button
            onClick={eliminarCurso}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-700 text-sm"
          >
            Eliminar curso
          </button>
        )}
      </div>

      {/* --- TEMARIO --- */}
      <h2 className="text-2xl font-bold mt-6 mb-3">Temario</h2>

      {curso.lecciones.length === 0 ? (
        <p className="text-gray-500">Este curso aún no tiene lecciones.</p>
      ) : (
        <ol className="space-y-2">
          {curso.lecciones.map((leccion) => (
            // Añadimos "flex justify-between items-center" para título a la izquierda y botón a la derecha.
            <li
              key={leccion.id}
              className="bg-white p-3 rounded shadow flex justify-between items-center"
            >
              {/* Título de la lección. */}
              <span>
                <span className="font-semibold">{leccion.orden}.</span>{" "}
                {leccion.titulo}
              </span>

              {/* Botón de eliminar: SOLO si el usuario tiene el permiso. */}
              {tienePermiso("academia:leccion:eliminar") && (
                <button
                  // Función flecha: pasa el id de la lección al hacer clic.
                  onClick={() => eliminarLeccion(leccion.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Eliminar
                </button>
              )}
            </li>
          ))}
        </ol>
      )}

      {/* --- FORMULARIO DE LECCIÓN (solo si tiene permiso de crear) --- */}
      {tienePermiso("academia:leccion:crear") && (
        <div className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="text-xl font-bold mb-3">Agregar lección</h3>
          <form onSubmit={manejarCrearLeccion} className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Título de la lección"
              value={leccionTitulo}
              onChange={(e) => setLeccionTitulo(e.target.value)}
              className="border rounded p-2"
              required
            />
            <textarea
              placeholder="Contenido"
              value={leccionContenido}
              onChange={(e) => setLeccionContenido(e.target.value)}
              className="border rounded p-2"
              rows={3}
            />
            <input
              type="text"
              placeholder="URL del video (opcional)"
              value={leccionVideoUrl}
              onChange={(e) => setLeccionVideoUrl(e.target.value)}
              className="border rounded p-2"
            />
            <input
              type="number"
              placeholder="Orden (ej. 1)"
              value={leccionOrden}
              onChange={(e) => setLeccionOrden(e.target.value)}
              className="border rounded p-2"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
            >
              Guardar lección
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

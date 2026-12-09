// ============================================================
// pages/CursoFormulario.jsx — crear o editar un curso.
// ============================================================

import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { get, post, put } from '../utils/api.js'

export default function CursoFormulario() {
  // Detectar el modo: "nuevo" (sin id) → crear; "editar/:id" → editar.
  const { id } = useParams()
  const esEdicion = Boolean(id)

  // Hook para navegar programáticamente.
  const navigate = useNavigate()

  // ESTADOS del formulario (todos String).
  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [categoria, setCategoria] = useState('')
  const [nivel, setNivel] = useState('')
  const [imagenUrl, setImagenUrl] = useState('')

  // Estados de carga (solo edición) y error.
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  // EFECTO: si estamos en modo EDICIÓN, cargar el curso y pre-rellenar.
  useEffect(() => {
    // Si no es edición, no hacemos nada.
    if (!esEdicion) return

    async function cargarCurso() {
      setCargando(true)
      const respuesta = await get(`/cursos/${id}`)
      if (respuesta.ok) {
        const datos = await respuesta.json()
        // Pre-rellenar el formulario con los datos existentes.
        setTitulo(datos.titulo || '')
        setDescripcion(datos.descripcion || '')
        setCategoria(datos.categoria || '')
        setNivel(datos.nivel || '')
        setImagenUrl(datos.imagen_url || '')
      } else {
        setError("No encontramos el curso que intentas editar. Es posible que haya sido eliminado. [" + respuesta.status + " | " + respuesta.statusText + "]");
      }
      setCargando(false)
    }

    cargarCurso()
  }, [id, esEdicion]) // re-ejecuta si cambia el id.


  if (error){
      return (
      <div className="max-w-lg mx-auto mt-10 p-6 bg-blue-50/70 border-2 border-blue-200 rounded-2xl text-center shadow-sm">
        {/* Ícono circular */}
        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          {error || "Intenta buscar con otro título o cambia la categoría seleccionada."}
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
    }
  // FUNCIÓN: manejarSubmit → crear o editar según el modo.
  async function manejarSubmit(evento) {
    evento.preventDefault()
    setError(null)

    // El cuerpo (body) con los datos del formulario.
    const body = {
      titulo,
      descripcion,
      categoria,
      nivel,
      imagen_url: imagenUrl,
    }

    

    if (esEdicion) {
      // MODO EDICIÓN: PUT /cursos/:id.
      const respuesta = await put(`/cursos/${id}`, body)
      if (respuesta.ok) {
        navigate(`/cursos/${id}`) // volver al detalle.
      } else {
        setError('Error al actualizar el curso')
      }
    } else {
      // MODO CREACIÓN: POST /cursos.
      const respuesta = await post('/cursos', body)
      if (respuesta.ok) {
        const datos = await respuesta.json()
        navigate(`/cursos/${datos.id}`) // ir al detalle del curso recién creado.
      } else {
        setError('Error al crear el curso')
      }
    }
  }

  // Si está cargando (en edición), mostramos un aviso.
  if (cargando) return <p className="text-center mt-10">Cargando... ⏳</p>

  return (
    <div className="max-w-lg mx-auto">
      {/* Título dinámico según el modo. */}
      <h1 className="text-3xl font-bold mb-4">
        {esEdicion ? 'Editar curso' : 'Crear curso'}
      </h1>

      {error && <p className="text-red-600 mb-3">{error}</p>}

      <form onSubmit={manejarSubmit} className="flex flex-col gap-3 bg-white p-6 rounded shadow">
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="border rounded p-2"
          required
        />

        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="border rounded p-2"
          rows={3}
        />

        <input
          type="text"
          placeholder="Categoría"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="border rounded p-2"
        />

        {/* Select para el nivel (valores controlados). */}
        <select
          value={nivel}
          onChange={(e) => setNivel(e.target.value)}
          className="border rounded p-2"
        >
          <option value="">Selecciona nivel</option>
          <option value="Principiante">Principiante</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>

        <input
          type="text"
          placeholder="URL de la imagen (opcional)"
          value={imagenUrl}
          onChange={(e) => setImagenUrl(e.target.value)}
          className="border rounded p-2"
        />

        <button type="submit" className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700">
          {esEdicion ? 'Guardar cambios' : 'Crear curso'}
        </button>

        <Link to="/cursos" className="text-center text-blue-600 hover:underline">
          Cancelar
        </Link>
      </form>
    </div>
  )
}
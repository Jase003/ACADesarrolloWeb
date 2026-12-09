// ============================================================
// pages/Cursos.jsx — catálogo con conteo, buscador y filtro.
// ============================================================

import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { get } from '../utils/api.js'

export default function Cursos() {
  // ESTADOS.
  const [cursos, setCursos] = useState([])        // Array con los cursos.
  const [cargando, setCargando] = useState(true)  // Boolean: cargando.
  const [error, setError] = useState(null)        // String o null: error.

  //texto del buscador (String, empieza vacío).
  const [busqueda, setBusqueda] = useState('')
  //categoría seleccionada (String; '' = "todas").
  const [categoria, setCategoria] = useState('')

  // EFECTO: cargar cursos una sola vez, al montar.
  useEffect(() => {
    async function cargarCursos() {
      try {
        const respuesta = await get('/cursos')
        const datos = await respuesta.json()
        setCursos(datos)
      } catch (err) {
        setError('Error al cargar los cursos')
      } finally {
        setCargando(false)
      }
    }
    cargarCursos()
  }, [])

  //categorías únicas (para el menú de filtro).
  // "cursos.map(c => c.categoria)" = Array de categorías (puede tener repetidas o null).
  // ".filter(Boolean)" = elimina los valores vacíos/null.
  // "new Set(...)" = objeto que guarda valores SIN duplicados.
  // "[...]" = convierte el Set de vuelta a Array.
  const categorias = [...new Set(cursos.map((c) => c.categoria).filter(Boolean))]

  // DATO DERIVADO 2: cursos que cumplen búsqueda Y categoría.
  const cursosFiltrados = cursos.filter((curso) => {
    // ¿El título incluye el texto buscado? (todo en minúsculas para comparar).
    const coincideBusqueda = curso.titulo.toLowerCase().includes(busqueda.toLowerCase())

    // ¿Coincide la categoría? Si el filtro es '' ("todas"), siempre coincide.
    const coincideCategoria = categoria === '' || curso.categoria === categoria

    // Debe cumplir AMBAS condiciones ("&&" = "Y").
    return coincideBusqueda && coincideCategoria
  })

  // Estados de carga y error.
  if (cargando) return <p className="text-center mt-10">Cargando cursos... ⏳</p>
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Catálogo de cursos</h1>
      {console.log(cursos)}
      {/* --- CONTROLES: buscador + filtro --- */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        {/* Input de búsqueda (componente CONTROLADO). */}
        <input
          type="text"
          placeholder="Buscar por título..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="border-b-2 outline-none border-b-blue-400 rounded-xl py-2 px-3 flex-1 transition-colors focus:outline-none focus:border-b-blue-700 focus:shadow-md focus:shadow-blue-300"
        />

        {/* Select de categoría (componente CONTROLADO). */}
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="border-2 rounded-xl outline-none border-blue-400 p-2 transition-colors focus:border-blue-700 focus:outline-none focus:shadow-md focus:shadow-blue-300"
        >
          {/* Opción por defecto: todas. */}
          <option value="" className="bg-white text-slate-500">Todas las categorías</option>
          {/* Una opción por cada categoría única. */}
          {categorias.map((cat) => (
            <option key={cat} value={cat} className="bg-white text-slate-800 checked:bg-blue-100">{cat}</option>
          ))}
        </select>
      </div>

      {/* --- CONTEO de resultados --- */}
      <p className="text-gray-600 mb-3">
        {cursosFiltrados.length} curso(s) encontrado(s)
      </p>

      {/* --- LISTADO (usa los cursos FILTRADOS) --- */}
      {cursosFiltrados.length === 0 ? (
        <p>No hay cursos que coincidan.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {cursosFiltrados.map((curso) => (
            <li key={curso.id} className="bg-white p-4 rounded shadow">
              <Link
                to={`/cursos/${curso.id}`}
                className="text-lg font-semibold text-blue-600 hover:underline"
              >
                {curso.titulo}
              </Link>
              <p className="text-gray-600 text-sm">{curso.categoria} · {curso.nivel}</p>
              <p className="text-gray-500 text-sm mt-1">{curso.descripcion}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
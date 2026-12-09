// ============================================================
// App.jsx — define las rutas de la aplicación.
// ============================================================

import { Routes, Route, Navigate } from 'react-router'

// Importar el Layout, las páginas y el guardián RutaProtegida.
import Layout from './components/Layout.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import Inicio from './pages/Inicio.jsx'
import Login from './pages/Login.jsx'
import Cursos from './pages/Cursos.jsx'
import CursoDetalle from './pages/CursoDetalle.jsx'
import CursoFormulario from './pages/CursoFormulario.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'
import AcercaDe from './pages/AcercaDe.jsx'

export default function App() {
  return (
    <Routes>
      {/* PÁGINA DE INICIO (fuera del Layout → pantalla completa, sin navbar). */}
      <Route path="/" element={<Inicio />} />
      {/* Ruta PADRE que usa el Layout. */}
      <Route element={<Layout />}>
        
        {/* Públicas. */}
        {/* Dentro del Layout, junto a las demás rutas públicas. */}
        <Route path="/acerca" element={<AcercaDe />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/cursos" element={<Cursos />} />
        <Route path="/cursos/:id" element={<CursoDetalle />} />

        {/* PROTEGIDA: crear curso (requiere academia:curso:crear). */}
        <Route
          path="/cursos/nuevo"
          element={
            <RutaProtegida permiso="academia:curso:crear">
              <CursoFormulario />
            </RutaProtegida>
          }
        />

        {/* PROTEGIDA: editar curso (requiere academia:curso:editar). */}
        <Route
          path="/cursos/editar/:id"
          element={
            <RutaProtegida permiso="academia:curso:editar">
              <CursoFormulario />
            </RutaProtegida>
          }
        />

        {/* Cualquier otra URL → 404. */}
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
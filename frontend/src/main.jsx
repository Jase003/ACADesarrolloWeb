// ============================================================
// main.jsx — punto de entrada de React.
// ============================================================

// Importar React en modo estricto (detecta errores comunes en desarrollo).
// Importar la función para "montar" la app en el HTML.
// Importar BrowserRouter (activa el enrutamiento de toda la app).
// Importar el AuthProvider (el "tablón de anuncios").
// Importar la hoja de estilos global.
// Importar el componente principal App.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* AuthProvider envuelve TODA la app para que todos puedan leer el usuario. */}
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
)
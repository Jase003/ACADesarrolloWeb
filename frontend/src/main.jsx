// Punto de entrada de React: monta la app y configura el enrutamiento.

// import = palabra que importa; StrictMode = modo estricto de React (detecta errores en desarrollo)
import { StrictMode } from 'react'
// import = importa; createRoot = función para montar la app en el DOM
import { createRoot } from 'react-dom/client'
// import = importa; BrowserRouter = enrutador de la aplicación
import { BrowserRouter } from 'react-router'
// import = importa; AuthProvider = proveedor del estado de autenticación
import { AuthProvider } from './context/AuthContext.jsx'
// import = importa los estilos globales (Tailwind)
import './index.css'
// import = importa el componente principal App
import App from './App.jsx'

// createRoot = crea la raíz de React; document.getElementById('root') = selecciona el elemento HTML con id "root"
// .render = monta (dibuja) la aplicación dentro de ese elemento
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* AuthProvider envuelve la app para compartir el estado de sesión */}
    <AuthProvider>
      {/* BrowserRouter habilita el enrutamiento en toda la app */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
)

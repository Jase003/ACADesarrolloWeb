// ============================================================
// context/AuthContext.jsx — estado GLOBAL de autenticación.
// ============================================================

// Importar las funciones de Context y useState.
import { createContext, useContext, useState } from 'react'

// Importar las utilidades de sesión.
import { guardarUsuario, obtenerUsuario, cerrarSesion } from '../utils/auth.js'

// 1) CREAR el contexto (el "tablón de anuncios" compartido).
// "createContext(null)" = crea un contexto cuyo valor inicial es null.
const AuthContext = createContext(null)

// 2) El PROVIDER (proveedor): guarda el usuario en ESTADO y lo comparte.
// PARÁMETRO "children": los componentes hijos que estarán "dentro".
export function AuthProvider({ children }) {
  // El usuario vive en UN SOLO estado global (única fuente de verdad).
  // Se inicializa con lo que haya en localStorage.
  const [usuario, setUsuario] = useState(obtenerUsuario())

  // FUNCIÓN: iniciarSesion(datos) → guarda en localStorage Y en el estado.
  function iniciarSesion(datos) {
    guardarUsuario(datos) // 1) persistir en localStorage.
    setUsuario(datos)     // 2) actualizar el estado global → redibuja a TODOS los suscriptores.
  }

  // FUNCIÓN: salir() → cierra sesión.
  function salir() {
    cerrarSesion()   // 1) borrar de localStorage.
    setUsuario(null) // 2) actualizar el estado global.
  }

  // El "valor" que compartimos: el usuario y las 2 funciones.
  const valor = { usuario, iniciarSesion, salir }

  // Renderizamos el Provider con ese valor, envolviendo a los hijos.
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

// 3) Hook personalizado: useAuth() → lee el contexto fácilmente.
export function useAuth() {
  // "useContext(AuthContext)" = suscribirse al contexto y leer su valor.
  return useContext(AuthContext)
}
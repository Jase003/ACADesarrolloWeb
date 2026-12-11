// Estado global de autenticación (Context API de React).

// import = palabra que importa; createContext = crea un contexto; useContext = lee un contexto; useState = crea un estado
import { createContext, useContext, useState } from 'react'
// import = importa las utilidades de sesión (guardar, leer, borrar en localStorage)
import { guardarUsuario, obtenerUsuario, cerrarSesion } from '../utils/auth.js'

// const = declara; createContext(null) = crea el contexto compartido (su valor inicial es null)
const AuthContext = createContext(null)

// export = exporta la función; AuthProvider = proveedor que guarda el usuario y lo comparte
// children = los componentes hijos que estarán dentro del proveedor
export function AuthProvider({ children }) {
  // useState = hook que crea un estado; obtenerUsuario() = valor inicial (lo que haya en localStorage)
  // [usuario, setUsuario] = desestructuración: usuario es el valor, setUsuario es la función para cambiarlo
  const [usuario, setUsuario] = useState(obtenerUsuario())

  // function = declara una función; iniciarSesion = inicia sesión con los datos del usuario
  function iniciarSesion(datos) {
    guardarUsuario(datos) // guarda en localStorage (persistencia entre recargas)
    setUsuario(datos)     // actualiza el estado global (redibuja toda la app)
  }

  // function = declara una función; salir = cierra la sesión
  function salir() {
    cerrarSesion()   // borra de localStorage
    setUsuario(null) // actualiza el estado global a null (sin sesión)
  }

  // const = declara; valor = objeto con lo que se comparte (usuario y las 2 funciones)
  const valor = { usuario, iniciarSesion, salir }

  // return = devuelve; AuthContext.Provider = envuelve a los hijos y les pasa "valor" para que lo puedan leer
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

// export = exporta; useAuth = hook personalizado para leer el contexto fácilmente
export function useAuth() {
  // useContext(AuthContext) = lee el valor actual del contexto y lo devuelve
  return useContext(AuthContext)
}

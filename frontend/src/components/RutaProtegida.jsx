// Protege una ruta: exige sesión y un permiso concreto.

// import = palabra que importa; Navigate = componente de react-router que redirige a otra ruta
import { Navigate } from "react-router";
// import = importa; useAuth = hook que lee el contexto de autenticación
import { useAuth } from "../context/AuthContext.jsx";
// import = importa; tienePermiso = función que verifica permisos
import { tienePermiso } from "../utils/permisos.js";

// export default = exporta el componente por defecto
// function = declara el componente; RutaProtegida = protege una ruta según el permiso
// props: permiso = permiso requerido; children = la página a mostrar si tiene acceso
export default function RutaProtegida({ permiso, children }) {
  // useAuth() = hook que devuelve el valor del contexto; { usuario } = desestructuración para tomar el usuario
  const { usuario } = useAuth();

  // if = condicional; ! = negación; !usuario = "si no hay sesión"
  if (!usuario) {
    // Navigate = redirige; to="/login" = destino; replace = reemplaza la entrada en el historial (no permite volver atrás)
    return <Navigate to="/login" replace />;
  }

  // if = condicional; !tienePermiso(permiso) = "si NO tiene el permiso requerido"
  if (!tienePermiso(permiso)) {
    // Navigate = redirige al catálogo de cursos
    return <Navigate to="/cursos" replace />;
  }

  // return = devuelve los children (renderiza la página protegida)
  return children;
}

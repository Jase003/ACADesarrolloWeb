// ============================================================
// components/RutaProtegida.jsx — guardián de rutas por permiso.
// ============================================================

// Importar Navigate (redirigir).
import { Navigate } from "react-router";

// Importar el contexto (usuario) y la utilidad de permisos.
import { useAuth } from "../context/AuthContext.jsx";
import { tienePermiso } from "../utils/permisos.js";

// Componente RutaProtegida.
// PARÁMETROS (props):
//   "permiso" = String (ej. "academia:curso:crear").
//   "children" = la página que envolveremos (JSX).
export default function RutaProtegida({ permiso, children }) {
  // Leer el usuario del contexto.
  const { usuario } = useAuth();

  // CASO 1: no hay sesión → redirigir al login.
  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  // CASO 2: hay sesión pero NO tiene el permiso → redirigir al catálogo.
  if (!tienePermiso(permiso)) {
    return <Navigate to="/cursos" replace />;
  }

  // CASO 3: tiene el permiso → mostrar la página (children).
  return children;
}

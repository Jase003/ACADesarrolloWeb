// ============================================================
// utils/permisos.js
// Propósito: verificar si el usuario tiene un permiso (RBAC en frontend).
// ============================================================

// Importar la función "obtenerUsuario" desde auth.js.
// "'./auth'" = ruta relativa (String), sin la extensión .js.
import { obtenerUsuario } from './auth';

// FUNCIÓN AUXILIAR: coincidePermiso(permisoUsuario, permisoRequerido)
// (Misma lógica de comodines "*" que usamos en el backend "autorizar.js".)
function coincidePermiso(permisoUsuario, permisoRequerido) {
  // "split(':')" = divide el texto en 3 partes (dominio:entidad:accion).
  const partesUsuario = permisoUsuario.split(':');
  const partesRequerido = permisoRequerido.split(':');

  // Recorrer las 3 partes.
  for (let i = 0; i < 3; i++) {
    // Si esta parte del usuario NO es "*" Y NO coincide con la requerida...
    if (partesUsuario[i] !== '*' && partesUsuario[i] !== partesRequerido[i]) {
      return false; // No cubre el permiso requerido.
    }
  }
  return true; // Todas las partes coincidieron.
}

// FUNCIÓN: tienePermiso(permisoRequerido)
// Devuelve true si el usuario actual tiene el permiso (con comodines *).
// PARÁMETRO "permisoRequerido": String (ej. "academia:curso:crear").
// DEVUELVE: Boolean.
export function tienePermiso(permisoRequerido) {
  // Obtener el usuario guardado (Object o null).
  const usuario = obtenerUsuario();

  // Si no hay usuario → definitivamente no tiene permisos.
  if (!usuario) return false;

  // "usuario.permisos" = Array de String (ej. ["academia:*:*"]).
  // "|| []" = si no existe, usamos un Array vacío para evitar errores.
  const permisos = usuario.permisos || [];

  // ".some(...)" = devuelve true si AL MENOS UN permiso cubre el requerido.
  return permisos.some((permiso) => coincidePermiso(permiso, permisoRequerido));
}
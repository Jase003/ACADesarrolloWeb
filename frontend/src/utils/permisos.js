// Verificación de permisos (RBAC: control de acceso por permisos en el frontend).

// import = palabra que importa una función desde otro archivo; obtenerUsuario = lee el usuario logueado
import { obtenerUsuario } from './auth';

// function = palabra que declara una función
// coincidePermiso = compara un permiso del usuario con el requerido, soportando el comodín "*"
// permisoUsuario = permiso del usuario; permisoRequerido = permiso que se necesita
function coincidePermiso(permisoUsuario, permisoRequerido) {
  // const = declara; split(':') = método que divide el texto usando ":" y devuelve un array
  // ej. "academia:*:*" -> ["academia", "*", "*"]
  const partesUsuario = permisoUsuario.split(':');
  const partesRequerido = permisoRequerido.split(':');

  // for = bucle; recorre las 3 partes (dominio, entidad, accion)
  for (let i = 0; i < 3; i++) {
    // if = condicional; !== = "no es estrictamente igual"; && = operador lógico "y"
    // Si la parte no es "*" y no coincide con la requerida...
    if (partesUsuario[i] !== '*' && partesUsuario[i] !== partesRequerido[i]) {
      return false; // return = devuelve false y termina la función
    }
  }
  // return = devuelve; true = todas las partes coincidieron
  return true;
}

// export = exporta la función; tienePermiso = dice si el usuario actual tiene el permiso requerido
// permisoRequerido = permiso a verificar (ej. "academia:curso:crear")
export function tienePermiso(permisoRequerido) {
  // const = declara; usuario = variable; obtenerUsuario() = obtiene el usuario guardado en localStorage
  const usuario = obtenerUsuario();

  // if = condicional; ! = negación; !usuario = "si no hay usuario"; return false = no tiene permisos
  if (!usuario) return false;

  // const = declara; usuario.permisos = array de permisos
  // || = operador lógico "o": si no existe, usa un array vacío [] (evita errores)
  const permisos = usuario.permisos || [];
  // return = devuelve; some = método que devuelve true si al menos un permiso cubre el requerido
  return permisos.some((permiso) => coincidePermiso(permiso, permisoRequerido));
}

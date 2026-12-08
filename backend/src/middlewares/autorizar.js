// ============================================================
// middlewares/autorizar.js
// Propósito: middleware que verifica si el usuario tiene un permiso (RBAC).
// ============================================================

// Línea 1: importar el pool de conexiones.
// "require" = FUNCIÓN que importa un módulo.
// "('../config/db')" = ARGUMENTO (String): ruta relativa al archivo db.js.
const pool = require('../config/db');

// ------------------------------------------------------------
// FUNCIÓN AUXILIAR: coincidePermiso(permisoUsuario, permisoRequerido)
// Devuelve true si el permiso del usuario "cubre" el permiso requerido,
// soportando el comodín "*" (ej: "academia:*:*" cubre "academia:curso:crear").
// ------------------------------------------------------------
function coincidePermiso(permisoUsuario, permisoRequerido) {
  // "split(':')" = MÉTODO de String que divide el texto usando ":" como separador.
  // "permisoUsuario" y "permisoRequerido" son String.
  // DEVUELVE: Array de String. Ej: "academia:*:*" -> ["academia", "*", "*"].
  const partesUsuario = permisoUsuario.split(':');
  const partesRequerido = permisoRequerido.split(':');

  // Bucle "for" que recorre las 3 partes (dominio, entidad, accion).
  // "let i = 0" = contador (Number) que empieza en 0.
  // "i < 3" = CONDICIÓN: continuar mientras i sea menor que 3.
  // "i++" = incrementar i en 1 en cada vuelta.
  for (let i = 0; i < 3; i++) {
    // "!==" = operador de comparación estricta "no es igual a".
    // "&&" = operador lógico "Y" (ambas condiciones deben cumplirse).
    // Condición: si esta parte del usuario NO es "*" Y NO coincide con la requerida...
    if (partesUsuario[i] !== '*' && partesUsuario[i] !== partesRequerido[i]) {
      // No coincide en esta parte: el permiso NO cubre lo requerido.
      return false; // "return" = devuelve Boolean false y TERMINA la función.
    }
    // Si es "*" o coincide, seguimos a la siguiente parte.
  }
  // Si llegamos hasta aquí, TODAS las partes coincidieron.
  return true; // Devuelve Boolean true.
}

// ------------------------------------------------------------
// FUNCIÓN PRINCIPAL: autorizar(permisoRequerido)
// Función de orden superior: devuelve OTRA función (el middleware real).
// ------------------------------------------------------------
function autorizar(permisoRequerido) {
  // Devolvemos una función ASYNC (asíncrona) que es el middleware.
  // PARÁMETROS del middleware:
  //   "req" = Object: la petición que llega.
  //   "res" = Object: la respuesta que enviaremos.
  //   "next" = Function: función que da paso al siguiente paso.
  return async (req, res, next) => {
    // Leer la cabecera "x-usuario-id" de la petición.
    // "req.headers" = Object con todas las cabeceras HTTP de la petición.
    // "['x-usuario-id']" = accedemos a esa cabecera en particular.
    // TIPO: String, o "undefined" si el cliente no la envió.
    const usuarioId = req.headers['x-usuario-id'];

    // "!" = operador de negación ("no"). "if (!usuarioId)" = "si no hay usuarioId".
    if (!usuarioId) {
      // "res.status(401)" = fijar el código HTTP 401 (No autorizado: no hay sesión).
      // ".json({...})" = MÉTODO que envía la respuesta en formato JSON (Object).
      // "return" = terminamos aquí, sin llamar a next().
      return res.status(401).json({ error: 'No hay sesión: falta el header x-usuario-id' });
    }

    // "try { ... } catch (err) { ... }" = estructura para controlar errores.
    try {
      // Consulta SQL PARAMETRIZADA: obtiene TODAS las claves de permisos del usuario.
      // "await" = pausar aquí hasta que la promesa de pool.query se resuelva.
      // "$1" = PLACEHOLDER (marcador de posición) que se reemplaza de forma SEGURA
      //        por el valor del arreglo [usuarioId] (previene inyección SQL).
      const result = await pool.query(
        // SQL: une 4 tablas para llegar desde el usuario hasta sus permisos.
        `SELECT p.clave
         FROM permisos p
         JOIN rol_permisos rp ON rp.permiso_id = p.id
         JOIN roles r ON r.id = rp.rol_id
         JOIN usuario_roles ur ON ur.rol_id = r.id
         WHERE ur.usuario_id = $1`,
        // ARGUMENTO: Array con los valores que reemplazan los placeholders ($1).
        [usuarioId]
      );

      // Construir un Array simple con solo las claves de permisos.
      // ".map(...)" = MÉTODO de Array que transforma cada elemento.
      // "(row) => row.clave" = FUNCIÓN FLECHA: de cada fila (row) devuelve su propiedad "clave".
      // TIPO resultante: Array de String (ej. ["academia:*:*"]).
      const permisos = result.rows.map((row) => row.clave);

      // Comprobar si ALGUNO de los permisos del usuario cubre el permiso requerido.
      // ".some(...)" = MÉTODO de Array que devuelve true si AL MENOS UN elemento cumple la condición.
      const permitido = permisos.some((permiso) => coincidePermiso(permiso, permisoRequerido));

      // Si NO está permitido...
      if (!permitido) {
        // Código 403 (Prohibido): hay sesión, pero falta el permiso.
        return res.status(403).json({ error: 'No tienes permiso para realizar esta acción' });
      }

      // Si SÍ está permitido: guardamos info útil en el objeto req.
      // "req.usuarioId" = guardamos el id del usuario (String) para que el controlador lo use.
      req.usuarioId = usuarioId;
      // "req.permisos" = guardamos la lista de permisos (Array de String).
      req.permisos = permisos;

      // "next()" = pasar el control al siguiente middleware o al controlador.
      next();
    } catch (err) {
      // Si hubo un error inesperado (ej. la BD no respondió)...
      // Código 500 (Error interno del servidor).
      return res.status(500).json({ error: 'Error al verificar permisos' });
    }
  };
}

// Exportar la función "autorizar" para usarla en las rutas.
module.exports = autorizar;
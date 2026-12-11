// Middleware de autorización por permisos (RBAC: control de acceso por roles y permisos).

// const = palabra que declara una constante; require = función que importa un módulo
const pool = require('../config/db'); // pool = pool de conexiones a PostgreSQL

// function = palabra que declara una función
// coincidePermiso = compara un permiso del usuario con el requerido, soportando el comodín "*"
// permisoUsuario = parámetro: permiso que tiene el usuario (ej. "academia:*:*")
// permisoRequerido = parámetro: permiso que se necesita (ej. "academia:curso:crear")
function coincidePermiso(permisoUsuario, permisoRequerido) {
  // const = declara; split(':') = método que divide el texto usando ":" y devuelve un array
  // ej. "academia:curso:crear" -> ["academia", "curso", "crear"]
  const partesUsuario = permisoUsuario.split(':');
  const partesRequerido = permisoRequerido.split(':');

  // for = bucle; let i = 0 = contador que inicia en 0; i < 3 = condición (3 partes); i++ = incrementa i en 1
  for (let i = 0; i < 3; i++) {
    // if = condicional; !== = "no es estrictamente igual"; && = operador lógico "y" (ambas condiciones)
    // partesUsuario[i] = la parte del permiso del usuario en la posición i
    // Si la parte no es "*" y no coincide con la requerida...
    if (partesUsuario[i] !== '*' && partesUsuario[i] !== partesRequerido[i]) {
      return false; // return = devuelve false y termina la función (no coincide)
    }
  }
  // return = devuelve; true = si todas las partes coincidieron (o eran "*")
  return true;
}

// function = declara una función; autorizar = función de orden superior (devuelve OTRA función: el middleware)
// permisoRequerido = parámetro: permiso que la ruta necesita
function autorizar(permisoRequerido) {
  // return = devuelve; async = función asíncrona (puede usar await)
  // req = petición, res = respuesta, next = función que pasa el control al siguiente paso
  return async (req, res, next) => {
    // const = declara; req.headers = cabeceras HTTP de la petición
    // ['x-usuario-id'] = accede a la cabecera "x-usuario-id" (donde viene el id del usuario)
    const usuarioId = req.headers['x-usuario-id'];

    // if = condicional; ! = negación; !usuarioId = "si NO hay usuarioId" (la cabecera no se envió)
    if (!usuarioId) {
      // return = devuelve; res = respuesta; .status(401) = código HTTP 401 (no autorizado: no hay sesión)
      // .json() = envía la respuesta en formato JSON
      return res.status(401).json({ error: 'No hay sesión: falta el header x-usuario-id' });
    }

    // try = intenta ejecutar el bloque; catch = captura el error si algo falla
    try {
      // const = declara; result = guarda el resultado; await = espera a que se resuelva la promesa
      // pool = pool de conexiones; .query() = método que ejecuta una consulta SQL
      // La consulta une 4 tablas (JOIN) para llegar del usuario a sus permisos
      const result = await pool.query(
        `SELECT p.clave
         FROM permisos p
         JOIN rol_permisos rp ON rp.permiso_id = p.id
         JOIN roles r ON r.id = rp.rol_id
         JOIN usuario_roles ur ON ur.rol_id = r.id
         WHERE ur.usuario_id = $1`,
        [usuarioId] // [usuarioId] = array con el valor que reemplaza $1 (consulta parametrizada, evita inyección SQL)
      );

      // const = declara; map = método que recorre las filas y devuelve un array nuevo
      // (row) => row.clave = función flecha que de cada fila devuelve solo su propiedad "clave"
      const permisos = result.rows.map((row) => row.clave);

      // const = declara; some = método que devuelve true si al menos un permiso cumple la condición
      // (permiso) => coincidePermiso(...) = función flecha que verifica si el permiso cubre el requerido
      const permitido = permisos.some((permiso) => coincidePermiso(permiso, permisoRequerido));

      // if = condicional; ! = negación; !permitido = "si NO está permitido"
      if (!permitido) {
        // return = devuelve; .status(403) = código HTTP 403 (prohibido: hay sesión pero falta el permiso)
        return res.status(403).json({ error: 'No tienes permiso para realizar esta acción' });
      }

      // Guarda datos en la petición para que el controlador los use después
      req.usuarioId = usuarioId; // asigna el id del usuario a la petición
      req.permisos = permisos;   // asigna la lista de permisos a la petición

      // next() = pasa el control al siguiente middleware o al controlador
      next();
    } catch (err) { // catch = si hubo un error en el try; err = objeto con el error
      // return = devuelve; .status(500) = código HTTP 500 (error interno del servidor)
      return res.status(500).json({ error: 'Error al verificar permisos' });
    }
  };
}

// module.exports = exporta la función autorizar para usarla en las rutas
module.exports = autorizar;

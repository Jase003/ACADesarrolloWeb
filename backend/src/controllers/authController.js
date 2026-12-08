// ============================================================
// controllers/authController.js
// Propósito: lógica de negocio para la autenticación (login).
// ============================================================

// Línea 1: importar el pool de conexiones desde config/db.js.
// "require" = FUNCIÓN que importa un módulo.
// "('../config/db')" = ARGUMENTO (String): ruta relativa al archivo db.js.
const pool = require('../config/db');

// ------------------------------------------------------------
// FUNCIÓN: login(req, res)
// Maneja la lógica del endpoint POST /api/login.
// ------------------------------------------------------------
// "async" = palabra que marca la función como ASÍNCRONA (podrá usar "await").
// PARÁMETROS: "req" (Object, la petición) y "res" (Object, la respuesta).
async function login(req, res) {
  // DESESTRUCTURACIÓN: extraemos "email" y "password" del cuerpo de la petición.
  // "req.body" = Object con el JSON que envía el cliente.
  // TIPO: email y password son String (o undefined si el cliente no los envió).
  const { email, password } = req.body;

  // Validación: si falta el email O falta el password...
  // "!" = operador de negación ("no").
  // "||" = operador lógico "O" (basta con que UNA condición se cumpla).
  if (!email || !password) {
    // Código 400 (Solicitud incorrecta): faltan datos obligatorios.
    // ".status(...)" = fija el código HTTP. ".json(...)" = envía la respuesta en JSON.
    return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
  }

  // "try { ... } catch (err) { ... }" = estructura para controlar errores.
  try {
    // Consulta PARAMETRIZADA: buscar un usuario con ese email Y esa contraseña.
    // "$1" y "$2" = PLACEHOLDERS que se reemplazan por los valores del arreglo, en orden.
    // "await" = pausar hasta que la promesa de pool.query se resuelva.
    const result = await pool.query(
      // Seleccionamos SOLO id, nombre y email (NUNCA el password, por seguridad).
      'SELECT id, nombre, email FROM usuarios WHERE email = $1 AND password = $2',
      // ARGUMENTO: Array con los valores de los placeholders, en orden [email, password].
      [email, password]
    );

    // "result.rows" = Array con las filas devueltas por la consulta.
    // ".length" = propiedad que da el NÚMERO (Number) de elementos del arreglo.
    // "=== 0" = comparación estricta: si NO hay ninguna fila coincidente...
    if (result.rows.length === 0) {
      // Código 401 (No autorizado): el email o la contraseña son incorrectos.
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Guardamos la primera (y única) fila del resultado.
    // "usuario" = Object con la forma { id, nombre, email }.
    const usuario = result.rows[0];

    // Segunda consulta: obtener TODOS los permisos de ese usuario.
    // (Es la misma consulta con JOINs que usa el middleware "autorizar".)
    const permisosResult = await pool.query(
      // SQL que une 4 tablas para llegar del usuario a sus permisos.
      `SELECT p.clave
       FROM permisos p
       JOIN rol_permisos rp ON rp.permiso_id = p.id
       JOIN roles r ON r.id = rp.rol_id
       JOIN usuario_roles ur ON ur.rol_id = r.id
       WHERE ur.usuario_id = $1`,
      // ARGUMENTO: Array con el id del usuario (usuario.id es Number).
      [usuario.id]
    );

    // Convertir el resultado en un Array simple con solo las claves.
    // ".map(...)" = MÉTODO de Array que transforma cada fila (row) en su propiedad "clave".
    // TIPO resultante: Array de String (ej. ["academia:*:*"]).
    const permisos = permisosResult.rows.map((row) => row.clave);

    // Responder con código 200 (Éxito) y un JSON con los datos del usuario.
    // El objeto incluye: id (Number), nombre (String), email (String) y permisos (Array de String).
    return res.status(200).json({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      permisos,
    });
  } catch (err) {
    // Código 500 (Error interno del servidor): fallo inesperado (ej. la BD no respondió).
    return res.status(500).json({ error: 'Error al iniciar sesión' });
  }
}

// Exportar la función "login" dentro de un Object.
// Así, otros archivos harán: const { login } = require('./authController');
module.exports = { login };
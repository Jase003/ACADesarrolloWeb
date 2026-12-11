// Controlador de autenticación: lógica del login.

// const = palabra que declara una constante; require = función que importa un módulo
const pool = require('../config/db'); // pool = pool de conexiones a PostgreSQL

// async = palabra que declara una función asíncrona (permite usar await); function = declara la función
// login = maneja la ruta POST /api/login (valida credenciales y devuelve el usuario con sus permisos)
// req = request (petición), res = response (respuesta)
async function login(req, res) {
  // const = declara; { email, password } = desestructuración (extrae esas 2 propiedades)
  // req.body = body (cuerpo) de la petición: los datos JSON que envió el cliente
  const { email, password } = req.body;

  // if = condicional; ! = negación; || = operador lógico "o" (basta con que falte uno)
  // "si no hay email o no hay password" (faltan datos obligatorios)
  if (!email || !password) {
    // return = devuelve y termina; res = respuesta; .status(400) = código HTTP 400 (solicitud incorrecta)
    // .json() = envía la respuesta en formato JSON
    return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
  }

  // try = intenta ejecutar el bloque; catch = captura el error si algo falla
  try {
    // const = declara; result = guarda el resultado; await = espera a que se resuelva la promesa
    // pool = pool de conexiones; .query() = método que ejecuta una consulta SQL
    // SELECT = consulta que busca el usuario por email y contraseña (sin devolver la contraseña)
    const result = await pool.query(
      'SELECT id, nombre, email FROM usuarios WHERE email = $1 AND password = $2',
      [email, password] // $1 y $2 = placeholders reemplazados por estos valores (consulta parametrizada)
    );

    // if = condicional; .length = cantidad de filas; === 0 = "si no hay ninguna fila coincidente"
    if (result.rows.length === 0) {
      // return = devuelve; .status(401) = código HTTP 401 (credenciales inválidas); .json = responde en JSON
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // const = declara; usuario = variable; rows[0] = primera fila del resultado (el usuario encontrado)
    const usuario = result.rows[0];

    // await = espera; pool.query = segunda consulta: obtiene todos los permisos del usuario (mismo JOIN que el middleware)
    const permisosResult = await pool.query(
      `SELECT p.clave
       FROM permisos p
       JOIN rol_permisos rp ON rp.permiso_id = p.id
       JOIN roles r ON r.id = rp.rol_id
       JOIN usuario_roles ur ON ur.rol_id = r.id
       WHERE ur.usuario_id = $1`,
      [usuario.id] // $1 = se reemplaza por el id del usuario
    );

    // const = declara; map = recorre las filas y devuelve un array con solo la propiedad "clave"
    const permisos = permisosResult.rows.map((row) => row.clave);

    // return = devuelve; .status(200) = código HTTP 200 (éxito); .json = envía la respuesta en JSON
    // El objeto incluye: id, nombre, email y el array de permisos
    return res.status(200).json({
      id: usuario.id,       // id del usuario
      nombre: usuario.nombre, // nombre del usuario
      email: usuario.email,   // email del usuario
      permisos,               // array de permisos (strings)
    });
  } catch (err) { // catch = si hubo un error en el try; err = objeto con el error
    // return = devuelve; .status(500) = código HTTP 500 (error interno del servidor)
    return res.status(500).json({ error: 'Error al iniciar sesión' });
  }
}

// module.exports = exporta un objeto con la función login
module.exports = { login };

// Controlador de lecciones.

// const = palabra que declara una constante; require = función que importa un módulo
const pool = require('../config/db'); // pool = pool de conexiones a PostgreSQL

// async = función asíncrona (permite await); function = declara la función
// crearLeccion = maneja POST /api/cursos/:id/lecciones (crea una lección dentro de un curso)
// req = petición, res = respuesta
// req.params = parámetros de la URL; req.body = body de la petición
async function crearLeccion(req, res) {
  // const = declara; { id: cursoId } = desestructuración CON RENOMBRADO:
  // extrae la propiedad "id" de la URL y la guarda en una variable llamada "cursoId"
  const { id: cursoId } = req.params;
  // const = declara; { titulo, contenido, video_url, orden } = desestructuración del body (extrae esos campos)
  const { titulo, contenido, video_url, orden } = req.body;

  // if = condicional; ! = negación; !titulo = "si no hay título" (campo obligatorio)
  if (!titulo) {
    // return = devuelve; .status(400) = código HTTP 400 (solicitud incorrecta); .json = responde en JSON
    return res.status(400).json({ error: 'El título de la lección es obligatorio' });
  }

  // try = intenta ejecutar el bloque; catch = captura errores
  try {
    // const = declara; cursoResult = guarda el resultado; await = espera la promesa
    // pool = pool de conexiones; .query() = ejecuta una consulta SQL
    // SELECT id = solo el id; WHERE id = $1 = filtra por el id del curso (verifica que el curso exista)
    const cursoResult = await pool.query(
      'SELECT id FROM cursos WHERE id = $1',
      [cursoId] // [cursoId] = valor que reemplaza $1
    );

    // if = condicional; .length === 0 = "si no hay filas" (el curso no existe)
    if (cursoResult.rows.length === 0) {
      // .status(404) = código HTTP 404 (no encontrado); .json = responde en JSON
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    // const = declara; result = guarda el resultado; await = espera la promesa
    // INSERT INTO = inserta la lección; VALUES = valores; RETURNING * = devuelve la fila insertada
    const result = await pool.query(
      `INSERT INTO lecciones (curso_id, titulo, contenido, video_url, orden)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      // ?? = operador que devuelve el valor de la derecha si el de la izquierda es null/undefined
      // ej. contenido ?? null = si "contenido" no viene, guarda null; orden ?? 0 = si no viene, guarda 0
      [cursoId, titulo, contenido ?? null, video_url ?? null, orden ?? 0]
    );

    // return = devuelve; .status(201) = código HTTP 201 (creado)
    // .json(result.rows[0]) = envía la lección insertada (primera fila) en JSON
    return res.status(201).json(result.rows[0]);
  } catch (err) { // catch = si hubo error
    // .status(500) = código HTTP 500 (error interno); .json = responde en JSON
    return res.status(500).json({ error: 'Error al crear la lección' });
  }
}

// async = función asíncrona; function = declara la función
// eliminarLeccion = maneja DELETE /api/lecciones/:id (elimina una lección)
// req = petición, res = respuesta; req.params = parámetros de la URL
async function eliminarLeccion(req, res) {
  // const = declara; { id } = desestructuración (extrae el id de la lección desde la URL)
  const { id } = req.params;

  // try = intenta ejecutar; catch = captura errores
  try {
    // const = declara; result = guarda el resultado; await = espera la promesa
    // pool.query = ejecuta la consulta; DELETE FROM = elimina la fila
    // WHERE id = $1 = la fila con ese id; RETURNING id = devuelve el id de la fila eliminada
    const result = await pool.query(
      'DELETE FROM lecciones WHERE id = $1 RETURNING id',
      [id] // [id] = valor que reemplaza $1
    );

    // if = condicional; .length === 0 = "si no se eliminó ninguna fila" (la lección no existía)
    if (result.rows.length === 0) {
      // .status(404) = código HTTP 404 (no encontrado); .json = responde en JSON
      return res.status(404).json({ error: 'Lección no encontrada' });
    }

    // return = devuelve; .status(200) = éxito; .json = envía un mensaje de confirmación en JSON
    return res.status(200).json({ mensaje: 'Lección eliminada correctamente' });
  } catch (err) { // catch = si hubo error
    // .status(500) = código HTTP 500 (error interno); .json = responde en JSON
    return res.status(500).json({ error: 'Error al eliminar la lección' });
  }
}

// module.exports = exporta un objeto con las 2 funciones
module.exports = { crearLeccion, eliminarLeccion };

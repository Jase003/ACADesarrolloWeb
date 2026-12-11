// Controlador de cursos (CRUD: Crear, Leer, Actualizar, Eliminar).

// const = palabra reservada que declara una constante; require = función que importa un módulo
const pool = require('../config/db'); // pool = pool de conexiones a PostgreSQL (importado de config/db.js)

// async = palabra que declara una función asíncrona (permite usar await); function = palabra que declara una función
// listarCursos = nombre de la función; maneja GET /api/cursos (lista todos los cursos)
// req = request (petición, lo que envía el cliente); res = response (respuesta, lo que enviamos de vuelta)
async function listarCursos(req, res) {
  // try = intenta ejecutar el bloque; catch = captura el error si algo falla
  try {
    // const = declara una constante; result = variable que guardará el resultado de la consulta
    // await = espera a que se resuelva la promesa (pausa hasta que la consulta a la base de datos termine)
    // pool = pool de conexiones a PostgreSQL; .query() = método que ejecuta una consulta SQL
    // SELECT * = trae todas las columnas; FROM cursos = de la tabla cursos
    // ORDER BY creado_en DESC = ordena por la columna "creado_en" de forma descendente (recientes primero)
    const result = await pool.query(
      'SELECT * FROM cursos ORDER BY creado_en DESC'
    );
    // return = devuelve un valor y termina la función; res = respuesta
    // .status(200) = fija el código HTTP 200 (éxito); .json() = envía la respuesta en formato JSON
    // result.rows = array con las filas devueltas por la consulta (los cursos)
    return res.status(200).json(result.rows);
  } catch (err) { // catch = si hubo un error en el try; err = objeto con la descripción del error
    // return = devuelve; .status(500) = código HTTP 500 (error interno del servidor); .json = responde en JSON
    return res.status(500).json({ error: 'Error al listar cursos' });
  }
}

// async = función asíncrona; function = declara la función
// obtenerCurso = maneja GET /api/cursos/:id (devuelve un curso con sus lecciones)
// req = petición; res = respuesta; req.params = parámetros de la URL
async function obtenerCurso(req, res) {
  // const = declara una constante; { id } = desestructuración (extrae la propiedad "id")
  // req.params = objeto con los parámetros de la URL (ej. /api/cursos/5 → id = "5")
  const { id } = req.params;

  // try = intenta ejecutar; catch = captura errores
  try {
    // const = declara; result = guarda el resultado; await = espera la promesa
    // pool.query = ejecuta la consulta SQL; SELECT * = todas las columnas; WHERE id = $1 = filtra por id
    const cursoResult = await pool.query(
      'SELECT * FROM cursos WHERE id = $1',
      [id] // [id] = array con el valor que reemplaza $1 (consulta parametrizada, evita inyección SQL)
    );

    // if = condicional; .length = cantidad de filas; === 0 = "si no hay ninguna fila" (el curso no existe)
    if (cursoResult.rows.length === 0) {
      // return = devuelve; .status(404) = código HTTP 404 (no encontrado); .json = responde en JSON
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    // const = declara; curso = variable que guarda el curso; rows[0] = primera fila del resultado
    const curso = cursoResult.rows[0];

    // await = espera; pool.query = consulta SQL de las lecciones del curso
    // WHERE curso_id = $1 = filtra por el id del curso; ORDER BY orden ASC = ordena por "orden" ascendente (1, 2, 3...)
    const leccionesResult = await pool.query(
      'SELECT * FROM lecciones WHERE curso_id = $1 ORDER BY orden ASC',
      [id] // [id] = valor que reemplaza $1
    );

    // curso.lecciones = agrega la propiedad "lecciones" al objeto del curso
    // leccionesResult.rows = array con las lecciones encontradas
    curso.lecciones = leccionesResult.rows;

    // return = devuelve; .status(200) = éxito; .json(curso) = envía el curso (con sus lecciones) en JSON
    return res.status(200).json(curso);
  } catch (err) { // catch = si hubo error
    // .status(500) = error interno; .json = responde en JSON
    return res.status(500).json({ error: 'Error al obtener el curso' });
  }
}

// async = función asíncrona; function = declara la función
// crearCurso = maneja POST /api/cursos (crea un curso nuevo)
// req = petición; res = respuesta; req.body = body (cuerpo) de la petición
async function crearCurso(req, res) {
  // const = declara una constante; { titulo, descripcion, categoria, nivel, imagen_url } = desestructuración:
  // extrae esas 5 propiedades del objeto; req.body = cuerpo de la petición (los datos JSON que envió el cliente)
  const { titulo, descripcion, categoria, nivel, imagen_url } = req.body;

  // if = condicional; ! = operador de negación; !titulo = "si NO hay título" (campo obligatorio)
  if (!titulo) {
    // return = devuelve y termina; res = respuesta; .status(400) = código HTTP 400 (solicitud incorrecta)
    // .json() = envía la respuesta en formato JSON
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  // try = intenta ejecutar el bloque; catch = captura errores
  try {
    // const = declara una constante; result = variable que guardará el resultado de la consulta
    // await = espera a que se resuelva la promesa (pausa hasta que la consulta termine)
    // pool = pool de conexiones a PostgreSQL; .query() = método que ejecuta una consulta SQL
    // INSERT INTO = inserta una fila nueva; VALUES = los valores; RETURNING * = devuelve la fila creada
    const result = await pool.query(
      `INSERT INTO cursos (titulo, descripcion, categoria, nivel, imagen_url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [titulo, descripcion, categoria, nivel, imagen_url] // $1 a $5 = placeholders reemplazados por estos valores
    );

    // return = devuelve; res = respuesta; .status(201) = código HTTP 201 (creado)
    // .json() = envía en JSON; result.rows[0] = primera fila del resultado (el curso recién creado)
    return res.status(201).json(result.rows[0]);
  } catch (err) { // catch = si hubo un error en el try
    // .status(500) = código HTTP 500 (error interno del servidor); .json = responde en JSON
    return res.status(500).json({ error: 'Error al crear el curso' });
  }
}

// async = función asíncrona; function = declara la función
// editarCurso = maneja PUT /api/cursos/:id (actualiza un curso existente)
// req = petición; res = respuesta; req.params = id de la URL; req.body = datos nuevos
async function editarCurso(req, res) {
  // const = declara; { id } = desestructuración (extrae el id desde la URL)
  const { id } = req.params;
  // const = declara; { titulo, descripcion, categoria, nivel, imagen_url } = desestructuración del body
  const { titulo, descripcion, categoria, nivel, imagen_url } = req.body;

  // if = condicional; !titulo = "si no hay título" (obligatorio)
  if (!titulo) {
    // return = devuelve; .status(400) = solicitud incorrecta; .json = responde en JSON
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  // try = intenta ejecutar; catch = captura errores
  try {
    // const = declara; result = guarda el resultado; await = espera la promesa
    // pool.query = ejecuta la consulta; UPDATE ... SET = actualiza las columnas indicadas
    // WHERE id = $6 = solo actualiza la fila con ese id; RETURNING * = devuelve la fila actualizada
    const result = await pool.query(
      `UPDATE cursos
       SET titulo = $1, descripcion = $2, categoria = $3, nivel = $4, imagen_url = $5
       WHERE id = $6
       RETURNING *`,
      [titulo, descripcion, categoria, nivel, imagen_url, id] // $1 a $6 = placeholders reemplazados por estos valores
    );

    // if = condicional; .length === 0 = "si no se actualizó ninguna fila" (el curso no existe)
    if (result.rows.length === 0) {
      // .status(404) = no encontrado; .json = responde en JSON
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    // return = devuelve; .status(200) = éxito; .json(result.rows[0]) = envía el curso actualizado en JSON
    return res.status(200).json(result.rows[0]);
  } catch (err) { // catch = si hubo error
    // .status(500) = error interno; .json = responde en JSON
    return res.status(500).json({ error: 'Error al editar el curso' });
  }
}

// async = función asíncrona; function = declara la función
// eliminarCurso = maneja DELETE /api/cursos/:id (elimina un curso)
// req = petición; res = respuesta; req.params = id de la URL
async function eliminarCurso(req, res) {
  // const = declara; { id } = desestructuración (extrae el id desde la URL)
  const { id } = req.params;

  // try = intenta ejecutar; catch = captura errores
  try {
    // const = declara; result = guarda el resultado; await = espera la promesa
    // pool.query = ejecuta la consulta; DELETE FROM = elimina la fila
    // WHERE id = $1 = la fila con ese id; RETURNING id = devuelve el id de la fila eliminada
    // (las lecciones se eliminan automáticamente por ON DELETE CASCADE en la base de datos)
    const result = await pool.query(
      'DELETE FROM cursos WHERE id = $1 RETURNING id',
      [id] // [id] = valor que reemplaza $1
    );

    // if = condicional; .length === 0 = "si no se eliminó ninguna fila" (el curso no existía)
    if (result.rows.length === 0) {
      // .status(404) = no encontrado; .json = responde en JSON
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    // return = devuelve; .status(200) = éxito; .json = envía un mensaje de confirmación en JSON
    return res.status(200).json({ mensaje: 'Curso eliminado correctamente' });
  } catch (err) { // catch = si hubo error
    // .status(500) = error interno; .json = responde en JSON
    return res.status(500).json({ error: 'Error al eliminar el curso' });
  }
}

// module.exports = objeto que se exporta al importar este archivo con require
// { ... } = objeto con las 5 funciones del controlador
module.exports = {
  listarCursos,   // función que lista los cursos
  obtenerCurso,   // función que obtiene un curso
  crearCurso,     // función que crea un curso
  editarCurso,    // función que edita un curso
  eliminarCurso,  // función que elimina un curso
};

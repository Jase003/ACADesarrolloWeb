// ============================================================
// controllers/cursosController.js
// Propósito: lógica de negocio para los cursos (CRUD).
// ============================================================

// Línea 1: importar el pool de conexiones.
// "require" = FUNCIÓN que importa un módulo.
// "('../config/db')" = ARGUMENTO (String): ruta relativa a db.js.
const pool = require('../config/db');

// ------------------------------------------------------------
// FUNCIÓN: listarCursos(req, res)
// Maneja GET /api/cursos → lista todos los cursos.
// ------------------------------------------------------------
async function listarCursos(req, res) {
  try {
    // Consulta: seleccionar todos los cursos ordenados por fecha de creación.
    // "SELECT *" = traer todas las columnas.
    // "ORDER BY creado_en DESC" = ordenar por la columna "creado_en" de forma DESCENDENTE
    //     (los más recientes primero). "DESC" = descending (descendente).
    const result = await pool.query(
      'SELECT * FROM cursos ORDER BY creado_en DESC'
    );

    // Responder 200 con el Array de cursos (result.rows).
    return res.status(200).json(result.rows);
  } catch (err) {
    // Código 500 si falla la base de datos.
    return res.status(500).json({ error: 'Error al listar cursos' });
  }
}

// ------------------------------------------------------------
// FUNCIÓN: obtenerCurso(req, res)
// Maneja GET /api/cursos/:id → detalle de un curso con sus lecciones.
// ------------------------------------------------------------
async function obtenerCurso(req, res) {
  // "req.params" = Object con los parámetros de la URL.
  // "id" = el valor de ":id" en la ruta. TIPO: String.
  const { id } = req.params;

  try {
    // Consulta: buscar el curso por su id.
    const cursoResult = await pool.query(
      'SELECT * FROM cursos WHERE id = $1',
      // ARGUMENTO: Array con el valor del placeholder $1 (el id).
      [id]
    );

    // Si no hay filas → el curso no existe.
    if (cursoResult.rows.length === 0) {
      // Código 404 (No encontrado).
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    // Guardamos el curso encontrado (Object).
    const curso = cursoResult.rows[0];

    // Consulta: obtener las lecciones de ese curso, ordenadas.
    // "ORDER BY orden ASC" = ordenar por "orden" de forma ASCENDENTE
    //     (1, 2, 3...). "ASC" = ascending (ascendente).
    const leccionesResult = await pool.query(
      'SELECT * FROM lecciones WHERE curso_id = $1 ORDER BY orden ASC',
      // ARGUMENTO: el id del curso.
      [id]
    );

    // Añadimos al objeto "curso" una nueva propiedad "lecciones"
    // con el Array de lecciones encontradas.
    // "curso.lecciones" = propiedad nueva (Array).
    curso.lecciones = leccionesResult.rows;

    // Responder 200 con el curso (que ahora incluye sus lecciones).
    return res.status(200).json(curso);
  } catch (err) {
    return res.status(500).json({ error: 'Error al obtener el curso' });
  }
}

// ------------------------------------------------------------
// FUNCIÓN: crearCurso(req, res)
// Maneja POST /api/cursos → crea un curso nuevo.
// ------------------------------------------------------------
async function crearCurso(req, res) {
  // DESESTRUCTURACIÓN de req.body: extraemos todos los campos del curso.
  // TIPO: todos String (o undefined si el cliente no los envió).
  const { titulo, descripcion, categoria, nivel, imagen_url } = req.body;

  // Validación: el título es obligatorio (así lo definimos con NOT NULL).
  if (!titulo) {
    // Código 400 (Solicitud incorrecta).
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  try {
    // Consulta: INSERTAR un curso nuevo.
    // "$1" a "$5" = placeholders para los 5 campos.
    // "RETURNING *" = cláusula que devuelve la fila insertada (con su id y creado_en).
    const result = await pool.query(
      `INSERT INTO cursos (titulo, descripcion, categoria, nivel, imagen_url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      // ARGUMENTO: Array con los valores en orden de los placeholders.
      [titulo, descripcion, categoria, nivel, imagen_url]
    );

    // Código 201 (Creado) con la fila insertada (result.rows[0] = Object).
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: 'Error al crear el curso' });
  }
}

// ------------------------------------------------------------
// FUNCIÓN: editarCurso(req, res)
// Maneja PUT /api/cursos/:id → edita un curso existente.
// ------------------------------------------------------------
async function editarCurso(req, res) {
  // "id" = parámetro de la URL (String).
  const { id } = req.params;
  // Campos del curso desde el cuerpo (String o undefined).
  const { titulo, descripcion, categoria, nivel, imagen_url } = req.body;

  // Validación: título obligatorio.
  if (!titulo) {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  try {
    // Consulta: ACTUALIZAR el curso.
    // "UPDATE ... SET ..." = cambia los valores de las columnas indicadas.
    // "WHERE id = $6" = solo actualiza la fila con ese id.
    const result = await pool.query(
      `UPDATE cursos
       SET titulo = $1, descripcion = $2, categoria = $3, nivel = $4, imagen_url = $5
       WHERE id = $6
       RETURNING *`,
      // ARGUMENTO: Array con los 6 valores en orden.
      [titulo, descripcion, categoria, nivel, imagen_url, id]
    );

    // Si no se actualizó ninguna fila → el id no existe.
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    // Código 200 con la fila actualizada.
    return res.status(200).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: 'Error al editar el curso' });
  }
}

// ------------------------------------------------------------
// FUNCIÓN: eliminarCurso(req, res)
// Maneja DELETE /api/cursos/:id → elimina un curso.
// (Sus lecciones se borran automáticamente por ON DELETE CASCADE.)
// ------------------------------------------------------------
async function eliminarCurso(req, res) {
  // "id" = parámetro de la URL (String).
  const { id } = req.params;

  try {
    // Consulta: ELIMINAR el curso.
    // "DELETE FROM ... WHERE ..." = borra las filas que cumplan la condición.
    // "RETURNING id" = devuelve el id de la fila borrada (para saber si existía).
    const result = await pool.query(
      'DELETE FROM cursos WHERE id = $1 RETURNING id',
      // ARGUMENTO: el id del curso.
      [id]
    );

    // Si no se borró nada → no existía.
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    // Código 200 con un mensaje de confirmación.
    return res.status(200).json({ mensaje: 'Curso eliminado correctamente' });
  } catch (err) {
    return res.status(500).json({ error: 'Error al eliminar el curso' });
  }
}

// Exportar las 5 funciones dentro de un Object.
module.exports = {
  listarCursos,
  obtenerCurso,
  crearCurso,
  editarCurso,
  eliminarCurso,
};
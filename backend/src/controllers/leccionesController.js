// ============================================================
// controllers/leccionesController.js
// Propósito: lógica de negocio para las lecciones.
// ============================================================

// Línea 1: importar el pool de conexiones.
// "require" = FUNCIÓN que importa un módulo.
// "('../config/db')" = ARGUMENTO (String): ruta relativa a db.js.
const pool = require('../config/db');

// ------------------------------------------------------------
// FUNCIÓN: crearLeccion(req, res)
// Maneja POST /api/cursos/:id/lecciones → crea una lección en un curso.
// ------------------------------------------------------------
async function crearLeccion(req, res) {
  // Desestructuración CON RENOMBRADO: tomamos "req.params.id" y lo guardamos
  // en una variable llamada "cursoId" (porque en ESTA ruta, :id es el id del CURSO).
  // TIPO: String.
  const { id: cursoId } = req.params;

  // Desestructuración de req.body: campos de la lección.
  // TIPO: todos String (o undefined si no vienen).
  const { titulo, contenido, video_url, orden } = req.body;

  // Validación: el título de la lección es obligatorio.
  if (!titulo) {
    // Código 400 (Solicitud incorrecta).
    return res.status(400).json({ error: 'El título de la lección es obligatorio' });
  }

  try {
    // PRIMERO: verificar que el curso (padre) existe.
    // Consulta parametrizada: buscamos solo el id del curso.
    const cursoResult = await pool.query(
      'SELECT id FROM cursos WHERE id = $1',
      // ARGUMENTO: Array con el id del curso.
      [cursoId]
    );

    // Si el curso no existe...
    if (cursoResult.rows.length === 0) {
      // Código 404 (No encontrado): no podemos crear la lección sin su curso.
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    // SEGUNDO: insertar la lección.
    // "contenido ?? null" = si "contenido" es null/undefined, guardamos null (String o null).
    // "video_url ?? null" = igual para el video.
    // "orden ?? 0" = si no viene "orden", guardamos 0 (Number), el default de la tabla.
    const result = await pool.query(
      `INSERT INTO lecciones (curso_id, titulo, contenido, video_url, orden)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      // ARGUMENTO: Array con los 5 valores en orden de los placeholders.
      [cursoId, titulo, contenido ?? null, video_url ?? null, orden ?? 0]
    );

    // Código 201 (Creado) con la lección insertada (Object).
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: 'Error al crear la lección' });
  }
}

// ------------------------------------------------------------
// FUNCIÓN: eliminarLeccion(req, res)
// Maneja DELETE /api/lecciones/:id → elimina una lección.
// ------------------------------------------------------------
async function eliminarLeccion(req, res) {
  // "id" = el parámetro de la URL. En ESTA ruta, :id es el id de la LECCIÓN.
  // TIPO: String.
  const { id } = req.params;

  try {
    // Consulta: eliminar la lección por su id.
    // "RETURNING id" = devuelve el id de la fila borrada (para saber si existía).
    const result = await pool.query(
      'DELETE FROM lecciones WHERE id = $1 RETURNING id',
      // ARGUMENTO: Array con el id de la lección.
      [id]
    );

    // Si no se borró nada → no existía.
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lección no encontrada' });
    }

    // Código 200 con mensaje de confirmación.
    return res.status(200).json({ mensaje: 'Lección eliminada correctamente' });
  } catch (err) {
    return res.status(500).json({ error: 'Error al eliminar la lección' });
  }
}

// Exportar las 2 funciones dentro de un Object.
module.exports = { crearLeccion, eliminarLeccion };
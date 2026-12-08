// ============================================================
// routes/cursosRoutes.js
// Propósito: definir las rutas de cursos (públicas y protegidas).
// ============================================================

// Importar express y crear un Router.
const express = require('express');
const router = express.Router();

// Importar el middleware de autorización (función "autorizar").
// "require('../middlewares/autorizar')" = importa la función exportada.
const autorizar = require('../middlewares/autorizar');

// Importar las 5 funciones del controlador de cursos.
// Desestructuramos el objeto exportado para tomar las 5 funciones.
const {
  listarCursos,
  obtenerCurso,
  crearCurso,
  editarCurso,
  eliminarCurso,
} = require('../controllers/cursosController');

// ------------------------------------------------------------
// RUTAS PÚBLICAS (sin middleware "autorizar")
// ------------------------------------------------------------

// GET / → lista todos los cursos.
// (Se montará en "/api/cursos", quedando "/api/cursos".)
// "router.get" = MÉTODO para el verbo GET.
// "'/'" = ARGUMENTO (String): la raíz de este router.
// "listarCursos" = ARGUMENTO (Function): el controlador.
router.get('/', listarCursos);

// GET /:id → detalle de un curso con sus lecciones.
// "':id'" = ARGUMENTO (String): ruta con parámetro variable ":id".
router.get('/:id', obtenerCurso);

// ------------------------------------------------------------
// RUTAS PROTEGIDAS (con middleware "autorizar" antes del controlador)
// ------------------------------------------------------------

// POST / → crear un curso.
// Encadenamos: primero "autorizar('academia:curso:crear')" (el guardia),
// y si autoriza, ejecuta "crearCurso" (el cocinero).
// "autorizar('academia:curso:crear')" = llamamos a la función "autorizar" con el permiso,
//     y nos devuelve el middleware personalizado.
router.post('/', autorizar('academia:curso:crear'), crearCurso);

// PUT /:id → editar un curso (requiere "academia:curso:editar").
router.put('/:id', autorizar('academia:curso:editar'), editarCurso);

// DELETE /:id → eliminar un curso (requiere "academia:curso:eliminar").
// (Solo el Administrador puede, por su comodín "academia:*:*".)
router.delete('/:id', autorizar('academia:curso:eliminar'), eliminarCurso);

// Exportar el router.
module.exports = router;
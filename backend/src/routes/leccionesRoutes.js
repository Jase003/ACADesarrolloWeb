// ============================================================
// routes/leccionesRoutes.js
// Propósito: definir las rutas de lecciones (protegidas).
// ============================================================

// Importar express y crear un Router.
const express = require('express');
const router = express.Router();

// Importar el middleware de autorización.
const autorizar = require('../middlewares/autorizar');

// Importar las 2 funciones del controlador de lecciones.
const { crearLeccion, eliminarLeccion } = require('../controllers/leccionesController');

// ------------------------------------------------------------
// RUTAS PROTEGIDAS
// ------------------------------------------------------------

// POST /cursos/:id/lecciones → crear una lección dentro de un curso.
// (Se montará en "/api", quedando "/api/cursos/:id/lecciones".)
// Nota: aquí ":id" es el id del CURSO.
router.post('/cursos/:id/lecciones', autorizar('academia:leccion:crear'), crearLeccion);

// DELETE /lecciones/:id → eliminar una lección por su id.
// (Se montará en "/api", quedando "/api/lecciones/:id".)
// Nota: aquí ":id" es el id de la LECCIÓN.
router.delete('/lecciones/:id', autorizar('academia:leccion:eliminar'), eliminarLeccion);

// Exportar el router.
module.exports = router;
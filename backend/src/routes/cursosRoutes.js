// Rutas de cursos.

// const = palabra que declara una constante; require = función que importa un módulo
const express = require('express'); // express = framework web
// express.Router() = método que crea un router (mini-enrutador para agrupar rutas)
const router = express.Router();

// const = declara; require = importa el middleware de autorización de permisos
const autorizar = require('../middlewares/autorizar');

// const = declara; { ... } = desestructuración: importa las 5 funciones del controlador de cursos
const {
  listarCursos,   // función que lista todos los cursos
  obtenerCurso,   // función que obtiene un curso con sus lecciones
  crearCurso,     // función que crea un curso
  editarCurso,    // función que edita un curso
  eliminarCurso,  // función que elimina un curso
} = require('../controllers/cursosController');

// Rutas públicas (no requieren permiso)
// router.get = define una ruta para el verbo GET
router.get('/', listarCursos);    // GET /api/cursos: lista todos los cursos
router.get('/:id', obtenerCurso); // GET /api/cursos/:id: detalle con lecciones

// Rutas protegidas: autorizar(permiso) valida el permiso ANTES de ejecutar el controlador
router.post('/', autorizar('academia:curso:crear'), crearCurso);            // POST: crear curso
router.put('/:id', autorizar('academia:curso:editar'), editarCurso);        // PUT: editar curso
router.delete('/:id', autorizar('academia:curso:eliminar'), eliminarCurso); // DELETE: eliminar curso

// module.exports = exporta el router
module.exports = router;

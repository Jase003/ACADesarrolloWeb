// Rutas de lecciones.

// const = palabra que declara una constante; require = función que importa un módulo
const express = require('express'); // express = framework web
// express.Router() = método que crea un router (mini-enrutador para agrupar rutas)
const router = express.Router();

// const = declara; require = importa el middleware de autorización de permisos
const autorizar = require('../middlewares/autorizar');

// const = declara; { crearLeccion, eliminarLeccion } = desestructuración: importa las 2 funciones del controlador
const { crearLeccion, eliminarLeccion } = require('../controllers/leccionesController');

// Rutas protegidas: autorizar(permiso) valida el permiso ANTES de ejecutar el controlador
router.post('/cursos/:id/lecciones', autorizar('academia:leccion:crear'), crearLeccion);    // Crea una lección en un curso
router.delete('/lecciones/:id', autorizar('academia:leccion:eliminar'), eliminarLeccion);   // Elimina una lección

// module.exports = exporta el router
module.exports = router;

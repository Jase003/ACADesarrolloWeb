// Rutas de autenticación.

// const = palabra que declara una constante; require = función que importa un módulo
const express = require('express'); // express = framework web
// express.Router() = método que crea un router (mini-enrutador para agrupar rutas)
const router = express.Router();

// const = declara; { login } = desestructuración (importa solo la función login del controlador)
const { login } = require('../controllers/authController');

// router.post = define una ruta para el verbo HTTP POST
// '/login' = ruta (se monta en /api, quedando /api/login)
// login = controlador que atiende esta ruta
// (es una ruta pública, no lleva middleware de permisos)
router.post('/login', login);

// module.exports = exporta el router para montarlo en la app principal
module.exports = router;

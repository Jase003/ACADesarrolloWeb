// ============================================================
// routes/authRoutes.js
// Propósito: definir las rutas de autenticación.
// ============================================================

// Línea 1: importar express (el framework).
// "require" = FUNCIÓN que importa un módulo.
// "('express')" = ARGUMENTO (String): nombre del paquete.
const express = require('express');

// Línea 2: crear un Router (mini-enrutador).
// "express.Router()" = MÉTODO que devuelve un objeto Router nuevo.
const router = express.Router();

// Línea 3: importar la función "login" del controlador.
// "require('../controllers/authController')" = importa el objeto exportado.
// "{ login }" = DESESTRUCTURACIÓN: tomamos solo la función "login".
const { login } = require('../controllers/authController');

// Línea 4: definir la ruta POST /login.
// "router.post" = MÉTODO que define una ruta para el verbo HTTP POST.
// "'/login'" = ARGUMENTO (String): la ruta (se montará en "/api", quedando "/api/login").
// "login" = ARGUMENTO (Function): el controlador que atiende esta ruta.
// (No lleva middleware "autorizar" porque es una ruta PÚBLICA.)
router.post('/login', login);

// Línea 5: exportar el router.
module.exports = router;
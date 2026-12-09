// ============================================================
// src/index.js
// Propósito: punto de entrada del backend (crea y enciende el servidor).
// ============================================================

// Línea 1: cargar las variables de entorno desde ".env".
// "require('dotenv')" = importa el paquete dotenv.
// ".config()" = MÉTODO que lee el archivo .env y lo carga en process.env.
// (Se hace ANTES de todo, para que el resto del código ya tenga las variables.)
require('dotenv').config();

// Línea 2: importar express (el framework).
const express = require('express');

// Línea 3: importar cors (para permitir peticiones desde otros orígenes).
const cors = require('cors');

// Línea 4: importar los 3 routers (los "departamentos").
// "require" = FUNCIÓN que importa. La ruta es relativa a este archivo.
const authRoutes = require('./routes/authRoutes');
const cursosRoutes = require('./routes/cursosRoutes');
const leccionesRoutes = require('./routes/leccionesRoutes');

// Línea 5: crear la aplicación (el "edificio").
// "express()" = FUNCIÓN que devuelve una instancia de la app.
const app = express();

// Línea 6: aplicar el middleware global de CORS.
// "app.use" = MÉTODO que aplica un middleware a TODAS las peticiones.
// "cors()" = habilita el intercambio de recursos entre orígenes distintos
//     (permite que el frontend, en otro puerto, hable con este backend).
app.use(cors({
  origin: [
    'http://localhost:5173', // Entorno de desarrollo (Vite)
    'http://localhost:4173'  // Entorno de vista previa (Vite preview, sin "/" al final)
  ]
}));

// Línea 7: aplicar el middleware global para leer JSON.
// "express.json()" = middleware que PARSEA (interpreta) el cuerpo JSON de la petición
//     y lo deja disponible en "req.body" (sin esto, req.body estaría vacío).
app.use(express.json());

// Línea 8: ruta de bienvenida / estado (útil para comprobar que el servidor vive).
// "app.get" = define una ruta GET.
// "('/')" = ARGUMENTO (String): la ruta raíz.
// "(req, res) => { ... }" = FUNCIÓN FLECHA que maneja la petición.
app.get('/', (req, res) => {
  // Responder con un JSON de bienvenida.
  res.json({ mensaje: 'API de Academia de Cursos funcionando 🚀' });
});

// Línea 9: MONTAR los routers (conectar los departamentos a la recepción).
// "app.use('/api', authRoutes)" = toda ruta que empiece con "/api"
//     se redirige al router de autenticación.
app.use('/api', authRoutes);

// Montar el router de cursos en "/api/cursos".
app.use('/api/cursos', cursosRoutes);

// Montar el router de lecciones en "/api" (sus rutas internas ya incluyen el resto).
app.use('/api', leccionesRoutes);

// Línea 10: middleware "atrapa-todo" para rutas que no existen.
// Si la petición llegó hasta aquí sin que ninguna ruta la atendiera...
app.use((req, res) => {
  // Responder 404 (No encontrado).
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Línea 11: obtener el puerto desde la variable de entorno.
// "process.env.PORT" = el puerto definido en .env (String).
// "||" = operador lógico "O": si PORT no existe o está vacío, usa 3000 como respaldo.
const PORT = process.env.PORT || 3000;

// Línea 12: ENCENDER el servidor.
// "app.listen(PORT, ...)" = MÉTODO que pone el servidor a escuchar en el puerto indicado.
// "PORT" = ARGUMENTO (Number): el puerto.
// "() => { ... }" = FUNCIÓN FLECHA que se ejecuta cuando el servidor ya está escuchando.
app.listen(PORT, () => {
  // "console.log" = imprime en la terminal (las "``" permiten insertar variables con ${}).
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
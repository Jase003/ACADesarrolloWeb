// Punto de entrada del backend: crea el servidor Express y monta las rutas.

// require = función que importa un módulo; dotenv = paquete que lee el archivo .env
// .config() = método que carga las variables de entorno en process.env
require('dotenv').config();

// const = palabra que declara una constante; require = función que importa un módulo
const express = require('express'); // express = framework web para construir la API
const cors = require('cors');       // cors = middleware que permite peticiones desde otros orígenes

// const = declara; require = importa; las rutas son relativas a este archivo (./routes/...)
const authRoutes = require('./routes/authRoutes');           // router de autenticación
const cursosRoutes = require('./routes/cursosRoutes');       // router de cursos
const leccionesRoutes = require('./routes/leccionesRoutes'); // router de lecciones

// const = declara; express() = llama a la función express para crear la instancia de la aplicación
const app = express();

// app.use = aplica un middleware a TODAS las peticiones
// cors({ origin: [...] }) = configura CORS para permitir solo estos orígenes
app.use(cors({
  origin: [
    'http://localhost:5173', // origen del frontend en desarrollo (Vite)
    'http://localhost:4173'  // origen del frontend en preview (Vite)
  ]
}));

// app.use = aplica el middleware; express.json() = parsea el cuerpo JSON de las peticiones (lo deja en req.body)
app.use(express.json());

// app.get = define una ruta para el verbo GET; '/' = ruta raíz
// (req, res) => {} = función flecha que maneja la petición (req = petición, res = respuesta)
app.get('/', (req, res) => {
  // res.json = envía una respuesta en formato JSON
  res.json({ mensaje: 'API de Academia de Cursos funcionando 🚀' });
});

// app.use = monta un router en una ruta base
app.use('/api', authRoutes);          // rutas de autenticación bajo /api
app.use('/api/cursos', cursosRoutes); // rutas de cursos bajo /api/cursos
app.use('/api', leccionesRoutes);     // rutas de lecciones bajo /api

// Middleware de cierre: se ejecuta si ninguna ruta anterior respondió
app.use((req, res) => {
  // res.status(404) = fija el código HTTP 404 (no encontrado); .json = responde en JSON
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// const = declara; process.env.PORT = variable de entorno del puerto
// || = operador lógico "o": si PORT no existe, usa 3000 por defecto
const PORT = process.env.PORT || 3000;

// app.listen = enciende el servidor y lo deja escuchando en el puerto indicado
// PORT = puerto; () => {} = función flecha que se ejecuta cuando el servidor ya está escuchando
app.listen(PORT, () => {
  // console.log = imprime un mensaje en la terminal; `${PORT}` = inserta el valor de la variable PORT
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

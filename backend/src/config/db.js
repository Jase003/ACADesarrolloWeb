// Configuración y exportación del pool de conexiones a PostgreSQL.

// const = palabra que declara una constante; { Pool } = desestructuración (toma solo la clase Pool)
// require = función que importa un módulo; "pg" = paquete cliente de PostgreSQL
const { Pool } = require("pg");
// require = importa; dotenv = paquete que lee el .env; .config() = método que lo carga
require("dotenv").config();

// const = declara; new = crea una instancia (objeto) de la clase Pool
// Un pool mantiene varias conexiones reutilizables a la base de datos
// new Pool({...}) recibe un objeto de configuración (pares clave: valor)
const pool = new Pool({
  host: process.env.PGHOST,         // host = dirección del servidor de base de datos
  port: Number(process.env.PGPORT), // port = puerto; Number() = convierte el texto a número
  database: process.env.PGDATABASE, // database = nombre de la base de datos
  user: process.env.PGUSER,         // user = usuario de conexión
  password: process.env.PGPASSWORD, // password = contraseña del usuario
});

// module.exports = objeto que se comparte al importar este archivo con require
module.exports = pool; // exporta el pool para usarlo en el resto del backend

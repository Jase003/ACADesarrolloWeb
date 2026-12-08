// ============================================================
// config/db.js
// Propósito: crear y exportar el "pool" de conexiones a PostgreSQL.
// ============================================================

// Línea 1: importar SOLO la clase "Pool" de la librería "pg".
// "require" = FUNCIÓN de Node.js que importa un módulo/paquete.
// "('pg')" = ARGUMENTO (String): nombre del paquete que queremos importar.
// "{ Pool }" = DESESTRUCTURACIÓN: del paquete "pg" tomamos únicamente la propiedad "Pool"
//              (el paquete exporta varias cosas; solo nos interesa "Pool", que es una CLASE).
const { Pool } = require("pg");

// Línea 2: cargar las variables de entorno desde el archivo ".env".
// "require('dotenv')" = importa el paquete "dotenv".
// ".config()" = MÉTODO (función) de dotenv que lee el archivo ".env" y copia
//               sus valores dentro del objeto global "process.env".
require("dotenv").config();

// Línea 3: crear el pool de conexiones.
// "new Pool(...)" = crea una INSTANCIA (un objeto) de la clase "Pool".
// El ARGUMENTO es un OBJETO de configuración (pares "clave: valor") con los datos de conexión.
const pool = new Pool({
  // "host" = dirección del servidor de BD.
  // "process.env.PGHOST" = lee la variable "PGHOST" del archivo .env.
  // TIPO de dato: String (ej. "localhost").
  host: process.env.PGHOST,

  // "port" = puerto de conexión.
  // "Number(...)" = FUNCIÓN que convierte un String en un Number (número).
  // "process.env.PGPORT" = la variable viene como String desde .env, la convertimos a Number.
  // TIPO de dato: Number (ej. 5432).
  port: Number(process.env.PGPORT),

  // "database" = nombre de la base de datos a la que nos conectamos.
  // TIPO de dato: String (ej. "academia").
  database: process.env.PGDATABASE,

  // "user" = usuario de conexión (el superusuario).
  // TIPO de dato: String (ej. "postgres").
  user: process.env.PGUSER,

  // "password" = contraseña del usuario.
  // TIPO de dato: String (ej. "admin1234").
  password: process.env.PGPASSWORD,
});

// Línea 4: exportar el pool para que otros archivos puedan usarlo.
// "module.exports" = objeto especial de Node que define QUÉ se comparte desde este archivo.
// "pool" = el objeto que compartimos. Luego otros harán: require('../config/db').
module.exports = pool;

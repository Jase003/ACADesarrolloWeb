// Archivo TEMPORAL de prueba (lo borraremos después).
// "require('./src/config/db')" = importa el pool desde config/db.js.
// ARGUMENTO: ruta relativa (String) al archivo, SIN la extensión ".js".
const pool = require('./src/config/db.js');

// "pool.query('...')" = MÉTODO que envía una consulta SQL a la base de datos.
// ARGUMENTO: un String con el SQL. Aquí pedimos la fecha/hora actual de la BD ("NOW()")
//            y le damos el alias "ahora" (AS ahora) para leerla fácilmente.
// DEVUELVE: una PROMESA (Promise), es decir, un resultado que llegará "en el futuro".
pool.query('SELECT NOW() AS ahora')
  // ".then(...)" = MÉTODO que se ejecuta cuando la promesa se resuelve con ÉXITO.
  // PARÁMETRO "res": un Object con el resultado de la consulta.
  .then((res) => {
    // "res.rows" = Array (arreglo) con las filas devueltas por la consulta.
    // "[0]" = accedemos a la PRIMERA fila del arreglo.
    // ".ahora" = leemos la columna que nombramos "ahora" con "AS ahora".
    // "console.log" = FUNCIÓN que imprime texto en la terminal.
    console.log('✅ Conexión exitosa. Fecha/hora de la BD:', res.rows[0].ahora);

    // "pool.end()" = MÉTODO que cierra el pool (buena práctica al terminar el programa).
    pool.end();
  })
  // ".catch(...)" = MÉTODO que se ejecuta si la promesa FALLA (hay un error).
  // PARÁMETRO "err": un Object con la descripción del error.
  .catch((err) => {
    // Imprimimos el mensaje del error para poder diagnosticarlo.
    console.error('❌ Error de conexión:', err.message);

    // Cerramos el pool también en caso de error.
    pool.end();
  });
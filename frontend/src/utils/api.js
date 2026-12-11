// Funciones para hacer peticiones HTTP al backend.

// import = palabra que importa una función desde otro archivo; obtenerUsuario = lee el usuario logueado
import { obtenerUsuario } from './auth';

// const = palabra que declara una constante; API_URL = URL base de la API (el backend corre en el puerto 3000)
const API_URL = 'http://localhost:3000/api';

// function = palabra que declara una función; obtenerHeaders = construye las cabeceras para peticiones de escritura
function obtenerHeaders() {
  // const = declara; usuario = variable; obtenerUsuario() = llama a la función y guarda el resultado (el usuario o null)
  const usuario = obtenerUsuario();
  // const = declara; headers = objeto con la cabecera básica
  // 'Content-Type': 'application/json' = indica que enviamos JSON
  const headers = { 'Content-Type': 'application/json' };

  // if = condicional; && = operador lógico "y"; usuario && usuario.id = "si hay usuario Y tiene id"
  if (usuario && usuario.id) {
    // headers['x-usuario-id'] = agrega la cabecera con el id; la usa el middleware de autorización del backend
    headers['x-usuario-id'] = usuario.id;
  }

  // return = devuelve el objeto de cabeceras
  return headers;
}

// export = exporta la función; async = función asíncrona; get = petición GET (lectura pública)
// ruta = parámetro (ej. "/cursos")
export async function get(ruta) {
  // const = declara; respuesta = variable; await = espera a que se resuelva la promesa
  // fetch = función del navegador que hace una petición HTTP
  // `${API_URL}${ruta}` = template string: concatena la URL base con la ruta
  const respuesta = await fetch(`${API_URL}${ruta}`);
  console.log('Respuesta del GET:', respuesta); // console.log = imprime la respuesta en consola
  return respuesta; // return = devuelve la respuesta
}

// export = exporta; async = asíncrona; post = petición POST (crear un recurso)
// ruta = ruta del endpoint; body = objeto con los datos a enviar
export async function post(ruta, body) {
  // const = declara; respuesta = variable; await = espera la promesa
  // fetch = hace la petición HTTP; el segundo argumento es un objeto de configuración
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method: 'POST',             // method = verbo HTTP
    headers: obtenerHeaders(),  // headers = cabeceras (incluye x-usuario-id si hay sesión)
    body: JSON.stringify(body), // body = cuerpo; JSON.stringify = convierte el objeto a texto JSON
  });
  console.log('Respuesta del POST:', respuesta); // imprime la respuesta en consola
  return respuesta; // devuelve la respuesta
}

// export = exporta; async = asíncrona; put = petición PUT (actualizar un recurso)
export async function put(ruta, body) {
  // fetch = hace la petición HTTP
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method: 'PUT',              // method = verbo HTTP
    headers: obtenerHeaders(),  // headers = cabeceras
    body: JSON.stringify(body), // body = cuerpo en texto JSON
  });
  console.log('Respuesta del PUT:', respuesta); // imprime la respuesta en consola
  return respuesta; // devuelve la respuesta
}

// export = exporta; async = asíncrona; del = petición DELETE (eliminar un recurso)
// (se llama "del" porque "delete" es una palabra reservada en JavaScript)
export async function del(ruta) {
  // fetch = hace la petición HTTP
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method: 'DELETE',          // method = verbo HTTP
    headers: obtenerHeaders(), // headers = cabeceras
  });
  console.log('Respuesta del DEL:', respuesta); // imprime la respuesta en consola
  return respuesta; // devuelve la respuesta
}

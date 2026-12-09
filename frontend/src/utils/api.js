// ============================================================
// utils/api.js
// Propósito: funciones para hacer peticiones HTTP al backend.
// ============================================================

// Importar "obtenerUsuario" para leer el id del usuario logueado.
import { obtenerUsuario } from './auth';

// CONSTANTE: URL base de nuestra API (el backend en el puerto 3000).
// TIPO: String.
const API_URL = 'http://localhost:3000/api';

// FUNCIÓN AUXILIAR: obtenerHeaders()
// Devuelve las cabeceras para las peticiones de ESCRITURA,
// incluyendo "x-usuario-id" si hay un usuario logueado.
function obtenerHeaders() {
  // Leer el usuario guardado (Object o null).
  const usuario = obtenerUsuario();

  // Crear un Object con la cabecera básica de contenido JSON.
  const headers = { 'Content-Type': 'application/json' };

  // Si hay usuario y tiene id, añadir la cabecera "x-usuario-id".
  // (El backend la usa en el middleware "autorizar".)
  if (usuario && usuario.id) {
    headers['x-usuario-id'] = usuario.id;
  }

  // Devolver el Object de cabeceras.
  return headers;
}

// FUNCIÓN: get(ruta) → petición GET (lectura, pública).
// PARÁMETRO "ruta": String (ej. "/cursos").
// "fetch" = FUNCIÓN del navegador que hace la petición HTTP.
// "await" = esperar a que la promesa se resuelva.
// DEVUELVE: la respuesta (un objeto "Response").
export async function get(ruta) {
  // "`${API_URL}${ruta}`" = plantilla de texto que concatena URL base + ruta.
  const respuesta = await fetch(`${API_URL}${ruta}`);
  console.log('Respuesta del GET:', respuesta);
  return respuesta;
}

// FUNCIÓN: post(ruta, body) → petición POST (crear, requiere permiso).
// PARÁMETROS: "ruta" (String) y "body" (Object con los datos a enviar).
export async function post(ruta, body) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    // "method" = el verbo HTTP.
    method: 'POST',
    // "headers" = las cabeceras (incluye x-usuario-id si hay sesión).
    headers: obtenerHeaders(),
    // "body" = el cuerpo. "JSON.stringify(body)" convierte el Object a String.
    body: JSON.stringify(body),
  });
  console.log('Respuesta del POST:', respuesta);
  return respuesta;
}

// FUNCIÓN: put(ruta, body) → petición PUT (actualizar).
export async function put(ruta, body) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method: 'PUT',
    headers: obtenerHeaders(),
    body: JSON.stringify(body),
  });
  console.log('Respuesta del PUT:', respuesta);
  return respuesta;
}

// FUNCIÓN: del(ruta) → petición DELETE (borrar).
// (Se llama "del" porque "delete" es una palabra reservada en JavaScript.)
export async function del(ruta) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method: 'DELETE',
    headers: obtenerHeaders(),
  });
  console.log('Respuesta del DEL:', respuesta);
  return respuesta;
}
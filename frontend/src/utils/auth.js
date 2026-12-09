// ============================================================
// utils/auth.js
// Propósito: guardar, leer y borrar el usuario en localStorage.
// ============================================================

// FUNCIÓN: guardarUsuario(usuario)
// Guarda el usuario para "recordarlo" entre recargas de página.
// "export" = hace que esta función sea importable desde otros archivos.
// PARÁMETRO "usuario": Object con la forma { id, nombre, email, permisos }.
export function guardarUsuario(usuario) {
  // "localStorage.setItem" = MÉTODO del navegador que guarda un valor.
  // ARGUMENTO 1: "'usuario'" (String) = la CLAVE bajo la que se guarda.
  // ARGUMENTO 2: "JSON.stringify(usuario)" = el Object convertido a String.
  localStorage.setItem("usuario", JSON.stringify(usuario));
}

// FUNCIÓN: obtenerUsuario()
// Lee el usuario guardado. Devuelve Object o null (si no hay nada guardado).
export function obtenerUsuario() {
  // "localStorage.getItem" = MÉTODO que lee el valor de una clave.
  // Devuelve String o null (si la clave no existe).
  const texto = localStorage.getItem("usuario");

  // Operador TERNARIO: condición ? valorSiVerdadero : valorSiFalso.
  // Si "texto" existe, lo convertimos de String a Object con JSON.parse;
  // si no, devolvemos null.
  return texto ? JSON.parse(texto) : null;
}

// FUNCIÓN: cerrarSesion()
// Borra el usuario guardado (equivalente a "cerrar sesión").
export function cerrarSesion() {
  // "localStorage.removeItem" = MÉTODO que elimina la clave indicada.
  localStorage.removeItem("usuario");
}

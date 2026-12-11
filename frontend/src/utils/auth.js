// Utilidades de sesión: guardar, leer y borrar el usuario en localStorage.

// export = palabra que hace la función importable desde otros archivos
// function = palabra que declara una función; guardarUsuario = guarda el usuario en el navegador
// usuario = parámetro (objeto con la forma { id, nombre, email, permisos })
export function guardarUsuario(usuario) {
  // localStorage = almacenamiento del navegador; setItem = método que guarda un valor
  // "usuario" = clave (nombre) bajo la que se guarda
  // JSON.stringify = convierte el objeto a texto JSON (localStorage solo guarda texto)
  localStorage.setItem("usuario", JSON.stringify(usuario));
}

// export = exporta la función; obtenerUsuario = lee el usuario guardado (o null si no hay sesión)
export function obtenerUsuario() {
  // const = declara; texto = variable; localStorage.getItem = método que lee el valor guardado bajo la clave "usuario"
  const texto = localStorage.getItem("usuario");
  // return = devuelve; ternario (condición ? valorSiVerdadero : valorSiFalso):
  // si "texto" existe, JSON.parse lo convierte de texto JSON a objeto; si no, devuelve null
  return texto ? JSON.parse(texto) : null;
}

// export = exporta la función; cerrarSesion = borra la sesión del usuario
export function cerrarSesion() {
  // localStorage.removeItem = método que elimina la clave "usuario" del almacenamiento
  localStorage.removeItem("usuario");
}

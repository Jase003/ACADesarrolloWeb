// Página de detalle de un curso: información, temario y formulario de lecciones.

// import = palabra que importa; useState = hook para crear un estado; useEffect = hook para ejecutar código al montar/cambiar
import { useState, useEffect } from "react";
// import = importa las funciones de petición HTTP (get, post, del)
import { get, post, del } from "../utils/api.js";
// import = importa la función que verifica permisos
import { tienePermiso } from "../utils/permisos.js";
// import = importa; useParams = leer parámetros de la URL; useNavigate = navegar; Link = enlace
import { useParams, useNavigate, Link } from "react-router";

// export default = exporta el componente por defecto
// function = declara el componente; CursoDetalle = página de detalle del curso
export default function CursoDetalle() {
  // useParams() = hook que devuelve los parámetros de la URL
  // { id } = desestructuración para tomar el id del curso (ruta /cursos/:id)
  const { id } = useParams();

  // useNavigate() = hook que devuelve una función para navegar programáticamente a otra ruta
  const navigate = useNavigate();

  // useState = hook que crea un estado; [valor, setValor] = valor actual y función para cambiarlo
  const [curso, setCurso] = useState(null);      // curso = datos del curso (objeto o null)
  const [cargando, setCargando] = useState(true); // cargando = indica si está cargando (boolean)
  const [error, setError] = useState(null);       // error = mensaje de error (string o null)

  // Estados del formulario de lección (cada uno guarda un campo del formulario)
  const [leccionTitulo, setLeccionTitulo] = useState("");     // título de la lección
  const [leccionContenido, setLeccionContenido] = useState(""); // contenido de la lección
  const [leccionVideoUrl, setLeccionVideoUrl] = useState("");   // URL del video
  const [leccionOrden, setLeccionOrden] = useState("");         // orden de la lección

  // async = función asíncrona; function = declara la función
  // cargarCurso = carga el curso desde la API (se reutiliza tras crear/eliminar lecciones)
  async function cargarCurso() {
    // try = intenta ejecutar; catch = captura errores
    try {
      // const = declara; respuesta = variable; await = espera la promesa
      // get(`/cursos/${id}`) = pide el curso al backend (GET /cursos/:id)
      const respuesta = await get(`/cursos/${id}`);
      // if = condicional; ! = negación; !respuesta.ok = "si la respuesta NO fue exitosa" (ej. 404)
      if (!respuesta.ok) {
        // setError = guarda un mensaje de error con el id y el código de estado de la respuesta
        setError(
          `No encontramos el curso N° ${id} que intentas editar. [${respuesta.status} | ${respuesta.statusText}]`,
        );
        setCurso(null); // setCurso = limpia el curso anterior (lo pone en null)
      } else {
        // const = declara; datos = variable; await respuesta.json() = convierte la respuesta (texto JSON) a objeto JavaScript
        const datos = await respuesta.json();
        setCurso(datos); // setCurso = guarda el curso en el estado
        setError(null);  // setError = limpia el error
      }
    } catch (err) { // catch = se ejecuta si falla la conexión con el servidor
      setError("Error al cargar el curso"); // guarda el mensaje de error
    }
  }

  // useEffect = hook que ejecuta la función cuando el componente se monta o cambia la dependencia
  useEffect(() => {
    async function inicial() { // función de carga inicial (asíncrona)
      setCargando(true);   // activa el estado de carga
      await cargarCurso(); // espera a que cargue el curso
      setCargando(false);  // desactiva el estado de carga
    }
    inicial(); // ejecuta la carga
  }, [id]); // [id] = dependencia: se re-ejecuta cada vez que cambia el id

  // async = función asíncrona; function = declara la función
  // manejarCrearLeccion = crea una lección y recarga el temario
  // evento = evento del formulario
  async function manejarCrearLeccion(evento) {
    evento.preventDefault(); // preventDefault = método que evita que el formulario recargue la página

    // const = declara; respuesta = variable; await = espera la promesa
    // post = envía la lección al backend (POST /cursos/:id/lecciones); el segundo argumento es el body (datos)
    const respuesta = await post(`/cursos/${id}/lecciones`, {
      titulo: leccionTitulo,       // titulo = título de la lección
      contenido: leccionContenido, // contenido = contenido de la lección
      video_url: leccionVideoUrl,  // video_url = URL del video
      orden: leccionOrden === "" ? 0 : Number(leccionOrden), // orden: si está vacío usa 0; si no, Number() lo convierte a número
    });

    // if = condicional; respuesta.ok = "si la lección se creó correctamente"
    if (respuesta.ok) {
      setLeccionTitulo("");    // limpia el campo título
      setLeccionContenido(""); // limpia el campo contenido
      setLeccionVideoUrl("");  // limpia el campo video
      setLeccionOrden("");     // limpia el campo orden
      cargarCurso(); // recarga el curso para actualizar el temario
    }
  }

  // async = función asíncrona; function = declara la función
  // eliminarLeccion = elimina una lección; leccionId = id de la lección a eliminar
  async function eliminarLeccion(leccionId) {
    // window.confirm = método del navegador que muestra un diálogo de confirmación (true si acepta, false si cancela)
    // ! = negación; return = si cancela, sale de la función sin borrar nada
    if (!window.confirm("¿Seguro que quieres eliminar esta lección?")) return;

    // const = declara; respuesta = variable; await = espera; del = envía DELETE al backend (/lecciones/:id)
    const respuesta = await del(`/lecciones/${leccionId}`);

    // if = condicional; respuesta.ok = "si se eliminó correctamente"
    if (respuesta.ok) {
      cargarCurso(); // recarga el curso para actualizar el temario
    }
  }

  // async = función asíncrona; function = declara la función
  // eliminarCurso = elimina el curso completo (solo Admin)
  async function eliminarCurso() {
    // window.confirm = pide confirmación antes de borrar (acción destructiva)
    if (!window.confirm("¿Seguro que quieres eliminar este curso y todas sus lecciones?")) return;

    // const = declara; respuesta = variable; await = espera
    // del = envía DELETE /cursos/:id (las lecciones se borran por ON DELETE CASCADE)
    const respuesta = await del(`/cursos/${id}`);

    // if = condicional; respuesta.ok = "si se eliminó correctamente"
    if (respuesta.ok) {
      navigate("/cursos"); // navigate = vuelve al catálogo
    }
  }

  // if = condicional; cargando = "si está cargando"; return = devuelve un mensaje de carga
  if (cargando)
    return <p className="text-center mt-10">Cargando curso... ⏳</p>;

  // if = condicional; error = "si hay error"; return = devuelve una tarjeta de error
  if (error)
    return (
      <div className="max-w-lg mx-auto mt-10 p-6 bg-blue-50/70 border-2 border-blue-200 rounded-2xl text-center shadow-sm">
        {/* Ícono de búsqueda (svg) */}
        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <h3 className="text-lg font-semibold text-slate-800 mb-1">
          No encontramos ese curso {/* título del mensaje */}
        </h3>

        <p className="text-sm text-slate-600 mb-5">
          {error || // || = operador lógico "o": si "error" existe lo muestra, si no muestra el texto por defecto
            "Intenta buscar con otro título o cambia la categoría seleccionada."}
        </p>

        <Link
          to="/cursos" // to = ruta destino del enlace
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
        >
          Ver todos los cursos
        </Link>
      </div>
    );

  // if = condicional; ! = negación; !curso = "si no hay curso"; return null = no renderiza nada
  if (!curso) return null;

  return (
    <div>
      {/* Link = enlace para volver al catálogo */}
      <Link to="/cursos" className="text-blue-600 hover:underline">
        ← Volver al catálogo
      </Link>

      {/* Información del curso */}
      <h1 className="text-3xl font-bold mt-2">{curso.titulo}</h1> {/* título del curso */}
      <p className="text-gray-600 text-sm mt-1">
        {curso.categoria} · {curso.nivel} {/* categoría y nivel */}
      </p>
      <p className="text-gray-700 mt-3">{curso.descripcion}</p> {/* descripción del curso */}

      {/* Acciones del curso (según permisos) */}
      <div className="mt-4 flex gap-2">
        {/* tienePermiso = verifica si el usuario tiene el permiso; && = solo muestra si es true */}
        {/* Botón Editar: requiere academia:curso:editar (Admin e Instructor) */}
        {tienePermiso("academia:curso:editar") && (
          <Link
            to={`/cursos/editar/${curso.id}`} // to = enlace a la vista de edición
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
          >
            Editar
          </Link>
        )}

        {/* Botón Eliminar curso: requiere academia:curso:eliminar (solo Admin) */}
        {tienePermiso("academia:curso:eliminar") && (
          <button
            onClick={eliminarCurso} // onClick = ejecuta la eliminación al hacer clic
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-700 text-sm"
          >
            Eliminar curso
          </button>
        )}
      </div>

      {/* Temario del curso */}
      <h2 className="text-2xl font-bold mt-6 mb-3">Temario</h2>

      {/* ternario (condición ? siVerdadero : siFalso): si no hay lecciones muestra un mensaje */}
      {curso.lecciones.length === 0 ? (
        <p className="text-gray-500">Este curso aún no tiene lecciones.</p>
      ) : (
        <ol className="space-y-2">
          {/* map = método que recorre cada lección y renderiza un <li> por cada una */}
          {curso.lecciones.map((leccion) => (
            // Fila con título a la izquierda y botón a la derecha
            <li
              key={leccion.id} // key = clave única por lección (React la usa para optimizar)
              className="bg-white p-3 rounded shadow flex justify-between items-center"
            >
              <span>
                <span className="font-semibold">{leccion.orden}.</span>{" "} {/* número de orden */}
                {leccion.titulo} {/* título de la lección */}
              </span>

              {/* Botón Eliminar lección: requiere academia:leccion:eliminar */}
              {tienePermiso("academia:leccion:eliminar") && (
                <button
                  onClick={() => eliminarLeccion(leccion.id)} // () => = función flecha que elimina la lección al hacer clic
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Eliminar
                </button>
              )}
            </li>
          ))}
        </ol>
      )}

      {/* Formulario para agregar lección: requiere academia:leccion:crear */}
      {tienePermiso("academia:leccion:crear") && (
        <div className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="text-xl font-bold mb-3">Agregar lección</h3> {/* título del formulario */}
          {/* form = formulario; onSubmit = función que se ejecuta al enviar el formulario */}
          <form onSubmit={manejarCrearLeccion} className="flex flex-col gap-2">
            <input
              type="text" // type = tipo de campo (texto)
              placeholder="Título de la lección" // placeholder = texto de ayuda del campo
              value={leccionTitulo} // value = valor del campo (controlado por el estado)
              onChange={(e) => setLeccionTitulo(e.target.value)} // onChange = actualiza el estado al escribir (e.target.value = lo escrito)
              className="border rounded p-2"
              required // required = campo obligatorio
            />
            <textarea
              placeholder="Contenido" // placeholder = texto de ayuda
              value={leccionContenido} // value = valor controlado
              onChange={(e) => setLeccionContenido(e.target.value)} // onChange = actualiza el estado al escribir
              className="border rounded p-2"
              rows={3} // rows = cantidad de líneas visibles
            />
            <input
              type="text"
              placeholder="URL del video (opcional)" // placeholder = texto de ayuda
              value={leccionVideoUrl} // value = valor controlado
              onChange={(e) => setLeccionVideoUrl(e.target.value)} // onChange = actualiza el estado al escribir
              className="border rounded p-2"
            />
            <input
              type="number" // type = tipo de campo (numérico)
              placeholder="Orden (ej. 1)" // placeholder = texto de ayuda
              value={leccionOrden} // value = valor controlado
              onChange={(e) => setLeccionOrden(e.target.value)} // onChange = actualiza el estado al escribir
              className="border rounded p-2"
            />
            <button
              type="submit" // type = botón que envía el formulario
              className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
            >
              Guardar lección
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

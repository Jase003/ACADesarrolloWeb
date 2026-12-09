# 📋 Progreso del Frontend — Academia de Cursos

Documentación del proceso de construcción del **frontend** (React + Vite + Tailwind) del proyecto ACA de Desarrollo Web.

## 🎯 Arquitectura

El frontend consume la API REST del backend (documentado en `backend/PROGRESO.md`).

- **Frontend:** React + Vite + React Router + Tailwind CSS (este documento)
- **Backend:** API REST con Node.js + Express
- **Base de datos:** PostgreSQL

## 📊 Estado general

| Paso | Descripción | Estado |
|------|-------------|--------|
| 1 | Crear proyecto Vite + React | ✅ Completado |
| 2 | Instalar React Router + Tailwind CSS | ✅ Completado |
| 3 | Utilidades (URL base, localStorage, tienePermiso) | ✅ Completado |
| 4 | Estructura de rutas y navegación | ✅ Completado |
| 5 | Vista de Login (con Context) | ✅ Completado |
| 6 | Catálogo de cursos (conteo, buscador, filtro) | ✅ Completado |
| 7 | Detalle de curso (temario + lecciones) | ✅ Completado |
| 8 | Formulario crear/editar curso | ✅ Completado |
| 9 | Rutas protegidas + botones por permiso | ✅ Completado |
| 10 | Pruebas QA del frontend | ✅ Completado |

## 📝 Detalle de los pasos

### ✅ Paso 1 — Crear proyecto Vite + React

- Inicialización con `npm create vite@latest` (plantilla React).
- Conceptos: SPA, scaffolding, template.

### ✅ Paso 2 — Instalar React Router y Tailwind CSS

- Instalación de `react-router` y `tailwindcss` + `@tailwindcss/vite`.
- Configuración del plugin de Tailwind en `vite.config.js`.

### ✅ Paso 3 — Utilidades

- `utils/auth.js`: localStorage (guardar/leer/borrar usuario).
- `utils/permisos.js`: `tienePermiso(permiso)` con comodines `*`.
- `utils/api.js`: funciones `get`, `post`, `put`, `del` (envían `x-usuario-id`).

### ✅ Paso 4 — Estructura de rutas y navegación

- `main.jsx` (BrowserRouter + AuthProvider) y `App.jsx` (rutas).
- `Layout.jsx` (plantilla) y `Navbar.jsx` (navegación).

### ✅ Paso 5 — Vista de Login y estado global

- `Login.jsx` con estados y componentes controlados.
- `context/AuthContext.jsx` (Context API) para estado global.

### ✅ Paso 6 — Catálogo de cursos

- `Cursos.jsx` con listado, conteo, buscador y filtro por categoría.
- Carga de datos con `useEffect`.

### ✅ Paso 7 — Detalle de curso y lecciones

- `CursoDetalle.jsx` con temario, crear y eliminar lecciones (por permiso).

### ✅ Paso 8 — Formulario crear/editar curso

- `CursoFormulario.jsx` con detección de modo (crear/editar) y prefill.

### ✅ Paso 9 — Rutas protegidas y botones por permiso

- `RutaProtegida.jsx` (guardián).
- Botones por permiso y menú de usuario.

### ✅ Paso 10 — Pruebas QA del frontend

- 26 pruebas ejecutadas en producción (build + preview).
- Cobertura: autenticación, catálogo, detalle, CRUD, RBAC y responsive.

## 🧪 Pruebas QA del frontend

| Bloque | Pruebas | Resultado |
|--------|---------|-----------|
| Autenticación | 3 | ✅ 3/3 |
| Catálogo | 6 | ✅ 6/6 |
| Detalle y lecciones | 5 | ✅ 5/5 |
| CRUD | 3 | ✅ 3/3 |
| RBAC | 5 | ✅ 5/5 |
| Páginas generales | 4 | ✅ 4/4 |

**Total: 26/26 pruebas aprobadas.**

## ➕ Funcionalidades extra

- Landing page con diseño *split* (texto + login).
- Página de documentación `/acerca`.
- Menú de usuario desplegable.
- Navbar responsive (menú unificado en móvil).
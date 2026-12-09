# Frontend — Academia de Cursos

Interfaz web de la aplicación **Academia de Cursos**, construida con **React + Vite + React Router + Tailwind CSS**. Consume la API REST del backend y aplica seguridad **RBAC** (control de acceso basado en roles) tanto en rutas como en botones.

## 🧰 Tecnologías

| Tecnología | Propósito |
|------------|-----------|
| React | Librería para construir interfaces de usuario |
| Vite | Herramienta de construcción y servidor de desarrollo |
| React Router | Navegación entre vistas (SPA) |
| Tailwind CSS | Framework de estilos *utility-first* |

## 🚀 Instalación y ejecución

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Arrancar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

3. Abrir `http://localhost:5173/`.

> ⚠️ Requiere que el **backend** esté corriendo en `http://localhost:3000`.

## 👤 Usuarios de prueba

| Email | Contraseña | Rol |
|-------|------------|-----|
| `admin@academia.com` | `admin1234` | Administrador |
| `instructor@academia.com` | `instructor1234` | Instructor |
| `estudiante@academia.com` | `estudiante1234` | Estudiante |

## 📋 Los 10 pasos del frontend

### ✅ Paso 1 — Crear proyecto Vite + React

Se inicializó el proyecto con `npm create vite@latest` usando la plantilla de React (JavaScript).

- **Conceptos:** SPA, scaffolding, template.
- **Resultado:** estructura base de Vite + React.

### ✅ Paso 2 — Instalar React Router y Tailwind CSS

Se instalaron `react-router` (navegación) y `tailwindcss` + `@tailwindcss/vite` (estilos).

- **Configuración:** plugin de Tailwind en `vite.config.js` e `@import "tailwindcss"` en `index.css`.
- **Conceptos:** enrutamiento del lado del cliente, CSS *utility-first*.

### ✅ Paso 3 — Utilidades (auth, permisos, api)

- `utils/auth.js`: guardar/leer/borrar el usuario en `localStorage`.
- `utils/permisos.js`: función `tienePermiso(permiso)` con soporte de comodines `*`.
- `utils/api.js`: funciones `get`, `post`, `put`, `del` (envían `x-usuario-id` en escrituras).

- **Conceptos:** `localStorage`, `JSON.stringify/parse`, `fetch`, módulos ES.

### ✅ Paso 4 — Estructura de rutas y navegación

- `main.jsx`: envuelve la app con `BrowserRouter` y `AuthProvider`.
- `App.jsx`: define las rutas.
- `Layout.jsx`: plantilla compartida (navbar + `Outlet`).
- `Navbar.jsx`: barra de navegación.

- **Conceptos:** `BrowserRouter`, `Routes`, `Route`, `Link`, `Outlet`, `Navigate`.

### ✅ Paso 5 — Vista de Login y estado global (Context)

- `Login.jsx`: formulario con estado, componentes controlados y `preventDefault`.
- `context/AuthContext.jsx`: estado global de autenticación (Context API) para que login y navbar se sincronicen.

- **Conceptos:** `useState`, `useNavigate`, componentes controlados, Context API (Provider/useContext).

### ✅ Paso 6 — Catálogo de cursos

- `Cursos.jsx`: listado de cursos con **conteo**, **buscador** por título y **filtro** por categoría.
- Carga de datos con `useEffect` y estados de carga/error.

- **Conceptos:** `useEffect` para datos, datos derivados, `filter`, `toLowerCase/includes`, `new Set`.

### ✅ Paso 7 — Detalle de curso y lecciones

- `CursoDetalle.jsx`: muestra el curso y su **temario**, con formulario para **crear lecciones** y botón para **eliminarlas** (según permisos).

- **Conceptos:** `useParams`, refetch (re-cargar tras mutar), `window.confirm`.

### ✅ Paso 8 — Formulario de crear/editar curso

- `CursoFormulario.jsx`: un solo formulario para **crear** (`/cursos/nuevo`) y **editar** (`/cursos/editar/:id`), con pre-rellenado al editar.

- **Conceptos:** detección de modo (`Boolean(id)`), prefill, envío condicional (POST/PUT).

### ✅ Paso 9 — Rutas protegidas y botones por permiso

- `RutaProtegida.jsx`: guardián que redirige si no hay sesión o permiso.
- Botones ("Nuevo curso", "Editar", "Eliminar curso") visibles según `tienePermiso`.
- Separación de responsabilidades: `Navbar` (navegación) y `MenuHamburguesa` (opciones de usuario).

- **Conceptos:** wrapper + `children`, `Navigate`, defensa en profundidad.

### ⏳ Paso 10 — Pruebas QA del frontend

Pendiente: probar el flujo completo con los 3 roles (Administrador, Instructor, Estudiante).

## ➕ Funcionalidades extra

- **Página de inicio (`/`):** landing con diseño *split* (texto + formulario de login).
- **Página de documentación (`/acerca`):** banner, descripción del proyecto y datos de entrega (ACA).
- **Menú de usuario:** desplegable con "Editar perfil" (futuro) y "Cerrar sesión".

## 📁 Estructura del proyecto

```
frontend/
├── public/               # Íconos y favicon
├── src/
│   ├── assets/           # Imágenes (banner, etc.)
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── MenuHamburguesa.jsx
│   │   └── RutaProtegida.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Inicio.jsx
│   │   ├── Login.jsx
│   │   ├── Cursos.jsx
│   │   ├── CursoDetalle.jsx
│   │   ├── CursoFormulario.jsx
│   │   ├── AcercaDe.jsx
│   │   └── NoEncontrada.jsx
│   ├── utils/
│   │   ├── auth.js
│   │   ├── permisos.js
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## 🧠 Conceptos clave aprendidos

- **Estado y re-render:** `useState` provoca re-render al cambiar.
- **Estado global:** Context API para compartir el usuario entre componentes.
- **Efectos:** `useEffect` para cargar datos y efectos secundarios.
- **Datos derivados:** calcular (no guardar) listas filtradas.
- **Componentes controlados:** inputs ligados al estado.
- **Rutas protegidas:** guardián con `Navigate`.
- **RBAC en el frontend:** mostrar/ocultar según `tienePermiso`.

## 🚀 Instalación y ejecución

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Ejecutar la aplicación según el modo:

   | Comando | Descripción | URL |
   |---------|-------------|-----|
   | `npm run dev` | Servidor de **desarrollo** (recarga automática) | `http://localhost:5173` |
   | `npm run build` | Genera la versión de **producción** (carpeta `dist/`) | — |
   | `npm run preview` | Sirve localmente la versión de producción | `http://localhost:4173` |

> ⚠️ Requiere que el **backend** esté corriendo en `http://localhost:3000`.
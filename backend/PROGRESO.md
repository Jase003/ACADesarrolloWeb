# 📋 Progreso del Backend — Academia de Cursos

Documentación del proceso de construcción del **backend** (API REST + base de datos) del proyecto ACA de Desarrollo Web.

## 🎯 Arquitectura

El backend forma parte de una arquitectura Cliente-Servidor desacoplada en 3 capas:

- **Frontend:** React + Vite + Tailwind (documentado en `frontend/PROGRESO.md`)
- **Backend:** API REST con Node.js + Express (este documento)
- **Base de datos:** PostgreSQL

## 📊 Estado general

| Paso | Descripción | Estado |
|------|-------------|--------|
| 1 | Verificar herramientas y crear estructura | ✅ Completado |
| 2 | Instalar PostgreSQL | ✅ Completado |
| 3 | Crear la base de datos del proyecto | ✅ Completado |
| 4 | Crear las tablas (SQL) | ✅ Completado |
| 5 | Precargar datos (seeding) | ✅ Completado |
| 6 | Inicializar el backend (Node + Express) | ✅ Completado |
| 7 | Configurar la conexión a la base de datos | ✅ Completado |
| 8 | Construir el middleware de autorización (RBAC) | ✅ Completado |
| 9 | Construir controladores y rutas (endpoints) | ✅ Completado |
| 10 | Probar el backend (QA) | ✅ Completado |

## 📝 Detalle de los pasos

### ✅ Paso 1 — Verificar herramientas y crear estructura

- Se verificó la instalación de **Node.js** (v24.22.1) y **npm** (v11.19.1).
- Se creó la carpeta `/backend`.
- Resultado: entorno base listo.

### ✅ Paso 2 — Instalar PostgreSQL

- Se instaló **PostgreSQL 18.7** mediante el instalador oficial de EDB.
- Incluye el servidor, **pgAdmin 4** y las herramientas de línea de comandos.
- Se configuró el superusuario `postgres` y el puerto `5432`.

### ✅ Paso 3 — Crear la base de datos del proyecto

- Se creó la base de datos **`academia`** en pgAdmin.
- Se verificó con `SELECT version();` → PostgreSQL 18.7.

### ✅ Paso 4 — Crear las tablas (SQL)

- Seguridad (RBAC): `usuarios`, `roles`, `permisos`, `usuario_roles`, `rol_permisos`.
- Negocio: `cursos` y `lecciones` (relación 1:N con `ON DELETE CASCADE`).

### ✅ Paso 5 — Precargar datos (seeding)

- 3 roles: Administrador, Instructor, Estudiante.
- 6 permisos con formato `dominio:entidad:accion`.
- 3 usuarios de prueba (uno por rol).

### ✅ Paso 6 — Inicializar el backend

- `npm init -y` + dependencias (`express`, `pg`, `cors`, `dotenv`, `nodemon`).
- Estructura por capas: `src/config`, `src/middlewares`, `src/controllers`, `src/routes`.
- Archivos `.env` y `.gitignore`.

### ✅ Paso 7 — Configurar la conexión a la base de datos

- Creación de `src/config/db.js` con un **Pool** de conexiones.
- Verificación con `test-db.js`: conexión exitosa.

### ✅ Paso 8 — Construir el middleware de autorización (RBAC)

- `src/middlewares/autorizar.js`: lee `x-usuario-id`, soporta comodines `*`.
- Responde `401` (sin sesión), `403` (sin permiso) o `500`.

### ✅ Paso 9 — Construir controladores y rutas

- Controladores: `authController.js`, `cursosController.js`, `leccionesController.js`.
- Rutas: `authRoutes.js`, `cursosRoutes.js`, `leccionesRoutes.js`.
- Servidor: `src/index.js` (con CORS restringido y `express.json`).

### ✅ Paso 10 — Probar el backend (QA)

- 8 pruebas ejecutadas en Thunder Client.
- Códigos validados: 200, 201, 400, 401, 403 y 404.
- Verificación del RBAC: 401 vs 403.

## 🧪 Pruebas de QA (backend)

| # | Método | Ruta | Código esperado |
|---|--------|------|-----------------|
| 1 | POST | `/api/login` | 200 |
| 2 | POST | `/api/login` | 400 |
| 3 | POST | `/api/login` | 401 |
| 4 | GET | `/api/cursos` | 200 |
| 5 | POST | `/api/cursos` | 201 |
| 6 | POST | `/api/cursos` (sin header) | 401 |
| 7 | POST | `/api/cursos` (estudiante) | 403 |
| 8 | GET | `/api/cursos/999` | 404 |

**Resultado: 8/8 pruebas aprobadas.**
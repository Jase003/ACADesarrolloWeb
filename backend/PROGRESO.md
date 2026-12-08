# 📋 Progreso del Proyecto — Academia de Cursos

Documentación del proceso de construcción de la aplicación web Full-Stack de cursos (proyecto ACA de Desarrollo Web).

## 🎯 Arquitectura

Aplicación Cliente-Servidor desacoplada en 3 capas:

- **Frontend:** React + Vite + React Router + Tailwind CSS (carpeta `/frontend`)
- **Backend:** API REST con Node.js + Express (carpeta `/backend`)
- **Base de datos:** PostgreSQL

## 📊 Estado general

| Paso | Descripción | Estado |
|------|-------------|--------|
| 1 | Verificar herramientas y crear estructura de carpetas | ✅ Completado |
| 2 | Instalar PostgreSQL | ✅ Completado |
| 3 | Crear la base de datos del proyecto | ✅ Completado |
| 4 | Crear las tablas (SQL) | ✅ Completado |
| 5 | Precargar datos (seeding) | ✅ Completado |
| 6 | Inicializar el backend (Node + Express + dependencias) | ✅ Completado |
| 7 | Configurar la conexión a la base de datos | ✅ Completado |
| 8 | Construir el middleware de autorización (RBAC) | ✅ Completado |
| 9 | Construir controladores y rutas (endpoints) | 👉 En progreso |
| 10 | Probar el backend (QA con Postman/Thunder Client) | ⏳ Pendiente |

## 📝 Detalle de los pasos

### ✅ Paso 1 — Verificar herramientas y crear estructura

- Se verificó la instalación de **Node.js** (v24.22.1) y **npm** (v11.19.1).
- Se crearon las carpetas principales: `/backend` y `/frontend`.
- Resultado: entorno base listo.

### ✅ Paso 2 — Instalar PostgreSQL

- Se instaló **PostgreSQL 18.7** mediante el instalador oficial de EDB.
- Incluye el servidor, **pgAdmin 4** y las herramientas de línea de comandos.
- Se configuró el superusuario `postgres` y el puerto `5432`.
- Resultado: servicio `postgresql-x64-18` en ejecución.

### ✅ Paso 3 — Crear la base de datos del proyecto

- Se creó la base de datos **`academia`** en pgAdmin.
- Se verificó con `SELECT version();` → PostgreSQL 18.7.

### ✅ Paso 4 — Crear las tablas (SQL)

Tablas creadas en el esquema `public`:

- Seguridad (RBAC): `usuarios`, `roles`, `permisos`, `usuario_roles`, `rol_permisos`.
- Negocio: `cursos` y `lecciones` (relación 1:N con `ON DELETE CASCADE`).

### ✅ Paso 5 — Precargar datos (seeding)

- 3 roles: Administrador, Instructor, Estudiante.
- 6 permisos con formato `dominio:entidad:accion`.
- 3 usuarios de prueba (uno por rol).
- Relaciones `rol_permisos` y `usuario_roles`.

### ✅ Paso 6 — Inicializar el backend

- `npm init -y` para crear `package.json`.
- Instalación de dependencias: `express`, `pg`, `cors`, `dotenv`.
- Dependencia de desarrollo: `nodemon`.
- Estructura por capas: `src/config`, `src/middlewares`, `src/controllers`, `src/routes`.
- Archivos `.env` (variables de entorno) y `.gitignore`.

### ✅ Paso 7 — Configurar la conexión a la base de datos

- Creación de `src/config/db.js` con un **Pool** de conexiones.
- Verificación con el archivo temporal `test-db.js`: conexión exitosa.

### ✅ Paso 8 — Construir el middleware de autorización (RBAC)

- Creación de `src/middlewares/autorizar.js`.
- Lee el header `x-usuario-id`, consulta los permisos del usuario y soporta comodines `*`.
- Responde `401` (sin sesión), `403` (sin permiso) o `500` (error).
- Verificación de sintaxis con `node --check`.

### 👉 Paso 9 — Construir controladores y rutas (endpoints)

- Pendiente: `authController.js`, `cursosController.js`, `leccionesController.js`.
- Pendiente: `authRoutes.js`, `cursosRoutes.js`, `leccionesRoutes.js`.
- Pendiente: archivo de entrada `src/index.js`.

### ⏳ Paso 10 — Probar el backend (QA)

- Pendiente: al menos 6 pruebas en Postman/Thunder Client.
- Validar respuestas exitosas (200, 201) y errores controlados (400, 401, 403, 404).

## 🔧 Actividades adicionales

- Creación del repositorio **Git** y publicación en **GitHub** (`Jase003/ACADesarrolloWeb`).
- Creación del archivo `README.md` del backend.
# 🎓 Academia de Cursos

Aplicación web **Full-Stack** para la gestión de cursos, construida como proyecto universitario (ACA de Desarrollo Web).

## 🏗️ Arquitectura

Aplicación Cliente-Servidor desacoplada en 3 capas:

| Capa | Tecnología | Carpeta |
|------|-----------|---------|
| Frontend | React + Vite + React Router + Tailwind CSS | `/frontend` |
| Backend | Node.js + Express (API REST) | `/backend` |
| Base de datos | PostgreSQL | — |

## 🚀 Cómo ejecutar el proyecto

### 1. Base de datos

PostgreSQL corriendo (servicio `postgresql-x64-18`), con la base de datos `academia` y sus tablas precargadas.

### 2. Backend

```bash
cd backend
npm install
npm run dev   # http://localhost:3000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev   # http://localhost:5173
```

## 👤 Usuarios de prueba

| Email | Contraseña | Rol |
|-------|------------|-----|
| `admin@academia.com` | `admin1234` | Administrador |
| `instructor@academia.com` | `instructor1234` | Instructor |
| `estudiante@academia.com` | `estudiante1234` | Estudiante |

## 📚 Documentación

- [Documentación del backend](backend/PROGRESO.md)
- [Documentación del frontend](frontend/README.md)

## ✨ Funcionalidades

- Autenticación con 3 roles y seguridad **RBAC** (permisos con comodines `*`).
- CRUD completo de cursos y lecciones.
- Catálogo con buscador y filtro por categoría.
- Rutas y botones protegidos según el rol.
- Diseño responsive.

## 🔜 Backlog (mejoras futuras)

### 1. Refactor de categorías → tabla catálogo

- **Problema:** `cursos.categoria` es texto libre, lo que causa inconsistencias (espacios, mayúsculas).
- **Solución:** crear una tabla `categorias` (`id`, `nombre UNIQUE`) y cambiar `cursos.categoria` por `cursos.categoria_id` (llave foránea).
- **Impacto:** toca las 3 capas (base de datos, backend y frontend).
- **Prioridad:** media (normalización de datos).

### 2. Editar perfil de usuario

- **Problema:** el botón "Editar perfil" del menú de usuario no tiene funcionalidad.
- **Solución:** crear un formulario para editar nombre, email y contraseña.
- **Impacto:** backend (endpoint `PUT /api/usuarios/:id`) + frontend (vista de perfil).
- **Prioridad:** baja (no es crítico para el MVP).

### 3. Hash de contraseñas (bcrypt)

- **Problema:** las contraseñas se guardan en **texto plano** (simplificación educativa).
- **Solución:** usar `bcrypt` para guardar el hash de la contraseña en lugar del texto plano.
- **Impacto:** base de datos (seeding) + backend (registro y login).
- **Prioridad:** alta (seguridad).

### 4. Autenticación con tokens JWT

- **Problema:** la autenticación usa un header simple `x-usuario-id` (fácil de suplantar).
- **Solución:** emitir un **token JWT** al iniciar sesión y validarlo en el middleware.
- **Impacto:** backend (login + middleware `autorizar`) + frontend (guardar y enviar el token).
- **Prioridad:** alta (seguridad).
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

## 🔜 Mejoras futuras (backlog)

- Refactor de categorías → tabla catálogo (normalización).
- Editar perfil de usuario.
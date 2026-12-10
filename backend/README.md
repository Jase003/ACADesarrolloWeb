# Backend — Academia de Cursos

API REST construida con **Node.js + Express + PostgreSQL**, con seguridad **RBAC** (roles y permisos con comodines `*`).

## 🧰 Tecnologías

| Tecnología | Propósito |
|------------|-----------|
| Node.js | Entorno de ejecución |
| Express | Framework de la API REST |
| pg | Cliente de PostgreSQL |
| cors | Permitir peticiones del frontend |
| dotenv | Variables de entorno |

## 🚀 Instalación y ejecución

```bash
npm install
npm run dev   # http://localhost:3000
```

## ⚙️ Variables de entorno (`.env`)

| Variable | Descripción |
|----------|-------------|
| `PGHOST` / `PGPORT` / `PGDATABASE` | Conexión a PostgreSQL |
| `PGUSER` / `PGPASSWORD` | Credenciales |
| `PORT` | Puerto del servidor (3000) |

## 🔌 Endpoints

| Método | Ruta | Permiso |
|--------|------|---------|
| POST | `/api/login` | — |
| GET | `/api/cursos` | — |
| GET | `/api/cursos/:id` | — |
| POST | `/api/cursos` | `academia:curso:crear` |
| PUT | `/api/cursos/:id` | `academia:curso:editar` |
| DELETE | `/api/cursos/:id` | `academia:curso:eliminar` |
| POST | `/api/cursos/:id/lecciones` | `academia:leccion:crear` |
| DELETE | `/api/lecciones/:id` | `academia:leccion:eliminar` |

## 📚 Documentación del proceso

Ver [PROGRESO.md](PROGRESO.md) para el detalle de los 10 pasos y las pruebas QA.
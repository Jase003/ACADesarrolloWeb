# Frontend — Academia de Cursos

Interfaz web construida con **React + Vite + React Router + Tailwind CSS**. Consume la API REST del backend y aplica seguridad **RBAC** en rutas y botones.

## 🧰 Tecnologías

| Tecnología | Propósito |
|------------|-----------|
| React | Interfaces de usuario |
| Vite | Build y servidor de desarrollo |
| React Router | Navegación (SPA) |
| Tailwind CSS | Estilos *utility-first* |

## 🚀 Instalación y ejecución

```bash
npm install
```

| Comando | Descripción | URL |
|---------|-------------|-----|
| `npm run dev` | Servidor de desarrollo | `http://localhost:5173` |
| `npm run build` | Genera producción (`dist/`) | — |
| `npm run preview` | Sirve producción | `http://localhost:4173` |

> ⚠️ Requiere el backend corriendo en `http://localhost:3000`.

## 👤 Usuarios de prueba

| Email | Contraseña | Rol |
|-------|------------|-----|
| `admin@academia.com` | `admin1234` | Administrador |
| `instructor@academia.com` | `instructor1234` | Instructor |
| `estudiante@academia.com` | `estudiante1234` | Estudiante |

## 📁 Estructura

```
frontend/src/
├── components/   # Layout, Navbar, MenuHamburguesa, RutaProtegida
├── context/      # AuthContext (estado global)
├── pages/        # Inicio, Login, Cursos, CursoDetalle, CursoFormulario, AcercaDe
└── utils/        # auth, permisos, api
```

## 📚 Documentación del proceso

Ver [PROGRESO.md](PROGRESO.md) para el detalle de los 10 pasos y las pruebas QA.
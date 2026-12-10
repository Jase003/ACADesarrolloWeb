# Diagramas del Proyecto — Academia de Cursos

Estos diagramas están escritos en **Mermaid**, por lo que GitHub los dibuja
automáticamente al abrir este archivo en la web (github.com).

---

## 1. Arquitectura Cliente-Servidor

```mermaid
flowchart LR
    subgraph FRONT["FRONTEND · React + Vite + Tailwind CSS"]
        V["Vistas<br/>/login · /cursos · /cursos/:id<br/>/cursos/nuevo · /cursos/editar/:id"]
        U["utils<br/>api.js · auth.js · permisos.js<br/>tienePermiso()"]
        R["RutaProtegida<br/>(permiso)"]
        L["localStorage<br/>(usuario + permisos)"]
    end

    subgraph BACK["BACKEND · Node.js + Express"]
        RT["routes<br/>auth · cursos · lecciones"]
        MW["middlewares/autorizar(permiso)<br/>RBAC con comodin *"]
        CT["controllers<br/>auth · cursos · lecciones"]
        POOL["config/db.js<br/>(Pool)"]
    end

    DB[("PostgreSQL<br/>usuarios · roles · permisos<br/>usuario_roles · rol_permisos<br/>cursos · lecciones")]

    V -->|"fetch GET/POST/PUT/DELETE<br/>header: x-usuario-id"| RT
    R -.-> V
    U -.-> V
    L -.-> U
    RT --> MW --> CT --> POOL -->|"SQL (pg)"| DB
```

---

## 2. Modelo Entidad-Relación (MER)

```mermaid
erDiagram
    usuarios ||--o{ usuario_roles : "tiene"
    roles    ||--o{ usuario_roles : "recibe"
    roles    ||--o{ rol_permisos  : "posee"
    permisos ||--o{ rol_permisos  : "incluye"
    cursos   ||--o{ lecciones     : "contiene (ON DELETE CASCADE)"

    usuarios {
        int id PK
        varchar nombre
        varchar email
        varchar password
    }
    roles {
        int id PK
        varchar nombre
        varchar descripcion
    }
    permisos {
        int id PK
        varchar clave
        varchar descripcion
    }
    usuario_roles {
        int usuario_id FK
        int rol_id FK
    }
    rol_permisos {
        int rol_id FK
        int permiso_id FK
    }
    cursos {
        int id PK
        varchar titulo
        text descripcion
        varchar categoria
        varchar nivel
        varchar imagen_url
        timestamp creado_en
    }
    lecciones {
        int id PK
        int curso_id FK
        varchar titulo
        text contenido
        varchar video_url
        int orden
    }
```

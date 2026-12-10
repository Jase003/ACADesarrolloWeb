-- ============================================================
-- seed.sql — Precarga de datos (seeding) de "Academia de Cursos"
-- ------------------------------------------------------------
-- CÓMO USARLO:
--   1. Primero ejecuta "schema.sql" (crea las tablas vacías).
--   2. Luego ejecuta este archivo en el Query Tool de pgAdmin.
--
-- Este script inserta:
--   - 3 roles (Administrador, Instructor, Estudiante).
--   - 6 permisos (formato dominio:entidad:accion).
--   - 3 usuarios de prueba (uno por cada rol).
--   - Las relaciones usuario↔rol y rol↔permiso.
--   - Cursos y lecciones de ejemplo para la demo.
-- ============================================================

-- ============================================================
-- 1. ROLES
--    Como las tablas están recién creadas, los ids serán 1, 2 y 3.
-- ============================================================
INSERT INTO roles (nombre, descripcion) VALUES
    ('Administrador', 'Acceso total al sistema (academia:*:*)'),
    ('Instructor',   'Gestiona cursos y lecciones'),
    ('Estudiante',   'Solo puede ver los cursos');

-- ============================================================
-- 2. PERMISOS
--    Clave en formato "dominio:entidad:accion".
--    El comodín "*" significa "todo" en esa posición.
-- ============================================================
INSERT INTO permisos (clave, descripcion) VALUES
    ('academia:*:*',              'Acceso total (Administrador)'),
    ('academia:curso:ver',        'Ver el catálogo y el detalle de cursos'),
    ('academia:curso:crear',      'Crear cursos nuevos'),
    ('academia:curso:editar',     'Editar cursos existentes'),
    ('academia:leccion:crear',    'Crear lecciones dentro de un curso'),
    ('academia:leccion:eliminar', 'Eliminar lecciones');

-- ============================================================
-- 3. USUARIOS DE PRUEBA (uno por rol)
--    ⚠️ Las contraseñas están en texto plano, igual que la lógica
--       actual del login. Son solo para pruebas.
--
--    admin@academia.com      / admin123
--    instructor@academia.com / instructor123
--    estudiante@academia.com / estudiante123
-- ============================================================
INSERT INTO usuarios (nombre, email, password) VALUES
    ('Admin',       'admin@academia.com',      'admin123'),
    ('Instructor',  'instructor@academia.com', 'instructor123'),
    ('Estudiante',  'estudiante@academia.com', 'estudiante123');

-- ============================================================
-- 4. RELACIÓN usuario ↔ rol
--    usuario_id 1 = Admin        → rol 1 (Administrador)
--    usuario_id 2 = Instructor   → rol 2 (Instructor)
--    usuario_id 3 = Estudiante   → rol 3 (Estudiante)
-- ============================================================
INSERT INTO usuario_roles (usuario_id, rol_id) VALUES
    (1, 1),
    (2, 2),
    (3, 3);

-- ============================================================
-- 5. RELACIÓN rol ↔ permiso
--    Los ids de permisos son: 1=*:*, 2=curso:ver, 3=curso:crear,
--    4=curso:editar, 5=leccion:crear, 6=leccion:eliminar.
--
--    Administrador (rol 1): academia:*:*  (cubre TODOS los permisos).
--    Instructor   (rol 2): ver/crear/editar cursos + lecciones.
--    Estudiante   (rol 3): solo ver cursos.
-- ============================================================
INSERT INTO rol_permisos (rol_id, permiso_id) VALUES
    -- Administrador
    (1, 1),
    -- Instructor
    (2, 2),  -- curso:ver
    (2, 3),  -- curso:crear
    (2, 4),  -- curso:editar
    (2, 5),  -- leccion:crear
    (2, 6),  -- leccion:eliminar
    -- Estudiante
    (3, 2);  -- curso:ver

-- ============================================================
-- 6. CURSOS DE EJEMPLO (para que el catálogo no se vea vacío)
-- ============================================================
INSERT INTO cursos (titulo, descripcion, categoria, nivel, imagen_url) VALUES
    (
        'Introducción a JavaScript',
        'Aprende los fundamentos del lenguaje: variables, funciones, arreglos y objetos.',
        'Programación',
        'Principiante',
        'https://via.placeholder.com/600x300?text=JavaScript'
    ),
    (
        'React desde cero',
        'Construye interfaces modernas con componentes, estado y rutas.',
        'Frontend',
        'Intermedio',
        'https://via.placeholder.com/600x300?text=React'
    ),
    (
        'API REST con Node.js y Express',
        'Crea un backend completo con Express, PostgreSQL y autenticación por permisos.',
        'Backend',
        'Avanzado',
        'https://via.placeholder.com/600x300?text=Node.js'
    );

-- ============================================================
-- 7. LECCIONES DE EJEMPLO
--    "curso_id" debe apuntar a los cursos que acabamos de insertar
--    (ids 1, 2 y 3). "orden" define la secuencia (1, 2, 3...).
-- ============================================================
INSERT INTO lecciones (curso_id, titulo, contenido, video_url, orden) VALUES
    -- Lecciones del curso 1 (Introducción a JavaScript)
    (1, 'Variables y tipos de datos', 'Contenido de variables y tipos...', 'https://www.youtube.com/watch?v=ejemplo1', 1),
    (1, 'Funciones',                 'Contenido de funciones...',           'https://www.youtube.com/watch?v=ejemplo2', 2),

    -- Lecciones del curso 2 (React desde cero)
    (2, 'Componentes y props', 'Contenido de componentes...', 'https://www.youtube.com/watch?v=ejemplo3', 1),
    (2, 'Estado y hooks',      'Contenido de estado y hooks...', 'https://www.youtube.com/watch?v=ejemplo4', 2),

    -- Lecciones del curso 3 (API REST con Node.js y Express)
    (3, 'Estructura por capas', 'Contenido de la estructura...', 'https://www.youtube.com/watch?v=ejemplo5', 1);

-- ============================================================
-- schema.sql — Estructura de la base de datos "Academia de Cursos"
-- ------------------------------------------------------------
-- CÓMO USARLO:
--   1. Abre pgAdmin 4.
--   2. Conéctate a tu base de datos "academia".
--   3. Abre el Query Tool (icono de hoja con un rayo).
--   4. Pega TODO este archivo y ejecútalo (F5 o el botón ▶).
--   5. Después ejecuta "seed.sql" para precargar los datos.
--
-- ⚠️ AVISO: este script BORRA las tablas si ya existen (DROP)
--           para poder recrearlas desde cero. Si tienes datos que
--           quieres conservar, haz un respaldo antes de ejecutarlo.
-- ============================================================

-- Borrar las tablas en orden INVERSO a su creación (las "hijas"
-- primero) para no fallar por las claves foráneas (FOREIGN KEY).
-- "CASCADE" = elimina también los objetos que dependan de ellas.
DROP TABLE IF EXISTS lecciones     CASCADE;
DROP TABLE IF EXISTS cursos        CASCADE;
DROP TABLE IF EXISTS rol_permisos  CASCADE;
DROP TABLE IF EXISTS usuario_roles CASCADE;
DROP TABLE IF EXISTS permisos      CASCADE;
DROP TABLE IF EXISTS roles         CASCADE;
DROP TABLE IF EXISTS usuarios      CASCADE;

-- ============================================================
-- 1. TABLA "usuarios"
--    Guarda las cuentas de las personas que entran al sistema.
-- ============================================================
CREATE TABLE usuarios (
    -- SERIAL = número entero auto-incremental (1, 2, 3...).
    -- PRIMARY KEY = identifica de forma única cada fila.
    id       SERIAL        PRIMARY KEY,
    -- VARCHAR(100) = texto de hasta 100 caracteres.
    -- NOT NULL = este campo es obligatorio.
    nombre   VARCHAR(100)  NOT NULL,
    -- UNIQUE = no puede repetirse el mismo correo en dos filas.
    email    VARCHAR(150)  NOT NULL UNIQUE,
    password VARCHAR(150)  NOT NULL
);

-- ============================================================
-- 2. TABLA "roles"
--    Los perfiles de usuario (Administrador, Instructor, Estudiante).
-- ============================================================
CREATE TABLE roles (
    id          SERIAL       PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL UNIQUE,
    -- TEXT = texto largo sin límite fijo.
    descripcion TEXT
);

-- ============================================================
-- 3. TABLA "permisos"
--    Cada permiso tiene una "clave" en formato dominio:entidad:accion.
--    Ejemplo: "academia:curso:crear".
-- ============================================================
CREATE TABLE permisos (
    id          SERIAL       PRIMARY KEY,
    clave       VARCHAR(150) NOT NULL UNIQUE,
    descripcion TEXT
);

-- ============================================================
-- 4. TABLA "usuario_roles"  (tabla pivote / intermedia)
--    Relaciona MUCHOS usuarios con MUCHOS roles (N:M).
-- ============================================================
CREATE TABLE usuario_roles (
    -- FOREIGN KEY = clave foránea: referencia la clave primaria de otra tabla.
    -- REFERENCES usuarios(id) = apunta a la columna id de "usuarios".
    -- ON DELETE CASCADE = si borras un usuario, se borran sus relaciones.
    usuario_id INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    rol_id     INT NOT NULL REFERENCES roles(id)    ON DELETE CASCADE,
    -- PRIMARY KEY compuesta: la pareja (usuario_id, rol_id) no se repite.
    PRIMARY KEY (usuario_id, rol_id)
);

-- ============================================================
-- 5. TABLA "rol_permisos"  (tabla pivote)
--    Relaciona MUCHOS roles con MUCHOS permisos (N:M).
-- ============================================================
CREATE TABLE rol_permisos (
    rol_id     INT NOT NULL REFERENCES roles(id)    ON DELETE CASCADE,
    permiso_id INT NOT NULL REFERENCES permisos(id) ON DELETE CASCADE,
    PRIMARY KEY (rol_id, permiso_id)
);

-- ============================================================
-- 6. TABLA "cursos"  (negocio)
-- ============================================================
CREATE TABLE cursos (
    id          SERIAL        PRIMARY KEY,
    titulo      VARCHAR(200)  NOT NULL,
    descripcion TEXT,
    categoria   VARCHAR(100),
    nivel       VARCHAR(50),
    imagen_url  VARCHAR(300),
    -- TIMESTAMP = fecha y hora. DEFAULT NOW() = se llena solo con la
    -- fecha/hora actual si no se indica otra cosa al insertar.
    creado_en   TIMESTAMP     DEFAULT NOW()
);

-- ============================================================
-- 7. TABLA "lecciones"  (negocio, relación 1:N con "cursos")
--    Un curso tiene MUCHAS lecciones; una lección pertenece a UN curso.
-- ============================================================
CREATE TABLE lecciones (
    id         SERIAL       PRIMARY KEY,
    -- Clave foránea hacia "cursos". ON DELETE CASCADE = al borrar un
    -- curso, se borran automáticamente todas sus lecciones.
    curso_id   INT          NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
    titulo     VARCHAR(200) NOT NULL,
    contenido  TEXT,
    video_url  VARCHAR(300),
    -- DEFAULT 0 = si no se indica el orden, se guarda 0.
    orden      INT          DEFAULT 0
);

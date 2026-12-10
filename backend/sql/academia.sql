--
-- PostgreSQL database dump
--

\restrict EhbigzDH95Kh7IpTBIUwsaYeNus672KKkzgkheI91rc65ZwnTYcH0ZBWhdHVBYo

-- Dumped from database version 18.7
-- Dumped by pg_dump version 18.7

-- Started on 2026-12-10 18:25:29

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 228 (class 1259 OID 16499)
-- Name: cursos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cursos (
    id integer NOT NULL,
    titulo character varying(200) NOT NULL,
    descripcion text,
    categoria character varying(100),
    nivel character varying(50),
    imagen_url character varying(500),
    creado_en timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.cursos OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16498)
-- Name: cursos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cursos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cursos_id_seq OWNER TO postgres;

--
-- TOC entry 5080 (class 0 OID 0)
-- Dependencies: 227
-- Name: cursos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cursos_id_seq OWNED BY public.cursos.id;


--
-- TOC entry 230 (class 1259 OID 16512)
-- Name: lecciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.lecciones (
    id integer NOT NULL,
    curso_id integer NOT NULL,
    titulo character varying(200) NOT NULL,
    contenido text,
    video_url character varying(500),
    orden integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.lecciones OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 16511)
-- Name: lecciones_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.lecciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.lecciones_id_seq OWNER TO postgres;

--
-- TOC entry 5081 (class 0 OID 0)
-- Dependencies: 229
-- Name: lecciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.lecciones_id_seq OWNED BY public.lecciones.id;


--
-- TOC entry 224 (class 1259 OID 16425)
-- Name: permisos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.permisos (
    id integer NOT NULL,
    clave character varying(100) NOT NULL,
    descripcion text
);


ALTER TABLE public.permisos OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16424)
-- Name: permisos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.permisos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.permisos_id_seq OWNER TO postgres;

--
-- TOC entry 5082 (class 0 OID 0)
-- Dependencies: 223
-- Name: permisos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.permisos_id_seq OWNED BY public.permisos.id;


--
-- TOC entry 226 (class 1259 OID 16454)
-- Name: rol_permisos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.rol_permisos (
    rol_id integer CONSTRAINT rol_premisos_rol_id_not_null NOT NULL,
    permiso_id integer CONSTRAINT rol_premisos_permisos_id_not_null NOT NULL
);


ALTER TABLE public.rol_permisos OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 16406)
-- Name: roles; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.roles (
    id integer NOT NULL,
    nombre character varying(50) NOT NULL,
    descripcion text
);


ALTER TABLE public.roles OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16405)
-- Name: roles_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.roles_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.roles_id_seq OWNER TO postgres;

--
-- TOC entry 5083 (class 0 OID 0)
-- Dependencies: 221
-- Name: roles_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.roles_id_seq OWNED BY public.roles.id;


--
-- TOC entry 225 (class 1259 OID 16437)
-- Name: usuario_roles; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuario_roles (
    usuario_id integer NOT NULL,
    rol_id integer NOT NULL
);


ALTER TABLE public.usuario_roles OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 16391)
-- Name: usuarios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuarios (
    id integer NOT NULL,
    nombre character varying(100) NOT NULL,
    email character varying(150) NOT NULL,
    password character varying(255) NOT NULL
);


ALTER TABLE public.usuarios OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16390)
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuarios_id_seq OWNER TO postgres;

--
-- TOC entry 5084 (class 0 OID 0)
-- Dependencies: 219
-- Name: usuarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuarios_id_seq OWNED BY public.usuarios.id;


--
-- TOC entry 4887 (class 2604 OID 16502)
-- Name: cursos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cursos ALTER COLUMN id SET DEFAULT nextval('public.cursos_id_seq'::regclass);


--
-- TOC entry 4889 (class 2604 OID 16515)
-- Name: lecciones id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lecciones ALTER COLUMN id SET DEFAULT nextval('public.lecciones_id_seq'::regclass);


--
-- TOC entry 4886 (class 2604 OID 16428)
-- Name: permisos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permisos ALTER COLUMN id SET DEFAULT nextval('public.permisos_id_seq'::regclass);


--
-- TOC entry 4885 (class 2604 OID 16409)
-- Name: roles id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles ALTER COLUMN id SET DEFAULT nextval('public.roles_id_seq'::regclass);


--
-- TOC entry 4884 (class 2604 OID 16394)
-- Name: usuarios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id SET DEFAULT nextval('public.usuarios_id_seq'::regclass);


--
-- TOC entry 5072 (class 0 OID 16499)
-- Dependencies: 228
-- Data for Name: cursos; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.cursos VALUES (9, 'React JS', 'Aprende a construir interfaces web modernas, rápidas e interactivas con React JS, una de las librerías de JavaScript más usadas en el desarrollo frontend. Este curso está pensado para quienes empiezan desde cero en React y quieren pasar de la teoría a crear proyectos reales paso a paso', 'Desarrollo web', 'Principiante', '', '2026-12-09 17:32:55.05708');


--
-- TOC entry 5074 (class 0 OID 16512)
-- Dependencies: 230
-- Data for Name: lecciones; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.lecciones VALUES (4, 9, 'Introduccion', 'Aprenderemos los fundamentos para iniciar tus aplicaciones web con React JS', '', 1);


--
-- TOC entry 5068 (class 0 OID 16425)
-- Dependencies: 224
-- Data for Name: permisos; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.permisos VALUES (1, 'academia:*:*', 'Acceso total a todos los recursos');
INSERT INTO public.permisos VALUES (2, 'academia:curso:ver', 'Ver el listado y detalle de cursos');
INSERT INTO public.permisos VALUES (3, 'academia:curso:crear', 'Crear nuevos cursos');
INSERT INTO public.permisos VALUES (4, 'academia:curso:editar', 'Editar cursos existentes');
INSERT INTO public.permisos VALUES (5, 'academia:leccion:crear', 'Crear lecciones dentro de un curso');
INSERT INTO public.permisos VALUES (6, 'academia:leccion:eliminar', 'Eliminar lecciones de un curso');


--
-- TOC entry 5070 (class 0 OID 16454)
-- Dependencies: 226
-- Data for Name: rol_permisos; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.rol_permisos VALUES (1, 1);
INSERT INTO public.rol_permisos VALUES (2, 2);
INSERT INTO public.rol_permisos VALUES (2, 3);
INSERT INTO public.rol_permisos VALUES (2, 4);
INSERT INTO public.rol_permisos VALUES (2, 5);
INSERT INTO public.rol_permisos VALUES (2, 6);
INSERT INTO public.rol_permisos VALUES (3, 2);


--
-- TOC entry 5066 (class 0 OID 16406)
-- Dependencies: 222
-- Data for Name: roles; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.roles VALUES (1, 'Administrador', 'Tiene acceso total a todos los recursos de la academia');
INSERT INTO public.roles VALUES (2, 'Instructor', 'Puede gestionar cursos y lecciones');
INSERT INTO public.roles VALUES (3, 'Estudiante', 'Solo puede ver el catálogo de cursos');


--
-- TOC entry 5069 (class 0 OID 16437)
-- Dependencies: 225
-- Data for Name: usuario_roles; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.usuario_roles VALUES (1, 1);
INSERT INTO public.usuario_roles VALUES (2, 2);
INSERT INTO public.usuario_roles VALUES (3, 3);


--
-- TOC entry 5064 (class 0 OID 16391)
-- Dependencies: 220
-- Data for Name: usuarios; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.usuarios VALUES (1, 'Admin Test', 'admin@academia.com', 'admin1234');
INSERT INTO public.usuarios VALUES (2, 'Instructor Test', 'instructor@academia.com', 'instructor1234');
INSERT INTO public.usuarios VALUES (3, 'Estudiante Test', 'estudiante@academia.com', 'estudiante1234');


--
-- TOC entry 5085 (class 0 OID 0)
-- Dependencies: 227
-- Name: cursos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cursos_id_seq', 9, true);


--
-- TOC entry 5086 (class 0 OID 0)
-- Dependencies: 229
-- Name: lecciones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.lecciones_id_seq', 4, true);


--
-- TOC entry 5087 (class 0 OID 0)
-- Dependencies: 223
-- Name: permisos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.permisos_id_seq', 6, true);


--
-- TOC entry 5088 (class 0 OID 0)
-- Dependencies: 221
-- Name: roles_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.roles_id_seq', 3, true);


--
-- TOC entry 5089 (class 0 OID 0)
-- Dependencies: 219
-- Name: usuarios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuarios_id_seq', 3, true);


--
-- TOC entry 4908 (class 2606 OID 16510)
-- Name: cursos cursos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cursos
    ADD CONSTRAINT cursos_pkey PRIMARY KEY (id);


--
-- TOC entry 4910 (class 2606 OID 16524)
-- Name: lecciones lecciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lecciones
    ADD CONSTRAINT lecciones_pkey PRIMARY KEY (id);


--
-- TOC entry 4900 (class 2606 OID 16436)
-- Name: permisos permisos_clave_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permisos
    ADD CONSTRAINT permisos_clave_key UNIQUE (clave);


--
-- TOC entry 4902 (class 2606 OID 16434)
-- Name: permisos permisos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permisos
    ADD CONSTRAINT permisos_pkey PRIMARY KEY (id);


--
-- TOC entry 4906 (class 2606 OID 16460)
-- Name: rol_permisos rol_premisos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rol_permisos
    ADD CONSTRAINT rol_premisos_pkey PRIMARY KEY (rol_id, permiso_id);


--
-- TOC entry 4896 (class 2606 OID 16417)
-- Name: roles roles_nombre_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_nombre_key UNIQUE (nombre);


--
-- TOC entry 4898 (class 2606 OID 16415)
-- Name: roles roles_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_pkey PRIMARY KEY (id);


--
-- TOC entry 4904 (class 2606 OID 16443)
-- Name: usuario_roles usuario_roles_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_roles
    ADD CONSTRAINT usuario_roles_pkey PRIMARY KEY (usuario_id, rol_id);


--
-- TOC entry 4892 (class 2606 OID 16404)
-- Name: usuarios usuarios_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- TOC entry 4894 (class 2606 OID 16402)
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- TOC entry 4915 (class 2606 OID 16525)
-- Name: lecciones lecciones_curso_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lecciones
    ADD CONSTRAINT lecciones_curso_id_fkey FOREIGN KEY (curso_id) REFERENCES public.cursos(id) ON DELETE CASCADE;


--
-- TOC entry 4913 (class 2606 OID 16466)
-- Name: rol_permisos rol_premisos_permisos_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rol_permisos
    ADD CONSTRAINT rol_premisos_permisos_id_fkey FOREIGN KEY (permiso_id) REFERENCES public.permisos(id);


--
-- TOC entry 4914 (class 2606 OID 16461)
-- Name: rol_permisos rol_premisos_rol_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rol_permisos
    ADD CONSTRAINT rol_premisos_rol_id_fkey FOREIGN KEY (rol_id) REFERENCES public.roles(id);


--
-- TOC entry 4911 (class 2606 OID 16449)
-- Name: usuario_roles usuario_roles_rol_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_roles
    ADD CONSTRAINT usuario_roles_rol_id_fkey FOREIGN KEY (rol_id) REFERENCES public.roles(id);


--
-- TOC entry 4912 (class 2606 OID 16444)
-- Name: usuario_roles usuario_roles_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_roles
    ADD CONSTRAINT usuario_roles_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id);


-- Completed on 2026-12-10 18:25:29

--
-- PostgreSQL database dump complete
--

\unrestrict EhbigzDH95Kh7IpTBIUwsaYeNus672KKkzgkheI91rc65ZwnTYcH0ZBWhdHVBYo


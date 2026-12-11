// ============================================================
// pages/AcercaDe.jsx — documentación del proyecto (entrega ACA).
// ============================================================

import { Link } from "react-router";

export default function AcercaDe() {
  return (
    <div className="space-y-10">
      {/* ================= BANNER (portada) ================= */}
      <section className="w-screen relative left-1/2 -translate-x-1/2 -mt-4 text-white px-8 py-12 text-center justify-center content-center bg-[url('https://images.pexels.com/photos/25437425/pexels-photo-25437425.jpeg')] bg-center bg-cover min-h-100">
        <div className="p-10 bg-black/45 max-w-md rounded-xl">
        <h1 className="text-3xl md:text-4xl font-bold">
          🎓 Academia de Cursos
        </h1>
        <p className="mt-3 text-lg opacity-90">
          Aplicación web Full-Stack para la gestión de cursos
        </p>
        <p className="mt-1 text-sm opacity-75">Proyecto ACA · Desarrollo Web</p>
        </div>
      </section>

      {/* ================= DESCRIPCIÓN ================= */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          📌 ¿De qué trata el proyecto?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          <strong>Academia de Cursos</strong> es una aplicación web Full-Stack
          que permite gestionar cursos y lecciones. Implementa un sistema de{" "}
          <strong>roles y permisos (RBAC)</strong>
          para que cada tipo de usuario (Administrador, Instructor y Estudiante)
          pueda realizar únicamente las acciones que le corresponden.
        </p>
        <p className="text-gray-700 leading-relaxed mt-2">
          Está construida con una arquitectura de{" "}
          <strong>3 capas desacopladas</strong>: Frontend (React), API REST
          (Node.js/Express) y Base de datos (PostgreSQL).
        </p>
      </section>

      {/* ================= ARQUITECTURA ================= */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          🏗️ Arquitectura
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <span className="text-3xl">🖥️</span>
            <h3 className="font-semibold mt-2">Frontend</h3>
            <p className="text-sm text-gray-600 mt-1">
              React + Vite + React Router + Tailwind CSS
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <span className="text-3xl">⚙️</span>
            <h3 className="font-semibold mt-2">Backend</h3>
            <p className="text-sm text-gray-600 mt-1">
              Node.js + Express (API REST)
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <span className="text-3xl">🗄️</span>
            <h3 className="font-semibold mt-2">Base de datos</h3>
            <p className="text-sm text-gray-600 mt-1">PostgreSQL</p>
          </div>
        </div>
      </section>

      {/* ================= FUNCIONALIDADES ================= */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          ✨ Funcionalidades
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Autenticación de usuarios (login) con 3 roles de prueba.</li>
          <li>Catálogo de cursos con buscador y filtro por categoría.</li>
          <li>CRUD completo de cursos (crear, leer, editar, eliminar).</li>
          <li>Gestión de lecciones por curso (crear y eliminar).</li>
          <li>
            Control de acceso por permisos (RBAC con comodines <code>*</code>).
          </li>
          <li>Rutas y botones protegidos según el rol del usuario.</li>
        </ul>
      </section>

      {/* ================= DATOS DE ENTREGA ================= */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          📋 Datos de entrega (ACA · Pitch)
        </h2>
        <div className="bg-white rounded-xl shadow p-6 grid gap-3 sm:grid-cols-2">
          <p>
            <strong>Estudiante:</strong> [Juan Sebastian Quintero Vivas]
          </p>
          <p>
            <strong>Materia:</strong> Desarrollo Web
          </p>
          <p>
            <strong>Institución:</strong> [Corporación Unificada Nacional de Educación Superior]
          </p>
          <p>
            <strong>Profesor:</strong> [Pedro Daniel Ospina Arias]
          </p>
          <p>
            <strong>Fecha de entrega:</strong> [28/12/2026 - 03/01/2027]
          </p>
          <p>
            <strong>Repositorio:</strong>{" "}
            <a
              href="https://github.com/Jase003/ACADesarrolloWeb"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              github.com/Jase003/ACADesarrolloWeb
            </a>
          </p>
        </div>
      </section>

      {/* ================= USUARIOS DE PRUEBA ================= */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          👤 Usuarios de prueba
        </h2>
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Contraseña</th>
                <th className="px-4 py-2 text-left">Rol</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="px-4 py-2">admin@academia.com</td>
                <td className="px-4 py-2">admin1234</td>
                <td className="px-4 py-2">Administrador</td>
              </tr>
              <tr>
                <td className="px-4 py-2">instructor@academia.com</td>
                <td className="px-4 py-2">instructor1234</td>
                <td className="px-4 py-2">Instructor</td>
              </tr>
              <tr>
                <td className="px-4 py-2">estudiante@academia.com</td>
                <td className="px-4 py-2">estudiante1234</td>
                <td className="px-4 py-2">Estudiante</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="text-center">
        <Link
          to="/cursos"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          Ir al catálogo de cursos
        </Link>
      </section>
    </div>
  );
}

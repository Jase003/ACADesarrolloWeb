// ============================================================
// components/Layout.jsx — plantilla compartida (navbar + contenido).
// ============================================================

// Importar Outlet (el "hueco" donde se muestra la página actual).
// Importar la barra de navegación.
import { Outlet } from "react-router";
import Navbar from "./Navbar.jsx";

// Componente Layout: envuelve todas las páginas.
export default function Layout() {
  return (
    // "min-h-screen" = altura mínima de toda la pantalla. "bg-gray-50" = fondo gris claro.
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* La barra de navegación, siempre visible. */}
      <Navbar />
      {/* "main" = contenido principal. "max-w-4xl mx-auto" = centrado con ancho máximo.
          "p-4" = padding. */}
      <main className="max-w-4xl mx-auto p-12">
        {/* Outlet = aquí se renderiza la página actual según la ruta. */}
        <Outlet />
      </main>
    </div>
  );
}

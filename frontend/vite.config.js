// ============================================================
// vite.config.js — configuración de Vite.
// ============================================================

// Importar la función "defineConfig" de Vite (define la configuración).
import { defineConfig } from 'vite'

// Importar el plugin de React (permite usar JSX y React con Vite).
import react from '@vitejs/plugin-react'

// Importar el plugin de Tailwind CSS (integra Tailwind con Vite).
import tailwindcss from '@tailwindcss/vite'

// Exportar la configuración.
// "plugins" = Array (arreglo) con los plugins activos.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
# Matriz de Resultados — Pruebas de Validación (QA)

Proyecto: **Academia de Cursos** · API REST con Node.js + Express + PostgreSQL.

Esta matriz documenta los casos de prueba ejecutados sobre la API. Se corresponde
con la colección `Academia_Cursos.postman_collection.json` (12 peticiones).

**Cómo completarla:**
1. Asegúrate de que el backend (`npm run dev`) y PostgreSQL estén corriendo.
2. Ejecuta cada petición de la colección (Postman/Thunder Client).
3. Anota en "Resultado" si fue **✅ Aprobada** o **❌ Fallida** (y el código real obtenido si falló).
4. Toma una captura de pantalla de cada respuesta y guárdala en `qa/capturas/`
   con el nombre indicado en la columna "Evidencia".

---

## Casos de prueba — API

| # | Método | Endpoint | Header `x-usuario-id` | Código esperado | Resultado | Evidencia (captura) |
|---|--------|----------|-----------------------|-----------------|-----------|---------------------|
| 1 | POST | `/api/login` | — | 200 | Pendiente | `capturas/01-login-200.png` |
| 2 | POST | `/api/login` (sin body) | — | 400 | Pendiente | `capturas/02-login-400.png` |
| 3 | POST | `/api/login` (credenciales malas) | — | 401 | Pendiente | `capturas/03-login-401.png` |
| 4 | GET | `/api/cursos` | — | 200 | Pendiente | `capturas/04-cursos-200.png` |
| 5 | GET | `/api/cursos/999` | — | 404 | Pendiente | `capturas/05-curso-404.png` |
| 6 | POST | `/api/cursos` | 1 (Admin) | 201 | Pendiente | `capturas/06-curso-201.png` |
| 7 | POST | `/api/cursos` | (sin header) | 401 | Pendiente | `capturas/07-curso-401.png` |
| 8 | POST | `/api/cursos` | 3 (Estudiante) | 403 | Pendiente | `capturas/08-curso-403.png` |
| 9 | PUT | `/api/cursos/1` | 1 (Admin) | 200 | Pendiente | `capturas/09-curso-put-200.png` |
| 10 | DELETE | `/api/cursos/1` | 1 (Admin) | 200 | Pendiente | `capturas/10-curso-delete-200.png` |
| 11 | POST | `/api/cursos/1/lecciones` | 2 (Instructor) | 201 | Pendiente | `capturas/11-leccion-201.png` |
| 12 | DELETE | `/api/lecciones/1` | 2 (Instructor) | 200 | Pendiente | `capturas/12-leccion-delete-200.png` |

---

## Resumen

- **Total de pruebas:** 12
- **Aprobadas:** __ / 12
- **Fallidas:** __ / 12
- **Herramienta:** Postman / Thunder Client
- **Códigos cubiertos:** 200, 201, 400, 401, 403, 404

> ⚠️ Las pruebas #10 (eliminar curso) y #12 (eliminar lección) son destructivas:
> ejecútalas al final y, si quieres repetir el ciclo completo, vuelve a correr
> `seed.sql` para restaurar los datos.

---

## (Opcional) Pruebas del Frontend

Además de la API, se ejecutaron 26 pruebas manuales del frontend (documentadas en
`frontend/README.md`). Si quieres incluirlas como evidencia, agrega aquí una tabla
con el mismo formato, agrupadas por bloque: Autenticación (3), Catálogo (6),
Detalle y lecciones (5), CRUD (3), RBAC (5) y Páginas generales (4).

# Matriz de Resultados — Pruebas de Validación (QA)

Esta matriz documenta los casos de prueba ejecutados sobre la API. Se corresponde
con la colección `Academia_Cursos.postman_collection.json` (12 peticiones).

---

## Casos de prueba — API

| # | Método | Endpoint | Header `x-usuario-id` | Código esperado | Resultado | Evidencia (captura) |
|---|--------|----------|-----------------------|-----------------|-----------|---------------------|
| 1 | POST | `/api/login` | — | 200 | OK | `capturas/01-login-200.png` |
| 2 | POST | `/api/login` (sin body) | — | 400 | OK | `capturas/02-login-400.png` |
| 3 | POST | `/api/login` (credenciales malas) | — | 401 | OK | `capturas/03-login-401.png` |
| 4 | GET | `/api/cursos` | — | 200 | OK | `capturas/04-cursos-200.png` |
| 5 | GET | `/api/cursos/999` | — | 404 | OK | `capturas/05-curso-404.png` |
| 6 | POST | `/api/cursos` | 1 (Admin) | 201 | OK | `capturas/06-curso-201.png` |
| 7 | POST | `/api/cursos` | (sin header) | 401 | OK | `capturas/07-curso-401.png` |
| 8 | POST | `/api/cursos` | 3 (Estudiante) | 403 | OK | `capturas/08-curso-403.png` |
| 9 | PUT | `/api/cursos/1` | 1 (Admin) | 200 | OK | `capturas/09-curso-put-200.png` |
| 10 | DELETE | `/api/cursos/1` | 1 (Admin) | 200 | OK | `capturas/10-curso-delete-200.png` |
| 11 | POST | `/api/cursos/1/lecciones` | 2 (Instructor) | 201 | OK | `capturas/11-leccion-201.png` |
| 12 | DELETE | `/api/lecciones/1` | 2 (Instructor) | 200 | OK | `capturas/12-leccion-delete-200.png` |

---

## Resumen

- **Total de pruebas:** 12
- **Aprobadas:** 12 / 12
- **Fallidas:** 0 / 12
- **Herramienta:** Extensión de VS Code | Thunder Client
- **Códigos cubiertos:** 200, 201, 400, 401, 403, 404

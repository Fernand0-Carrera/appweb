# Biblioteca EPN — Taller Práctico de MongoDB

**Estudiante:** Fernando Carrera  
Sistema documental de **libros**, **autores** y **préstamos** sobre MongoDB 8.0 con API REST en Node.js, Express 5 y Mongoose 8.

## Estructura del proyecto

```text
Carrera_Fernando_MongoDB/
├── README.md
├── scripts/
│   ├── 01_creacion.js       # Crea biblioteca_epn y sus 3 colecciones
│   ├── 02_inserciones.js    # Inserta 10 libros, 5 autores y 5 préstamos
│   ├── 03_crud.js           # Actualiza ejemplares, registra préstamo y ajusta disponibilidad
│   ├── 04_consultas.js      # Filtros por categoría, año > 2015 y disponibles > 0
│   ├── 05_agregaciones.js   # $lookup con autores, agrupación por categoría y total ejemplares
│   └── 06_indices.js        # Índices únicos, explain() (COLLSCAN vs IXSCAN) y validación JSON Schema
├── api/
│   ├── src/
│   │   ├── config/database.js
│   │   ├── models/Libro.js
│   │   ├── controllers/libro.controller.js
│   │   ├── routes/libro.routes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── evidencias/
    ├── mongodb-compass.png
    ├── consultas.png
    ├── indices.png
    └── postman.png
```

## Requisitos previos

* MongoDB 8.0 corriendo en `127.0.0.1:27017` (contenedor Docker `mongodb-epn` o instalación local).
* Node.js 18+ (recomendado 22 LTS) y npm.
* MongoDB Compass y Postman (para las capturas de `evidencias/`).

## 1. Ejecución de los scripts de MongoDB

Desde PowerShell, dentro de la carpeta `Carrera_Fernando_MongoDB/`:

### Con Docker (`mongodb-epn`)

*(Se usa `docker cp` para preservar acentos UTF-8 correctamente en Windows PowerShell.)*

```powershell
docker cp scripts mongodb-epn:/tmp/scripts
docker exec mongodb-epn mongosh --quiet --file /tmp/scripts/01_creacion.js
docker exec mongodb-epn mongosh --quiet --file /tmp/scripts/02_inserciones.js
docker exec mongodb-epn mongosh --quiet --file /tmp/scripts/03_crud.js
docker exec mongodb-epn mongosh --quiet --file /tmp/scripts/04_consultas.js
docker exec mongodb-epn mongosh --quiet --file /tmp/scripts/05_agregaciones.js
docker exec mongodb-epn mongosh --quiet --file /tmp/scripts/06_indices.js
```

### Con `mongosh` instalado localmente en Windows

```powershell
mongosh --quiet --file scripts/01_creacion.js
mongosh --quiet --file scripts/02_inserciones.js
mongosh --quiet --file scripts/03_crud.js
mongosh --quiet --file scripts/04_consultas.js
mongosh --quiet --file scripts/05_agregaciones.js
mongosh --quiet --file scripts/06_indices.js
```

> **Nota sobre transacciones:** En producción, el registro de un préstamo y el descuento de `disponibles` deben ejecutarse dentro de una transacción multi-documento sobre un replica set.

## 2. Ejecución de la API REST (`api/`)

```powershell
cd api
Copy-Item .env.example .env
npm install
npm run dev
```

Variables de entorno (`.env`):

```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/biblioteca_epn
```

### Endpoints disponibles

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/` | Estado y versión de la API |
| `GET` | `/api/libros` | Lista libros (admite `?categoria=...` y `?disponibles=true\|false`) |
| `GET` | `/api/libros/:codigo` | Obtiene un libro por `codigo` (ej. `L001`) o `_id` |
| `POST` | `/api/libros` | Crea un libro validando tipos, `disponibles <= ejemplares` y código único |
| `PATCH` | `/api/libros/:codigo` | Actualiza campos permitidos validando que `disponibles <= ejemplares` |
| `DELETE` | `/api/libros/:codigo` | Elimina un libro (`204 No Content`) |

## 3. Pruebas de la API REST

| Prueba | Estado esperado | Resultado obtenido |
|---|---|---|
| `GET /api/libros` | 200, diez libros | `200 OK` — devolvió los 10 libros (`L001` a `L010`) |
| `GET /api/libros?categoria=Programación` | 200, cinco libros | `200 OK` — devolvió 5 libros (`L001` a `L005`) |
| `GET /api/libros?disponibles=true` | 200, libros con disponibles mayor a 0 | `200 OK` — devolvió 9 libros con `disponibles > 0` (excluye `L005` con 0) |
| `GET /api/libros/L001` | 200, Clean Code | `200 OK` — devolvió `L001` ("Clean Code", `ejemplares: 10`, `disponibles: 7`) |
| `PATCH /api/libros/L001` con `disponibles` 3 | 200, libro actualizado | `200 OK` — actualizó `disponibles` de `L001` a `3` |
| `PATCH /api/libros/L001` con `disponibles` 99 | 400, supera a ejemplares | `400 Bad Request` — `{"mensaje":"disponibles supera a ejemplares"}` |
| `POST` con código `L001` repetido | 409, el código ya existe | `409 Conflict` — `{"mensaje":"El código ya existe"}` |
| `GET /api/libros/L999` | 404, libro no encontrado | `404 Not Found` — `{"mensaje":"Libro no encontrado"}` |

### Comparación de rendimiento con `explain("executionStats")`

| Consulta (`codigo: "L006"`) | Etapa | `nReturned` | `totalDocsExamined` | `totalKeysExamined` |
|---|---|---:|---:|---:|
| Sin índice | `COLLSCAN` | 1 | 10 | 0 |
| Con `idx_libro_codigo_unico` | `IXSCAN` | 1 | 1 | 1 |

## 4. Evidencias requeridas (`evidencias/`)

* `mongodb-compass.png`: Base `biblioteca_epn` abierta en MongoDB Compass mostrando las colecciones `libros`, `autores` y `prestamos`.
* `consultas.png`: Salida en terminal de `scripts/04_consultas.js` y `scripts/05_agregaciones.js`.
* `indices.png`: Salida en terminal de `scripts/06_indices.js` mostrando la comparación `COLLSCAN` vs `IXSCAN` con `explain("executionStats")` y la validación.
* `postman.png`: Captura en Postman ejecutando las pruebas contra `/api/libros`.

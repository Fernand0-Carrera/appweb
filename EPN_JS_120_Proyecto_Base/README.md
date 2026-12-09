# EPN · JavaScript avanzado · Laboratorio individual de 120 minutos

## Requisitos
- Node.js 20 o superior
- Visual Studio Code o editor equivalente
- Navegador moderno

## Cómo ejecutar
1. Abre una terminal en la carpeta que contiene `package.json`.
2. Ejecuta `npm start`.
3. Abre `http://localhost:3000`.
4. Edita los archivos en `public/js/` (ejercicios 1–4) y `server/api.js` (ejercicio 5).
5. Para comprobar la API ejecuta `npm test` en otra terminal.

No se necesita `npm install` (no hay dependencias externas).

## Distribución exacta: 120 minutos
| Etapa | Minutos |
|---|---:|
| Preparación: proyecto y Node.js | 10 |
| 1. Propagación de eventos | 20 |
| 2. DOM y delegación de eventos | 25 |
| 3. Promesas y Event Loop | 20 |
| 4. Fetch / HTTP y errores | 20 |
| 5. Node.js / POST / EventEmitter | 20 |
| Cierre y entrega | 5 |

## Archivos por ejercicio
- Ej. 1: `public/ejercicios/01-eventos.html` + `public/js/01-eventos.js`
- Ej. 2: `public/ejercicios/02-dom.html` + `public/js/02-dom.js`
- Ej. 3: `public/ejercicios/03-asincronia.html` + `public/js/03-asincronia.js`
- Ej. 4: `public/ejercicios/04-fetch.html` + `public/js/04-fetch.js`
- Ej. 5: `public/ejercicios/05-node.html` + `server/api.js` (la interfaz POST está terminada)

## Resultado inicial de pruebas
- En el proyecto base: las 4 primeras pruebas deben pasar y las últimas 2 fallar, por estar sin implementar el endpoint POST.
- Una vez completado el ejercicio 5: deben pasar las 6 pruebas.

## Orientación
Los cinco ejercicios son independientes: cada uno tiene su propia página. Ninguno requiere haber completado otro; el servidor ya incluye los endpoints GET necesarios para el ejercicio 4.

## Entregables individuales
- Cinco archivos JS modificados (o la carpeta del proyecto completa).
- Una captura de Network mostrando GET /api/tareas y GET /api/error.
- Una captura de `npm test` tras implementar el ejercicio 5.
- Respuesta breve a las preguntas conceptuales de la guía que acompaña el proyecto.

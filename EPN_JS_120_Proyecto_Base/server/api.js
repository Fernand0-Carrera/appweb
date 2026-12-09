import { EventEmitter } from "node:events";
const auditoria = new EventEmitter();
let proximoId = 1;
auditoria.on("registro:creado", registro => {
  console.log(`[EVENTO] Registro ${registro.id}: ${registro.actividad}`);
});

const tareas = [
  { id: 1, titulo: "Preparar práctica de eventos", completada: false },
  { id: 2, titulo: "Analizar el DOM", completada: true },
  { id: 3, titulo: "Investigar async/await", completada: false }
];

export function responderJSON(res, status, datos) {
  res.writeHead(status, {"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});
  res.end(JSON.stringify(datos));
}

async function leerJSON(req) {
  if (!String(req.headers["content-type"]||"").toLowerCase().startsWith("application/json")) {
    throw Object.assign(new Error("Se requiere application/json"),{status:415});
  }
  let texto = "";
  for await (const parte of req) {
    texto += parte;
    if (Buffer.byteLength(texto,"utf8") > 10000) {
      throw Object.assign(new Error("Cuerpo demasiado grande"),{status:413});
    }
  }
  try { return JSON.parse(texto); }
  catch { throw Object.assign(new Error("JSON inválido"),{status:400}); }
}

export async function manejarApi(req,res,ruta) {
  if (req.method === "GET" && ruta === "/api/estado") return responderJSON(res,200,{ok:true,asignatura:"Aplicaciones Web"});
  if (req.method === "GET" && ruta === "/api/tareas") return responderJSON(res,200,tareas);
  if (req.method === "GET" && ruta === "/api/error") return responderJSON(res,503,{error:"Servicio temporalmente no disponible"});

  if (req.method === "POST" && ruta === "/api/registro") {
    // TODO EJERCICIO 5:
    // 1. try { const datos = await leerJSON(req); ... }
    // 2. valida datos.actividad (texto entre 4 y 80 caracteres).
    // 3. crea {id: proximoId++, actividad, creadoEn: new Date().toISOString()}.
    // 4. auditoria.emit("registro:creado", registro).
    // 5. responde HTTP 201 con responderJSON(res,201,registro).
    // 6. catch(error): devuelve error.status || 500.
    return responderJSON(res,501,{error:"TODO: implementar POST /api/registro"});
  }
  return responderJSON(res,404,{error:"Ruta no encontrada"});
}

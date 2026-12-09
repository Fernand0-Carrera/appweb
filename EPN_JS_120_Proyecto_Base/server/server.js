import http from "node:http";
import path from "node:path";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { manejarApi, responderJSON } from "./api.js";

const actual = fileURLToPath(import.meta.url);
const carpeta = path.resolve(path.dirname(actual), "../public");
const tipos = {".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8"};

export function crearServidor() {
  return http.createServer(async (req,res) => {
    let ruta;
    try { ruta = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
    catch { return responderJSON(res,400,{error:"URL incorrecta"}); }
    if (ruta.startsWith("/api/")) return manejarApi(req,res,ruta);
    if (req.method !== "GET") { res.writeHead(405); return res.end("Método no permitido"); }
    const nombre = ruta === "/" ? "/index.html" : ruta;
    const archivo = path.resolve(carpeta, "." + nombre);
    if (!archivo.startsWith(carpeta + path.sep)) { res.writeHead(403); return res.end("Prohibido"); }
    try {
      const contenido = await readFile(archivo);
      res.writeHead(200,{"Content-Type":tipos[path.extname(archivo)]||"application/octet-stream","X-Content-Type-Options":"nosniff"});
      res.end(contenido);
    } catch(error) {
      res.writeHead(error.code === "ENOENT" || error.code === "EISDIR" ? 404 : 500);
      res.end("Recurso no disponible");
    }
  });
}
if (process.argv[1] && path.resolve(process.argv[1]) === actual) {
  crearServidor().listen(3000, "127.0.0.1", ()=>console.log("EPN · http://localhost:3000"));
}

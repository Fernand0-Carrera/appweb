import test, {before,after} from "node:test";
import assert from "node:assert/strict";
import {crearServidor} from "../server/server.js";
let servidor, origen;
before(async () => {
  servidor = crearServidor();
  await new Promise(resolve => servidor.listen(0,"127.0.0.1",resolve));
  origen = `http://127.0.0.1:${servidor.address().port}`;
});
after(async () => { await new Promise(resolve => servidor.close(resolve)); });

test("01: la página principal se sirve", async () => {
  const res = await fetch(origen + "/"); assert.equal(res.status,200);
  assert.match(await res.text(),/JavaScript avanzado/);
});
test("02: API devuelve estado", async () => {
  const res = await fetch(origen + "/api/estado"); assert.equal(res.status,200);
  assert.equal((await res.json()).ok,true);
});
test("03: API devuelve arreglo de tareas", async () => {
  const res = await fetch(origen + "/api/tareas"); assert.ok(Array.isArray(await res.json()));
});
test("04: endpoint de prueba devuelve error 503", async () => {
  const res = await fetch(origen + "/api/error"); assert.equal(res.status,503);
});
test("05: POST crea registro (pendiente en base)", async () => {
  const res = await fetch(origen + "/api/registro",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({actividad:"Exponer actividad de JavaScript"})});
  assert.equal(res.status,201);
  assert.equal((await res.json()).actividad,"Exponer actividad de JavaScript");
});
test("06: POST inválido devuelve 400 (pendiente en base)", async () => {
  const res = await fetch(origen + "/api/registro",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({actividad:"a"})});
  assert.equal(res.status,400);
});

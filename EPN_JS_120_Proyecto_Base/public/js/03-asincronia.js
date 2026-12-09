const boton = document.querySelector("#ejecutar");
const salida = document.querySelector("#salida");
function registrar(texto) { salida.textContent += texto + "\n"; }

// TODO 1: implementar esperar(ms) que devuelve new Promise
// y se resuelve usando setTimeout(resolve, ms).
function esperar(ms) {
  // Sustituir por una promesa real.
  return Promise.resolve();
}

boton.addEventListener("click", async () => {
  salida.textContent = "";
  registrar("1. Inicio");
  // TODO 2: setTimeout(...,0) para registrar "5. Temporizador".
  // TODO 3: Promise.resolve().then(...) para "3. Promesa".
  // TODO 4: queueMicrotask(...) para "4. Microtarea".
  registrar("2. Fin síncrono");
  // TODO 5: await esperar(150), luego registrar "6. await".
});

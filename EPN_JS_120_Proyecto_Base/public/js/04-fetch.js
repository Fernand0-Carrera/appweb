const cargar = document.querySelector("#cargar");
const forzarError = document.querySelector("#forzarError");
const estado = document.querySelector("#estado");
const tareas = document.querySelector("#tareas");

cargar.addEventListener("click", async () => {
  estado.textContent = "Cargando...";
  estado.className = "mensaje";
  tareas.replaceChildren();
  const ruta = forzarError.checked ? "/api/error" : "/api/tareas";
  // TODO 1: try { const respuesta = await fetch(ruta); ... }
  // TODO 2: si !respuesta.ok, lanza Error(`HTTP ${respuesta.status}`).
  // TODO 3: const datos = await respuesta.json();
  // TODO 4: crea un <li> con textContent para cada tarea.
  // TODO 5: catch(error) y muestra el mensaje en #estado.
});

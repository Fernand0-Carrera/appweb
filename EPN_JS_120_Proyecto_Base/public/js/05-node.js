const form = document.querySelector("#formulario");
const actividadInput = document.querySelector("#actividad");
const resultado = document.querySelector("#resultado");
const json = document.querySelector("#json");
form.addEventListener("submit", async e => {
  e.preventDefault();
  resultado.textContent = "Registrando...";
  json.textContent = "";
  try {
    const respuesta = await fetch("/api/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ actividad: actividadInput.value.trim() })
    });
    const datos = await respuesta.json();
    if (!respuesta.ok) throw new Error(datos.error || `HTTP ${respuesta.status}`);
    resultado.className = "mensaje exito";
    resultado.textContent = "Registro creado (HTTP 201)";
    json.textContent = JSON.stringify(datos, null, 2);
    form.reset();
  } catch (error) {
    resultado.className = "mensaje error";
    resultado.textContent = error.message;
  }
});

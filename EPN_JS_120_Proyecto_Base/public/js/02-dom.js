const formulario = document.querySelector("#formulario");
const titulo = document.querySelector("#titulo");
const lista = document.querySelector("#lista");
const mensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");
let tareas = [];
let siguienteId = 1;

function pintar() {
  lista.replaceChildren();
  // TODO 1: recorre tareas y crea un <li> por cada tarea.
  // En el li guarda li.dataset.id = tarea.id.
  // Crea un <span> con span.textContent = tarea.titulo.
  // Crea dos botones con dataset.accion: "alternar" y "eliminar".
  // No uses innerHTML para insertar el título del usuario.
  for(const tarea of tareas){
    const li=document.createElement("li");
    li.dataset.id=String(tarea.id);
    const span=document.createElement("span");
    span.textContent=tarea.titulo;
    if(tarea.completada) span.classList.add("completada");
    
    const botones= document.createElement("div");
    botones.className= "acciones";

    const alternar= document.createElement("button");
    alternar.type="button";
    alternar.dataset.accion="alternar";
    alternar.textContent= tarea.completada ? "Reabrir": "Completar"

    const eliminar= document.createElement("button");
    eliminar.type="button";
    eliminar.dataset.accion="eliminar";
    eliminar.textContent="Eliminar"
    botones.append(alternar,eliminar); 
    li.append(span,botones);
    lista.append(li);
  }
  contador.textContent = `${tareas.length} tareas`;
}

formulario.addEventListener("submit", event => {
  event.preventDefault();
  const texto = titulo.value.trim();
  if(texto.length<3 || texto.length>60){
    mensaje.className="mensaje error";
    mensaje.textContent="Escribe un titulo de 3 a 60 caracteres";
    return;
  }
  tareas.push({id: siguienteId++, titulo:texto, completada:false});
  formulario.reset();
  titulo.focus();
  mensaje.className="mensaje exito";
  mensaje.textContent="Tarea agregada";
  pintar()

  // TODO 2: rechaza textos de longitud < 3 o > 60.
  // TODO 3: agrega {id: siguienteId++, titulo: texto, completada:false}
  // al arreglo tareas. Limpia el formulario y llama pintar().
});

lista.addEventListener("click", event => {
  const boton=event.target.closest("button[data-accion]");
  if (!boton || !lista.contains(boton)) return;
  const li =boton.closest("li[data-id]")
  if(!li) return;
  const id= Number(li.dataset.id);
  if (boton.dataset.accion==="alternar"){
    tareas = tareas.map(t => t.id === id ? {...t, completada: !t.completada}: t);
  } else if (boton.dataset.accion==="eliminar"){
    tareas=tareas.filter(t => t.id !== id);
  }
  pintar();
  // TODO 4: usa event.target.closest("button[data-accion]").
  // Recupera el li cercano y su dataset.id.
  // Si accion === "alternar", invierte completada.
  // Si accion === "eliminar", quita esa tarea.
  // Finalmente llama pintar().
});

pintar();

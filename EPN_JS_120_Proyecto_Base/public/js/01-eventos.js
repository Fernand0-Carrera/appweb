const externo = document.querySelector("#externo");
const interno = document.querySelector("#interno");
const disparador = document.querySelector("#disparador");
const registro = document.querySelector("#registro");
const detener = document.querySelector("#detener");
const limpiar = document.querySelector("#limpiar");
registro.textContent = "";
function registrar(mensaje) { registro.textContent += mensaje + "\n"; }
limpiar.addEventListener("click", () => { registro.textContent = ""; });

// TODO 1: agrega listeners de click a externo, interno y disparador
// con addEventListener(..., {capture: true}). Registra "CAPTURA: id".
// TODO 2: agrega listeners de burbuja a los tres elementos.
// Registra "BURBUJA: id" usando event.currentTarget.id.
// TODO 3: en el listener de burbuja de disparador, si detener.checked,
// llama a event.stopPropagation().
// RETO: muestra event.target.id y event.currentTarget.id en el registro.

for (const elemento of [externo, interno, disparador]){
    elemento.addEventListener("click", event=>
        registrar(`CAPTURA: ${event.currentTarget.id}
        (origen: ${event.target.id})`),{capture:true}
    );
}

for (const elemento of [disparador, interno, externo]){
    elemento.addEventListener("click", event=>
        registrar(`CAPTURA: ${event.currentTarget.id}
        (origen: ${event.target.id})`),{capture:true}
    );
}
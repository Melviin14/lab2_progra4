const resultado = document.getElementById("resultado");

let contador = 0;

/* FUNCIONES */

// CLICK
function eventoClick(){
    resultado.textContent = "Evento CLICK ejecutado.";
}

// DOBLE CLICK
function eventoDoble(){
    resultado.textContent = "Evento DOBLE CLICK detectado.";
}

// CHANGE COLOR
function eventoChange(e){
    document.body.style.backgroundColor = e.target.value;
    resultado.textContent = "Color de fondo cambiado.";
}

// MOUSE DOWN
function mouseDown(){
    resultado.textContent = "Mouse presionado.";
}

// MOUSE UP
function mouseUp(){
    resultado.textContent = "Mouse liberado.";
}

// MOUSE ENTER
function mouseEnter(){
    resultado.textContent = "El cursor entró en la tarjeta.";
}

// MODO OSCURO SOLO TEXTO
function cambiarModo(){
    document.body.classList.toggle("dark");
    resultado.textContent = "Modo claro / oscuro activado.";
}

// CONTADOR
function contadorClicks(){
    contador++;
    resultado.textContent = "Clicks acumulados: " + contador;
}


/* EVENT LISTENERS */

document.getElementById("clickEvent")
.addEventListener("click", eventoClick);

document.getElementById("dblEvent")
.addEventListener("dblclick", eventoDoble);

document.getElementById("changeEvent")
.addEventListener("change", eventoChange);

document.getElementById("mouseDownEvent")
.addEventListener("mousedown", mouseDown);

document.getElementById("mouseUpEvent")
.addEventListener("mouseup", mouseUp);

document.getElementById("mouseEnterEvent")
.addEventListener("mouseenter", mouseEnter);

document.getElementById("modoOscuro")
.addEventListener("click", cambiarModo);

document.getElementById("contadorEvent")
.addEventListener("click", contadorClicks);

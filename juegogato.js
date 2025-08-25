// Leer los nombres desde localStorage de la pagina de menu del gato
const jugadores = JSON.parse(localStorage.getItem("jugadores"));

if (jugadores) {
    // Mostrar nombres en el marcador
    document.getElementById("Jugador1").textContent = jugadores.JugadorX || "Jugador 1";
    document.getElementById("Jugador2").textContent = jugadores.JugadorO || "Jugador 2";
}

// Función para sumar puntos
//*Marcador**//
function sumarPunto(id) {
    let marcador = document.getElementById(id);
    marcador.textContent = parseInt(marcador.textContent) + 1;
}

function reiniciarPuntaje() {
    // Reinicia los dos puntajes a 0
    document.getElementById("Puntaje1").textContent = 0;
    document.getElementById("Puntaje2").textContent = 0;
}


//Tabla de tic tac toe//
const casilla0 = document.getElementById("casilla0")
const casilla1 = document.getElementById("casilla1")
const casilla2 = document.getElementById("casilla2")
const casilla3 = document.getElementById("casilla3")
const casilla4 = document.getElementById("casilla4")
const casilla5 = document.getElementById("casilla5")
const casilla6 = document.getElementById("casilla6")
const casilla7 = document.getElementById("casilla7")
const casilla8 = document.getElementById("casilla8")

const MensajeStatus = document.getElementById("MensajeStatus")
const Ganadores = document.getElementById("Ganadores")
const Reiniciar = document.getElementById("Reiniciar")

const arregloGeneral = [
    casilla0, casilla1, casilla2,
    casilla3, casilla4, casilla5,
    casilla6, casilla7, casilla8
]
Reiniciar.addEventListener("click",function(){
    arregloGeneral.forEach((casilla)=>casilla.textContent = "")
})
const TerminarPartidaDeJugadores = document.getElementById("TerminarPartidaDeJugadores")
const Volver_al_Menú = document.getElementById("Volver_al_Menú")

let modo = localStorage.getItem("modo")


let currentPlayer = "X"
let gameActive = true

// === CLICK DEL JUGADOR === //
function movTablero() {
    arregloGeneral.forEach((casilla, index) => {
        casilla.addEventListener("click", function () {
            if (!gameActive || casilla.textContent !== "") return;

            casilla.textContent = currentPlayer;

            if (validarGanador()) {
                MensajeStatus.innerHTML = `🏆 ¡Jugador ${currentPlayer} gana!`
                if (currentPlayer === "X") {
                    sumarPunto("Puntaje1")
                } else {
                    sumarPunto("Puntaje2")
                }
                gameActive = false;
                setTimeout(() => {
                    arregloGeneral.forEach((casilla)=>casilla.textContent = "")
                    gameActive = true;
                }, 700);
                return;
            }

            if (arregloGeneral.every(cell => cell.textContent !== "")) {
                MensajeStatus.innerHTML = `🤝 ¡Empate!`
                gameActive = false;
                setTimeout(() => {
                    arregloGeneral.forEach((casilla)=>casilla.textContent = "")
                    gameActive = true;
                }, 700);
                return;
            }

            // cambiar turno
            currentPlayer = currentPlayer === "X" ? "O" : "X";

            // Turno CPU (si quieres modo CPU contra jugador)
            if (modo === "cpu") {
                if (currentPlayer === "O" && gameActive) {
                    setTimeout(movCirculo, 500);
                }
            }
            if (modo === "pvp") {
                pvp();
            }
        })
    })
}

// === MOVIMIENTO CPU === //
function movCirculo() {
    const casillasVacias = arregloGeneral.filter((vacia) => vacia.textContent == "")
    if (casillasVacias.length === 0) return;
    const index = Math.floor(Math.random() * casillasVacias.length);
    casillasVacias[index].innerText = "O"

    if (validarGanador()) {
        MensajeStatus.innerHTML = `🏆 ¡Jugador O gana!`
        sumarPunto("Puntaje2")
    gameActive = false;
                setTimeout(() => {
                    arregloGeneral.forEach((casilla)=>casilla.textContent = "")
                    gameActive = true;
                }, 700);
                return;
    }

    if (arregloGeneral.every(cell => cell.textContent !== "")) {
        MensajeStatus.innerHTML = `🤝 ¡Empate!`
    gameActive = false;
                setTimeout(() => {
                    arregloGeneral.forEach((casilla)=>casilla.textContent = "")
                    gameActive = true;
                }, 700);
                return;
    }

    currentPlayer = "X"; // volver a jugador
}

function pvp() {
    arregloGeneral.forEach((casilla)=>{
        casilla.addEventListener("click",function(){
            if(casilla.textContent ==""){
                casilla.textContent = "O"
            }
        })
    })
}

// === VALIDAR GANADOR === //
function validarGanador() {
    const posicionesGanadoras = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
        [0, 4, 8], [2, 4, 6]             // diagonales
    ];

    for (let index = 0; index < posicionesGanadoras.length; index++) {
        const [pos1, pos2, pos3] = posicionesGanadoras[index];

        if (
            arregloGeneral[pos1].textContent !== "" &&
            arregloGeneral[pos1].textContent === arregloGeneral[pos2].textContent &&
            arregloGeneral[pos1].textContent === arregloGeneral[pos3].textContent
        ) {
            return true;
        }
    }
    return false;
}

movTablero();

//Boton para reiniciar la tabla de ganadores
Ganadores.addEventListener("click", function () {
    window.location.href = "tablaPuntaje.html";
});

// Botón para volver al menú
Volver_al_Menú.addEventListener("click", function () {
    window.location.href = "Menu-Del-Gato.html";
});

// Botón para terminar la partida y guardar los puntajes
TerminarPartidaDeJugadores.addEventListener("click", function () {
    const jugadorX = document.getElementById("Jugador1").textContent;
    const jugadorO = document.getElementById("Jugador2").textContent;
    const puntajeX = document.getElementById("Puntaje1").textContent;
    const puntajeO = document.getElementById("Puntaje2").textContent;

    // Determinar ganador
    let ganador = "Empate";
    if (parseInt(puntajeX) > parseInt(puntajeO)) {
        ganador = jugadorX;
    } else if (parseInt(puntajeO) > parseInt(puntajeX)) {
        ganador = jugadorO;
    }

    // Crear objeto con resultados
    const partida = {
        jugadorX,
        puntajeX,
        jugadorO,
        puntajeO,
        ganador
    };

    // Guardar en localStorage (array de partidas)
    let historial = JSON.parse(localStorage.getItem("historial")) || [];
    historial.push(partida);
    localStorage.setItem("historial", JSON.stringify(historial));

    // Ir a la tabla de puntajes
    window.location.href = "tablaPuntaje.html";
});


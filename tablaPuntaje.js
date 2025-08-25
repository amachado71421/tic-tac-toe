const volverAlMenú = document.getElementById("volverAlMenú")
const ReiniciarTabla = document.getElementById("ReiniciarTabla")

volverAlMenú.addEventListener("click", function () {
    window.location.href = "Menu-Del-Gato.html";
});


document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("Ganadores");
    const historial = JSON.parse(localStorage.getItem("historial")) || [];

    historial.forEach(partida => {
        const fila = document.createElement("ul");
        fila.classList.add("fila");

        fila.innerHTML = `
        <li>${partida.jugadorX}</li>
        <li>${partida.puntajeX}</li>
        <li>${partida.jugadorO}</li>
        <li>${partida.puntajeO}</li>
        <li>${partida.ganador}</li>
`;

        contenedor.appendChild(fila);
    });
});

ReiniciarTabla.addEventListener ("click", function () {
    localStorage.removeItem("historial");
    const contenedor = document.getElementById("Ganadores");
    contenedor.innerHTML = ""; // Limpiar el contenedor de ganadores
    alert("Tabla de ganadores reiniciada.");
});






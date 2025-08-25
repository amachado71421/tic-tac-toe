const Jugador1 = document.getElementById("Jugador1")
const Jugador2 = document.getElementById("Jugador2")
const btnIniciar = document.getElementById("btnIniciar")
const Jugador1vrsCpu = document.getElementById("Jugador1vrsCpu")
const btnTablaGanadores = document.getElementById("btnTablaGanadores")
const CampeonatOptions = document.getElementById("CampeonatOptions")


document.getElementById("btnCpu").addEventListener("click", function () {
  localStorage.setItem("modo", "cpu");
  if (Jugador1vrsCpu.value.trim() === "") {
    alert("Por favor ingresa el nombre del Jugador 1.");
    return;
  }
  const jugadores = {
    JugadorX: Jugador1vrsCpu.value,
    JugadorO: "O",
  };
  window.location.href = "juegogato.html";
})

btnIniciar.addEventListener("click", function () {
  const jugadores = {
    JugadorX: Jugador1.value,
    JugadorO: Jugador2.value,
  };
  localStorage.setItem("jugadores", JSON.stringify(jugadores));
  window.location.href = "juegogato.html";
  location.reload();
});


btnIniciar.addEventListener("click", function () {
  localStorage.setItem("modo", "pvp");
  // Validar que ambos campos tengan datos
  if (Jugador1.value.trim() === "" || Jugador2.value.trim() === "") {
    alert("Por favor ingresa ambos nombres de jugadores.");
    return;
  }
  window.location.href = "juegogato.html";
  // Guardar en localStorage
  const jugadores = {
    JugadorX: Jugador1.value,
    JugadorO: Jugador2.value,
  };
  localStorage.setItem("jugadores", JSON.stringify(jugadores));
  // Redirigir a otro HTML
  window.location.href = "juegogato.html";
});


// Mostrar/Ocultar secciones
const section = document.getElementById("sectionId");
function toggleSection(sectionId) {
  section.classList.toggle("Oculto");
}

function toggleSection(sectionId) {
  const sections = ["pvpOptions", "cpuOptions"];
  const section = document.getElementById(sectionId);

  if (!section.classList.contains("Oculto")) {
    // Si ya está abierta, la cerramos
    section.classList.add("Oculto");
  } else {
    // Si está cerrada, cerramos todas y abrimos solo esta
    sections.forEach(id => {
      document.getElementById(id).classList.add("Oculto");
    });
    section.classList.remove("Oculto");
  }
}

btnTablaGanadores.addEventListener("click", function () {
  window.location.href = "tablaPuntaje.html";
});

CampeonatOptions.addEventListener("click", function () {
  window.location.href = "RegistroCampeonato.html";
});





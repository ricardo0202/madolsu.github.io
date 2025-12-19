const form = document.getElementById("imcForm");
const resultado = document.getElementById("resultado");
const imcValor = document.getElementById("imcValor");
const imcCategoria = document.getElementById("imcCategoria");
const imcRecomendacion = document.getElementById("imcRecomendacion");
const indicador = document.getElementById("indicador");
const listaHistorial = document.getElementById("listaHistorial");
const limpiarBtn = document.getElementById("limpiarHistorial");

let historial = JSON.parse(localStorage.getItem("imcHistorial")) || [];

function calcularCategoria(imc) {
    if (imc < 18.5) return ["Bajo peso", "Aumenta tu ingesta calórica"];
    if (imc < 25) return ["Normal", "Buen trabajo, mantén tu estilo de vida"];
    if (imc < 30) return ["Sobrepeso", "Ejercicio y dieta equilibrada"];
    return ["Obesidad", "Consulta a un profesional"];
}

function actualizarHistorial() {
    listaHistorial.innerHTML = "";
    historial.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        listaHistorial.appendChild(li);
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value) / 100;

    const imc = (peso / (altura * altura)).toFixed(1);
    const [categoria, recomendacion] = calcularCategoria(imc);

    imcValor.textContent = imc;
    imcCategoria.textContent = categoria;
    imcRecomendacion.textContent = recomendacion;
    indicador.style.width = Math.min(imc * 3, 100) + "%";

    resultado.classList.remove("hidden");

    historial.unshift(`IMC: ${imc} (${categoria})`);
    historial = historial.slice(0, 5);

    localStorage.setItem("imcHistorial", JSON.stringify(historial));
    actualizarHistorial();
});

limpiarBtn.addEventListener("click", () => {
    historial = [];
    localStorage.removeItem("imcHistorial");
    actualizarHistorial();
});

actualizarHistorial();

import Tarifa from "./Tarifa.js";

const ingreso = document.querySelector("#fecha-ingreso");
const salida = document.querySelector("#fecha-salida");
const form = document.querySelector("#TarifaForm");
const div = document.querySelector("#resultado-div");
const ticketBtn = document.querySelector("#TicketPerdido-button");
const desgloseDiv = document.querySelector("#desglose-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fechaIngreso = ingreso.value.replace("T", " ");
  const fechaSalida = salida.value.replace("T", " ");
  const tarifa = new Tarifa();
  try {
    const resultado = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    div.innerHTML = `<p>Tarifa Total: $${Number(resultado.precioTotal).toFixed(2)}</p>`;

    let desgloseHTML = "<h2>Desglose por Día:</h2><ul>";
    resultado.desglosePorDia.forEach(dia => {
      desgloseHTML += `
        <li>
          <strong>Fecha:</strong> ${dia.fecha}<br>
          <strong>Horas Diurnas:</strong> ${dia.horasDiurnas} horas<br>
          <strong>Horas Nocturnas:</strong> ${dia.horasNocturnas} horas<br>
          <strong>Precio Antes de Tope:</strong> $${dia.precioAntesDeTope}<br>
          <strong>Precio con Tope:</strong> $${dia.precioConTope}<br><br>
        </li>
      `;
    });
    desgloseHTML += "</ul>";
    desgloseDiv.innerHTML = desgloseHTML;
  } catch (e) {
    div.innerHTML = `<p>Error: ${e.message}</p>`;
  }
});

ticketBtn.addEventListener("click", () => {
  const tarifa = new Tarifa();
  div.innerHTML = `<p>Tarifa por ticket perdido: $${tarifa.ticketPerdido().toFixed(2)}</p>`;
});

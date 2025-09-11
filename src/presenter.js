import Tarifa from "./Tarifa.js";

const ingreso = document.querySelector("#fecha-ingreso");
const salida = document.querySelector("#fecha-salida");
const form = document.querySelector("#TarifaForm");
const div = document.querySelector("#resultado-div");
const ticketBtn = document.querySelector("#TicketPerdido-button");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fechaIngreso = ingreso.value.replace("T", " ");
  const fechaSalida = salida.value.replace("T", " ");
  const tarifa = new Tarifa();
  try {
    const resultado = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    div.innerHTML = `<p>Tarifa: $${Number(resultado).toFixed(2)}</p>`;
  } catch (e) {
    div.innerHTML = `<p>Error: ${e.message}</p>`;
  }
});

ticketBtn.addEventListener("click", () => {
  const tarifa = new Tarifa();
  div.innerHTML = `<p>Tarifa por ticket perdido: $${tarifa.ticketPerdido().toFixed(2)}</p>`;
});

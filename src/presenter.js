import Tarifa from "./Tarifa.js";

const ingreso = document.querySelector("#fecha-ingreso");
const salida = document.querySelector("#fecha-salida");
const form = document.querySelector("#TarifaForm");
const div = document.querySelector("#resultado-div");
const ticketBtn = document.querySelector("#TicketPerdido-button");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fechaIngreso = new Date(ingreso.value);
  const fechaSalida = new Date(salida.value);
  if (isNaN(fechaIngreso.getTime()) || isNaN(fechaSalida.getTime())) {
    div.innerHTML = "<p>Error: Fechas inválidas</p>";
    return;
  }
  if(fechaIngreso.getTime() > fechaSalida.getTime()) {
    div.innerHTML = "<p>Error: La fecha de ingreso debe ser anterior a la de salida</p>";
    return;
  }
  const tarifa = new Tarifa();

  try {
    const resultado = tarifa.calcularHoras(fechaIngreso, fechaSalida);

    if (typeof resultado === 'number') {
      div.innerHTML = `<p>Tarifa total: Bs. ${resultado.toFixed(2)}</p>`;
    } else {
      div.innerHTML = `<p>Error: ${resultado}</p>`;  
    }
  } catch (e) {
    div.innerHTML = `<p>Error: ${e.message}</p>`;
  }
});

ticketBtn.addEventListener("click", () => {
  const tarifa = new Tarifa();
  div.innerHTML = `<p>Tarifa por ticket perdido: Bs. ${tarifa.ticketPerdido()}</p>`;
});

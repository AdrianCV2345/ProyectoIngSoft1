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
  const dateIngreso = new Date(fechaIngreso);
  const dateSalida = new Date(fechaSalida);
  if (dateIngreso >= dateSalida) {
    div.innerHTML = `<p>Error: La fecha y hora de ingreso debe ser anterior a la de salida.</p>`;
    return;
  }
  const tarifa = new Tarifa();
  try {
    const resultado = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    if (typeof resultado.total === "string") {
      div.innerHTML = `<p>Error: ${resultado.total}</p>`;
      return;
    }
    let detalleHtml = "<ul>";
    resultado.detalle.forEach((d) => {
      detalleHtml += `<li>Día ${d.dia}: $${d.precio.toFixed(2)}${
        d.tope ? " (tope aplicado)" : ""
      }</li>`;
    });
    detalleHtml += "</ul>";
    div.innerHTML = `${detalleHtml}<p>Total: $${resultado.total.toFixed(2)}</p>`;
  } catch (e) {
    div.innerHTML = `<p>Error: ${e.message}</p>`;
  }
});

ticketBtn.addEventListener("click", () => {
  const tarifa = new Tarifa();
  div.innerHTML = `<p>Tarifa por ticket perdido: $${tarifa.ticketPerdido()}</p>`;
});

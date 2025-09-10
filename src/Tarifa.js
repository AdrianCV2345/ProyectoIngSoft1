class Tarifa {
  calcularHoras(horaIngreso, horaSalida) {
    const [horaI, minutoI] = horaIngreso.split(":").map(Number);
    const [horaS, minutoS] = horaSalida.split(":").map(Number);

    let minutos = (horaS - horaI) * 60 + (minutoS - minutoI);
    if (minutos <= 0) minutos += 24 * 60;

    return Math.ceil(minutos / 60);
  }

}
export default Tarifa;

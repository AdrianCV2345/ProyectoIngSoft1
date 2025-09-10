class Tarifa {
    calcularHoras(fechaIngreso, fechaSalida) {
    const inicio = new Date(fechaIngreso.replace(" ", "T"));
    const fin = new Date(fechaSalida.replace(" ", "T"));

    if (isNaN(inicio) || isNaN(fin)) {
      throw new Error("Formato inválido. Usa 'YYYY-MM-DD HH:mm'");
    }

    const horaI = inicio.getHours(); 
    const minutoI = inicio.getMinutes(); 
    const horaS = fin.getHours(); 
    const minutoS = fin.getMinutes(); 

    let diffMs = fin - inicio;
    if (diffMs < 0) {
      throw new Error("La fecha de salida no puede ser antes que la de ingreso");
    }

    let minutos = diffMs / (1000 * 60);
    return Math.ceil(minutos / 60); 
  }

  calcularTarifaBaseDiurna(horas) {
    const tarifaPorHora = 10;
    return Math.round(horas * tarifaPorHora * 100) / 100;
  }

  esHorarioNocturno(fecha) {
    const h = fecha.getHours();
    return (h >= 22 || h < 6); 
  }

  calcularTarifaNocturna(horas) {
    const tarifaPorHoraNocturna = 6;
    return Math.round(horas * tarifaPorHoraNocturna * 100) / 100;
  }
   
  
  

}
export default Tarifa;

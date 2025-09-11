class Tarifa {
   calcularHoras(fechaIngreso, fechaSalida) {
    const inicio = new Date(fechaIngreso);
    const fin = new Date(fechaSalida);
    if (inicio.getTime() === fin.getTime()) {
      return "Fecha y hora invalida";  
    }
    if (fin <= inicio) {
      fin.setDate(fin.getDate() + 1); 
    }
    let precioTotal = 0;
    let currentDayStart = new Date(inicio);

    while (currentDayStart < fin) {
      let currentDayEnd = this.getEndOfDay(currentDayStart);
      if (currentDayEnd > fin) {
        currentDayEnd = fin;
      }
      let precioDia = this.calcularPrecioPorDia(currentDayStart, currentDayEnd);
      precioTotal += precioDia;
      currentDayStart.setDate(currentDayStart.getDate() + 1);
      currentDayStart.setHours(0, 0, 0, 0);  
    }
    return parseFloat(precioTotal.toFixed(2));
  }

  getEndOfDay(date) {
    let endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999); 
    return endOfDay;
  }
  calcularPrecioPorDia(start, end) {
    const { horasDiurnas, horasNocturnas } = this.contarHoras(start, end);
    let precioDia = this.calcularTarifaBaseDiurna(horasDiurnas) + this.calcularTarifaNocturna(horasNocturnas);
    if (precioDia > 50) {
      precioDia = 50;
    }
    return precioDia;
  }
  contarHoras(start, end) {
    let minutosDiurnos = 0;
    let minutosNocturnos = 0;
    for (let t = new Date(start); t < end; t.setMinutes(t.getMinutes() + 1)) {
      if (this.esHorarioNocturno(t)) {
        minutosNocturnos++;
      } else {
        minutosDiurnos++;
      }
    }
    const horasDiurnas = Math.ceil(minutosDiurnos / 60);
    const horasNocturnas = Math.ceil(minutosNocturnos / 60);
    return { horasDiurnas, horasNocturnas };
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
    return Math.round(horas * 6 * 100) / 100;
  }
  ticketPerdido(){
    return 80;
  }
  
}

export default Tarifa;

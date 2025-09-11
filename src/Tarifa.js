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
    let minutosDiurnos = 0;
    let minutosNocturnos = 0;
    let precio = 0;
    for (let t = new Date(inicio); t < fin; t.setMinutes(t.getMinutes() + 1)) {
      if (this.esHorarioNocturno(t)) {
        minutosNocturnos++;
      } else {
        minutosDiurnos++;
      }
    }
    const horasDiurnas = Math.ceil(minutosDiurnos / 60);
    const horasNocturnas = Math.ceil(minutosNocturnos / 60);
    precio = this.calcularTarifaBaseDiurna(horasDiurnas) + this.calcularTarifaNocturna(horasNocturnas);
    if (precio > 50 && inicio.getDate() !== fin.getDate()) {
      precio = 50;  
    }
        if (precio >= 50) {
      let diasAdicionales = Math.floor((fin - inicio) / (1000 * 60 * 60 * 24)); 
      precio = 50 + (diasAdicionales * 50); 
    }
    if (precio === 0) {
      return "Fecha y hora invalida";
    }
    return parseFloat(precio.toFixed(2));  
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

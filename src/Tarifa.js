class Tarifa {
  calcularHoras(fechaIngreso, fechaSalida) {
    const inicio = new Date(fechaIngreso);
    const fin = new Date(fechaSalida);
    if (fin <= inicio) {
      fin.setDate(fin.getDate() + 1); 
    }
    let minutosDiurnos = 0;
    let minutosNocturnos = 0;
    for (let t = new Date(inicio); t < fin; t.setMinutes(t.getMinutes() + 1)) {
      const hora = t.getHours();  
      const minuto = t.getMinutes();  
      if (this.esHorarioNocturno(t)) {
        minutosNocturnos++;
      } else {
        minutosDiurnos++;
      }
    }
    const horasDiurnas = Math.ceil(minutosDiurnos / 60);
    const horasNocturnas = Math.ceil(minutosNocturnos / 60);
    let precio = this.calcularTarifaBaseDiurna(horasDiurnas) + this.calcularTarifaNocturna(horasNocturnas);
    if(precio > 50){
      precio = 50;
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
    const tarifaPorHoraNocturna = 6;
    return Math.round(horas * tarifaPorHoraNocturna * 100) / 100;
  }
}

export default Tarifa;

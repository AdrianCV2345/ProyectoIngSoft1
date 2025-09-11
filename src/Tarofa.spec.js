import Tarifa from './Tarifa.js';

describe('Tarifa', () => {
  const tarifa = new Tarifa();

 /* it('debería contar las horas completas entre 10:00 y 12:00', () => {
    expect(tarifa.calcularHoras('2025-09-10 10:00', '2025-09-10 12:00')).toBe(2);
  });

  it('Debería calcular 1 hora cuando la diferencia es exacta', () => {
    expect(tarifa.calcularHoras('2025-09-10 21:30', '2025-09-10 22:30')).toBe(1);
  });

  it('Debería calcular redondeando hacia arriba cuando hay minutos', () => {
    expect(tarifa.calcularHoras('2025-09-10 21:30', '2025-09-10 22:45')).toBe(2);
  });
  it('Debería calcular 720 horas en un mes exacto', () => {
    expect(tarifa.calcularHoras('2025-09-10 21:30', '2025-10-10 21:30')).toBe(720);
  });*/

  it('Debería calcular el precio con la tarifa base sin importar la hora', () => {
    expect(tarifa.calcularTarifaBaseDiurna(5)).toBeCloseTo(50.00);
  });

  it('Debería calcular el precio con la tarifa base sin importar la hora (duplicado)', () => {
    expect(tarifa.calcularTarifaBaseDiurna(5)).toBeCloseTo(50.00);
  });

  test('21:59 no es nocturno', () => {
    expect(tarifa.esHorarioNocturno(new Date('2025-09-10T21:59'))).toBe(false);
  });

  it('22:00 es nocturno (límite inferior incluido)', () => {
    expect(tarifa.esHorarioNocturno(new Date('2025-09-10T22:00'))).toBe(true);
  });

  it('05:59 es nocturno (límite superior - 1 min)', () => {
    expect(tarifa.esHorarioNocturno(new Date('2025-09-11T05:59'))).toBe(true);
  });

  it('06:00 NO es nocturno (límite superior excluido)', () => {
    expect(tarifa.esHorarioNocturno(new Date('2025-09-11T06:00'))).toBe(false);
  });

  it('14:30 no es nocturno (pleno día)', () => {
    expect(tarifa.esHorarioNocturno(new Date('2025-09-11T14:30'))).toBe(false);
  });

  it('Debería calcular el precio con la tarifa nocturna', () => {
    expect(tarifa.calcularTarifaNocturna(5)).toBeCloseTo(30.00);
  });


  test('Debería manejar correctamente el caso cuando la hora de salida es antes de la de ingreso', () => {
    const fechaIngreso = '2025-09-01T23:30:00';
    const fechaSalida = '2025-09-02T01:00:00';
    const precio = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(precio).toBe(12); 
  });

  test('Debería calcular el precio correctamente para un periodo diurno', () => {
    const fechaIngreso = '2025-09-01T08:00:00';  
    const fechaSalida = '2025-09-01T12:00:00';  
    const precio = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(precio).toBe(40);  
  });

  test('Debería calcular el precio correctamente para un periodo nocturno', () => {
    const fechaIngreso = '2025-09-01T23:00:00';
    const fechaSalida = '2025-09-02T01:00:00';  

    const precio = tarifa.calcularHoras(fechaIngreso, fechaSalida);

    expect(precio).toBe(12);  
  });

  test('Debería calcular el precio correctamente para un periodo mixto (diurno y nocturno)', () => {
    const fechaIngreso = '2025-09-01T18:00:00';  
    const fechaSalida = '2025-09-01T23:30:00'; 

    const precio = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(precio).toBe(50); ///Resultado 52 pero con el limite lo volvi a 50   
  });

  test('Debería calcular el precio correctamente cuando la hora de salida es al día siguiente', () => {
    const fechaIngreso = '2025-09-01T23:30:00';  
    const fechaSalida = '2025-09-02T01:30:00'; 

    const precio = tarifa.calcularHoras(fechaIngreso, fechaSalida);

    expect(precio).toBe(18); 
  });

  it('Debería calcular la tarifa correctamente para 1 hora exacta', () => {
    const fechaIngreso = '2025-09-01T10:00:00'; 
    const fechaSalida = '2025-09-01T11:00:00';  
    const precio = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(precio).toBe(10); 
  });

    it('Debe calcular la tarifa correctamente cuando la hora de ingreso y salida son el mismo día', () => {
    const fechaIngreso = '2025-09-10 22:00';
    const fechaSalida = '2025-09-10 23:59';
    const total = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(total).toBe(12);  
  });

  it('Debe manejar la fecha de salida posterior correctamente', () => {
    const fechaIngreso = '2025-09-10 22:00';
    const fechaSalida = '2025-09-11 02:00';
    const total = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(total).toBe(24);  
  });
  it('Debe aplicar el tope máximo de Bs 50 cuando las horas diurnas y nocturnas exceden el límite', () => {
    const fechaIngreso = '2025-09-10 08:00';
    const fechaSalida = '2025-09-11 18:00';  
    const total = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(total).toBe(100);///resultado 50 pero con la nueva funcionalidad 100  
  });

  it("Deberia mostrar ticket perdido",()=>{
  expect(tarifa.ticketPerdido()).toBe(80);
  });

  it("deberia mostrar error cuando ponemos una hora mal", ()=>{
    const fechaIngreso = '2025-09-10 08:00';
    const fechaSalida = '2025-09-11 25:00';  
    const total = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(total).toBe(0);  
  });

  it("Deberia mostrar error cuando ingreso lo mismo en ingreso y salida", ()=>{
   const fechaIngreso = '2025-09-10 08:00';
    const fechaSalida = '2025-09-10 08:00';  
    const total = tarifa.calcularHoras(fechaIngreso, fechaSalida);
    expect(total).toBe("Fecha y hora invalida"); 
  });
   
  it("debería calcular correctamente la tarifa para más de un día, sumando el precio adicional", () => {
    const precio = tarifa.calcularHoras("2025-09-10 10:00", "2025-09-12 10:00");
    expect(precio).toBe(150); 
  });

  it("debería calcular correctamente la tarifa si el periodo incluye varias horas diurnas y nocturnas", () => {
    const precio = tarifa.calcularHoras("2025-09-10 08:00", "2025-09-11 08:00");
    expect(precio).toBe(100);
  });

  it("debería devolver 'Fecha y hora invalida' si las fechas de entrada y salida son iguales", () => {
    const precio = tarifa.calcularHoras("2025-09-10 10:00", "2025-09-10 10:00");
    expect(precio).toBe("Fecha y hora invalida");
  });
    it("debería calcular correctamente la tarifa si el periodo incluye varias horas diurnas y nocturnas", () => {
    const precio = tarifa.calcularHoras("2025-09-10 18:00", "2025-09-11 03:00");
    expect(precio).toBe(68);
  });
   it("debería calcular correctamente la tarifa si el periodo incluye varias horas diurnas y nocturnas", () => {
    const precio = tarifa.calcularHoras("2025-09-10 15:00", "2025-09-11 03:00");
    expect(precio).toBe(68);
  });
});

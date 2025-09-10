import Tarifa from "./Tarifa.js";

describe("Tarifa", () => {
    const tarifa = new Tarifa();

  it("debería contar las horas completas entre 10:00 y 12:00", () => {
    expect(
      tarifa.calcularHoras("10:00", "12:00", "2025-09-10 10:00", "2025-09-10 12:00")
    ).toBe(2);
  });

  it("Debería calcular 1 hora cuando la diferencia es exacta", () => {
    expect(
      tarifa.calcularHoras("21:30", "22:30", "2025-09-10 21:30", "2025-09-10 22:30")
    ).toBe(1);
  });

  it("Debería calcular redondeando hacia arriba cuando hay minutos", () => {
    expect(
      tarifa.calcularHoras("21:30", "22:45", "2025-09-10 21:30", "2025-09-10 22:45")
    ).toBe(2);
  });
  it("Debería calcular 720 horas en un mes exacto", () => {
    expect(
      tarifa.calcularHoras("21:30", "21:30", "2025-09-10 21:30", "2025-10-10 21:30")
    ).toBe(720);
  });

  it("Deberia calcular el precio con la tarifa base sin importar la hora", () => {
    expect(tarifa.calcularTarifaBaseDiurna(5)).toBeCloseTo(50.00);
  });

  it("Deberia calcular el precio con la tarifa base sin importar la hora", () => {
    expect(tarifa.calcularTarifaBaseDiurna(5)).toBeCloseTo(50.00);
  });
    test("21:59 no es nocturno", () => {
    expect(tarifa.esHorarioNocturno(new Date("2025-09-10T21:59"))).toBe(false);
  });

  it("22:00 es nocturno (límite inferior incluido)", () => {
    expect(tarifa.esHorarioNocturno(new Date("2025-09-10T22:00"))).toBe(true);
  });

  it("05:59 es nocturno (límite superior - 1 min)", () => {
    expect(tarifa.esHorarioNocturno(new Date("2025-09-11T05:59"))).toBe(true);
  });

  it("06:00 NO es nocturno (límite superior excluido)", () => {
    expect(tarifa.esHorarioNocturno(new Date("2025-09-11T06:00"))).toBe(false);
  });

  it("14:30 no es nocturno (pleno día)", () => {
    expect(tarifa.esHorarioNocturno(new Date("2025-09-11T14:30"))).toBe(false);
  });

  it("Deberia calcular el precio con la tarifa nocturna", () => {
    expect(tarifa.calcularTarifaNocturna(5)).toBeCloseTo(30.00);
  });

  });
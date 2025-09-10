import Tarifa from "./Tarifa.js";

describe("Tarifa", () => {

  it("debería contar las horas completas entre 10:00 y 12:00", () => {
    const tarifa = new Tarifa();
    expect(tarifa.calcularHoras("10:00", "12:00")).toBe(2);
  });

});
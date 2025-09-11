### PASOS DE TDD PARA LA TARIFA DEL PARQUEO
Ingresar hora de entrada.///
Ingresar hora de salida.///
Ingresar fecha de entrada.///
Ingresar fecha de salida.///
Calcular duración total en minutos y luego convertirlo a horas///.
Validar que la hora de salida sea igual o posterior a la hora de entrada.///
Validar que la fecha de salida sea igual o posterior a la hora de entrada.///
Convertir duración en horas cobrables redondeando hacia arriba.///
Calcular precio base usando Bs 10/hora.///
Mostrar subtotal en pantalla.
Redondear monto a 2 decimales.///
Detectar si la estadía incluye tramo nocturno (22:00–06:00).//
Calcular tarifa de tramo nocturno (Bs 6/hora).///
Calcular tarifa de tramo diurno (Bs 10/hora).///
Dividir y mostrar subtotales diurno/nocturno.///
Calcular subtotal por cada día calendario de la estadía.////////////////////////
Aplicar tope máximo diario de Bs 50.00.///
Mostrar desglose de cada día antes del tope.
Mostrar desglose de cada día después del tope.
Sumar subtotales diarios para total global.
Validar formato de entrada de horas (ejemplo: “25:00” inválido).///
Permitir caso especial entrada = salida (duración 0, total Bs 0.00).///
Indicar si el ticket fue perdido (entrada del usuario).///
Si ticket perdido, aplicar monto fijo de Bs 80.00.///
Ignorar cálculo normal en caso de ticket perdido.///
Mostrar mensaje claro de error cuando hay entradas inválidas.
Mostrar desglose final con: subtotal base, descuentos/topes, total.
Botón “Calcular” para ejecutar el cálculo.
Permitir presionar Enter como atajo de cálculo.
Validar que el monto siempre se muestre en formato monetario (Bs XX.XX).
Probar cálculo simple: 1h diurna = Bs 10.00.
Probar cálculo simple: 1h nocturna = Bs 6.00.
Probar cruce parcial: 21:30–22:30 (parte día, parte noche).
Probar cruce de medianoche: 23:00–01:00.
Probar día completo de 24h, debe aplicar el tope Bs 50.00.
Probar estadía de 2 días (con tope por cada día).
Mostrar totales acumulados en pantalla.
Manejar ingreso en un día y salida dos días después con varios topes.
Evitar resultados negativos en cualquier escenario.
Mostrar siempre “Total a pagar: Bs XX.XX” con claridad.
Asegurar que todos los cálculos pasen por redondeo monetario.
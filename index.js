const { addDays, format } = require("date-fns");
const { Envio } = require("./models/Envio");

const PESO_LB = 6;
const DISTANCIA_KM = 55;

const envio = new Envio(1, PESO_LB, DISTANCIA_KM);

const costos = envio.calcularCostoTotal();
const diasEntrega = envio.calcularDiasEntrega();
const fechaEntrega = addDays(new Date(), diasEntrega);

console.log(`Costo base: L${costos.costoBase.toFixed(2)}`);
console.log(`Recargo por peso: L${costos.recargoPeso.toFixed(2)}`);
console.log(`Recargo por distancia: L${costos.recargoDistancia.toFixed(2)}`);
console.log(`Costo total: L${costos.total.toFixed(2)}`);
console.log(`Fecha estimada de entrega: ${format(fechaEntrega, "yyyy-MM-dd")}`);

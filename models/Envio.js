const { Paquete } = require("./Paquete");

class Envio extends Paquete {
  constructor(id, pesoLb, distanciaKm) {
    super(id, pesoLb, distanciaKm);

    this.costoBase = 50;
    this.limitePeso = 5;
    this.recargoPorLb = 20;
    this.limiteDistancia = 50;
    this.recargoPorKm = 10;
  }

  calcularRecargoPeso() {
    if (this.pesoLb > this.limitePeso) {
      const excedente = this.pesoLb - this.limitePeso;
      return excedente * this.recargoPorLb;
    }
    return 0;
  }

  calcularRecargoDistancia() {
    if (this.distanciaKm > this.limiteDistancia) {
      const excedente = this.distanciaKm - this.limiteDistancia;
      return excedente * this.recargoPorKm;
    }
    return 0;
  }

  calcularCostoTotal() {
    const recargoPeso = this.calcularRecargoPeso();
    const recargoDistancia = this.calcularRecargoDistancia();

    return {
      costoBase: this.costoBase,
      recargoPeso,
      recargoDistancia,
      total: this.costoBase + recargoPeso + recargoDistancia
    };
  }

  calcularDiasEntrega() {
    const diasProcesamiento = 2;
    const diasTransporte = Math.ceil(this.distanciaKm / 100);
    return diasProcesamiento + diasTransporte;
  }
}

module.exports = { Envio };

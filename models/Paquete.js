class Paquete {
  id;
  pesoLb;
  distanciaKm;

  constructor(id, pesoLb, distanciaKm) {
    this.id = id;
    this.pesoLb = pesoLb;
    this.distanciaKm = distanciaKm;
  }
}

module.exports = { Paquete };

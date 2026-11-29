class bilet {
  static #boshOrindiq = 4;


  constructor(name, narx, packed) {
    this.name = name;
    this.narx = narx;
    this.packed = packed;
  }

  sotibOlish() {
    if(bilet.#boshOrindiq > 0) {
     bilet.#boshOrindiq --
     console.log(`${this.name} tabriklimiz \n qolgan joy ${bilet.#boshOrindiq} `)
    } else {
      console.log("joy tugadi keyingi safar keling");
    }
  }
}
module.exports = bilet;

class Cow {
  static #NAMES = [
    "Anu", "Arpa", "Essi", "Heluna", "Hely",
    "Hento", "Hilke", "Hilsu", "Hymy", "Ihq", "Ilme", "Ilo",
    "Jaana", "Jami", "Jatta", "Laku", "Liekki",
    "Mainikki", "Mella", "Mimmi", "Naatti",
    "Nina", "Nyytti", "Papu", "Pullukka", "Pulu",
    "Rima", "Soma", "Sylkki", "Valpu", "Virpi"
  ];

  #name;
  #capacity;
  #amount;

  constructor(name) {
    this.#name = name || Cow.#NAMES[Math.floor(Math.random() * Cow.#NAMES.length)];
    this.#capacity = Math.floor(Math.random() * 26) + 15; // 15-40
    this.#amount = 0;
  }

  getName() {
    return this.#name;
  }

  getCapacity() {
    return this.#capacity;
  }

  getAmount() {
    return this.#amount;
  }

  liveHour() {
    const growth = Math.random() * 1.3 + 0.7; // 0.7-2.0
    this.#amount = Math.min(this.#amount + growth, this.#capacity);
  }

  milk() {
    const milked = this.#amount;
    this.#amount = 0;
    return milked;
  }

  print() {
    return `${this.#name} ${(Math.ceil(this.#amount * 10) / 10).toFixed(1)}/${(Math.ceil(this.#capacity * 10) / 10).toFixed(1)}`;
  }
}

module.exports = Cow;

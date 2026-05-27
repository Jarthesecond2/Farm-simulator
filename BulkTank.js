class BulkTank {
  #capacity;
  #volume;

  constructor(capacity = 2000) {
    this.#capacity = capacity;
    this.#volume = 0;
  }

  getCapacity() {
    return this.#capacity;
  }

  getVolume() {
    return this.#volume;
  }

  howMuchFreeSpace() {
    return this.#capacity - this.#volume;
  }

  addToTank(amount) {
    const freeSpace = this.howMuchFreeSpace();
    const toAdd = Math.min(amount, freeSpace);
    this.#volume += toAdd;
  }

  getFromTank(amount) {
    const toGet = Math.min(amount, this.#volume);
    this.#volume -= toGet;
    return toGet;
  }

  print() {
    const volume = Math.ceil(this.#volume * 10) / 10;
    const capacity = Math.ceil(this.#capacity * 10) / 10;
    return `${volume.toFixed(1)}/${capacity.toFixed(1)}`;
  }
}

module.exports = BulkTank;

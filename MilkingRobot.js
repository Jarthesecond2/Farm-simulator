class MilkingRobot {
  #bulkTank;

  constructor() {
    this.#bulkTank = null;
  }

  getBulkTank() {
    return this.#bulkTank;
  }

  setBulkTank(tank) {
    this.#bulkTank = tank;
  }

  milk(milkable) {
    if (!this.#bulkTank) {
      throw new Error("The MilkingRobot hasn't been installed");
    }
    const milked = milkable.milk();
    this.#bulkTank.addToTank(milked);
  }
}

module.exports = MilkingRobot;

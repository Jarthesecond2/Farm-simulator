class Farm {
  #owner;
  #barn;
  #cows;

  constructor(owner, barn) {
    this.#owner = owner;
    this.#barn = barn;
    this.#cows = [];
  }

  getOwner() {
    return this.#owner;
  }

  addCow(cow) {
    this.#cows.push(cow);
  }

  liveHour() {
    for (const cow of this.#cows) {
      cow.liveHour();
    }
  }

  manageCows() {
    this.#barn.takeCareOf(this.#cows);
  }

  installMilkingRobot(robot) {
    this.#barn.installMilkingRobot(robot);
  }

  print() {
    let result = `Farm owner: ${this.#owner}\n`;
    result += `${this.#barn.print()}\n`;
    result += "Animals:\n";
    for (const cow of this.#cows) {
      result += `\t${cow.print()}\n`;
    }
    return result;
  }
}

module.exports = Farm;

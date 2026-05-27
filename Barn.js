class Barn {
  #tank;
  #robot;

  constructor(tank) {
    this.#tank = tank;
    this.#robot = null;
  }

  getBulkTank() {
    return this.#tank;
  }

  installMilkingRobot(robot) {
    this.#robot = robot;
    robot.setBulkTank(this.#tank);
  }

  takeCareOf(cows) {
    if (!this.#robot) {
      throw new Error("No milking robot installed");
    }
    if (Array.isArray(cows)) {
      for (const cow of cows) {
        this.#robot.milk(cow);
      }
    } else {
      this.#robot.milk(cows);
    }
  }

  print() {
    return `Barn bulk tank: ${this.#tank.print()}`;
  }
}

module.exports = Barn;

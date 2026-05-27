const BulkTank = require("./farmsimulator/BulkTank");
const Cow = require("./farmsimulator/Cow");
const MilkingRobot = require("./farmsimulator/MilkingRobot");

// 1) Show error when tank not installed
try {
  const milkingRobot = new MilkingRobot();
  const cow = new Cow();
  milkingRobot.milk(cow);
} catch (e) {
  console.error(e.message); // "The MilkingRobot hasn't been installed"
}

console.log("");

const milkingRobot = new MilkingRobot();
const cow = new Cow();
const tank = new BulkTank();
milkingRobot.setBulkTank(tank);

console.log("Bulk tank: " + tank.print());

for (let i = 0; i < 2; i++) {
  console.log(cow.print());
  console.log("Living..");
  for (let j = 0; j < 5; j++) {
    cow.liveHour();
  }
  console.log(cow.print());

  console.log("Milking...");
  milkingRobot.milk(cow);
  console.log("Bulk tank: " + tank.print());
  console.log("");
}

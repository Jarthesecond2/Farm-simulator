const BulkTank = require("./farmsimulator/BulkTank");
const Cow = require("./farmsimulator/Cow");
const MilkingRobot = require("./farmsimulator/MilkingRobot");
const Barn = require("./farmsimulator/Barn");

// Create barn
const barn = new Barn(new BulkTank());
console.log("Barn: " + barn.print());

// Install robot
const robot = new MilkingRobot();
barn.installMilkingRobot(robot);

// One cow
const ammu = new Cow();
ammu.liveHour();
ammu.liveHour();

// Milk single cow
barn.takeCareOf(ammu);
console.log("Barn: " + barn.print());

// Create list, feed and milk all
const cowList = [ammu, new Cow()];
for (const cow of cowList) {
  cow.liveHour();
  cow.liveHour();
}

// Milk all
barn.takeCareOf(cowList);

console.log("Barn: " + barn.print());

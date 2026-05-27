const BulkTank = require("./farmsimulator/BulkTank");
const Cow = require("./farmsimulator/Cow");
const MilkingRobot = require("./farmsimulator/MilkingRobot");
const Barn = require("./farmsimulator/Barn");
const Farm = require("./farmsimulator/Farm");

// 1) Empty herd
let farm = new Farm("Esko", new Barn(new BulkTank()));
console.log(farm.print());
console.log("");
console.log(farm.getOwner() + " is a tough guy!");
console.log("");

// 2) Three cows, print immediately
farm = new Farm("Esko", new Barn(new BulkTank()));
farm.addCow(new Cow());
farm.addCow(new Cow());
farm.addCow(new Cow());
console.log(farm.print());
console.log("");

// 3) Let them live a couple hours then print
farm = new Farm("Esko", new Barn(new BulkTank()));
farm.addCow(new Cow());
farm.addCow(new Cow());
farm.addCow(new Cow());
farm.liveHour();
farm.liveHour();
console.log(farm.print());
console.log("");

// 4) Install robot, let cows live, then milk (manageCows)
farm = new Farm("Esko", new Barn(new BulkTank()));
const robot = new MilkingRobot();
farm.installMilkingRobot(robot);
farm.addCow(new Cow());
farm.addCow(new Cow());
farm.addCow(new Cow());
farm.liveHour();
farm.liveHour();
farm.manageCows();
console.log(farm.print());

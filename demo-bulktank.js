const BulkTank = require("./farmsimulator/BulkTank");

const tank = new BulkTank();
tank.getFromTank(100);
tank.addToTank(25);
tank.getFromTank(5);
console.log(tank.print());

const tank2 = new BulkTank(50);
tank2.addToTank(100);
console.log(tank2.print());

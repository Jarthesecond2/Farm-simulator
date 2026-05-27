const Cow = require('./farmsimulator/Cow');

const cow = new Cow();
console.log(cow.print());

cow.liveHour();
cow.liveHour();
cow.liveHour();
cow.liveHour();
console.log(cow.print());

cow.milk();
console.log(cow.print());
console.log();

const cow1 = new Cow("Ammu");
console.log(cow1.print());
cow1.liveHour();
cow1.liveHour();
console.log(cow1.print());
cow1.milk();
console.log(cow1.print());

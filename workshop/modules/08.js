// // 1. Export one file, import into another

// import { add } from "./08helper.js";

// // ./ means in the same folder

// // <script type="module" src="main.js"></script>
//     // only calls the main script then loads 
//     // the helper script by iteslf

// console.log(add(2,3)); // 5

// // 2. Named and default exports

// import double, { add, TAX_RATE } from "./08helper.js";

// // match the function name from the helper
// // can either be contained or not contained in curly braces

// console.log(add(2, 3));
// console.log(double(4));
// console.log(TAX_RATE);

// 3. Rename or group imports
import { add as plus } from "./08helper.js"; // different name
import * as math from "./08helper.js"; // collects named imports to an OBJECT

console.log(plus(1,2));
console.log(math.add(10, 20));
console.log(math.double(5));

// 4. Modules have their own scope

import { addPoint, getScore } from "./08helper.js";

addPoint();
addPoint();
console.log(getScore());
console.log(typeof score);

// 5. Practice: export from one file, import  in another

// Import addTax (the default export) and formatPeso (a named export)
// from "./prices.js" here.

import addTax, { formatPeso } from "./08helper.js";
// default functions are placed outside

console.log(formatPeso(addTax(100)));

// modules needs a server at the end of the day so if the web is to be published online
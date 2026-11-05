// BUILD THE BOARD

// ORDERED GROUP; ARRAY
// const snacks = ["turon", "taho", "banana cue"];

// console.log(snacks);
// console.log(snacks[0]);
// console.log(snacks[2]);
// console.log(snacks.length);
// console.log(snacks[snacks.length - 1]);
// console.log(snacks[3]); // undefined

// const snacks = ["turon", "taho"];

// snacks.push("kwek-kwek");
// snacks[1] = "fishball"; // replaced taho even if const snacks
// // if snacks ends up being initiated again as const snacks, error comes in

// console.log(snacks);
// console.log(snacks.length); // kwek-kwek added
// console.log(snacks.includes("taho")); // checks if taho is within

// REPEAT
// const snacks = ["turon", "taho", "banana cue"];

// for (const snack of snacks) {
//     console.log(`I would try ${snack}`);
// }


// // COUNT FOR CLASSIUC LOOP
// for(let i = 0; i < 3; i++) {
//     console.log(`Question ${i + 1}`);
// }

// STORE NAMED VALUES IN OBJECT
// const prices = { taho: 25, turon: 20 };

// // names called keys with values -- properties (i.e. taho: 25 -- key: value)

// console.log(prices.taho); // 25
// console.log(prices["turon"]); // 20

// prices.taho = 30;
// prices.fishball = 1; // adds into the array as a new property with the assigned value
// console.log(prices); // outputs the array

// console.log(prices.kewkKwek); // undefined since no value stored in the key but mainly because its not an existing property


// ARRAYS OF OBJECTS
// const order = [
//     { name: "Taho", price: 25, quantity: 2 },
//     { name: "Turon", price: 20, quantity: 3},
// ];

// for (const item of order) {
//     console.log(`${item.name}: ${item.price * item.quantity}`);
// }

// PRACTICE : total a merienda order

// const order = [
//     { name: "Taho", price: 25, quantity: 2 },
//     { name: "Turon", price: 20, quantity: 3 },
//     { name: "Banana cue", price: 30, quantity: 1 },
// ];

// let total = 0;

// for (const item of order) {
//     let cost = item.price * item.quantity;
//     console.log(`${item.quantity} x ${item.name} = ${cost}`);
//     total += cost;

// }

// console.log(`Total: ${total}`);


// MAKING ELEMENTS WITH JS
const menu = document.querySelector("#menu");
const snacks = ["turon", "taho", "banana cue"];

for (const snack of snacks) {
    const item = document.createElement("li"); // makes new content
    item.textContent = snack; // sets what the text will show
    item.className = "snack"; // sets attribute for styling in CSS
    item.dataset.snack = snack; // place to keep own info on an element
    menu.append(item); 
}

console.log(`Items on the menu: ${menu.children.length}`);
console.log(menu.children[0]);

// PRACTICE : button for each cluster

const clusters = ["Events", "Marketing", "eServices"];

const toolbar = document.querySelector("#toolbar");

// For each cluster, create a <button> with the class "chip"
// put the cluster's name inside it, and add it to the toolbar.

for(const cluster of clusters) {
    const b = document.createElement("button");
    b.textContent = cluster;
    b.className = "chip";
    b.dataset.cluster = cluster;
    toolbar.append(b);
}






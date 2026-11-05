// CLEAN TEXT WITH METHODS

const answer = " FAST ";
const clean = answer.trim().toLowerCase();

console.log(clean); // removes spaces from both sides.converts to lowercase
console.log(clean.length);
console.log(answer.length);
console.log(clean.toUpperCase()); // converts to uppercase
console.log("banana cue".includes("cue")); // verifies a string part if present (boolean)


// COMPARE VALUES
console.log(3 === 3);
console.log("3" === 3); // === retains types
console.log("fast" !== "slow"); // !== retains types
console.log(5 > 2, 5 >= 5, 2 < 1, 2 <= 2); // multiple booleans
console.log("3" == 3); // == or != converts types 
console.log("3" != 2);

// CHOOSE WHICH BLOCK RUNS
const weather = "rainy";

if (weather === "sunny") {
    console.log("Bring sunglasses.");
} else if (weather === "rainy") {
    console.log("Bring an umbrella.");
} else {
    console.log("Check outside before leaving.");
}

// similar to Java syntax and conventions

// COMBINE CONDITIONS
const age = 19;
const hasStudentId = true;

console.log(age >= 18 && hasStudentId);
console.log(age < 12 || age >= 60);
console.log(!hasStudentId);

// PRACTICE : Movie Ticket

// age given
// id given
let price; 

/* 
Kids under 12 and seniors 60 or older pay 120
Everyone else witha student ID pays 180
Everyone else pays 250
*/

if (age < 12 || age >= 60) {
    price = 120;
} else if (hasStudentId === true) {
    price = 180;
} else {
    price = 250;
}

console.log(`Ticket: ${price}`);

// TRUTHY, FALSY, AND FALLBACKS

// falsy : false, 0, "" (empty string), null, undefined, NaN -- else truthy

console.log("" || "Player");
console.log("Bea" || "Player");
console.log(null || "normal");

// const answer2 = prompt("Your name?") || "";  // will input a falsy syntax if both false
const answer2 = "test";
console.log(`Cleaned: "${answer2}"`);

// PRACTICE : clean up an answer

// let answer3 = prompt("Do you like taho? (yes/no)") || ""; 
let answer3 = "yEs               " || ""; 
const ca3 = answer3.trim().toLowerCase();
if (ca3 === "yes") {
    console.log("Great choice!");
} else if (ca3 === "no") {
    console.log("More for me!");
} else {
    console.log("PLease answer yes or no.");
}

// REPEAT WITH WHILE
let countdown = 3;

while (countdown > 0) {
    console.log(countdown);
    countdown -= 1;
}

console.log("Go!");



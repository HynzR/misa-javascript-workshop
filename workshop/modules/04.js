// DEFINE; CALL FN

function sayHello() {
    console.log("Hello!");
}

sayHello();
sayHello();

// GIVE FN INPUT
function greet(playerName) {
    console.log(`Hi, ${playerName}`);
}

greet("Alex");
greet("Sam");

// RETURN A RESULT
function double(number) {
    return number * 2;
}

const doubled = double(3);
console.log(doubled);
console.log(double(10) + 1);

function add(a, b) {
    a + b;
}

console.log(add(2,3)); // no indicated return thus undefined

// RETURN EARLY
function describeScore(score) {
    if (score < 0) {
        return "That can't be right";
    } 
    if (score >= 20) {
        return "Amazing";
    }
    return "Keep going";
}

console.log(describeScore(-1));
console.log(describeScore(25));
console.log(describeScore(8));

// ARROW FUNCTIONS

const double2 = (number) => number * 2;

const cheer = (playerName) => {
    console.log(`Go, ${playerName}!`);
};

console.log(double2(4));
cheer("Bea");

// PICK SOMETHING RANDOM

console.log(Math.random()); // as is it won't reach 1 but when multiplied to > 1 that will be the new limit 

const roll = Math.floor(Math.random() * 6) + 1;
console.log(`You rolled ${roll}`);

const snacks = ["turon", "taho", "banana cue"];
const index = Math.floor(Math.random() * snacks.length); 
console.log(`Random index ${index}: ${snacks[index]}`);

// PRACTICE: pick a random snack
const snacks2 =  ["turon", "taho", "banana cue", "kwek-kwek"];

function randomItem(items) {
    const index = Math.floor(Math.random() * items.length);
    return items[index];
}

console.log(`Today's snack: ${randomItem(snacks2)}`); 

// TIMERS

console.log("Start");

setTimeout(() => {
    console.log("One second later");
}, 1000); // calls fn after some time -- setTimeout(fn, ms);

let ticks = 0;
const timer = setInterval(() => { // setInterval(fn, ms); calls fn after ms time
    ticks += 1;
    console.log(`Tick ${ticks}`);
    if (ticks === 3) {
        clearInterval(timer); // cancels the timer
    }
}, 400);

console.log("End of the script"); 

setTimeout(() => console.log("A"), 0);
console.log("B");  // b still comes first, waits for the script to finish if it's set to have a timer

// PRACTICE 

let count = 3;
// Every 1000 ms, log count and make it one smaller.
// When count reaches 0, Log "Go!" and stop the interval.

const timer2 = setInterval(() =>  {
    count -= 1;
    console.log(`${count + 1}`);
    if (count === 0) {
        clearInterval(timer2);
        console.log("Go!"); 
    }
}, 1000);


// // HELLO WORLD

// console.log("Hello, world!");

// // const : keeps the same value
// // let : can be changed later

// // VALUES ; VARIABLES

// const favoriteSnack = "turon";
// let servings = 2;
// console.log(favoriteSnack); 
// console.log(servings);

// servings = 3;
// console.log(servings);

// // leads to an error
// // const points = 5;
// // points = 6;
// // console.log(points);

// // TYPES TO BE USED

// const playerName = "Alex"   // string : text
// const points = 2;           // number
// const share = 12.5;         // boolean : true or false
// const ready = true;         // boolean : true or false
// let prize;                  // unedifined : no value yet

// console.log(typeof playerName);
// console.log(typeof points);
// console.log(typeof share);
// console.log(typeof ready);
// console.log(typeof prize);

// console.log("2" + "3"); // string builder
// console.log("2" + 3); // string builder somehow
// console.log(Number("2") + 3); // conversion
// console.log(String(2) + " points");
// console.log(Number("hello")); // NaN (not a number)

// // VALUES IN TEXT

// // refer to playerName
// const score = 12;

// console.log("Hi, " + playerName + "! Score: " + score);

// // Template Literal
// // utilizing back ticks `
// console.log(`Hi, ${playerName}! Score: ${score}`); // need to utilize tilde
// console.log(`Beat it next time with ${score + 1} points.`);

// // PRACTICE

// // 1. Make myName and course with const, and year with let.
// const myName = "Hynz"; 
// const course = "MIS";
// let year = 2;

// // 2. Log one sentence that uses all three, with a template literal.
// console.log(`Name: ${myName}\nCourse: ${course}\nYear: ${year}`);

// // 3. Add 1 to year. then log the new year.
// year += 1;
// console.log(`Year: ${year}`);

// // TALK TO THE PAGE
// const greeting = document.querySelector("#greeting"); // errors if the ID can't be found
// greeting.textContent = "Hi from JavaScript!";

// // #greeting in CSS selector elemement : # whose ID : greeting

// console.log(typeof greeting); // object usage 

// // document : page
// console.log(typeof document); // also an object

// // querySelector in OOP is a method
// // PROMPT
// const playerName2 = prompt("What should we call you?");
// console.log(`Hi, ${playerName2}!`);

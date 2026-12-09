const button1 = document.querySelector("#hello");

// 1

button1.addEventListener("click", () => {
    console.log("Hello from a click!");
});

console.log("Listening");

// 2
let clicks = 0;

button1.addEventListener("click", () => {
    clicks += 1;
    console.log(`Clicked ${clicks} times`);
});

console.log("Listening for clicks");


// Pass the function

// 3
function sayHello() {
    console.log("Hello!");
}

button1.addEventListener("click", sayHello);
// button.addEventListener("click", sayHello()); // outputs once before any click but doesn't do anymore upon a click

const button2 = document.querySelector("#like");

button2.addEventListener("click", (event) => {
    console.log(event.type);
    console.log(event.target);
    console.log(event.currentTarget);
});

// Build a Button
const likeButton = document.querySelector("#like2");
const countDisplay = document.querySelector("#count");
let likes = 0;

// When likeButton is clicked : add 1 

likeButton.addEventListener("click", () => {
    likes += 1;
    countDisplay.textContent = likes;
    likeButton.classList.add("liked");
});

// Read what the player typed

const nickname = document.querySelector("#nickname");
const speed = document.querySelector("#speed");
const showButton = document.querySelector("#show");

showButton.addEventListener("click", () => {
    const playerName = nickname.value.trim() || "Player";
    console.log(`${playerName} picked ${speed.value}`);
});

// Practice : greet whoever types their name

const nameInput = document.querySelector("#name");
const greetButton = document.querySelector("#greet");
const output = document.querySelector("#output");

// When the button is clicked , show "Hi NAME!" in output.
// Remove extra spaces. If the box is empty, show "Hi, stranger!".
greetButton.addEventListener("click", () => {
    const name = nameInput.value.trim() || "stranger";
    output.textContent = `Hi, ${name}!`;
});
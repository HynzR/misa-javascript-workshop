// CONSTANTS
const KEYS = ["q", "w", "e", "a", "s", "d", "z", "x","c"];
const POP_DELAYS = { slow: 1100, normal: 850, fast: 600 };

const controls = document.querySelector("#controls");
const nameInput = document.querySelector("#player-name");
const speedSelect = document.querySelector("#speed");
const startButton = document.querySelector("#start-button");
const scoreDisplay = document.querySelector("#score");
const timeDisplay = document.querySelector("#time");
const message = document.querySelector("#message");

// MAIN FNS
function createHole(key) {
    const hole = document.createElement("div");
    hole.className = "hole";
    hole.dataset.key = key;

    const bot = document.createElement("img");
    bot.className = "bot";
    bot.src = "assets/misabot.png";
    bot.alt = "";

    const label = document.createElement("span");
    label.className = "key";
    label.textContent = key.toUpperCase();

    hole.append(bot, label);
    return hole;
}

function createBoard(boardElement) {
    const holes = [];
    for (const key of KEYS) {
        const hole = createHole(key);
        boardElement.append(hole);
        holes.push(hole);
    }
    return holes;
}

// HELPER FNS
function randomHole(holes, previousHole) {
    let index = Math.floor(Math.random() * holes.length);
    while (holes[index] === previousHole) {
        index = Math.floor(Math.random()* holes.length)
    }
    return holes[index];
}

function showBot(hole) {
    hole.classList.add("up");
}

function hideBot(hole) {
    hole.classList.remove("up");
}









// BENCHED CODE

// console.log("Hello, world!");

// greeting.textContent = `Hi, ${playerName}! Get ready to bop the bot.`;

// let popDelay = POP_DELAYS[speed];

    // if (speed === "slow") {
    //     popDelay = 1100;
    // } else if (speed === "fast") {
    //     popDelay = 600;
    // } else {
    //     speed = "normal";
    //     popDelay = 850;
    // }

// console.log("Greeting shown for", playerName);
// console.log("Pop delay in milliseconds:", popDelay); // , for concatenations instead of +, auto space   

// const board = document.querySelector("#board");
// const holes = [];

// for(const key of KEYS) {
//     const hole = document.createElement("div");
//     hole.className = "hole";
//     hole.dataset.key = key;

//     const bot = document.createElement("img");
//     bot.className = "bot";
//     bot.src = "assets/misabot.png";
//     bot.alt = "";

//     const label = document.createElement("span");
//     label.className = "key";
//     label.textContent = key.toUpperCase();

//     hole.append(bot, label);
//     board.append(hole);
//     holes.push(hole);
// }

// console.log("Holes on the board: ", holes.length);

// // Peek. show MISAbot in the middle hole to see the board working
// holes[0].classList.add("up");
// holes[4].classList.add("up");
// holes.length;


// Benched code from part 5
// function askName() {
//     // let answer = prompt("What should we call you?") || ""; // avoids errors for no inputs, if no input, empty string
//     let answer = "temp" || "";

//     answer = answer.trim();
//     if (answer === "") {
//         answer = "Player";
//     }
//     return answer;
// }

// function askSpeed() {
//     // let answer = prompt("Choose a speed: slow, normal, or fast") || ""; // avoids errors for no inputs, if no input, empty string
//     let answer = "fAsT      " || ""; 
//     answer = answer.trim().toLowerCase();
//     if (POP_DELAYS[answer] === undefined) {
//         return "normal"
//     } 
//     return answer;
// }
// const playerName = askName();
// const speed = askSpeed();
// const popDelay = POP_DELAYS[speed];

// const greeting = document.querySelector("#greeting");

// greeting.textContent = `Hi, ${playerName}! Speed: ${speed}. MISAbot pops up every ${popDelay / 1000} seconds.`;

// const holes = createBoard(document.querySelector("#board"));
// let currentHole = null;

// function popUp() {
//     if (currentHole != null) {
//         hideBot(currentHole);
//     }    
//     currentHole = randomHole(holes, currentHole);
//     showBot(currentHole);
// }

// const popTimer = setInterval(popUp, popDelay);

// setTimeout(() => {
//     clearInterval(popTimer);
//     hideBot(currentHole);
//     greeting.textContent = `Demo over, %{playerName}. Next, you'll get to bop it.` 
// }, 10000);


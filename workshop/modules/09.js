// 1. Define a class and make objects

// Kind of object : a class
class Member {
    constructor(memberName, cluster) {
        // "this" as an indicator that this code is running for an object : this class
        this.memberName = memberName;
        this.cluster = cluster;
        this.events = 0;
    }

    // Methods
    attend() {
        this.events += 1;
    }

    introduce() {
        return `${this.memberName} from  ${this.cluster}, ${this.events} events so far`;
    }
}

// King of object : an instance
const bea = new Member("Bea", "Events");
const cy = new Member("Cy", "eServices");

bea.attend();
bea.attend();

console.log(bea.introduce())
console.log(cy.introduce());
console.log(bea);

// 2. Getters compute value
class Round {
    constructor() {
        this.hits = 0;
        this.misses = 0;
    }

    get accuracy() {
        const attempts  = this.hits + this.misses;
        if (attempts === 0) {
            return 0;
        }
        return Math.round((this.hits / attempts) * 100);
    } 
}

const round = new Round();
round.hits = 7;
round.misses = 3;
console.log(`${round.accuracy}% accuracy`); 


// 3. Practice: write a scoreboard class
class Scoreboard {
    constructor(playerName) {
        // Store playerName, and start points at 0.
        this.name = playerName;
        this.points = 0;
    }

    add(amount) {
        this.points += amount;
    }

    reset() {
        this.points = 0;
    }

    // outputs a value : GETTERS
    get summary() {
        if (this.points === 1) {
            return `${this.name}: 1 point`;
        }
        return `${this.name}: ${this.points} points`;
    }
}

const alex = new Scoreboard("Alex");
alex.add(2);
alex.add(3);
console.log(alex.summary);

// 4. Keep this pointing at your object 
class Game {
    constructor() {
        this.round = 0;
    }

    start() {
        this.round += 1;
        console.log(`Round ${this.round}`);
    }
}

const game = new Game();
const button = document.querySelector("#start");

// only hands the function
button.addEventListener("click", game.start); // Round NaN

// Fix
button.addEventListener("click", () => {game.start()}); // Round {this.round}


// 5. Practice: give each button its own counter
class ClickCounter {
    constructor(button, label) {
        this.button = button;
        this.label = label;
        this.count = 0;

        // listen for clicks on this.button and call this.increment
        this.button.addEventListener("click", () => this.increment());
    }

    increment() {
        // Add 1 to this.count, then show it on the button
        this.count += 1;
        this.button.textContent = `${this.label}: ${this.count}`;
    }
}
const left = new ClickCounter(document.querySelector("#left"), "Left");
const right = new ClickCounter(document.querySelector("#right"), "Right");

// 6. Export a class
const prompt = require('prompt-sync')();

console.log("Welcome to rock, paper, scissors!");


const randomChoice = Math.floor(Math.random() * 3);

let computerChoice;

if (randomChoice === 0) {
    computerChoice = "rock";
} else if (randomChoice === 1) {
    computerChoice = "paper";
} else {
    computerChoice = "scissors";
}

const userChoice = prompt("Enter your choice (rock, paper, scissors): ");
console.log(`Computer chose: ${computerChoice}`);

if (userChoice === computerChoice) {
    console.log("It's a tie!");
} else if ((userChoice === "rock" && computerChoice === "scissors") ||
           (userChoice === "paper" && computerChoice === "rock") ||
           (userChoice === "scissors" && computerChoice === "paper")) {
    console.log("You win!");
} else {
    console.log("Computer wins!");
}
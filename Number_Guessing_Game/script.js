
// Generate a random number
let secretNumber = Math.floor(Math.random() * 100) + 1;

// Starting attempts
let attempts = 10;

// Store previous guesses
let previousGuesses = [];

// Check player's guess
function checkGuess() {

    let guess = Number(document.getElementById("guessInput").value);

    let message = document.getElementById("message");

    // Check if input is empty or invalid
    if (guess < 1 || guess > 100 || !Number.isInteger(guess)) {
        message.innerText = "Enter a number between 1 and 100!";
        return;
    }

    // Check if attempts are finished
    if (attempts <= 0) {
        message.innerText = "Game Over! Press New Game.";
        return;
    }

    // Store the guess
    previousGuesses.push(guess);

    // Reduce attempts
    attempts--;

    document.getElementById("attempts").innerText = attempts;

    document.getElementById("previous").innerText =
        previousGuesses.join(", ");

    // Check the answer
    if (guess === secretNumber) {

        message.innerText = "Congratulations! You Won! 🎉";

    } else if (guess > secretNumber) {

        message.innerText = "Too High! Try Again.";

    } else {

        message.innerText = "Too Low! Try Again.";

    }

    // Check if game is over
    if (attempts === 0 && guess !== secretNumber) {
        message.innerText = "Game Over! The number was " + secretNumber;
    }

    // Clear input
    document.getElementById("guessInput").value = "";
}

// Start a new game
function newGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = Number(document.getElementById("difficulty").value);

    previousGuesses = [];

    document.getElementById("attempts").innerText = attempts;

    document.getElementById("previous").innerText = "";

    document.getElementById("message").innerText = "New Game Started! Good Luck!";

    document.getElementById("guessInput").value = "";
}

// Change attempts when difficulty changes
document.getElementById("difficulty").onchange = newGame;

// Set starting attempts according to difficulty
newGame();

// Q7. Smart Guessing Game (Number Range)
// Generate a secret number from 1 through 50.
const secretNumber = Math.floor(Math.random() * 50) + 1;

// Test value for the user's guess. Change it to test the game.
const userGuess = 24;

console.log("Secret number:", secretNumber);
console.log("Your guess:", userGuess);

// First check for an exact match, then check whether the guess is close.
if (userGuess === secretNumber) {
    console.log("Correct guess!");
} else {
    const difference = Math.abs(userGuess - secretNumber);

    if (difference <= 3) {
        console.log("Very close!");
    } else if (userGuess > secretNumber) {
        console.log("Too high");
    } else {
        console.log("Too low");
    }
}

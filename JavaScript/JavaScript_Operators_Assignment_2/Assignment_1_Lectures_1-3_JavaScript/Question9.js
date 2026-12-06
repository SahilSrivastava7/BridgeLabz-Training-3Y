// Q9. Random Math Quiz Generator
// Generate two random integers from 1 to 20.
const firstNumber = Math.floor(Math.random() * 20) + 1;
const secondNumber = Math.floor(Math.random() * 20) + 1;

// Pick one operator randomly.
const operators = ["+", "-", "*", "/"];
const operator = operators[Math.floor(Math.random() * operators.length)];

let correctAnswer;

// Calculate the answer based on the selected operator.
switch (operator) {
    case "+":
        correctAnswer = firstNumber + secondNumber;
        break;
    case "-":
        correctAnswer = firstNumber - secondNumber;
        break;
    case "*":
        correctAnswer = firstNumber * secondNumber;
        break;
    case "/":
        correctAnswer = (firstNumber / secondNumber).toFixed(2);
        break;
    default:
        console.log("Invalid operator.");
}

console.log(`Question: ${firstNumber} ${operator} ${secondNumber} = ?`);
console.log("Correct Answer:", correctAnswer);

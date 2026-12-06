// Q3. Math Utility Dashboard

const x = 16.75;

// Perform the required mathematical operations.
const roundedValue = Math.round(x);
const squareRoot = Math.sqrt(x);
const cube = Math.pow(x, 3);

// Generate a random whole number from 10 through 50 (inclusive).
const randomNumber = Math.floor(Math.random() * 41) + 10;

// Display the results using a template literal.
const summary = `
Math Utility Dashboard
----------------------
Original number : ${x}
Rounded value   : ${roundedValue}
Square root     : ${squareRoot.toFixed(2)}
Cube            : ${cube.toFixed(3)}
Random number   : ${randomNumber}
`;

console.log(summary);

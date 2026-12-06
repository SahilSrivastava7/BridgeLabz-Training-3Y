// Q9. Odd-Even Number Analyzer

const results = [];

// Loop through all integers from 1 to 30.
for (let number = 1; number <= 30; number++) {
    let result;

    // Check FizzBuzz first, before checking whether the number is even.
    if (number % 3 === 0 && number % 5 === 0) {
        result = "FizzBuzz";
    } else if (number % 2 === 0) {
        result = "Even";
    } else {
        result = "Odd";
    }

    // Store each number and its classification in a new array.
    results.push(`${number}: ${result}`);
}

// Display the completed results array.
console.log("Odd-Even Number Analyzer");
console.log(results.join("\n"));

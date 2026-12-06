// Q4. Array Performance Analyzer

// Generate eight random integer scores between 30 and 100 (inclusive).
const scores = Array.from(
    { length: 8 },
    () => Math.floor(Math.random() * 71) + 30
);

// Find the highest and lowest scores.
const highestScore = Math.max(...scores);
const lowestScore = Math.min(...scores);

// Calculate the average using reduce().
const totalScore = scores.reduce((total, score) => total + score, 0);
const averageScore = totalScore / scores.length;

// Filter the array to count students who passed (score >= 50).
const passedScores = scores.filter((score) => score >= 50);
const passedCount = passedScores.length;

// Use map() to create a numbered score list for readable output.
const formattedScores = scores.map(
    (score, index) => `Student ${index + 1}: ${score}`
);

console.log("Array Performance Analyzer");
console.log("--------------------------");
console.log(formattedScores.join("\n"));
console.log(`Highest score: ${highestScore}`);
console.log(`Lowest score: ${lowestScore}`);
console.log(`Average score: ${averageScore.toFixed(2)}`);
console.log(`Students passed: ${passedCount} out of ${scores.length}`);

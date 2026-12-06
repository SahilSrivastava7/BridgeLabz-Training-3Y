// Q4. Academic Performance Evaluator
// Sample marks for five subjects (each out of 100).
const marks = [88, 91, 79, 86, 90];

const totalMarks = marks.reduce((sum, mark) => sum + mark, 0);
const average = totalMarks / marks.length;
const percentage = (totalMarks / (marks.length * 100)) * 100;

// Any subject below 35 causes automatic detention.
const hasFailedSubject = marks.some(mark => mark < 35);

let result;
if (hasFailedSubject || percentage < 50) {
    result = "Detained";
} else if (percentage >= 85) {
    result = "Promoted with Distinction";
} else if (percentage >= 50 && percentage <= 84.99) {
    result = "Promoted";
}

console.log("Marks:", marks);
console.log("Average:", average.toFixed(2));
console.log("Overall Percentage:", percentage.toFixed(2) + "%");
console.log("Result:", result);

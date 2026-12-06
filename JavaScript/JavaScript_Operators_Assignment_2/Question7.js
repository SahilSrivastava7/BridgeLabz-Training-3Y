// Q7. Customer Feedback Processor

const feedback =
    "Great product! Fast delivery and amazing sound quality!";

// Convert to lowercase so the checks are case-insensitive.
const normalizedFeedback = feedback.toLowerCase();

// Split the feedback into words and count them.
const words = normalizedFeedback.split(/\s+/);
const wordCount = words.length;

// Check whether the feedback contains either negative keyword.
const containsNegativeWord =
    normalizedFeedback.includes("bad") ||
    normalizedFeedback.includes("poor");

// Print the appropriate result.
console.log(`Feedback: ${feedback}`);
console.log(`Word count: ${wordCount}`);

if (containsNegativeWord) {
    console.log("Needs Improvement");
} else {
    console.log("Positive Feedback");
}

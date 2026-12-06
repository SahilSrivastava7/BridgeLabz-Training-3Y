// Q5. Weather Activity Planner
// Sample weather conditions.
const temperature = 22;
const isRaining = false;
const windSpeed = 12;

// Decide an activity using the given conditions.
let advice;

if (isRaining) {
    advice = "Stay indoors with hot coffee.";
} else if (temperature > 35) {
    advice = "Go swimming.";
} else if (temperature < 15 && windSpeed > 20) {
    advice = "Too cold and windy — stay home.";
} else if ((temperature >= 15 && temperature <= 35) || windSpeed <= 20) {
    advice = "Perfect day for a walk.";
} else {
    advice = "Consider staying indoors.";
}

console.log(advice);

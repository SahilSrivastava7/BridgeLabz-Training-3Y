// Q1. Personalized Login Greeting
// Get the user's name and the current hour.
const userName = "Sahil";
const currentHour = new Date().getHours();

// Choose a greeting based on the time of day.
let greeting;

if (currentHour < 12) {
    greeting = `Good Morning ${userName}!`;
} else if (currentHour <= 17) {
    greeting = `Good Afternoon ${userName}!`;
} else {
    greeting = `Good Evening ${userName}!`;
}

console.log(greeting);

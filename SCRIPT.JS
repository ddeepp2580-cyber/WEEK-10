// --- Part 1: Time-based Greeting ---

// 1. Get the user's name
const userName = prompt("Welcome! What is your name?");

// 2. Get the current hour (0-23)
const currentHour = new Date().getHours();
let greeting;

// 3. Determine the greeting based on the time
if (currentHour < 12) {
    greeting = "Good morning";
} else if (currentHour < 18) {
    greeting = "Good afternoon";
} else {
    greeting = "Good evening";
}

// 4. Print personalized greeting
console.log(`${greeting}, ${userName}!`);


// --- Part 2: Age and Days Lived Verification ---

// 5. Ask for birth year
const birthYear = prompt("What year were you born?");

// 6. Calculate age and approximate days lived
let age = 2026 - parseInt(birthYear); 
let daysLived = age * 365;

// 7. Print total days lived
console.log(`You have lived for approximately ${daysLived} days!`);

// 8. Age verification logic
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}
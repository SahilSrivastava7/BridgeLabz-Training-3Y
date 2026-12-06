// Q2. String Manipulation Report

// Original product title contains extra spaces and uppercase letters.
const productName = " wireless headphones PRO ";

// Remove spaces from the beginning and end, then convert to lowercase.
const trimmedName = productName.trim().toLowerCase();

// Capitalize the first letter of every word.
const capitalizedName = trimmedName
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

// Replace "Pro" with the requested product label.
const cleanedTitle = capitalizedName.replace("Pro", "Pro Edition");

// Display the cleaned title and its character count.
console.log(`Cleaned product title: ${cleanedTitle}`);
console.log(`Title length: ${cleanedTitle.length} characters`);

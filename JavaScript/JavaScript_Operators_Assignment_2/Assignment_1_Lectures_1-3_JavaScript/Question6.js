// Q6. Progressive Discount System
// Sample purchase amount; change this value to test other discount tiers.
const total = 7500;

let discountPercentage;

if (total >= 10000) {
    discountPercentage = 25;
} else if (total >= 5000) {
    discountPercentage = 15;
} else if (total >= 2000) {
    discountPercentage = 5;
} else {
    discountPercentage = 0;
}

// Calculate discount and final price.
const discountAmount = total * (discountPercentage / 100);
const finalPrice = Math.round(total - discountAmount);

console.log("Original Total: ₹" + Math.round(total));
console.log("Discount: " + discountPercentage + "%");
console.log("Final Price: ₹" + finalPrice);

// Q8. Dynamic Discount Evaluator

const cart = [
    { item: "Laptop", category: "electronics", price: 45000 },
    { item: "Shoes", category: "fashion", price: 2500 },
    { item: "Book", category: "education", price: 600 }
];

// Calculate the original cart value using reduce().
const originalTotal = cart.reduce(
    (total, product) => total + product.price,
    0
);

let discountedTotal = 0;

console.log("Dynamic Discount Evaluator");
console.log("---------------------------");

// Apply category-specific discounts to each product.
for (const product of cart) {
    let discountRate = 0;

    if (product.category === "electronics") {
        discountRate = 0.10;
    } else if (product.category === "fashion") {
        discountRate = 0.05;
    }

    const discountAmount = product.price * discountRate;
    const finalPrice = product.price - discountAmount;

    discountedTotal += finalPrice;

    console.log(
        `${product.item}: ₹${product.price} - ${discountRate * 100}% = ₹${finalPrice.toFixed(2)}`
    );
}

// The extra 5% is checked against the original total cart value.
let overallDiscount = 0;

if (originalTotal > 50000) {
    overallDiscount = discountedTotal * 0.05;
    discountedTotal -= overallDiscount;
}

console.log(`\nOriginal cart value: ₹${originalTotal.toFixed(2)}`);
console.log(`Total after category discounts: ₹${(discountedTotal + overallDiscount).toFixed(2)}`);
console.log(`Extra overall discount: ₹${overallDiscount.toFixed(2)}`);
console.log(`Final cart total: ₹${discountedTotal.toFixed(2)}`);

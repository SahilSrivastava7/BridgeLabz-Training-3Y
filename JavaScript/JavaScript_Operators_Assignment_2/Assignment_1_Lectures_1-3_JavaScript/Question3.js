// Q3. Monthly Expense Tracker
// Monthly expenses for five categories.
const expenses = {
    food: 6500,
    travel: 2200,
    rent: 12000,
    bills: 1800,
    leisure: 1500
};

// Add each category to the total.
let total = 0;
for (const amount of Object.values(expenses)) {
    total += amount;
}

// Calculate average, tax, and final amount.
const average = total / Object.keys(expenses).length;
const taxRate = 0.10;
let finalAmount = total;
finalAmount += total * taxRate;

console.log("Monthly Expense Summary");
console.table([
    { item: "Total expenses", amount: total.toFixed(2) },
    { item: "Average expense", amount: average.toFixed(2) },
    { item: "Final amount (including 10% tax)", amount: finalAmount.toFixed(2) }
]);

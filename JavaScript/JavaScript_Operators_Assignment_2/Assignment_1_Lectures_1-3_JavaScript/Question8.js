// Q8. Employee Salary Projection
const currentSalary = 50000;
const annualIncrementRate = 8; // Percentage
let projectedSalary = currentSalary;

const yearlyProjection = [];

for (let year = 1; year <= 5; year++) {
    // Increase the salary by the annual increment rate.
    projectedSalary += projectedSalary * (annualIncrementRate / 100);

    yearlyProjection.push({
        year: `Year ${year}`,
        salary: Math.round(projectedSalary)
    });
}

// Show the five-year projection in a formatted table.
console.table(yearlyProjection);

// Q1. Scope Conflict Resolver

// Global variable: this value is available inside calculateSalary().
let bonus = 5000;

function calculateSalary(permanentStatus) {
    // Local variables: these exist only inside this function.
    let salary = 40000;
    let isPermanent = permanentStatus;

    if (isPermanent === true) {
        salary += bonus;
    }

    console.log(`Permanent employee: ${isPermanent}`);
    console.log(`Total salary: ₹${salary}`);
    console.log(`Global bonus inside function: ₹${bonus}`);
}

// Test both possible values of the local isPermanent variable.
console.log("First calculation:");
calculateSalary(true);

console.log("\nSecond calculation:");
calculateSalary(false);

// Changing the local isPermanent value does not change the global bonus.
console.log(`\nGlobal bonus outside function: ₹${bonus}`);

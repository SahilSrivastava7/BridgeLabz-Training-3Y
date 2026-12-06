// Q6. Event-Based Counter Simulation

// The count variable belongs to the outer (global) scope.
let count = 0;

function increment() {
    // Nested function can access and update count through its outer scope.
    function increaseCount() {
        count += 1;
    }

    increaseCount();
    console.log(`After increment: ${count}`);
}

function decrement() {
    // This nested function also has access to the same outer count variable.
    function decreaseCount() {
        count -= 1;
    }

    decreaseCount();
    console.log(`After decrement: ${count}`);
}

// Simulate button clicks by calling the functions manually.
console.log(`Starting count: ${count}`);
increment();
increment();
decrement();
increment();
decrement();

console.log(`Final count: ${count}`);

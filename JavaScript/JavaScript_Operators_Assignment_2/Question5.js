// Q5. Boolean Logic Access System

// Security conditions for the smart home.
let isDoorLocked = true;
let isWindowClosed = true;
let isAlarmOn = true;
let isOwnerInside = true;

function checkSecurity() {
    // The system is unsafe if any required condition is false.
    // || means OR, and ! reverses a Boolean value.
    const isUnsafe =
        !isAlarmOn ||
        !isDoorLocked ||
        !isWindowClosed ||
        !isOwnerInside;

    // && means AND: all required conditions must be true.
    const isSecure =
        isAlarmOn &&
        isDoorLocked &&
        isWindowClosed &&
        isOwnerInside;

    console.log(isSecure && !isUnsafe ? "Secure" : "Unsafe");
}

// Test 1: all conditions are satisfied.
console.log("Test 1:");
checkSecurity();

// Test 2: the window is open.
console.log("\nTest 2:");
isWindowClosed = false;
checkSecurity();

// Test 3: close the window, but turn the alarm off.
console.log("\nTest 3:");
isWindowClosed = true;
isAlarmOn = false;
checkSecurity();

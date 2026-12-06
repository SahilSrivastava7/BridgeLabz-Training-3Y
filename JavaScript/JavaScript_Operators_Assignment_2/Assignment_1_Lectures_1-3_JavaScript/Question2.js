// Q2. Multi-Type Data Summary
// Declare sample values for the requested JavaScript data types.
const userName = "Aarav";                 // string
const userAge = 21;                       // number
const isActive = true;                    // boolean
const scores = [85, 90, 78];              // array
const user = { name: "Aarav", age: 21 };  // object
const middleName = null;                  // null
let secondaryEmail;                       // undefined

// Array.isArray() is needed because typeof [] returns "object".
const report = [
    { label: "User Name", value: userName, type: typeof userName },
    { label: "User Age", value: userAge, type: typeof userAge },
    { label: "Active", value: isActive, type: typeof isActive },
    { label: "Scores", value: JSON.stringify(scores), type: Array.isArray(scores) ? "array" : typeof scores },
    { label: "User", value: JSON.stringify(user), type: typeof user },
    { label: "Middle Name", value: middleName, type: middleName === null ? "null" : typeof middleName },
    { label: "Secondary Email", value: String(secondaryEmail), type: typeof secondaryEmail }
];

// Display all entries using one console.table() statement.
console.table(report);

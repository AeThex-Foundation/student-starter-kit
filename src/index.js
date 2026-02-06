const { greet, farewell } = require('./greet');
const { add, multiply, factorial, isEven } = require('./math');

// --- Greeting examples ---
console.log(greet('Student'));
console.log(greet('World'));

// --- Math examples ---
console.log(`2 + 3 = ${add(2, 3)}`);
console.log(`4 × 5 = ${multiply(4, 5)}`);
console.log(`5! = ${factorial(5)}`);
console.log(`Is 7 even? ${isEven(7)}`);
console.log(`Is 42 even? ${isEven(42)}`);

// --- Your code below ---
// Try writing your own code here!
// For example:
//   const result = add(10, 20);
//   console.log(`10 + 20 = ${result}`);

console.log(farewell('Student'));

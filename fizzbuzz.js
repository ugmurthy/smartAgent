/**
 * FizzBuzz implementation
 * Prints numbers from 1 to 100
 * - For multiples of 3, prints "Fizz"
 * - For multiples of 5, prints "Buzz"
 * - For multiples of both 3 and 5, prints "FizzBuzz"
 */

console.log("=== FizzBuzz (1-100) ===");

// Simple FizzBuzz loop from 1 to 100
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(`${i}: FizzBuzz`);
  } else if (i % 3 === 0) {
    console.log(`${i}: Fizz`);
  } else if (i % 5 === 0) {
    console.log(`${i}: Buzz`);
  } else {
    console.log(`${i}: ${i}`);
  }
}

console.log("\nFizzBuzz execution complete!");
//const prompt = require("prompt-sync")();
//let num = Number(prompt("Enter a number"));
//console.log(num);
// Load and initialize prompt-sync

const prompt = require('prompt-sync')();

console.log("--- Even or Odd Checker ---");

// Ask the question directly
const input = prompt("Enter a number: ");
let num = Number(input);

// Perform the check
if (input.trim() === "" || isNaN(num)) {
    console.log("Error: That is not a valid number!");
} else if (num % 2 === 0) {
    console.log(num + " is Even");
} else {
    console.log(num + " is Odd");
}
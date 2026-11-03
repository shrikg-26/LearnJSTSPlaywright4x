// Nested Ternary
// Multiple Conditions
// age = 26
// age > 18 -> Go Goa, age > 25 -> Drink

let age = 25;

//let is_pramod_enjoy = ( age > 18) ? (age > 25 ? "Goa & Drink" : "No Drink,ONly Goa") : "No Goa";
let is_abhay_enjoy = age>=18 ? (age>=25?"Goa & Drink":"No drink,only Goa"):"No Goa";

console.log(`Abhay can Enjoy ${is_abhay_enjoy}`);
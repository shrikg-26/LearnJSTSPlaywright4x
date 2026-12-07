// Accessing & Modifying

let statuses = ["pass", "fail", "skip"];

console.log(statuses[0]);
console.log(statuses[2]);

console.log(statuses.at(-1));
console.log(statuses.at(-2));
console.log(statuses.at(-4));

// Modify
statuses[1] = "blocked";
console.log(statuses); //print the modified array

console.log(statuses.length); //print the length of the array
/* let results = ["pass", "fail", "pass", "error", "fail"];

let x =results.indexOf("fail"); //1
let y = results.indexOf("skip");  // -1

// lastIndexOf — searches from the end
let z= results.lastIndexOf("fail");
console.log(x, y, z); // 1 -1 4
console.log(results.indexOf("fail", 2)); // 4
console.log(results.lastIndexOf("fail", 3)); // 1
console.log(typeof x, typeof y, typeof z); // number number number
// includes — returns boolean
let a =results.includes("error"); // true
let b = results.includes("skip");  // false
console.log(a, b); // true false
console.log(typeof a, typeof b); // boolean boolean
console.log(results.includes("skip"));  // false
console.log("---------------------------------------------------");
 const loginData = [
  ["admin@test.com", "Admin@123"],  // Row 0
  ["guest@test.com", "Guest@123"]   // Row 1
];

// Row 1 -> Column 0
console.log(loginData); // "guest@test.com"
console.log(loginData[1][0]); // "Guest@123"
console.log(loginData[0][1]); // "Admin@123"
console.log("---------------------------------------------------");
const users = [
  { id: 1, name: "Arun", role: "admin" },
  { id: 2, name: "Priya", role: "viewer" },
  { id: 3, name: "Karthik", role: "viewer" }
];

console.log(typeof users); // object

// 1. .map() -> Transform EVERY item into something new
const userNames = users.map(user => user.name);
console.log(userNames);   // ["Arun", "Priya", "Karthik"]
console.log(typeof userNames); // object

const userRoles= users.map(user => user.role);
console.log(userRoles);   // ["admin", "viewer", "viewer"]

// Extract IDs instead
const ids = users.map(user => user.id);       // [ 1, 2, 3 ]

// Extract formatted labels
const labels = users.map(user => `${user.name} - ${user.role}`);
console.log(labels);
// [ "Arun - admin", "Priya - viewer", "Karthik - viewer" ]

 // 2. .filter() -> Keep ONLY items matching condition
const viewersOnly = users.filter(user => user.role === "viewer");
console.log(viewersOnly); // [{ id: 2, name: "Priya"... }, { id: 3, name: "Karthik"... }]

// Chaining .filter() -> .map()
const adminNames = users
  .filter(user => user.role === "admin") // Keeps Arun object
  .map(user => user.name);               // Extracts just their names

console.log(adminNames); // [ "Arun" ]

// 3. .slice(start, end) -> Copy a section without modifying original
const firstTwoNames = userNames.slice(0, 2);
console.log(firstTwoNames); // ["Arun", "Priya"]

// 4. .flat() -> Flatten nested sub-arrays into one single list
const nestedTags = [ ["smoke", "login"], ["cart", "payment"] ];
console.log(nestedTags.flat()); // ["smoke", "login", "cart", "payment"]

// 5. .reduce() -> Combine all numbers into ONE total value
const durations = [ 100, 150, 250 ];
const totalTime = durations.reduce((sum, time) => sum + time, 0);
console.log(totalTime);   // 500  */

//testUser object and accessing its properties using dot notation and bracket notation
const testUser = {
  username: "qa_arun",
  role: "admin",
  active: true
};

// 1. DOT NOTATION: Use when you know the exact property name
console.log(testUser.role);      // "admin"

// 2. BRACKET NOTATION: Use when the property name is stored inside a variable!
const key = "role";
console.log(testUser[key]);  // "admin"
console.log(testUser["role"]);  // "admin"
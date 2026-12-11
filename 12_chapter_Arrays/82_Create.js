let browsers = ["Chrome", "Firefox", "Safari"];

let scores = new Array(3);  // creates [empty x 3]
scores[0] = "1";
console.log(scores.length);  // 3
console.log(scores[0]);  // "1"

let scores2 = new Array(1, 2, 3);
console.log(scores2[1]);  // 2
console.log(scores2.length);  // 3

let numbers = new Array(100, 200, 300, 400);
console.log(numbers.length);  // 4
console.log(numbers[0], numbers[1], numbers[2], numbers[3]);  // 100 200 300 400

let test = Array.of(10, 20, 30, 40, 50);
console.log(test.length);

// Array.from()
let chars = Array.from("hello");
// ["h", "e", "l", "l", "o"]
console.log(chars.length);
console.log(chars[0], chars[1], chars[2], chars[3], chars[4]);  // "h" "e" "l" "l" "o"
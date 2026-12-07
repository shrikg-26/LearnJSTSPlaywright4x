let testResults = ["pass", "fail", "pass", "skip"];
let mixed = [1, "hello", true, null];
console.log(testResults.length);
console.log(mixed.length);
console.log(testResults[3],testResults.at(1));
console.log(mixed[3],mixed.at(2));
console.log(testResults[0],testResults[1],testResults[2],testResults.at(-1));
console.log(mixed[0],mixed[1],mixed[2],mixed.at(-1));

/* const browsers = ["chrome", "firefox"];

browsers.push("webkit");
console.log(browsers); */
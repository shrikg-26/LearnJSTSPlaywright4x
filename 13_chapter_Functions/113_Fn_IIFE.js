//Immediately Invoked Function Expression (IIFE)
//They don't need to be called. 


function name1() {
    console.log("Hi")
}
name1();


(function () {
    console.log("Anonymous Fn");
})();

(function () {
    console.log("Staging")
})();


(() => {
    console.log("Setup complete");
})();

function name1() {
    console.log("Hi")
}

(function () {
    console.log("Testing IIFE Function");
})();

(() => {
    console.log("Arrow function IIFE");
})();
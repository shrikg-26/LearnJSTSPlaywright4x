// Type 3 =  with argument/parameter but no return type. 

function greetByName(name){
    console.log("Hi", name);
}

greetByName("Shri");
greetByName("Kani");
greetByName("Prathi");
greetByName("Devi");

let name1 = greetByName("Vidya"); // undefined there is not return.
console.log(name1);
console.log("*****************************************************************************");

//NO Argument/parameter NO return type.
console.log("NO Argument/parameter NO return type.");
function open(){console.log("Open")};
open();

//With argument/parameter but no return type.
console.log("With argument/parameter but no return type.");
function add(a,b){console.log(a+b)};
add(45,65);

//With argument/parameter but return type.
console.log("With argument/parameter but return type.");
function Try(subject){
    return `${subject} is easy to Learn`;
}
let S1 = Try("Maths");
let S2 = Try("Science");
let S3 = Try("English");
let S4 = Try("Hindi");
console.log(S1);
console.log(S2);
console.log(S3);
console.log(S4);

//Without argument/parameter but return type.
console.log("Without argument/parameter but return type.");
function look(){
    return ("Look");
}
let l1 = look();
console.log(l1);
console.log("*****************************************************************************");
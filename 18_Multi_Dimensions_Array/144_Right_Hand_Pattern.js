// n = 3
// *
// * *
// * * *

let n = 3;

for(let i=0;i<n;i++){
    for(let j=0;j<=i;j++){
        // console.log("*");
        process.stdout.write("* ");
    }
    console.log("");
}

console.log("------------------------------------------------");

//print the exact same star triangle with a single for loop by using "* ".repeat(i)
for (let i = 1; i <= n; i++) {
    console.log("* ".repeat(i).trim());
}
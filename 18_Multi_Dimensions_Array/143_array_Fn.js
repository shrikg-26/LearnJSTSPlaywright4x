let scores = [
    [85, 90, 78],   // student 0 , 253
    [60, 45, 70],   // student 1,  175
    [95, 88, 92]    // student 2, 275
];

// Matrix -> Row = Col -> 
//calculate row sums
let rowsSum = scores.map(row => row.reduce((a,b) => a+b));
console.log(rowsSum);

//calculate column sums
let colsSum = scores.reduce((acc, row) => acc.map((sum, colIndex) => sum + row[colIndex]), [0, 0, 0]);
console.log(colsSum); // Output: [240, 223, 240]

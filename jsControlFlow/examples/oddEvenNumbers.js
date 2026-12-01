//Program for positive , negative and zero numbers

const prompt = require("prompt-sync")();
const nNumber = Number(prompt("Please enter the Number : "));

if (nNumber > 0)
    console.log("The Number entered is Positive");
else if (nNumber <0)
    console.log("The Number entered is Negative");
else
    console.log("The Number entered is Zero")


//Program for even and odd numbers
/*
if ((nNumber % 2) == 0)
    console.log("The Number entered is an even Number");
else
    console.log("The Number entered is an odd Number");
*/

let result = ((nNumber % 2) == 0) ? "even Number" : "odd Number"
console.log(result);
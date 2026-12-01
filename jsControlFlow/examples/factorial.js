//Program for factorial of a given number

const prompt = require("prompt-sync")();
const fNumber = Number(prompt("Enter the number : "));
factNum = 1;
for(i=1;i<=fNumber;i++)
{
    factNum *= i;
}
console.log(`Factorial of ${fNumber}  is : ${factNum}`);



const prompt = require("prompt-sync")();
const n = Number(prompt("Enter the number : "));

let nOfDigits = n.toString().length;
console.log(nOfDigits);
let sum =0;
let remainder =1;

let temp = n;
while (temp > 0)
{
    remainder = temp % 10;
    console.log(remainder);
    sum = sum + remainder ** nOfDigits ;
     console.log(sum)
    temp = parseInt(temp/10);
    console.log(temp);
   
}

if (sum == n)
    console.log(`Number ${n} is Armstrong Number`);
else
    console.log(`Number ${n} is not Armstrong Number`);
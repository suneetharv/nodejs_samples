//Program for fibonacci sequence
const prompt = require("prompt-sync")();
const nStartNumner = Number(prompt("Enter the Start Number : "));
const nEndNumner = Number(prompt("Enter the End Number : "));
let result1 , result2 ;
result1 = nStartNumner;
result2 = result1+1;
console.log(result1);
console.log(result2);

for (i= nStartNumner; i<=nEndNumner; i++){
    let result = result1 + result2;
    console.log(result);
    result1 = result2;
    result2 = result; 
    
}
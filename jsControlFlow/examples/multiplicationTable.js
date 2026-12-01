//Program for multiplication table

const prompt = require("prompt-sync")();
const nNumber = Number(prompt("Please enter the Number : "));
let i =1;
while(i<=10){
    result = i * nNumber;
    console.log(` ${i} * ${nNumber} = ${result}`);
    i += 1;
}
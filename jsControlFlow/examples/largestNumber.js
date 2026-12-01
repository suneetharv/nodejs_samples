//Program for finding the largest number
const prompt = require("prompt-sync")();
const nNbr1 = Number(prompt("Enter value for nNbr1 : "));
const nNbr2 = Number(prompt("Enter value for nNbr2 : "));
const nNbr3 = Number(prompt("Enter value for nNbr3 : "));

if ((nNbr1 > nNbr2) && (nNbr1 > nNbr3))
    console.log(` Largest number is nNbr1 :  ${nNbr1} ` );
else if (nNbr2 > nNbr3)
    console.log(` Largest number is nNbr2 :  ${nNbr2} ` );
else
    console.log(` Largest number is nNbr3 :  ${nNbr3} ` ) ;
       


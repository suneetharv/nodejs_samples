const prompt = require("prompt-sync")();
const num1 = Number(prompt("Enter Number 1 : "))
const num2 = Number(prompt("Enter Number 2 : "))
const operation = prompt("Enter the operation type : ")
let result ;
switch(operation){
    case "+" : 
    {
        result = num1 + num2;
        console.log(` ${num1} ${operation} ${num2} is ${result}`);
        break;
    }
    case "-" : 
    {
        result = num1 - num2;
         console.log(` ${num1} ${operation} ${num2} is ${result}`);
        break;
    }
       case "*" : 
    {
        result = num1 * num2;
         console.log(` ${num1} ${operation} ${num2} is ${result}`);
        break;
    }
       case "/" : 
    {
        result = num1 / num2;
         console.log(` ${num1} ${operation} ${num2} is ${result}`);
        break;
    }
    default :
       console.log("Please enter valid action ")
}
    


//Program for Armstrong Number
const prompt = require("prompt-sync")();
const nNumber = Number(prompt("Enter the Number : "));
console.log(nNumber.toString().length);

/*
for (i=1; i<=nNumber.toString().length; i++)
{
   
   console.log(sNumber[0] );
}
*/
let temp = nNumber;
let result =1;
let sum = 0;
while(temp>0)
{
    reminder = temp % 10;
    for(i=1;i<=nNumber.toString().length;i++)
    {
       result = result * reminder
    }
    result =reminder;
    sum+=result;
     console.log(sum);
    temp = parseInt(temp/10);
    console.log("temp" + temp);

}
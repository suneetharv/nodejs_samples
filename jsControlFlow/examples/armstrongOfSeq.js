const prompt = require("prompt-sync")();
const fNum = Number(prompt("Enter the number First Number: "));
const lNum = Number(prompt("Enter the number Last Number: "));

for (i=fNum; i<=lNum ; i++)
{
    let sum =0;
    let remainder =1;

    let temp = i;
    let nOfDigits = i.toString().length;
    console.log(nOfDigits);
    while (temp > 0)
    {
        remainder = temp % 10;
        sum += remainder ** nOfDigits ;
        temp = parseInt(temp/10);
    }

    if (sum == i)
        console.log(`Number ${i} is Armstrong Number`);
    else
        console.log(`Number ${i} is not Armstrong Number`);
}



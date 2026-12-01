//Program for the prime number
const prompt =require("prompt-sync")();
const pNumber = Number(prompt("Enter a positive Number : "))

prime = true;

if (pNumber >1)
{
    for (i=2; i<pNumber;i++)
    {
        if( pNumber % i == 0)
            prime = false;
    }
   
}

if (prime == true)
    console.log("Number is Prime");
else
    console.log("Number is not Prime");


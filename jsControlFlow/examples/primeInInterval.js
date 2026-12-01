//Program for the prime numbers in an interval
const prime =[2,3];

for (i=4;i<=30;i++)
{
  if ((i % 2 == 0) || (i % 3 ==0))
     console.log("Not Prime :" +i);
  else
  {
        prime.push(i);
        console.log("Prime :" + i);
  }
        
}
console.log(prime);


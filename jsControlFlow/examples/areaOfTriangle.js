//Enter base and height of the traingle

const prompt = require("prompt-sync")();
const base = Number(prompt("Please enter the base of the traingle : "));
const height = Number(prompt("Please enter the height of the traingle : "));

//area of the triangle is equals to (base * height)/2

let area = (base * height) / 2;
console.log("Area of triangle is : " + area);

//swap two numbers
console.log("-----------------------------------------");
console.log("Swap two numbers");

let a =Number(prompt("Please enter the value for a : "));
let b =Number(prompt("Please enter the value for b : "));
let temp;
temp = b;
b = a;
a = temp;

console.log("a : " , a );
console.log("b : " , b );

//Convert Kilometers to miles
console.log("-----------------------------------------");
console.log("Convert Kilometers to miles");

let nKilometers =Number(prompt("Please enter the Kilometers : "));
let nMiles = nKilometers * 0.621371;

console.log("No. of miles : " , nMiles)

//Convert Celsius to Fahrenheit
console.log("-----------------------------------------");
console.log("Convert Celsius to Fahrenheit");

let nCelsius = Number(prompt("Please enter the Celsius : "));
let nFahrenheit = (nCelsius * 1.8) + 32 ;

console.log("Temperature in Fahrenheit : " , nFahrenheit);





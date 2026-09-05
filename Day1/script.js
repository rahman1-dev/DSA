// let a = 20;
// let b = "50";
// console.log(typeof (a + b));

// let a = "1";
// let b = 1;
// console.log(a + b); returns 11
// console.log(a - b); and this will return 0

// let age = Number(prompt("Enter your age:"));
// console.log(age);
// This is called TypeCasting or typeConversion , because we are converting string into number

//Swapping - method-1
// let fanta = 10;
// let coke = 15;
// let emptyGlass = fanta;
// fanta = coke;
// coke = emptyGlass;
// console.log(fanta, coke);

//Swapping - method-2
// let a = 10;
// let b = 20;
// a = a + b; //30
// b = a - b; //30-20=10
// a = a - b; //30-10=20
// console.log("Swapped a is:", a);
// console.log("Swapped b is:", b);

//Swapping - method-3:This is called distructuring.
// let a = 10;
// let b = 20;
// [a, b] = [b, a];
// console.log(a, b);

// let a = 7;
// let b = 2;
// console.log(Math.floor(a / b));
// console.log(Math.floor(a % b));
// console.log(Math.floor(b % a)); // This will directly retur "b"(dividend) , because it is very small

//let a=12345 =>{we will going to sum this like (1+2+3+4+5)}, LET SEE
// let a = 4563;
// console.log(a % 10); // This will retursn the last digit -3
// console.log(a % 100); // This will return the last two digit -63

const users = {
    name: "sufiyan",
    course: "BCA",
    Skills: "full stack developer",
}
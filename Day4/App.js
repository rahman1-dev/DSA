// console.log("Day4")

//Sum of n natural numbers problem
// let num = Number(prompt("Enter any no.:"));

// if (isNaN(num)) {
//   console.log("Invalid input");
// } else {
//   if (num > 0) {
//     let sum = 0;
//     for (let i = 1; i <= num; i++) {
//       sum += i;
//     }
//     console.log(sum);
//   } else {
//     console.log("Number is negative,should be positive and greater then 0");
//   }
// }

//Factors
// let num = Number(prompt("Enter any no.:"));
// if (isNaN(num)) {
//   console.log("Invalid input");
// } else {
//   if (num > 0) {
//     for (let i = 1; i <= Math.floor(num / 2); i++) {
//       if (num % i === 0) {
//         console.log(i);
//       }
//     }
//     console.log(num);
//   } else {
//     console.log("Number is negative,should be positive and greater then 0");
//   }
// }

// PRime num.
// let num = Number(prompt("Enter any no.:"));
// if (isNaN(num)) {
//   console.log("Invalid input");
// } else {
//   if (num > 0) {
//     let primeHai = true;
//     for (let i = 2; i <= Math.floor(num / 2); i++) {
//       if (num % i === 0) {
//         primeHai = false;
//         break;
//       }
//     }
//     console.log(primeHai)
//   } else {
//     console.log("Number is negative,should be positive and greater then 0");
//   }
// }

// let a = 10;
// {
//   let a = 20;
//   console.log(a);
// }
// console.log(a);
// var a = 10;
// {
//   var a = 20;
// }
// console.log(a);

// for (let i = 1; i <= 10; i++) {
//   if (i === 5) {
//     continue;
//   }
//   console.log(i);
// }

// let i=1
// while(i<23){
//   console.log(i)
//   i++
// }

// let n = prompt("Kuch dedo , exit ke liye (exit) liko");

// while (n !== "exit") {
//   n = prompt("Kuch dedo , exit ke liye (exit) liko");
// }

// let n = prompt("Give any no. for sum");

// let sum = 0;
// while (n > 0) {
//   let rem = n % 10;
//   sum += rem;
//   n = Math.floor(n / 10);
// }
// console.log(sum);

// let n = Number(prompt("Give any no. for reverse"));
// //1234
// let reverseNum = 0;
// while (n > 0) {
//   let rem = n % 10;
//   reverseNum = reverseNum * 10 + rem;
//   n = Math.floor(n / 10);
// }
// console.log(reverseNum);

// strong number
// let n = Number(prompt("Give any no. for strong number")); //413
// let sum = 0;
// let copy = n;
// while (n > 0) {
//   let rem = n % 10;
//   let fact = 1;
//   for (let i = 1; i <= rem; i++) {
//     fact = fact * i;
//   }
//   sum += fact;
//   n = Math.floor(n / 10);
// }
// if (sum === copy) {
//   console.log("The number is strong num", sum);
// } else {
//   console.log("Not strong number");
// }

// do-while loop
// let pr = prompt("Enter hello , to exit write (exit)");
// do {
//   let pr = prompt("Enter hello , to exit write (exit)");
//   if (pr === "exit") {
//     console.log("Entered exit");
//     break;
//   }
//   console.log(pr);
// } while (pr !== "exit");

//Guessing the number
// let randNum = Math.floor(Math.random() * 100) + 1;

// let guess = 0;
// while (guess !== randNum) {
//   guess = Number(prompt("Enter any number:"));
//   if (isNaN(guess) || guess < 1 || guess > 100) {
//     console.log("Invalid number");
//     continue;
//   }
//   if (guess > randNum) {
//     console.log("too high");
//   } else if (guess < randNum) {
//     console.log("too low");
//   } else {
//     console.log("You won");
//   }
// }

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

//PRime num.
let num = Number(prompt("Enter any no.:"));
if (isNaN(num)) {
  console.log("Invalid input");
} else {
  if (num > 0) {
    for (let i = 2; i <= num; i++) {
      if (num % i === 0) {
        console.log(i);
      }
    }
    console.log(num);
  } else {
    console.log("Number is negative,should be positive and greater then 0");
  }
}

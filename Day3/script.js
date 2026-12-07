// // let age = Number(prompt("Enter your age:"));
// // if (isNaN(age)) {
// //   //isNan() is a function to check wheather it is no. or not
// //   console.log("wrong input");
// // } else if (age >= 18) {
// //   console.log("You can vote");
// // } else {
// //   console.log("You can not vote");
// // }

// //Discount calculation
// // let cost = Number(prompt("Enter the price:"));
// // let discount = 0;
// // if (cost > 0 && cost <= 5000) {
// //   discount = 0;
// // } else if (cost > 5000 && cost <= 7000) {
// //   discount = 5;
// // } else if (cost > 7000 && cost <= 9000) {
// //   discount = 10;
// // } else if (cost > 9000) {
// //   discount = 20;
// // } else {
// //   console.log("Invalid number");
// // }
// // console.log("20% Discount:", cost - Math.floor((discount * cost) / 100));

// //Bijli bill
// // let unit = Number(prompt("Enter the bijli bill:")); //let say unit=700
// // let bill = 0;
// // if (unit > 400) {
// //   bill = (unit - 400) * 13; //3900
// //   unit = 400;
// // } //400
// // if (unit > 200 && unit <= 400) {
// //   bill += (unit - 200) * 8; //1600
// //   unit = 200;
// // } //200
// // if (unit > 100 && unit <= 200) {
// //   bill += (unit - 100) * 6; //600
// //   unit = 100;
// // }
// // bill += unit * 4.2;
// // console.log(bill);

// // INR denomination
// let amount = 4853;
// if (amount >= 500) {
//   console.log("500 notes are", Math.floor(amount / 500));
//   amount = amount % 500;
// }
// if (amount >= 20) {
//   console.log("200 notes are", Math.floor(amount / 200));
//   amount = amount % 200;
// }
// if (amount >= 100) {
//   console.log("100 notes are", Math.floor(amount / 100));
//   amount = amount % 100;
// }
// if (amount >= 50) {
//   console.log("50 notes are", Math.floor(amount / 50));
//   amount = amount % 50;
// }
// if (amount >= 10) {
//   console.log("10 notes are", Math.floor(amount / 10));
//   amount = amount % 10;
// }
// if (amount === 1) {
//   console.log("1 notes are", amount);
// }
// console.log("Amount left is:", amount);

// const age = Number(prompt("What is your age:"));

// if (isNaN(age)) {
//   console.log("Wrong input");
// } else if (age >= 18) {
//   console.log("You can vote");
// } else {
//   console.log("You cannot vote");
// // }

// let finalAmount = Number(prompt("Enter your final amount:"));
// let discount = 0;

// if (finalAmount > 0 && finalAmount <= 5000) {
//   discount = 0;
// } else if (finalAmount > 5001 && finalAmount <= 7000) {
//   discount = 5;
// } else if (finalAmount > 7001 && finalAmount <= 9000) {
//   discount = 10;
// } else if (finalAmount > 9000) {
//   discount = 20;
// } else {
//   console.log("Wrong input");
// }
// console.log(finalAmount - Math.floor((discount * finalAmount) / 100));

// let unit = Number(prompt("Enter electricity units:")); //700
// let totalAmt = 0;
// if (unit > 400) {
//   totalAmt = (unit - 400) * 13;
//   unit = 400;
//   //700-400= 300 units hogaye
//   //400 unit baki hai
// }
// if (unit > 200 && unit <= 400) {
//   totalAmt += (unit - 200) * 8;
//   // 400-200=200 units baki hai
//   unit = 200;
// }
// if (unit > 100 && unit <= 200) {
//   totalAmt += (unit - 100) * 6;
//   // 200-100=100 units baki hai
//   unit = 100;
// }
// totalAmt += unit * 4;
// console.log(totalAmt);

// let amount = 4823;
// let notes = 0;
// // let remainigAmt = 0;

// if (amount > 500) {
//   notes = amount / 500;
//   console.log("500 notes are:", Math.floor(notes));
//   amount = amount % 500;
//   // console.log("remaining amt:", amount);
// }
// if (amount > 200) {
//   notes = amount / 200;
//   console.log("200 notes are:", Math.floor(notes));
//   amount = amount % 200;
//   // console.log("remaining amt:", amount);
// }
// if (amount > 100) {
//   notes = amount / 100;
//   console.log("100 notes are:", Math.floor(notes));
//   amount = amount % 100;
// }
// if (amount > 50) {
//   notes = amount / 50;
//   console.log("50 notes are:", Math.floor(notes));
//   amount = amount % 50;
// }
// if (amount > 20) {
//   notes = amount / 20;
//   console.log("20 notes are:", Math.floor(notes));
//   amount = amount % 20;
// }



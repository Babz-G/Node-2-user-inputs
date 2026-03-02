// Let's make a tip calculator with Node.js!

// Run this file with the node command:
// node tipCalculator.js

// console.log("process arguments: ", process.argv)

let bill = Number(process.argv[2]);
let tipPercentage = Number(process.argv[3]); // as a decimal
let numGuests = Number(process.argv[4]);

// calculate the tip amount
let tipAmount = bill * tipPercentage;
console.log("Tip Amount: ", tipAmount);

// calculate the total bill
let totalBill = bill + tipAmount;
console.log("Total Bill: ", totalBill);

// calculate the total for each guest
let amountOwedPerGuest = totalBill / numGuests;
console.log("total owed per guest: ", amountOwedPerGuest);

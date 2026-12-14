// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text to number 
const bill = Number(billText);

// Fined the leftover amount
const leftover = bill % friends;

// Calculate  each friend`s share 
const share = (bill - leftover) / friends;

// Check if each friend count is evan
const isEven = friends % 2 === 0;

//Check if friend`s have enought money 
const canPay = wallet >= share && bill > 0

//print results
console.log("Total bill:" + bill);
console.log("friends:" + friends);
console.log("Each friend pays:", share);
console.log("leftover:", leftover);
console.log("Is  friends count even?" + isEven);
console.log("Can wallet pay?", canPay);

//Convert invalid text to a number
console.log ("Number ten:", Number("ten"));

//Number ("ten")  returns NaN because "ten" is not a valid numberic string.

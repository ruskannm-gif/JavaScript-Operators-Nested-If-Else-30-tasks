
let age = 30;
let annualIncome = 2500000;
let coverageAmount = 1000000;
let previousClaims = 4;

let premiumRate = 0;
let basePremium = 0;
let extraPremium = 0;
let discount = 0;


if (age < 25) {
    premiumRate = 15;
}
 else if (age <= 40) {
    premiumRate = 10;
} 
else {
    premiumRate = 12;
}


basePremium = coverageAmount * premiumRate / 100;


if (previousClaims > 3) {
    extraPremium = coverageAmount * 5 / 100;
}


if (annualIncome > 2000000) {
    discount = coverageAmount * 5 / 100;
}


let annualPremium = basePremium + extraPremium - discount;

console.log("Base Premium: LKR " + basePremium);
console.log("Extra Premium: LKR " + extraPremium);
console.log("Discount: LKR " + discount);
console.log("Annual Premium: LKR " + annualPremium);

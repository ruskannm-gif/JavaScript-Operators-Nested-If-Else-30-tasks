
let purchaseAmount = 30000;
let customerType = "Premium";
let membershipStatus = true;

let discount ;
let discountAmount;
let finalBill ;


if (purchaseAmount > 50000) {
    discount = 15;
}
else if (purchaseAmount > 25000) {
    discount = 10;
}
else if (purchaseAmount > 10000) {
    discount = 5;
}
else {
    discount = 0;
}


if (customerType === "Premium" && membershipStatus === true) {
    discount = discount + 5;
}


discountAmount = purchaseAmount * discount / 100;


finalBill = purchaseAmount - discountAmount;


console.log("Purchase Amount: LKR " + purchaseAmount);
console.log("Total Discount: " + discount + "%");
console.log("Discount Amount: LKR " + discountAmount);
console.log("Final Bill: LKR " + finalBill);

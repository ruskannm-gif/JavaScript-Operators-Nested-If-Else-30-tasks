
let price1 = 2000;
let price2 = 3000;
let price3 = 1500;

let quantity1 = 2;
let quantity2 = 1;
let quantity3 = 3;

let membership = "Premium";
let paymentMethod = "Card";

let discountPercentage = 0;
let discount = 0;
let premiumDiscount = 0;
let cardCharge = 0;

//  Calculate product totals
let total1 = price1 * quantity1;
let total2 = price2 * quantity2;
let total3 = price3 * quantity3;

//  Calculate subtotal
let subtotal = total1 + total2 + total3;

//  Subtotal discount
if (subtotal > 10000) {
    discountPercentage = 10;
} else if (subtotal > 5000) {
    discountPercentage = 5;
}

discount = subtotal * discountPercentage / 100;

//  Premium discount
if (membership === "Premium") {
    premiumDiscount = subtotal * 5 / 100;
}

// Card payment charge
if (paymentMethod === "Card") {
    cardCharge = subtotal * 2 / 100;
}

//  Calculate final bill
let finalBill = subtotal - discount - premiumDiscount + cardCharge;

//  Find most expensive product
let expensiveProduct = "Product 1";
let highestTotal = total1;

if (total2 > highestTotal) {
    highestTotal = total2;
    expensiveProduct = "Product 2";
}

if (total3 > highestTotal) {
    highestTotal = total3;
    expensiveProduct = "Product 3";
}

// Display results
console.log("Product 1 Total: LKR", total1);
console.log("Product 2 Total: LKR", total2);
console.log("Product 3 Total: LKR", total3);

console.log("Subtotal: LKR", subtotal);
console.log("Discount: LKR", discount);
console.log("Premium Discount: LKR", premiumDiscount);
console.log("Card Charge: LKR", cardCharge);

console.log("Final Bill: LKR", finalBill);
console.log("Most Expensive Product:", expensiveProduct);

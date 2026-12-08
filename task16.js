
let foodBill = 12000;
let customerType = "VIP";
let paymentMethod = "Card";
let numberOfCustomers = 6;

let discountPercentage;
let serviceCharge = 0;
let discountAmount = 0;
let finalBill = 0;

if (foodBill > 0 ) {
    
    
    if (foodBill > 10000) {
        discountPercentage = 10;
    }
    else if (foodBill > 5000) {
        discountPercentage = 5;
    }

 
    if (customerType === "VIP") {
        discountPercentage =  5;
    }

    if (numberOfCustomers > 5) {
        discountPercentage = 5;
    }

   
    discountAmount = foodBill * discountPercentage / 100;

    if (paymentMethod === "Card") {
        serviceCharge = foodBill * 2 / 100;
    }

    finalBill = foodBill - discountAmount + serviceCharge;

    console.log("Food Bill: LKR", foodBill);
    console.log("Discount Percentage:", discountPercentage + "%");
    console.log("Discount Amount: LKR", discountAmount);
    console.log("Service Charge: LKR", serviceCharge);
    console.log("Final Bill: LKR", finalBill);
}
else {
    console.log("Invalid Input");
}

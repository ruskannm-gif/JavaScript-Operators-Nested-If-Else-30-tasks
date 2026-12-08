
let productPrice = 1000;
let quantity = 3;
let customerMembership = "Premium";
let deliveryLocation = "Colombo";

let totalPrice = productPrice * quantity;
let discount ;
let deliveryCharge ;
let finalAmount ;

if (quantity > 0) {
    if (totalPrice > 20000) {
        deliveryCharge = 0;
        console.log("Free delivery for orders above LKR 20,000.");

    }
     else {
        deliveryCharge = 500;
      }

    if (customerMembership === "Premium") {
        discount = 10;

    }
    else {
        discount = 0;
    }

     discount = totalPrice * discount / 100;
    finalAmount = totalPrice - discount + deliveryCharge;

    console.log("Product Price: LKR " + productPrice);
    console.log("Quantity: " + quantity);
    console.log("Total Price: LKR " + totalPrice);
    console.log("Discount: LKR " + discount);
    console.log("Delivery Charge: LKR " + deliveryCharge);
    console.log("Final Amount to be Paid: LKR " + finalAmount);

    if(finalAmount > 50000) {
        console.log("wants manager approval for the order.");
    }
    else {
        console.log("No manager approval required for the order.");
    }

}
else {
    console.log("Invalid quantity. Please enter a positive number.");
}